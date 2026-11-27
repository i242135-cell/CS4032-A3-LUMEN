import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import DetailPage from "@/components/DetailPage";
import { shows } from "@/lib/movies";

interface PageProps { params: Promise<{ id: string }> }
export function generateStaticParams() { return shows.map((show) => ({ id: show.id })); }
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const show = shows.find((item) => item.id === id);
  return show ? { title: show.title, description: show.overview } : { title: "Series not found", description: "This series is not in the LUMEN collection." };
}
async function TVContent({ params }: PageProps) {
  const { id } = await params;
  const show = shows.find((item) => item.id === id);
  if (!show) notFound();
  return <DetailPage item={show} />;
}
export default function TVDetailPage({ params }: PageProps) {
  return <Suspense fallback={<main className="w-full px-5 py-24 text-sm text-[#a9a9a9]">Loading series details…</main>}><TVContent params={params} /></Suspense>;
}
