<p align="center">
  <img src="docs/banner.png" alt="Anak Terubuk Dev — landing page" width="100%" />
</p>

<p align="center">
  <a href="https://anakterubuk.tech"><b>Website</b></a> ·
  <a href="https://anakterubuk.tech/contact"><b>Kontak</b></a> ·
  <a href="https://github.com/ardhycrjr24"><b>GitHub</b></a> ·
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
  <img src="https://img.shields.io/badge/website-anakterubuk.tech-23453b?style=flat-square" alt="website" />
  <img src="https://img.shields.io/badge/kontak-halaman_kontak-9a4420?style=flat-square" alt="kontak" />
  <img src="https://img.shields.io/badge/responsif-390px_%E2%9C%93-23453b?style=flat-square&labelColor=2b2b2b" alt="responsif" />
</p>

<p align="center"><sub>Dibangun dari nol — bukan turunan template. Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript.</sub></p>

---

## Tampilan

![Tampilan desktop penuh](docs/preview-desktop.png)

<p align="center">
  <img src="docs/preview-mobile.png" alt="Tampilan mobile" width="320" />
</p>

## Isi halaman

| Bagian | Isi |
|---|---|
| Header | Merek + navigasi + tombol **Hubungi kami**, sticky dengan latar blur |
| Hero | Headline serif, ringkasan studio, 2 CTA, 3 data singkat, panel **PROYEK BERJALAN** |
| Strip layanan | Marquee pelan, berhenti saat hover, diam saat `prefers-reduced-motion` |
| 01 — Layanan | Aplikasi web · Otomasi & integrasi · Alat internal & eksperimen AI |
| 02 — Proses | Empat langkah: Dengar, Rencana, Bangun, Serah |
| 03 — Karya | Macmo · NexusRouter · SIMA Mini CBT |
| 04 — Tanya | Empat FAQ dengan `<details>` native (tanpa JavaScript) |
| CTA penutup | Kartu gelap *"Ceritakan masalahnya. Kami balas dengan pertanyaan."* |
| Footer | Merek, navigasi, tautan ke anakterubuk.tech, hak cipta |

## Fitur

- **Statis penuh** — `output: "export"`, hasil build di `out/`; tidak ada server, database, API, atau environment variable.
- **Animasi tanpa library** — `components/Reveal.tsx`: `IntersectionObserver` + CSS transition; menghormati `prefers-reduced-motion`.
- **Font lokal** — Hedvig Letters Serif + Reddit Sans di-host sendiri dari `app/fonts/`; nol permintaan ke Google Fonts.
- **Token terpusat** — warna, font, dan radius ada di blok `@theme` di `app/globals.css`.
- **Kontras terukur** — teks utama 15,9:1, teks sekunder 6,2:1, aksen 5,6:1 (semua ≥ WCAG AA).
- **JavaScript klien minimal** — hanya komponen Reveal yang `"use client"`.

## Menjalankan

Butuh Node 20.9+ dan pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # hasil statis di out/
pnpm typecheck    # tsc --noEmit
```

Pratinjau hasil build:

```bash
npx serve out     # atau: python3 -m http.server 8000 --directory out
```

## Struktur

```
app/
  layout.tsx        metadata, font lokal, <html lang="id">
  page.tsx          seluruh section; data (layanan, proses, karya, faq) di bagian atas
  globals.css       token @theme, grain, reveal, marquee, FAQ
  not-found.tsx     404
  fonts/            woff2 + lisensi OFL
components/
  Reveal.tsx        animasi masuk saat elemen terlihat
docs/
  banner.png · banner.html
  preview-hero.png · preview-desktop.png · preview-mobile.png
```

## Mengubah isi

- **Teks & daftar** — array `layanan`, `proses`, `karya`, `faq`, `strip` di bagian atas `app/page.tsx`.
- **Warna** — token `@theme` di `app/globals.css`: `paper`, `card`, `ink`, `ash`, `line`, `clay`, `pine`, `sand`.
- **Kontak** — tautan CTA mengarah ke `https://anakterubuk.tech/contact`.
- **Font** — ganti file di `app/fonts/`, sesuaikan `localFont` di `app/layout.tsx`.
- **Banner README** — sunting `docs/banner.html`, buka lewat server statis, ambil screenshot 1280×320.

## Deploy

Build menghasilkan folder `out/` yang bisa diunggah ke host statis mana pun (Cloudflare Pages, Netlify, GitHub Pages). Tidak ada environment variable.

## Lisensi & kredit

- Kode: MIT — lihat [LICENSE](LICENSE).
- Font: Hedvig Letters Serif dan Reddit Sans, SIL Open Font License (file lisensi ada di `app/fonts/`).

Konten di halaman ini ditulis untuk Anak Terubuk Dev. Tidak ada aset, kode, atau copy dari template pihak ketiga.
