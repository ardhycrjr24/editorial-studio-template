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

export const metadata: Metadata = {
  title: `${site.name}: ${site.tagline}`,
  description: site.hero.intro,
  keywords: ["template landing page", "studio perangkat lunak", "Next.js", "Tailwind CSS", "dark"],
};

export const viewport: Viewport = {
  themeColor: "#0c0e0d",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={reddit.variable}>
      <body>{children}</body>
    </html>
  );
}