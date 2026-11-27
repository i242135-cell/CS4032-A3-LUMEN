import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WatchlistProvider } from "@/components/WatchlistProvider";

export const metadata: Metadata = {
  title: { default: "LUMEN — Watch something great", template: "%s | LUMEN" },
  description: "An editorial movie discovery journal. Find your next film, explore thoughtful picks and save a watchlist.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><WatchlistProvider><Navbar /><div className="min-h-screen">{children}</div><Footer /></WatchlistProvider></body></html>;
}
