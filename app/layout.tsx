import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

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
  title: "Anak Terubuk Dev — Studio perangkat lunak independen",
  description:
    "Studio perangkat lunak independen. Aplikasi web, otomasi, dan alat internal yang benar-benar dipakai.",
  keywords: [
    "Anak Terubuk Dev",
    "studio perangkat lunak",
    "jasa pembuatan aplikasi",
    "Laravel",
    "Next.js",
    "otomasi",
  ],
};

export const viewport: Viewport = {
  themeColor: "#f3eee4",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${reddit.variable} ${hedvig.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
