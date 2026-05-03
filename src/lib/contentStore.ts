// Content overrides — lets the user edit letter/traits/friends/highlights/wishes
// from the in-app /editor page. Saved to localStorage, merged with defaults
// from content.ts. Both the live site and the PDF book read through here.
import { useEffect, useState } from "react";
import {
  LETTER as DEFAULT_LETTER,
  TRAITS as DEFAULT_TRAITS,
  FRIENDS as DEFAULT_FRIENDS,
  HIGHLIGHTS as DEFAULT_HIGHLIGHTS,
  SEED_WISHES as DEFAULT_SEED_WISHES,
  SEED_SONGS,
  GALLERY,
  type Friend,
  type SeedSong,
} from "./content";

export const STORAGE_KEY = "angela-content-overrides";
export const CHANGE_EVENT = "content-overrides-changed";

export type ContentShape = {
  LETTER: typeof DEFAULT_LETTER;
  TRAITS: typeof DEFAULT_TRAITS;
  FRIENDS: Friend[];
  HIGHLIGHTS: typeof DEFAULT_HIGHLIGHTS;
  SEED_WISHES: string[];
  SEED_SONGS: SeedSong[];
  GALLERY: typeof GALLERY;
};

export type ContentOverrides = Partial<
  Pick<ContentShape, "LETTER" | "TRAITS" | "FRIENDS" | "HIGHLIGHTS" | "SEED_WISHES">
>;

export function loadOverrides(): ContentOverrides {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function saveOverrides(o: ContentOverrides) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(o));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function clearOverrides() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function getContent(): ContentShape {
  const o = loadOverrides();
  return {
    LETTER: o.LETTER ?? DEFAULT_LETTER,
    TRAITS: o.TRAITS ?? DEFAULT_TRAITS,
    FRIENDS: o.FRIENDS ?? DEFAULT_FRIENDS,
    HIGHLIGHTS: o.HIGHLIGHTS ?? DEFAULT_HIGHLIGHTS,
    SEED_WISHES: o.SEED_WISHES ?? DEFAULT_SEED_WISHES,
    SEED_SONGS,
    GALLERY,
  };
}

export function useContent(): ContentShape {
  const [c, setC] = useState<ContentShape>(() => getContent());
  useEffect(() => {
    const handler = () => setC(getContent());
    window.addEventListener(CHANGE_EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(CHANGE_EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);
  return c;
}
