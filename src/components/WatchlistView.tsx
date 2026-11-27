"use client";

import { catalog } from "@/lib/movies";
import { useWatchlist } from "./WatchlistProvider";
import MovieGrid from "./MovieGrid";
import EmptyState from "./EmptyState";

interface WatchlistViewProps { title?: string }
export default function WatchlistView({ title = "Your saved films" }: WatchlistViewProps) {
  const { ids, ready } = useWatchlist();
  if (!ready) return <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" aria-label="Loading watchlist">{Array.from({length:6}, (_,i) => <div key={i} className="aspect-[2/3] animate-pulse rounded-lg bg-[#242424] motion-reduce:animate-none" />)}</div>;
  const saved = ids.map((id) => catalog.find((item) => item.id === id)).filter((item): item is NonNullable<typeof item> => Boolean(item));
  return saved.length > 0 ? <><p className="mb-6 text-sm text-[#a9a9a9]">{saved.length} {saved.length === 1 ? "title" : "titles"} saved. Use the bookmark on a poster to remove it.</p><MovieGrid movies={saved} /></> : <EmptyState title={title} description="Nothing saved yet. Explore the collection and bookmark the films you want to see next." actionHref="/movies" actionLabel="Explore movies" />;
}
