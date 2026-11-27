"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";

interface WatchlistContextValue {
  ids: string[];
  ready: boolean;
  toggle: (id: string) => void;
}

const WatchlistContext = createContext<WatchlistContextValue | null>(null);
const changeEvent = "lumen-watchlist-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

function getSnapshot() {
  return localStorage.getItem("lumen-watchlist") ?? localStorage.getItem("frame-watchlist") ?? "[]";
}

function getServerSnapshot() {
  return null;
}

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ids = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(stored ?? "[]");
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
    } catch { return []; }
  }, [stored]);
  const ready = stored !== null;

  const toggle = (id: string) => {
    const next = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
    localStorage.setItem("lumen-watchlist", JSON.stringify(next));
    window.dispatchEvent(new Event(changeEvent));
  };

  return <WatchlistContext.Provider value={{ ids, ready, toggle }}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) throw new Error("useWatchlist must be used within WatchlistProvider");
  return context;
}
