import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, Headphones, RotateCcw } from "lucide-react";
import { Particles } from "../Particles";
import { CherryAccents } from "../CherryAccents";

export function VoiceMessageScene() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const baseHeights = useMemo(
    () =>
      Array.from(
        { length: 44 },
        (_, i) =>
          14 +
          Math.abs(Math.sin(i * 0.55)) * 32 +
          Math.abs(Math.cos(i * 0.31)) * 8
      ),
    []
  );

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        if (audioRef.current) {
          const current = audioRef.current.currentTime;
          const duration = audioRef.current.duration || 1;
          setProgress((current / duration) * 100);

          if (current >= duration) {
            setPlaying(false);
          }
        }
      }, 50);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [playing]);

  const currentSec = audioRef.current?.currentTime || 0;
  const duration = audioRef.current?.duration || 24;

  const mm = Math.floor(currentSec / 60);
  const ss = Math.floor(currentSec % 60);
  const totalMM = Math.floor(duration / 60);
  const totalSS = Math.floor(duration % 60);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    try {
      if (progress >= 100) {
        audioRef.current.currentTime = 0;
        await audioRef.current.play();
        setPlaying(true);
        setProgress(0);
      } else {
        if (playing) {
          audioRef.current.pause();
        } else {
          await audioRef.current.play();
        }
        setPlaying((p) => !p);
      }
    } catch (err) {
      console.log("Playback failed:", err);
    }
  };

  const restart = async () => {
    if (!audioRef.current) return;

    try {
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
      setPlaying(true);
      setProgress(0);
    } catch (err) {
      console.log("Restart failed:", err);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20">

      {/* AUDIO */}
      <audio
        ref={audioRef}
        src="/publics/voice-message.mp3" // 👉 CHANGE AUDIO SOURCE HERE
        preload="auto"
        onEnded={() => {
          setPlaying(false);
          setProgress(100);
        }}
        onLoadedMetadata={() => {
          setProgress(0);
        }}
      />

      <Particles variant="violet" count={18} />
      <CherryAccents
        placements={[
          { top: "10%", left: "6%", size: 36, rotate: -14, delay: 0.4, variant: "rose", opacity: 0.45 },
          { bottom: "12%", right: "7%", size: 40, rotate: 12, delay: 0.7, variant: "rose", opacity: 0.5 },
        ]}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0"
        animate={{
          opacity: playing ? [0.18, 0.28, 0.18] : 0.12,
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.55 0.06 320 / 0.35), transparent 65%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 sm:gap-3"
      >
        <Headphones className="h-5 w-5 text-white/80 sm:h-7 sm:w-7" />
        <h2 className="font-script text-3xl text-white text-shadow-soft sm:text-5xl md:text-6xl">
          A little voice note
        </h2>
      </motion.div>

      <p className="mt-3 max-w-md px-2 text-center text-xs text-white/70 sm:text-sm">
        press play.
      </p>

      {/* PLAYER */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative mt-8 w-full max-w-xl sm:mt-12"
      >
        <div className="glass-lavender relative rounded-[1.5rem] p-4 shadow-2xl sm:rounded-[2rem] sm:p-6">

          <div className="mt-5 flex items-center gap-2 rounded-full bg-white/10 p-2 pr-3 backdrop-blur sm:mt-6 sm:gap-4 sm:pr-4">
            <button
              onClick={togglePlay}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-lg"
            >
              {progress >= 100 ? (
                <RotateCcw className="h-4 w-4" />
              ) : playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 fill-current" />
              )}
            </button>

            <div className="flex flex-1 items-center gap-[2px] py-2">
              {baseHeights.map((h, i) => {
                const pct = (i / baseHeights.length) * 100;
                const active = pct < progress;
                return (
                  <div
                    key={i}
                    className={`flex-1 rounded-full ${active ? "bg-white" : "bg-white/20"}`}
                    style={{ height: `${h}px` }}
                  />
                );
              })}
            </div>

            <span className="text-xs text-white">
              {mm}:{String(ss).padStart(2, "0")} / {totalMM}:{String(totalSS).padStart(2, "0")}
            </span>
          </div>

          {progress >= 100 && (
            <button onClick={restart} className="mt-4 w-full text-white">
              play again
            </button>
          )}
        </div>
      </motion.div>

      {/* 🎁 PHOTO SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 w-full max-w-md"
      >
        <div className="overflow-hidden rounded-3xl bg-white/10 p-2 shadow-xl backdrop-blur">
          
          {/* 👉 CHANGE IMAGE HERE */}
          <img
            src="/publics/birthday-photo.jpg"
            alt="Birthday memory"
            className="h-full w-full rounded-2xl object-cover"
          />

          <p className="mt-3 px-2 text-center text-sm text-white/80">
            a little memory for you 🤍
          </p>
        </div>
      </motion.div>

    </div>
  );
}