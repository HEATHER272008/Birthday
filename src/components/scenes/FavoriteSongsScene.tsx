import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, Music, Plus, Trash2, Upload, Loader2, Pencil, Check, X, ImagePlus } from "lucide-react";
import { Particles } from "../Particles";
import {
  addSongToDB,
  deleteSongFromDB,
  getAllSongsFromDB,
  updateSongMetaInDB,
  type StoredSong,
} from "@/lib/songStore";
import { SEED_SONGS as SHARED_SEED_SONGS } from "@/lib/content";

type Song = {
  id: string;
  title: string;
  artist: string;
  note: string;
  url: string;
  coverUrl?: string;
  isSeed?: boolean;
};
const SEED_SONGS: Song[] = SHARED_SEED_SONGS.map((s) => ({
  ...s,
  url: "",
  isSeed: true,
}));

const DELETED_SEEDS_KEY = "angela-deleted-seeds";

function loadDeletedSeeds(): string[] {
  try {
    return JSON.parse(localStorage.getItem(DELETED_SEEDS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveDeletedSeeds(ids: string[]) {
  try {
    localStorage.setItem(DELETED_SEEDS_KEY, JSON.stringify(ids));
  } catch {
    /* ignore */
  }
}

function prettyName(filename: string) {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .trim()
    .slice(0, 60);
}

type PendingUpload = {
  id: string;
  file: File;
  title: string;
  artist: string;
  note: string;
  cover: File | null;
  coverPreview: string | null;
};

export function FavoriteSongsScene() {
  const [songs, setSongs] = useState<Song[]>(() => {
    const deleted = typeof window !== "undefined" ? loadDeletedSeeds() : [];
    return SEED_SONGS.filter((s) => !deleted.includes(s.id));
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editArtist, setEditArtist] = useState("");
  const [editNote, setEditNote] = useState("");
  const [editCoverPreview, setEditCoverPreview] = useState<string | null>(null);
  const [editCoverFile, setEditCoverFile] = useState<File | null>(null);
  const [pendingUpload, setPendingUpload] = useState<PendingUpload | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);
  const editCoverInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlsRef = useRef<string[]>([]);

  const active = songs[activeIndex] ?? songs[0];
  const canPlay = !!active && !active.isSeed && !!active.url;

  // Load persisted songs from IndexedDB on mount
  useEffect(() => {
    let cancelled = false;
    getAllSongsFromDB()
      .then((stored: StoredSong[]) => {
        if (cancelled || stored.length === 0) return;
        const restored: Song[] = stored.map((s) => {
          const url = URL.createObjectURL(s.blob);
          objectUrlsRef.current.push(url);
          let coverUrl: string | undefined;
          if (s.cover) {
            coverUrl = URL.createObjectURL(s.cover);
            objectUrlsRef.current.push(coverUrl);
          }
          return {
            id: s.id,
            title: s.title,
            artist: s.artist,
            note: s.note,
            url,
            coverUrl,
          };
        });
        setSongs((prev) => [...prev, ...restored]);
      })
      .catch(() => {
        // ignore
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!canPlay) {
      audio.pause();
      return;
    }
    if (audio.src !== active.url) {
      audio.src = active.url;
    }
    if (playing) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [active, playing, canPlay]);

  useEffect(() => {
    if (!errorMsg) return;
    const t = setTimeout(() => setErrorMsg(null), 3500);
    return () => clearTimeout(t);
  }, [errorMsg]);

  const select = (i: number) => {
    setActiveIndex(i);
    const target = songs[i];
    if (target && !target.isSeed && target.url) {
      setPlaying(true);
    } else {
      setPlaying(false);
      if (target?.isSeed) setErrorMsg("This is a seed — add your own audio to play");
    }
  };

  const togglePlay = () => {
    if (!canPlay) {
      setErrorMsg("Upload an audio file to play");
      return;
    }
    setPlaying((p) => !p);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0]; // one at a time so user can label it
    if (!file.type.startsWith("audio/")) {
      setErrorMsg(`${file.name} is not an audio file`);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    setPendingUpload({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      file,
      title: prettyName(file.name),
      artist: "",
      note: "",
      cover: null,
      coverPreview: null,
    });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleCoverPick = (files: FileList | null) => {
    if (!pendingUpload || !files || files.length === 0) return;
    const file = files[0];
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Cover must be an image");
      return;
    }
    if (pendingUpload.coverPreview) URL.revokeObjectURL(pendingUpload.coverPreview);
    const preview = URL.createObjectURL(file);
    setPendingUpload({ ...pendingUpload, cover: file, coverPreview: preview });
    if (coverInputRef.current) coverInputRef.current.value = "";
  };

  const handleEditCoverPick = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Cover must be an image");
      return;
    }
    if (editCoverPreview) URL.revokeObjectURL(editCoverPreview);
    const preview = URL.createObjectURL(file);
    setEditCoverFile(file);
    setEditCoverPreview(preview);
    if (editCoverInputRef.current) editCoverInputRef.current.value = "";
  };

  const confirmUpload = async () => {
    if (!pendingUpload) return;
    setUploading(true);
    setErrorMsg(null);
    try {
      const stored: StoredSong = {
        id: pendingUpload.id,
        title: pendingUpload.title.trim() || prettyName(pendingUpload.file.name),
        artist: pendingUpload.artist.trim() || "Unknown artist",
        note: pendingUpload.note.trim() || "your pick ✦",
        blob: pendingUpload.file,
        cover: pendingUpload.cover ?? undefined,
        createdAt: Date.now(),
      };
      await addSongToDB(stored);
      const url = URL.createObjectURL(pendingUpload.file);
      objectUrlsRef.current.push(url);
      let coverUrl: string | undefined;
      if (pendingUpload.cover) {
        // reuse the preview URL we already created
        coverUrl = pendingUpload.coverPreview ?? URL.createObjectURL(pendingUpload.cover);
        if (coverUrl && !objectUrlsRef.current.includes(coverUrl)) {
          objectUrlsRef.current.push(coverUrl);
        }
      }
      setSongs((s) => [
        ...s,
        {
          id: stored.id,
          title: stored.title,
          artist: stored.artist,
          note: stored.note,
          url,
          coverUrl,
        },
      ]);
      setPendingUpload(null);
    } catch {
      setErrorMsg("Couldn't save song — storage might be full");
    } finally {
      setUploading(false);
    }
  };

  const deleteSong = async (i: number) => {
    const song = songs[i];
    if (!song) return;
    if (i === activeIndex) {
      setPlaying(false);
      if (audioRef.current) audioRef.current.pause();
    }
    if (song.isSeed) {
      const deleted = loadDeletedSeeds();
      saveDeletedSeeds([...deleted, song.id]);
    } else {
      try {
        await deleteSongFromDB(song.id);
      } catch {
        /* ignore */
      }
      URL.revokeObjectURL(song.url);
      objectUrlsRef.current = objectUrlsRef.current.filter((u) => u !== song.url);
    }
    setSongs((s) => s.filter((_, idx) => idx !== i));
    if (i < activeIndex) setActiveIndex((idx) => idx - 1);
    else if (i === activeIndex) setActiveIndex(0);
  };

  const startEdit = (song: Song) => {
    setEditingId(song.id);
    setEditArtist(song.artist);
    setEditNote(song.note);
    setEditCoverFile(null);
    setEditCoverPreview(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditArtist("");
    setEditNote("");
    if (editCoverPreview) URL.revokeObjectURL(editCoverPreview);
    setEditCoverFile(null);
    setEditCoverPreview(null);
  };

  const saveEdit = async () => {
    if (!editingId) return;
    const artist = editArtist.trim() || "Unknown artist";
    const note = editNote.trim() || "your pick ✦";
    const target = songs.find((s) => s.id === editingId);

    let newCoverUrl: string | undefined = target?.coverUrl;
    if (editCoverFile) {
      // Replace previous cover URL if any
      if (target?.coverUrl) {
        URL.revokeObjectURL(target.coverUrl);
        objectUrlsRef.current = objectUrlsRef.current.filter((u) => u !== target.coverUrl);
      }
      newCoverUrl = editCoverPreview ?? URL.createObjectURL(editCoverFile);
      if (newCoverUrl && !objectUrlsRef.current.includes(newCoverUrl)) {
        objectUrlsRef.current.push(newCoverUrl);
      }
    }

    setSongs((s) =>
      s.map((song) =>
        song.id === editingId ? { ...song, artist, note, coverUrl: newCoverUrl } : song
      )
    );

    if (target && !target.isSeed) {
      try {
        await updateSongMetaInDB(editingId, {
          artist,
          note,
          ...(editCoverFile ? { cover: editCoverFile } : {}),
        });
      } catch {
        /* ignore */
      }
    }
    // Clear edit state without revoking the new cover URL (it's now in use)
    setEditingId(null);
    setEditArtist("");
    setEditNote("");
    setEditCoverFile(null);
    setEditCoverPreview(null);
  };

  const totalUploaded = useMemo(() => songs.filter((s) => !s.isSeed).length, [songs]);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20">
      <Particles variant="gold" count={18} />

      <audio
        ref={audioRef}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setErrorMsg("Couldn't play this track");
        }}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <input
        ref={coverInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleCoverPick(e.target.files)}
      />
      <input
        ref={editCoverInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleEditCoverPick(e.target.files)}
      />

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center font-display text-3xl italic text-gold text-shadow-gold sm:text-4xl md:text-5xl"
      >
        Songs that sound like you
      </motion.h2>
      <p className="mt-3 text-center text-[10px] tracking-[0.3em] text-gold-soft/70 sm:text-xs">
        UPLOAD · NAME IT · WATCH IT SPIN
      </p>

      {/* Vinyl player */}
      <div className="relative mt-10 flex w-full flex-col items-center sm:mt-12">
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={{ rotate: playing ? -18 : -32 }}
            transition={{ type: "spring", stiffness: 60, damping: 14 }}
            className="absolute -right-2 -top-4 z-30 h-2 w-28 origin-right sm:-right-6 sm:-top-6 sm:w-40 md:-right-10"
            style={{ transformOrigin: "100% 50%" }}
          >
            <div className="absolute right-0 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-gold/70 bg-[oklch(0.18_0.03_30)]" />
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-gold/80 via-gold-soft to-gold/80 shadow-md" />
            <div className="absolute left-0 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_8px_oklch(0.85_0.13_80/80%)]" />
          </motion.div>

          <motion.div
            animate={{ rotate: playing ? 360 : 0 }}
            transition={{
              duration: 6,
              ease: "linear",
              repeat: playing ? Infinity : 0,
            }}
            className="relative z-10 flex h-56 w-56 items-center justify-center rounded-full shadow-[0_30px_60px_-15px_oklch(0_0_0/80%)] sm:h-72 sm:w-72 md:h-80 md:w-80"
            style={{
              background:
                "radial-gradient(circle at center, oklch(0.18 0.02 30) 0%, oklch(0.08 0.01 30) 100%)",
            }}
          >
            {[0.95, 0.85, 0.75, 0.65, 0.55, 0.45].map((s) => (
              <div
                key={s}
                className="absolute rounded-full border border-[oklch(0.3_0.02_30/70%)]"
                style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
              />
            ))}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-[oklch(1_0_0/4%)] to-transparent" />

            <div
              className="relative z-10 flex h-24 w-24 flex-col items-center justify-center overflow-hidden rounded-full text-center shadow-inner ring-1 ring-gold/40 sm:h-28 sm:w-28"
              style={
                active?.coverUrl
                  ? { backgroundImage: `url(${active.coverUrl})`, backgroundSize: "cover", backgroundPosition: "center" }
                  : {
                      background:
                        "radial-gradient(circle at 30% 30%, oklch(0.55 0.18 25), oklch(0.35 0.15 20))",
                    }
              }
            >
              {active?.coverUrl ? (
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />
              ) : (
                <>
                  <Music className="h-4 w-4 text-gold" />
                  <p className="mt-1 line-clamp-2 px-2 font-display text-[10px] leading-tight text-gold-soft sm:text-[11px]">
                    {active?.title ?? ""}
                  </p>
                  <p className="line-clamp-1 px-2 text-[8px] tracking-widest text-gold-soft/70 sm:text-[9px]">
                    {active?.artist ?? ""}
                  </p>
                </>
              )}
              <div className="absolute h-2 w-2 rounded-full bg-black ring-1 ring-gold/50" />
            </div>
          </motion.div>
        </div>

        <button
          onClick={togglePlay}
          className="mt-8 flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold transition-all hover:scale-110 hover:bg-gold/10 hover:glow-gold disabled:opacity-40 sm:mt-10"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
        </button>
        <p className="mt-4 max-w-xs px-4 text-center font-script text-lg text-gold-soft/80 sm:text-xl">
          “{active?.note ?? ""}”
        </p>

        <AnimatePresence>
          {errorMsg && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-3 rounded-full border border-destructive/40 bg-destructive/10 px-4 py-1.5 text-[10px] tracking-widest text-destructive sm:text-xs"
            >
              {errorMsg}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Track list header */}
      <div className="mt-10 flex w-full max-w-md items-center justify-between px-1 sm:mt-12">
        <p className="text-[10px] tracking-[0.3em] text-gold-soft/70 sm:text-xs">
          TRACKLIST · {songs.length}
          {totalUploaded > 0 && (
            <span className="text-gold-soft/40"> · {totalUploaded} YOURS</span>
          )}
        </p>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading || !!pendingUpload}
          className="flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-[10px] tracking-[0.2em] text-gold transition-all hover:bg-gold/10 disabled:opacity-50 sm:text-xs"
        >
          {uploading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> SAVING…
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" /> ADD
            </>
          )}
        </button>
      </div>

      {/* Pending upload form */}
      <AnimatePresence>
        {pendingUpload && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            className="mt-3 w-full max-w-md overflow-hidden"
          >
            <div className="space-y-3 rounded-2xl border border-gold/40 bg-gold/5 p-4">
              <p className="text-[10px] tracking-[0.3em] text-gold/80">NEW TRACK</p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => coverInputRef.current?.click()}
                  className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-dashed border-gold/40 bg-background/40 transition-all hover:border-gold/70 hover:bg-gold/5"
                  aria-label="Add cover image"
                >
                  {pendingUpload.coverPreview ? (
                    <img
                      src={pendingUpload.coverPreview}
                      alt="Cover preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-gold-soft/60">
                      <ImagePlus className="h-4 w-4" />
                      <span className="text-[7px] tracking-[0.15em]">COVER</span>
                    </div>
                  )}
                </button>
                <p className="text-[10px] leading-snug text-gold-soft/60">
                  Add a cover image
                  <br />
                  <span className="text-gold-soft/40">(optional, shows on the vinyl)</span>
                </p>
              </div>
              <input
                value={pendingUpload.title}
                onChange={(e) =>
                  setPendingUpload({ ...pendingUpload, title: e.target.value })
                }
                placeholder="Song title"
                className="w-full rounded-lg border border-gold/30 bg-background/60 px-3 py-2 font-display text-base text-gold-soft placeholder:text-gold-soft/40 focus:border-gold/70 focus:outline-none"
              />
              <input
                value={pendingUpload.artist}
                onChange={(e) =>
                  setPendingUpload({ ...pendingUpload, artist: e.target.value })
                }
                placeholder="Artist (e.g. Frank Ocean)"
                className="w-full rounded-lg border border-gold/30 bg-background/60 px-3 py-2 text-sm text-gold-soft placeholder:text-gold-soft/40 focus:border-gold/70 focus:outline-none"
              />
              <input
                value={pendingUpload.note}
                onChange={(e) =>
                  setPendingUpload({ ...pendingUpload, note: e.target.value })
                }
                placeholder="A little quote — e.g. for the late-night drives"
                className="w-full rounded-lg border border-gold/30 bg-background/60 px-3 py-2 font-script text-base text-gold-soft placeholder:text-gold-soft/40 focus:border-gold/70 focus:outline-none"
              />
              <div className="flex justify-end gap-2 pt-1">
                <button
                  onClick={() => setPendingUpload(null)}
                  className="rounded-full border border-gold/30 px-3 py-1.5 text-[10px] tracking-[0.2em] text-gold-soft/70 transition-all hover:bg-gold/10"
                >
                  CANCEL
                </button>
                <button
                  onClick={confirmUpload}
                  disabled={uploading}
                  className="rounded-full bg-gold px-4 py-1.5 text-[10px] tracking-[0.2em] text-background transition-all hover:bg-gold/90 disabled:opacity-50"
                >
                  {uploading ? "SAVING…" : "SAVE TRACK"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Track list */}
      <div className="mt-3 w-full max-w-md space-y-2">
        <AnimatePresence initial={false}>
          {songs.map((s, i) => {
            const isActive = i === activeIndex;
            const isEditing = editingId === s.id;
            return (
              <motion.div
                key={s.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className={`group flex w-full flex-col gap-2 rounded-2xl border px-3 py-3 transition-all sm:px-5 ${
                  isActive
                    ? "border-gold/60 bg-gold/10 glow-gold"
                    : "border-gold/20 hover:border-gold/40 hover:bg-gold/5"
                }`}
              >
                <div className="flex w-full items-center gap-2">
                  <button
                    onClick={() => select(i)}
                    className="flex flex-1 items-center gap-3 text-left"
                  >
                    {s.coverUrl ? (
                      <span
                        className={`relative flex h-9 w-9 flex-shrink-0 items-center justify-center overflow-hidden rounded-md ring-1 ${
                          isActive ? "ring-gold/70" : "ring-gold/30"
                        }`}
                      >
                        <img src={s.coverUrl} alt="" className="h-full w-full object-cover" />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-[9px] font-semibold tracking-widest text-gold-soft">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </span>
                    ) : (
                      <span
                        className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[10px] tracking-widest ${
                          isActive ? "bg-gold text-background" : "bg-gold/10 text-gold"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-base text-gold-soft">{s.title}</p>
                      <p className="truncate text-[11px] tracking-widest text-gold-soft/60">
                        {s.artist}
                        {s.isSeed && <span className="ml-1.5 text-gold-soft/40">· seed</span>}
                      </p>
                      {s.note && !isEditing && (
                        <p className="truncate font-script text-sm text-gold-soft/70">
                          “{s.note}”
                        </p>
                      )}
                    </div>
                    {isActive && playing ? (
                      <Pause className="h-4 w-4 flex-shrink-0 text-gold" />
                    ) : (
                      <Play className="h-4 w-4 flex-shrink-0 text-gold/70" />
                    )}
                  </button>
                  {!isEditing && (
                    <button
                      onClick={() => startEdit(s)}
                      className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-gold-soft/40 transition-all hover:bg-gold/10 hover:text-gold"
                      aria-label={`Edit ${s.title}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => deleteSong(i)}
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-gold-soft/40 transition-all hover:bg-destructive/20 hover:text-destructive"
                    aria-label={`Delete ${s.title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <AnimatePresence>
                  {isEditing && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => editCoverInputRef.current?.click()}
                            className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-dashed border-gold/40 bg-background/40 transition-all hover:border-gold/70 hover:bg-gold/5"
                            aria-label="Change cover image"
                          >
                            {editCoverPreview ? (
                              <img
                                src={editCoverPreview}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            ) : s.coverUrl ? (
                              <img src={s.coverUrl} alt="" className="h-full w-full object-cover" />
                            ) : (
                              <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-gold-soft/60">
                                <ImagePlus className="h-3.5 w-3.5" />
                                <span className="text-[7px] tracking-[0.15em]">COVER</span>
                              </div>
                            )}
                          </button>
                          <p className="text-[10px] leading-snug text-gold-soft/60">
                            Tap to {s.coverUrl || editCoverPreview ? "change" : "add"} the cover
                          </p>
                        </div>
                        <input
                          value={editArtist}
                          onChange={(e) => setEditArtist(e.target.value)}
                          placeholder="Artist"
                          className="w-full rounded-lg border border-gold/30 bg-background/60 px-3 py-2 text-sm text-gold-soft placeholder:text-gold-soft/40 focus:border-gold/70 focus:outline-none"
                        />
                        <input
                          value={editNote}
                          onChange={(e) => setEditNote(e.target.value)}
                          placeholder="A little quote"
                          className="w-full rounded-lg border border-gold/30 bg-background/60 px-3 py-2 font-script text-base text-gold-soft placeholder:text-gold-soft/40 focus:border-gold/70 focus:outline-none"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={cancelEdit}
                            className="flex items-center gap-1 rounded-full border border-gold/30 px-3 py-1 text-[10px] tracking-[0.2em] text-gold-soft/70 transition-all hover:bg-gold/10"
                          >
                            <X className="h-3 w-3" /> CANCEL
                          </button>
                          <button
                            onClick={saveEdit}
                            className="flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-[10px] tracking-[0.2em] text-background transition-all hover:bg-gold/90"
                          >
                            <Check className="h-3 w-3" /> SAVE
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {totalUploaded === 0 && !pendingUpload && (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-gold/30 px-4 py-4 text-[11px] tracking-[0.25em] text-gold-soft/60 transition-all hover:border-gold/60 hover:text-gold"
          >
            <Upload className="h-4 w-4" />
            UPLOAD YOUR OWN SONGS
          </button>
        )}
      </div>
    </div>
  );
}
