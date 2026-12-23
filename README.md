<p align="center">
  <img src="docs/banner.png" alt="Editorial Studio Template" width="100%" />
</p>

<p align="center">
  <a href="#cepat-mulai"><b>Cepat mulai</b></a> ·
  <a href="#isi-config"><b>Isi config</b></a> ·
  <a href="#kustomisasi"><b>Kustomisasi</b></a> ·
  <a href="#deploy"><b>Deploy</b></a> ·
  <a href="LICENSE"><b>Lisensi</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-AGPL-3.0-blueviolet?style=flat-square&labelColor=2b2b2b" alt="lisensi" />
  <img src="https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=2b2b2b" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=2b2b2b" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white&labelColor=2b2b2b" alt="TypeScript" />
  <img src="https://img.shields.io/badge/static_export-aktif-9a4420?style=flat-square&labelColor=2b2b2b" alt="static export" />
</p>

<p align="center"><sub><b>Editorial Studio Template</b> · landing page satu halaman bergaya editorial untuk studio, agensi kecil, atau konsultan independen. Semua isi diatur dari satu file config.</sub></p>

---

## Jenis template

| | |
|---|---|
| **Jenis** | Landing page studio satu halaman, gaya terminal press (gelap editorial) |
| **Cocok untuk** | Studio perangkat lunak, agensi desain kecil, konsultan independen, portofolio studio |
| **Tidak cocok untuk** | Toko online, dashboard, aplikasi multi-halaman, blog |
| **Isi section** | Header, hero dengan objek 3D + status proyek, layanan, proses, karya, tanya, ajakan, footer |
| **Dikendalikan dari** | `site.config.ts` (satu file, tanpa menyentuh komponen) |
| **Output** | Statis penuh (`out/`), tanpa server, database, atau environment variable |

## Tampilan

Hero dengan objek 3D (ikosahedron kawat + dua cincin):

![Hero dengan objek 3D](docs/preview-hero.png)

Tampilan desktop penuh:

![Tampilan desktop penuh](docs/preview-desktop.png)

<p align="center">
  <img src="docs/preview-mobile.png" alt="Tampilan mobile" width="300" />
</p>

## Cepat mulai

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Ubah `site.config.ts`, simpan, halaman langsung berubah. Selesai.

> **Lisensi:** template ini di bawah AGPL v3 — bebas untuk penggunaan pribadi; versi modifikasi yang di-deploy sebagai layanan wajib di-open-sourcekan (AGPL §13). Detail di [LICENSE](LICENSE).

```bash
pnpm build        # hasil statis di out/
pnpm typecheck    # tsc --noEmit
```

## Isi config

Semua teks, tautan, dan daftar ada di `site.config.ts`.

| Kunci | Isi |
|---|---|
| `name`, `tagline` | Nama studio dan satu baris keterangan; dipakai di header, footer, dan `<title>` |
| `email`, `url` | Alamat email (tombol memakai `mailto:`) dan URL situs |
| `nav[]` | Tautan navigasi; tiga pertama tampil di header, semuanya di footer |
| `hero` | `title`, `highlight` (kata yang disorot vermilion), `intro`, `primaryCta`, `secondaryCta` |
| `scene` | `enabled` (objek 3D hero) dan `caption` (keterangan di bawah objek) |
| `status` | Daftar proyek berjalan; `note` untuk keterangan kecil. Kosongkan `items` untuk menyembunyikan |
| `layanan` | `title`, `intro`, dan `items[]` berisi `t`, `d`, `alat` |
| `proses` | `title`, `intro`, `items[]` berisi `t` dan `d` |
| `karya` | `title`, `note`, `items[]` berisi `nama`, `d`, `meta`, `href` |
| `tanya` | `title`, `intro`, `items[]` berisi `q` dan `a` |
| `kontak` | `title` dan label tombol `cta` |

Setiap daftar yang dikosongkan otomatis tidak dirender, jadi template tetap rapi kalau belum ada karya atau FAQ.

## Fitur

- **Config-driven**: satu file untuk seluruh isi, komponen tidak perlu disentuh.
- **Statis penuh**: `output: "export"`, hasil build di `out/`; tanpa server, database, API, atau environment variable.
- **Hampir tanpa JavaScript klien**: satu-satunya komponen `"use client"` adalah objek 3D di hero (`components/HeroScene.tsx`, three.js ±500 KB). Matikan lewat `scene.enabled: false` dan halaman kembali nol JavaScript. FAQ memakai `<details>` native.
- **Objek 3D hemat**: ikosahedron kawat + dua cincin, tanpa postprocessing atau tekstur; berhenti saat keluar layar, tab tidak aktif, dan `prefers-reduced-motion` (satu frame diam). Warna dibaca dari token CSS.
- **Satu font lokal**: Reddit Sans di-host sendiri dari `app/fonts/`; nol permintaan ke Google Fonts. Monospace memakai stack sistem, hanya untuk label data.
- **Token dua tingkat**: primitif (`ink-950`, `ink-900`, `bone`, `moss`, `vermilion`, `hairline`) dan semantik (`canvas`, `surface`, `text`, `text-muted`, `accent`, `on-accent`, `separator`). Komponen hanya memakai yang semantik.
- **Kontras terukur di latar gelap**: teks 16,11:1, sekunder 7,86:1, aksen 6,21:1, teks di atas aksen 6,21:1. Semua di atas WCAG AA.
- **Aksesibilitas**: fokus keyboard 2px aksen, tap target minimal 44px di layar ≤640px, `lang="id"`, `text-wrap: balance` dan `pretty`.
- **Gaya**: terminal press, gelap, satu aksen vermilion; tanpa gradien, kaca, bayangan, atau sudut membulat.
- **Responsif**: diuji 1440×900 dan 390×844 tanpa overflow horizontal.

## Kustomisasi

- **Warna**: token di `app/globals.css` blok `@theme`. Ubah nilai primitif, peran semantik ikut berubah.
- **Font**: ganti file di `app/fonts/`, sesuaikan `localFont` di `app/layout.tsx`.
- **Banner README**: sunting `docs/banner.html`, buka lewat server statis, ambil screenshot 1280×520.
- **Arah desain**: baca [DESIGN.md](DESIGN.md) sebelum mengubah tata letak; di situ ada alasan tiap keputusan dan daftar larangan.

## Struktur

```
app/
  layout.tsx        metadata dari site.config, font lokal, <html lang="id">
  page.tsx          merender section dari config
  globals.css       token @theme, tipografi dasar, fokus, tap target
  not-found.tsx     404
  fonts/            woff2 dan lisensi OFL
components/
  HeroScene.tsx     objek 3D hero (three.js), satu-satunya komponen klien
site.config.ts      SEMUA isi halaman
docs/               banner + screenshot preview
DESIGN.md           arah desain: palet, tipografi, dials, larangan
```

## Deploy

Build menghasilkan folder `out/` yang bisa diunggah ke host statis mana pun (Cloudflare Pages, Netlify, GitHub Pages). Tidak ada environment variable.

## Lisensi dan kredit

- Template: **AGPL v3** — bebas dipakai untuk penggunaan pribadi; versi modifikasi yang di-deploy sebagai layanan wajib menyediakan source code lengkap (AGPL §13). Lihat [LICENSE](LICENSE).
- Font: Reddit Sans, SIL Open Font License (`app/fonts/RedditSans-OFL.txt`).