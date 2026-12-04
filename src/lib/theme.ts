"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";
const KEY = "etqan_theme";
const EVENT = "etqan:theme";

/** Site-wide colour scheme. Dark by default; the choice is saved and applied before first paint (see layout). */
export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem(KEY, t); } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVENT));
}

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "dark");
}
