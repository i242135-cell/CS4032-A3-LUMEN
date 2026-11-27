import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import DetailPage from "@/components/DetailPage";
import { movies } from "@/lib/movies";

interface PageProps { params: Promise<{ id: string }> }
export function generateStaticParams() { return movies.map((movie) => ({ id: movie.id })); }
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const movie = movies.find((item) => item.id === id);
  return movie ? { title: movie.title, description: movie.overview } : { title: "Movie not found", description: "This film is not in the LUMEN collection." };
}
async function MovieContent({ params }: PageProps) {
  const { id } = await params;
  const movie = movies.find((item) => item.id === id);
  if (!movie) notFound();
  return <DetailPage item={movie} />;
}
export default function MovieDetailPage({ params }: PageProps) {
  return <Suspense fallback={<main className="w-full px-5 py-24 text-sm text-[#a9a9a9]">Loading film details…</main>}><MovieContent params={params} /></Suspense>;
}
