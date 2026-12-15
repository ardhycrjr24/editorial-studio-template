<p align="center">
  <img src="docs/banner.png" alt="Template landing page studio" width="100%" />
</p>

<p align="center">
  <a href="#cepat-mulai"><b>Cepat mulai</b></a> ·
  <a href="#kustomisasi"><b>Kustomisasi</b></a> ·
  <a href="#deploy"><b>Deploy</b></a> ·
  <a href="LICENSE"><b>Lisensi</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/build-lolos-23453b?style=flat-square&labelColor=2b2b2b" alt="build" />
  <img src="https://img.shields.io/badge/license-MIT-23453b?style=flat-square&labelColor=2b2b2b" alt="license" />
  <img src="https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=2b2b2b" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=2b2b2b" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white&labelColor=2b2b2b" alt="TypeScript" />
  <img src="https://img.shields.io/badge/static_export-aktif-9a4420?style=flat-square&labelColor=2b2b2b" alt="static export" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/responsif-390px_%E2%9C%93-23453b?style=flat-square&labelColor=2b2b2b" alt="responsif" />
  <img src="https://img.shields.io/badge/animasi-tanpa_library-9a4420?style=flat-square&labelColor=2b2b2b" alt="tanpa library animasi" />
  <img src="https://img.shields.io/badge/font-lokal-5f5749?style=flat-square&labelColor=2b2b2b" alt="font lokal" />
</p>

<p align="center"><sub>Template landing page studio perangkat lunak — isi kosong, siap diganti. Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript.</sub></p>

---

## Tampilan

![Tampilan desktop penuh](docs/preview-desktop.png)

<p align="center">
  <img src="docs/preview-mobile.png" alt="Tampilan mobile" width="300" />
</p>

## Cepat mulai

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Lalu ganti isi di satu tempat: `app/page.tsx`.

| Konstanta (atas `app/page.tsx`) | Isi |
|---|---|
| `BRAND` | Nama studio, dipakai di header, paragraf hero, footer, hak cipta |
| `KONTAK` | URL tombol "Hubungi kami" dan CTA penutup (mis. `https://domainanda.id/kontak` atau `mailto:`) |
| `SITUS` | URL tautan proyek dan tautan "situs utama" di footer |
| `layanan`, `proses`, `karya`, `proyekBerjalan`, `faq`, `strip` | Semua teks section |

Lalu ganti `title` dan `description` di `app/layout.tsx`.

## Fitur

- **Statis penuh** — `output: "export"`, hasil build di `out/`; tanpa server, database, API, atau environment variable.
- **Animasi tanpa library** — `components/Reveal.tsx`: `IntersectionObserver` + CSS transition; menghormati `prefers-reduced-motion`.
- **Font lokal** — Hedvig Letters Serif + Reddit Sans, di-host sendiri dari `app/fonts/`; nol permintaan ke Google Fonts.
- **Token terpusat** — warna, font, dan radius di blok `@theme` pada `app/globals.css`.
- **Kontras terukur** — teks utama 15,9:1, teks sekunder 6,2:1, aksen 5,6:1 (semua ≥ WCAG AA).
- **JavaScript klien minimal** — hanya komponen Reveal yang `"use client"`.
- **Responsif** — diuji 1440×900 dan 390×844 tanpa overflow horizontal.

## Isi halaman

| Bagian | Isi |
|---|---|
| Header | Merek + navigasi + tombol **Hubungi kami**, sticky dengan latar blur |
| Hero | Headline serif, ringkasan studio, 2 CTA, 3 data singkat, panel **PROYEK BERJALAN** |
| Strip layanan | Marquee pelan, berhenti saat hover, diam saat `prefers-reduced-motion` |
| 01 — Layanan | Tiga kartu layanan dengan chip teknologi |
| 02 — Proses | Empat langkah bernomor |
| 03 — Karya | Tiga kartu proyek (placeholder) |
| 04 — Tanya | Empat FAQ dengan `<details>` native, tanpa JavaScript |
| CTA penutup | Kartu gelap ajakan menghubungi |
| Footer | Merek, navigasi, tautan situs, hak cipta |

## Kustomisasi

```bash
pnpm build        # hasil statis di out/
pnpm typecheck    # tsc --noEmit
npx serve out     # pratinjau hasil build
```

- **Warna** — token `@theme` di `app/globals.css`: `paper`, `card`, `ink`, `ash`, `line`, `clay`, `pine`, `sand`.
- **Font** — ganti file di `app/fonts/`, sesuaikan `localFont` di `app/layout.tsx`.
- **Banner README** — sunting `docs/banner.html`, buka lewat server statis, ambil screenshot 1280×520.
- **Contoh project** — tiga entri di `karya` dan `proyekBerjalan` adalah placeholder; ganti dengan proyek Anda atau hapus section-nya.

## Struktur

```
app/
  layout.tsx        metadata, font lokal, <html lang="id">
  page.tsx          seluruh section; konfigurasi & daftar teks di bagian atas
  globals.css       token @theme, grain, reveal, marquee, FAQ
  not-found.tsx     404
  fonts/            woff2 + lisensi OFL
components/
  Reveal.tsx        animasi masuk saat elemen terlihat
docs/
  banner.png · banner.html
  preview-hero.png · preview-desktop.png · preview-mobile.png
```

## Deploy

Build menghasilkan folder `out/` yang bisa diunggah ke host statis mana pun (Cloudflare Pages, Netlify, GitHub Pages). Tidak ada environment variable.

## Lisensi & kredit

- Kode: MIT — lihat [LICENSE](LICENSE).
- Font: Hedvig Letters Serif dan Reddit Sans, SIL Open Font License (file lisensi ada di `app/fonts/`).
