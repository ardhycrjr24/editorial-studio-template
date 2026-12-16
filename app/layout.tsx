import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/site.config";

const reddit = localFont({
  src: "./fonts/reddit-sans-latin-wght-normal.woff2",
  variable: "--font-reddit",
  display: "swap",
  weight: "200 900",
});

const hedvig = localFont({
  src: "./fonts/hedvig-letters-serif-latin-400-normal.woff2",
  variable: "--font-hedvig",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: `${site.name}: ${site.tagline}`,
  description: site.hero.intro,
  keywords: ["template landing page", "studio perangkat lunak", "Next.js", "Tailwind CSS", "editorial"],
};

export const viewport: Viewport = {
  themeColor: "#f0eee9",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${reddit.variable} ${hedvig.variable}`}>
      <body>{children}</body>
    </html>
  );
}