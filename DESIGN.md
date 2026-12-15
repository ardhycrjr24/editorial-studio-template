# DESIGN.md — landing page template

Arah desain untuk template ini. Dibaca bersama `antislop` (filter) sebelum mengubah UI.

## Identitas

Studio perangkat lunak kecil di Indonesia yang mengerjakan sistem untuk dipakai sehari-hari.
Referensi rasa: **buku manual teknis yang dicetak** (katalog, spesifikasi, indeks), bukan dashboard SaaS.
Tenang, padat informasi, tanpa dekorasi yang tidak menjelaskan apa pun.

## Penonton

Pemilik usaha kecil dan tim internal yang butuh aplikasi, otomatis, atau alat kerja.
Mereka membaca cepat dan tidak percaya klaim tanpa bukti.

## Palet (2 core + 1 aksen)

| Token | Nilai | Alasan |
|---|---|---|
| `paper` | `#efe9dd` | Kertas, bukan putih aplikasi; memberi tekstur hangat tanpa gambar |
| `ink` | `#15130f` | Teks utama; 15,9:1 di atas paper |
| `accent` | `#a2432a` | Batu bata. Dipakai hanya untuk status dan satu garis bawah di hero |
| `muted` | `#625a4d` | Teks sekunder; 5,9:1 di atas paper |

Tidak ada gradien, glow, atau blob. Kedalaman datang dari garis rambut dan whitespace.

## Tipografi

- **Display:** Hedvig Letters Serif. Alasan: huruf berkait memberi rasa dokumen cetak, bukan produk digital generik.
- **Body:** Reddit Sans. Alasan: humanis, lebar huruf nyaman untuk paragraf panjang, dan bukan Inter/Geist.
- **Tanpa monospace.** Label teknis ditulis dengan sans kecil berhuruf kapital normal, tanpa tracking lebar.
- Skala: h1 `clamp(2.6rem, 6vw, 4.4rem)`, h2 `clamp(1.7rem, 3vw, 2.4rem)`, body 17px/1.65, kecil 14px.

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
- Label kapital ber-tracking lebar seperti "01 — LAYANAN".
- Tiga kartu fitur yang identik, atau bento grid.
- Jendela terminal palsu dengan tiga titik.
- FAQ berisi pertanyaan generik.
- Em dash di teks apa pun.