/**
 * Semua isi halaman ada di sini. Ganti nilai di file ini, komponen tidak perlu disentuh.
 * Setiap daftar boleh dikosongkan; bagian yang kosong tidak dirender.
 */

export const site = {
  name: "Nama Studio",
  tagline: "Studio perangkat lunak independen",
  email: "halo@example.com", // TODO: ganti dengan email Anda
  url: "https://example.com", // TODO: ganti dengan situs Anda
  nav: [
    { href: "#layanan", label: "Layanan" },
    { href: "#proses", label: "Proses" },
    { href: "#karya", label: "Karya" },
    { href: "#tanya", label: "Tanya" },
  ],
  hero: {
    title: "Perangkat lunak yang dikerjakan",
    highlight: "sampai selesai.",
    intro:
      "Studio perangkat lunak independen. Kami mengerjakan aplikasi web, otomasi, dan alat internal yang dipakai orang setiap hari.",
    primaryCta: "Ceritakan proyek Anda",
    secondaryCta: "Lihat yang sudah dikerjakan",
  },
  // Objek 3D di hero. Set enabled: false untuk mematikan dan menghemat ±500 KB JavaScript.
  scene: {
    enabled: true,
    caption: "Ikosahedron kawat, diputar pelan. Ganti bentuknya di components/HeroScene.tsx",
  },
  status: {
    title: "Status proyek",
    note: "Contoh isi. Ganti dengan proyek Anda.",
    items: [
      { nama: "Proyek pertama", status: "dalam pengerjaan" },
      { nama: "Proyek kedua", status: "dalam pengerjaan" },
      { nama: "Proyek ketiga", status: "dipakai" },
    ],
  },
  layanan: {
    title: "Yang kami kerjakan",
    intro: "Tiga bentuk pekerjaan yang paling sering masuk. Kalau kebutuhan Anda di luar ini, tulis saja.",
    items: [
      {
        t: "Aplikasi web",
        d: "Dari skema database sampai layar yang dipakai setiap hari. Aplikasi bisnis dengan Laravel dan Livewire, atau web modern dengan Next.js.",
        alat: "Laravel, Livewire, Next.js, MySQL",
      },
      {
        t: "Otomasi dan integrasi",
        d: "Webhook, sinkronisasi data, laporan terjadwal. Pekerjaan manual yang berulang dipindahkan ke mesin, lalu diuji dengan data sebenarnya.",
        alat: "Python, API, cron, webhook",
      },
      {
        t: "Alat internal",
        d: "Skrip, CLI, dan panel kecil untuk tim. Dibuat untuk satu pekerjaan yang jelas, bukan untuk dipamerkan.",
        alat: "Python, Go, shell",
      },
    ],
  },
  proses: {
    title: "Cara kerja",
    intro: "Empat langkah. Setiap langkah selesai dulu sebelum yang berikutnya dimulai.",
    items: [
      { t: "Dengar", d: "Tujuan, batasan, dan siapa yang akan memakai. Pertanyaan dulu, penawaran kemudian." },
      { t: "Tulis rencana", d: "Lingkup ditulis. Yang tidak dikerjakan juga ditulis, supaya tidak ada tebakan." },
      { t: "Kerjakan", d: "Iterasi kecil yang bisa dilihat tiap minggu. Perubahan besar selalu dibicarakan dulu." },
      { t: "Serahkan", d: "Berjalan di produksi, ada tes, ada catatan perawatan, dan ada yang bisa dihubungi." },
    ],
  },
  karya: {
    title: "Yang sudah dikerjakan",
    note: "Contoh isi. Ganti dengan proyek Anda, atau kosongkan daftarnya untuk menyembunyikan bagian ini.",
    items: [
      {
        nama: "Proyek satu",
        d: "Satu atau dua kalimat tentang masalah yang dihadapi, apa yang dikerjakan, dan hasil yang bisa dilihat.",
        meta: "Kategori, tahun",
        href: "https://example.com",
      },
      {
        nama: "Proyek dua",
        d: "Satu atau dua kalimat tentang masalah yang dihadapi, apa yang dikerjakan, dan hasil yang bisa dilihat.",
        meta: "Kategori, tahun",
        href: "https://example.com",
      },
      {
        nama: "Proyek tiga",
        d: "Satu atau dua kalimat tentang masalah yang dihadapi, apa yang dikerjakan, dan hasil yang bisa dilihat.",
        meta: "Kategori, tahun",
        href: "https://example.com",
      },
    ],
  },
  tanya: {
    title: "Pertanyaan yang sering masuk",
    intro: "Kalau jawabannya belum ada di sini, kirim email saja.",
    items: [
      {
        q: "Berapa lama satu proyek?",
        a: "Tergantung lingkup. Alat internal kecil bisa hitungan hari; aplikasi dengan database, peran pengguna, dan laporan butuh minggu. Perkiraan waktu ditulis sebelum mulai.",
      },
      {
        q: "Bisa mulai dari sistem yang sudah ada?",
        a: "Bisa. Perbaikan, penambahan fitur, atau menulis ulang bagian yang menghambat. Yang pertama dilakukan adalah membaca kode dan mencari sumber masalahnya.",
      },
      {
        q: "Teknologi apa yang dipakai?",
        a: "Laravel dan Livewire untuk aplikasi PHP, Next.js untuk web modern, Python untuk otomasi, Go untuk layanan yang butuh cepat.",
      },
      {
        q: "Bagaimana cara memulai?",
        a: "Kirim email berisi masalah yang ingin diselesaikan. Balasan pertama biasanya berisi pertanyaan untuk memperjelas, baru kemudian lingkup dan perkiraan biaya.",
      },
    ],
  },
  kontak: {
    title: "Ada pekerjaan yang menumpuk karena belum ada sistemnya?",
    cta: "Kirim email",
  },
} as const;

export const mailto = `mailto:${site.email}`;