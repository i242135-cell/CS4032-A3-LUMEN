import type { Metadata } from "next";
import Hero from "@/components/Hero";
import HorizontalRail from "@/components/HorizontalRail";
import MovieCard from "@/components/MovieCard";
import { movies } from "@/lib/movies";

export const metadata: Metadata = { title: "LUMEN — Discover", description: "Explore a curated collection of remarkable films, trending picks and personal discoveries." };

export default function HomePage() {
  const featured = movies.find((movie) => movie.featured)!;
  const pick = (ids: string[]) => ids.flatMap((id) => movies.filter((movie) => movie.id === id));
  const rows = [
    { title: "Trending now", linkLabel: "View all", movies: pick(["spider-verse","dune-part-two","barbie","everything-everywhere","the-batman","poor-things","interstellar","oppenheimer","parasite"]) },
    { title: "Worth your time", linkLabel: "Explore movies", movies: pick(["past-lives","the-grand-budapest-hotel","arrival","whiplash","the-holdovers","aftersun","the-menu","lady-bird","perfect-days"]) },
    { title: "Her stories", linkLabel: "Browse films", movies: pick(["barbie","little-women","poor-things","lady-bird","past-lives","everything-everywhere","arrival","aftersun","the-menu"]) },
    { title: "Edge of your seat", linkLabel: "Browse films", movies: pick(["the-batman","parasite","whiplash","the-menu","dune-part-two","oppenheimer","spider-verse","arrival","interstellar"]) },
    { title: "A little escape", linkLabel: "Browse films", movies: pick(["the-grand-budapest-hotel","interstellar","barbie","little-women","perfect-days","the-holdovers","spider-verse","everything-everywhere","past-lives"]) },
  ];
  return <main><Hero movie={featured} /><div className="w-full px-5 sm:px-8 lg:px-12">
    {rows.map((row, rowIndex) => <div key={row.title} className={rowIndex === 0 ? "pt-14 sm:pt-16" : "pt-16 sm:pt-20"}><HorizontalRail title={row.title} href="/movies" linkLabel={row.linkLabel}>{row.movies.map((movie, index) => <div key={movie.id} className="w-[44vw] shrink-0 snap-start sm:w-[30vw] lg:w-[18vw] xl:w-[16vw] 2xl:w-[15vw]"><MovieCard movie={movie} priority={rowIndex === 0 && index < 6} /></div>)}</HorizontalRail></div>)}
  </div></main>;
}
