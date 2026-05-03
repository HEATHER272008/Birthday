// IndexedDB-backed store for the user's voice memo + accompanying photo.
const DB_NAME = "angela-voice";
const STORE = "items";
const KEY = "main";
const DB_VERSION = 1;

export type VoiceEntry = {
  id: string;
  audio?: Blob;
  audioName?: string;
  photo?: Blob;
  photoName?: string;
  updatedAt: number;
};

let dbPromise: Promise<IDBDatabase> | null = null;
function openDB(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined")
    return Promise.reject(new Error("no idb"));
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE))
        db.createObjectStore(STORE, { keyPath: "id" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

export async function getVoice(): Promise<VoiceEntry | null> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly");
      const req = tx.objectStore(STORE).get(KEY);
      req.onsuccess = () => resolve((req.result as VoiceEntry) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function saveVoicePatch(
  patch: Partial<Omit<VoiceEntry, "id" | "updatedAt">>,
): Promise<void> {
  const db = await openDB();
  const existing = (await getVoice()) ?? { id: KEY, updatedAt: 0 };
  const next: VoiceEntry = { ...existing, ...patch, id: KEY, updatedAt: Date.now() };
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(next);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function clearVoiceField(field: "audio" | "photo"): Promise<void> {
  const db = await openDB();
  const existing = await getVoice();
  if (!existing) return;
  const next = { ...existing };
  if (field === "audio") {
    delete next.audio;
    delete next.audioName;
  } else {
    delete next.photo;
    delete next.photoName;
  }
  next.updatedAt = Date.now();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(next);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
