# DESIGN.md: Editorial Studio Template

Template landing page studio bergaya editorial. Dibaca bersama `antislop` (filter) sebelum mengubah UI.

## Identitas

Studio perangkat lunak kecil di Indonesia yang mengerjakan sistem untuk dipakai sehari-hari.
Referensi rasa: **buku manual teknis yang dicetak** (katalog, spesifikasi, indeks), bukan dashboard SaaS.
Tenang, padat informasi, tanpa dekorasi yang tidak menjelaskan apa pun.

## Penonton

Pemilik usaha kecil dan tim internal yang butuh aplikasi, otomatis, atau alat kerja.
Mereka membaca cepat dan tidak percaya klaim tanpa bukti.

## Palet (2 core + 2 aksen)

| Token | Nilai | Alasan |
|---|---|---|
| `paper` | `#F0EEE9` | Mendekati Cloud Dancer, Pantone Color of the Year 2026. Off-white hangat, bukan putih aplikasi |
| `ink` | `#10181A` | Hitam kebiruan tipis; 15,5:1 di atas paper |
| `teal` | `#0F5C63` | Transformative Teal, warna tahun versi WGSN dan Coloro. 6,6:1 di atas paper, aman untuk teks dan tombol |
| `amber` | `#E8A838` | Satu-satunya sorotan: penanda stabilo di judul. Teks di atasnya selalu tinta (8,6:1) |
| `muted` | `#56625F` | Teks sekunder; 5,5:1 di atas paper |
| `line` | `#D8D3C9` | Garis rambut, bukan teks |

Sumber arah: Pantone Color of the Year 2026 (Cloud Dancer) dan WGSN/Coloro 2026 (Transformative Teal).
Tidak ada gradien, glow, atau blob. Kedalaman datang dari garis rambut dan whitespace.

Dua tingkat token (mengikuti `better-colors`):

- **Primitif** (nama per hue): `paper`, `ink`, `teal`, `amber`, `muted`, `line`, `card`. Tidak dipakai di komponen.
- **Semantik** (nama per peran): `canvas`, `surface`, `text`, `text-muted`, `accent`, `on-accent`, `highlight`, `separator`, `inverse`, `on-inverse`. Hanya tingkat ini yang boleh muncul di `page.tsx`.

Kalau sebuah peran belum punya token, tambahkan token, jangan meminjam milik peran lain.

## Tipografi

- **Display:** Hedvig Letters Serif. Alasan: huruf berkait memberi rasa dokumen cetak, bukan produk digital generik.
- **Body:** Reddit Sans. Alasan: humanis, lebar huruf nyaman untuk paragraf panjang, dan bukan Inter/Geist.
- **Tanpa monospace.** Label teknis ditulis dengan sans kecil berhuruf kapital normal, tanpa tracking lebar.
- Skala: h1 `clamp(2.6rem, 6vw, 4.4rem)`, h2 `clamp(1.7rem, 3vw, 2.4rem)`, body 1.0625rem/1.65 (17px pada akar 16px), kecil 14px.
- Lebar baca paragraf dijaga sekitar 60 karakter lewat batas `max-w-[34rem]` sampai `max-w-[42rem]`.
- Judul memakai `text-wrap: balance`, paragraf `text-wrap: pretty`.

## Sentuhan

- `-webkit-tap-highlight-color: transparent` dan `touch-action: manipulation` di `body`.
- Semua tautan dan tombol minimal 44px saat lebar layar ≤640px, diukur di browser (21 elemen, tidak ada yang di bawah 44px).
- Fokus keyboard terlihat: outline 2px aksen, offset 3px.

## Tata letak

Struktur katalog cetak: **rail kiri 16rem** berisi merek, indeks bernomor (01 sampai 04), email, dan tahun; **kolom isi** mengambil sisa lebar. Rail menempel (`sticky`) setinggi viewport saat halaman digulir.

- Di bawah `lg`, rail berubah jadi header: merek, tombol Hubungi, lalu navigasi mendatar yang bisa digeser.
- Tiap bagian dimulai dengan nomor besar (01 sampai 04) di kolom sempit, judul di kolom tengah, isi di kolom lebar. Ini yang membedakan komposisi antar bagian.
- Bagian karya memakai baris selebar halaman; hover memberi latar `surface` dan judul menjadi aksen.
- Penutup memakai blok `inverse` penuh dengan label kecil "Kolofon", meniru halaman kolofon di buku cetak.
- Lebar isi tidak lagi dipusatkan `max-w` di tengah, tapi mengikuti grid rail + kolom, dengan batas baca di tiap paragraf.

## Dials

**ENERGY 2 / RHYTHM 3 / MOTION 1**

- ENERGY 2: menyapa dengan jelas lewat ukuran huruf, bukan warna atau gerak.
- RHYTHM 3: tiap bagian punya komposisi berbeda. Hero asimetris, layanan berbentuk tabel, proses sebaris, karya berupa daftar lebar.
- MOTION 1: hanya transisi hover dan focus. Tidak ada animasi masuk, tidak ada loop, tidak ada parallax.

## Aturan komposisi

1. Satu titik fokus per layar: headline hero, lalu di bagian lain satu elemen yang ukurannya jelas paling besar.
2. Garis rambut 1px sebagai pemisah; tanpa kartu berbayang, tanpa sudut pil.
3. Radius maksimum 2px untuk tombol; tidak ada elemen berbentuk pil.
4. Ikon hanya jika ada fungsinya. Tidak ada ikon dekoratif.
5. Angka hanya dari isi nyata. Placeholder ditulis sebagai placeholder.
6. Lebar baca paragraf dibatasi 60-70 karakter.

## Larangan untuk template ini

- Latar titik atau grid, marquee, dan animasi masuk.
- Label kapital ber-tracking lebar seperti "01 - LAYANAN".
- Tiga kartu fitur yang identik, atau bento grid.
- Jendela terminal palsu dengan tiga titik.
- FAQ berisi pertanyaan generik.
- Em dash di teks apa pun.