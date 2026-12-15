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
  <img src="https://img.shields.io/badge/license-MIT-23453b?style=flat-square&labelColor=2b2b2b" alt="license" />
  <img src="https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=2b2b2b" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=2b2b2b" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white&labelColor=2b2b2b" alt="TypeScript" />
  <img src="https://img.shields.io/badge/static_export-aktif-9a4420?style=flat-square&labelColor=2b2b2b" alt="static export" />
</p>

<p align="center"><sub>Template landing page studio perangkat lunak, isi kosong dan siap diganti.</sub></p>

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
| `BRAND` | Nama studio, dipakai di header, paragraf hero, footer |
| `EMAIL` | Alamat email yang tampil di blok ajakan |
| `KONTAK` | Tautan tombol, default `mailto:` dari `EMAIL` |
| `SITUS` | Tautan tiap baris proyek |
| `dikerjakan`, `layanan`, `proses`, `karya` | Semua teks section |

Setelah itu ganti `title` dan `description` di `app/layout.tsx`.

## Fitur

- **Statis penuh**: `output: "export"`, hasil build di `out/`; tanpa server, database, API, atau environment variable.
- **Tanpa JavaScript klien**: tidak ada komponen `"use client"`; semua interaksi memakai CSS dan elemen native.
- **Font lokal**: Hedvig Letters Serif dan Reddit Sans di-host sendiri dari `app/fonts/`; nol permintaan ke Google Fonts.
- **Token terpusat**: warna dan font di blok `@theme` pada `app/globals.css`.
- **Kontras terukur**: teks utama 15,4:1, teks sekunder 5,6:1, aksen 5,2:1, semuanya di atas WCAG AA.
- **Fokus keyboard terlihat**: outline 2px aksen dengan offset 3px pada semua elemen interaktif.
- **Tap target**: tombol 45 sampai 47 px, di atas batas 44 px.
- **Responsif**: diuji pada 1440×900 dan 390×844 tanpa overflow horizontal.

## Arah desain

Baca [DESIGN.md](DESIGN.md). Ringkasnya: kertas off-white (mendekati Cloud Dancer, Pantone 2026), tinta kebiruan, teal sebagai warna aksi (Transformative Teal, WGSN 2026), dan satu sorotan amber di judul. Serif untuk judul, sans humanis untuk teks, tanpa gradien, tanpa ikon dekoratif, tanpa animasi.
Dials: **ENERGY 2 / RHYTHM 3 / MOTION 1**.

## Isi halaman

| Bagian | Isi |
|---|---|
| Header | Merek, navigasi, tombol **Hubungi kami**, garis bawah 1px |
| Hero | Judul serif besar, ringkasan studio, dua aksi, daftar **Status proyek** |
| Yang kami kerjakan | Tiga layanan; judul di kolom kiri, isi di kolom kanan |
| Cara kerja | Empat langkah sebaris, masing-masing dengan garis atas |
| Yang sudah dikerjakan | Tiga baris proyek lebar: nomor, deskripsi, meta di kanan |
| Ajakan | Blok tinta penuh dengan satu tombol dan alamat email |
| Footer | Merek, navigasi, tahun |

## Kustomisasi

```bash
pnpm build        # hasil statis di out/
pnpm typecheck    # tsc --noEmit
npx serve out     # pratinjau hasil build
```

- **Warna**: token `@theme` di `app/globals.css`, yaitu `paper`, `ink`, `accent`, `muted`, `line`, `card`.
- **Font**: ganti file di `app/fonts/`, sesuaikan `localFont` di `app/layout.tsx`.
- **Banner README**: sunting `docs/banner.html`, buka lewat server statis, ambil screenshot 1280×520.
- **Contoh proyek**: entri di `dikerjakan` dan `karya` adalah placeholder. Ganti dengan proyek Anda, atau hapus section-nya.

## Struktur

```
app/
  layout.tsx        metadata, font lokal, <html lang="id">
  page.tsx          seluruh section; konstanta dan daftar teks di bagian atas
  globals.css       token @theme, tipografi dasar, fokus keyboard
  not-found.tsx     404
  fonts/            woff2 dan lisensi OFL
docs/
  banner.png · banner.html
  preview-hero.png · preview-desktop.png · preview-mobile.png
DESIGN.md           arah desain: palet, tipografi, dials, larangan
```

## Deploy

Build menghasilkan folder `out/` yang bisa diunggah ke host statis mana pun (Cloudflare Pages, Netlify, GitHub Pages). Tidak ada environment variable.

## Lisensi dan kredit

- Kode: MIT, lihat [LICENSE](LICENSE).
- Font: Hedvig Letters Serif dan Reddit Sans, SIL Open Font License (file lisensi ada di `app/fonts/`).