# Anak Terubuk Dev — Landing Page

Landing page studio untuk **Anak Terubuk Dev**, dibangun dari nol: Next.js 16 (App Router, static export), React 19, Tailwind CSS 4, dan TypeScript. Tanpa template pihak ketiga, tanpa library animasi — semua komponen, copy, palet, dan gerakannya ditulis sendiri.

![Tampilan desktop](docs/preview-hero.png)

<p align="center">
  <img src="docs/preview-mobile.png" alt="Tampilan mobile" width="300" />
</p>

## Isi halaman

| Bagian | Isi |
|---|---|
| Header | Merek + navigasi + tombol "Hubungi kami", sticky dengan latar blur |
| Hero | Headline serif, ringkasan studio, 2 CTA, 3 data singkat, panel "PROYEK BERJALAN" |
| Strip layanan | Marquee horizontal pelan (berhenti saat hover, diam saat reduced-motion) |
| 01 — Layanan | Tiga kartu: Aplikasi web · Otomasi & integrasi · Alat internal & eksperimen AI |
| 02 — Proses | Empat langkah: Dengar, Rencana, Bangun, Serah |
| 03 — Karya | Tiga kartu proyek: Macmo, NexusRouter, SIMA Mini CBT |
| 04 — Tanya | Empat FAQ dengan `<details>` native (tanpa JavaScript) |
| CTA penutup | Kartu gelap "Ceritakan masalahnya. Kami balas dengan pertanyaan." |
| Footer | Merek, navigasi, tautan ke anakterubuk.tech, hak cipta |

## Fitur

- **Statis penuh** — `output: "export"`, tidak butuh server runtime, tidak ada database, tidak ada API. Hasil build ada di `out/`.
- **Animasi tanpa library** — `components/Reveal.tsx`: `IntersectionObserver` + CSS transition, menghormati `prefers-reduced-motion`.
- **Font lokal** — Hedvig Letters Serif (display) dan Reddit Sans (teks), di-host sendiri dari `app/fonts/`; tidak ada permintaan ke Google Fonts.
- **Palet di satu tempat** — semua token warna, font, dan radius ada di `@theme` dalam `app/globals.css`.
- **Aksesibilitas** — skip link tidak diperlukan karena struktur heading berurutan; kontras teks utama 15,9:1, teks sekunder 6,2:1, aksen 5,6:1 (semua ≥ AA); navigasi keyboard penuh; FAQ memakai elemen native.
- **Tanpa JavaScript klien kecuali Reveal** — tidak ada hydration berat.

## Menjalankan

Butuh Node 20.9+ dan pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # hasil statis di out/
pnpm typecheck    # tsc --noEmit
```

Pratinjau hasil build statis:

```bash
npx serve out     # atau: python3 -m http.server 8000 --directory out
```

## Struktur

```
app/
  layout.tsx        metadata, font lokal, <html lang="id">
  page.tsx          seluruh section halaman (satu file, data di atas)
  globals.css       token @theme, grain, reveal, marquee, FAQ
  not-found.tsx     404
  fonts/            woff2 + lisensi OFL
components/
  Reveal.tsx        animasi masuk saat elemen terlihat
docs/
  preview-hero.png · preview-desktop.png · preview-mobile.png
```

## Mengubah isi

- **Teks & daftar** — array `layanan`, `proses`, `karya`, `faq`, `strip` di bagian atas `app/page.tsx`.
- **Warna** — token di `@theme` (`app/globals.css`): `paper`, `card`, `ink`, `ash`, `line`, `clay`, `pine`, `sand`.
- **Kontak** — tautan CTA mengarah ke `https://anakterubuk.tech/contact`.
- **Font** — ganti file di `app/fonts/`, sesuaikan `localFont` di `app/layout.tsx`.

## Deploy

Build menghasilkan folder `out/` yang bisa diunggah ke host statis mana pun (Cloudflare Pages, Netlify, GitHub Pages). Tidak ada environment variable.

## Lisensi & kredit

- Kode: MIT — lihat [LICENSE](LICENSE).
- Font: Hedvig Letters Serif dan Reddit Sans, SIL Open Font License (file lisensi ada di `app/fonts/`).

Konten di halaman ini ditulis untuk Anak Terubuk Dev. Tidak ada aset, kode, atau copy dari template pihak ketiga.
