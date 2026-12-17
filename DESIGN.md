# DESIGN.md: Editorial Studio Template

Template landing page studio, gaya **terminal press**: latar gelap, tipe sans rapat, garis rambut, satu aksen vermilion.
Dibaca bersama `antislop` (filter) sebelum mengubah UI.

## Alasan gaya gelap

Studio perangkat lunak menjual pekerjaan yang dibaca di editor dan terminal sepanjang hari.
Latar gelap menyamakan halaman dengan tempat kerja pembacanya, dan membuat satu aksen panas bekerja sebagai penanda, bukan hiasan.
Bukan mode gelap "karena keren": seluruh pasangan kontras diukur, dan tidak ada gradien, glow, atau kaca.

## Palet

| Token primitif | Nilai | Peran semantik |
|---|---|---|
| `ink-950` | `#0C0E0D` | `canvas` |
| `ink-900` | `#141816` | `surface` |
| `bone` | `#EDEAE2` | `text` |
| `moss` | `#A0A79F` | `text-muted` |
| `vermilion` | `#FF5A1F` | `accent` |
| `ink-950` (ulang) | `#0C0E0D` | `on-accent` |
| `hairline` | `#2A302C` | `separator` |

Kontras terukur dari hasil render: teks 16,11:1, sekunder 7,86:1, teks di atas aksen 6,21:1, aksen di atas kanvas 6,21:1. Semua lolos WCAG AA, termasuk untuk teks kecil.

Aturan: hanya token semantik yang boleh muncul di `page.tsx`. Primitif hanya dipakai di blok `@theme`.

## Tipografi

- **Satu keluarga huruf:** Reddit Sans (lokal, OFL). Tidak ada serif; kontras gaya datang dari ukuran dan kerapatan, bukan dari pasangan huruf.
- **Monospace hanya untuk data:** label bagian (`01 / Layanan`), status proyek, nama teknologi, meta karya, footer. Alasannya: itu memang data, bukan judul. Monospace tidak dipakai untuk paragraf atau tombol.
- Skala: h1 `clamp(2.5rem, 7.2vw, 5.4rem)` dengan `tracking-[-0.04em]`, h2 `clamp(1.6rem, 3.2vw, 2.4rem)`, body 1.0625rem/1.6.
- Lebar baca dijaga lewat `max-w-[34rem]` sampai `max-w-[42rem]` (sekitar 60-65 karakter).
- `text-wrap: balance` untuk judul, `pretty` untuk paragraf.

## Tata letak

- Header menempel, satu baris: merek, navigasi, satu tombol bergaris aksen.
- Hero: baris meta monospace (tagline dan domain), lalu headline besar, lalu grid dua kolom: salinan dan aksi di kiri, objek 3D di kanan. Daftar status proyek selebar halaman di bawah grid.
- Setiap bagian dibuka label monospace bernomor (`01 / Layanan`), judul, lalu isi. Pemisah antar bagian selalu garis 1px.
- Layanan berbentuk tabel tiga kolom (nomor, nama, keterangan). Proses empat kolom dengan garis atas 2px aksen. Karya berupa baris selebar halaman dengan panah saat hover.
- Penutup: blok `surface` dengan garis atas 2px aksen, satu tombol isi dan email besar.
- Tidak ada kartu, bayangan, atau sudut membulat. Radius 0 di seluruh halaman.

## Gerak

Satu-satunya animasi adalah objek 3D di hero: ikosahedron kawat vermilion dan dua cincin tipis, berputar 0,22 rad/detik.

- Berhenti total saat keluar layar (`IntersectionObserver`) dan saat tab tidak aktif; satu-satunya tempat loop diizinkan.
- `prefers-reduced-motion: reduce`: satu frame diam, tanpa loop.
- Ukuran CSS dari stylesheet, drawing buffer dari `setSize()`. Jangan pernah membiarkan ukuran buffer menjadi ukuran layout: itu melebarkan grid di layar sempit.
- Warna objek dibaca dari token CSS (`--color-accent`, `--color-separator`), bukan hex di komponen.
- Selain itu hanya transisi warna 150ms pada hover dan fokus. Tidak ada animasi masuk, parallax, atau marquee.

## Sentuhan

- `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`.
- Semua tautan, tombol, dan ringkasan FAQ minimal 44px saat lebar ≤640px (diukur: 17 elemen, nol di bawah 44px).
- Fokus keyboard: outline 2px aksen, offset 3px.

## Aturan komposisi

1. Satu aksi terisi per layar: hanya CTA hero dan CTA penutup yang berisi warna. Tombol lain bergaris.
2. Aksen hanya untuk: kata kunci headline, tombol isi, garis atas bagian proses dan penutup, tanda plus FAQ, dan seleksi teks. Label dan status memakai `text-muted`.
3. Angka hanya dari isi nyata. Placeholder ditandai `TODO` di `site.config.ts`.
4. Tidak ada ikon dekoratif. Satu-satunya simbol adalah `↗` pada baris karya, dan itu menandakan tautan keluar.

## Larangan untuk template ini

- Gradien, glow, kaca/blur, dan bayangan berwarna.
- Kartu berbayang, sudut membulat, atau elemen berbentuk pil.
- Terminal palsu dengan tiga titik, atau teks kode hiasan di halaman.
- Label kapital ber-tracking lebar untuk teks yang bukan data.
- FAQ generik tanpa kaitan dengan pekerjaan studio.
- Klaim angka tanpa sumber.