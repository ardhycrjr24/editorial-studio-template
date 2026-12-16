// Isi template. Ganti nilai di blok ini, sisanya tidak perlu disentuh.
const BRAND = "Nama Studio";
const EMAIL = "halo@example.com"; // TODO: ganti dengan email Anda
const KONTAK = `mailto:${EMAIL}`;
const SITUS = "https://example.com"; // TODO: ganti dengan URL situs atau halaman proyek

const dikerjakan = [
  { nama: "Proyek pertama", status: "dalam pengerjaan" },
  { nama: "Proyek kedua", status: "dalam pengerjaan" },
  { nama: "Proyek ketiga", status: "dipakai" },
];

const layanan = [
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
];

const proses = [
  { t: "Dengar", d: "Tujuan, batasan, dan siapa yang akan memakai. Pertanyaan dulu, penawaran kemudian." },
  { t: "Tulis rencana", d: "Lingkup ditulis. Yang tidak dikerjakan juga ditulis, supaya tidak ada tebakan." },
  { t: "Kerjakan", d: "Iterasi kecil yang bisa dilihat tiap minggu. Perubahan besar selalu dibicarakan dulu." },
  { t: "Serahkan", d: "Berjalan di produksi, ada tes, ada catatan perawatan, dan ada yang bisa dihubungi." },
];

const karya = [
  {
    nama: "Proyek satu",
    d: "Satu atau dua kalimat tentang masalah yang dihadapi, apa yang dikerjakan, dan hasil yang bisa dilihat.",
    meta: "Kategori, tahun",
  },
  {
    nama: "Proyek dua",
    d: "Satu atau dua kalimat tentang masalah yang dihadapi, apa yang dikerjakan, dan hasil yang bisa dilihat.",
    meta: "Kategori, tahun",
  },
  {
    nama: "Proyek tiga",
    d: "Satu atau dua kalimat tentang masalah yang dihadapi, apa yang dikerjakan, dan hasil yang bisa dilihat.",
    meta: "Kategori, tahun",
  },
];

const nav = [
  { href: "#layanan", label: "Layanan" },
  { href: "#proses", label: "Proses" },
  { href: "#karya", label: "Karya" },
  { href: KONTAK, label: "Kontak" },
];

export default function Page() {
  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-separator bg-canvas">
        <div className="mx-auto flex max-w-[68rem] items-center justify-between gap-6 px-6 py-4">
          <a href="#atas" className="text-[15px] font-semibold tracking-tight">
            {BRAND}
          </a>
          <nav aria-label="Utama" className="hidden gap-8 text-[15px] text-text-muted sm:flex">
            {nav.slice(0, 3).map((n) => (
              <a key={n.href} href={n.href} className="hover:text-text">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={KONTAK}
            className="border border-accent bg-accent px-4 py-2.5 text-[14px] text-on-accent transition-colors hover:border-inverse hover:bg-inverse"
          >
            Hubungi kami
          </a>
        </div>
      </header>

      <main id="atas">
        <section className="mx-auto max-w-[68rem] px-6 pt-20 pb-16">
          <h1 className="max-w-[48rem] font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-[1.03]">
            Perangkat lunak yang dikerjakan <mark className="bg-highlight px-1.5 text-text">sampai selesai.</mark>
          </h1>

          <div className="mt-12 grid gap-10 border-t border-separator pt-8 sm:grid-cols-[1.05fr_0.95fr] sm:gap-16">
            <div>
              <p className="max-w-[34rem] text-text-muted">
                {BRAND} adalah studio perangkat lunak independen. Kami mengerjakan aplikasi web, otomasi, dan alat
                internal yang dipakai orang setiap hari.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  href={KONTAK}
                  className="border border-accent bg-accent px-5 py-2.5 text-[15px] text-on-accent transition-colors hover:border-inverse hover:bg-inverse"
                >
                  Ceritakan proyek Anda
                </a>
                <a
                  href="#karya"
                  className="tap-target text-[15px] underline decoration-separator decoration-1 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  Lihat yang sudah dikerjakan
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-[15px] font-semibold">Status proyek</h2>
              <ol className="mt-4 divide-y divide-separator border-y border-separator">
                {dikerjakan.map((d) => (
                  <li key={d.nama} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-[15px]">{d.nama}</span>
                    <span className={d.status === "dipakai" ? "text-[14px] text-text-muted" : "text-[14px] text-accent"}>
                      {d.status}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-[14px] text-text-muted">Contoh isi. Ganti dengan proyek Anda.</p>
            </div>
          </div>
        </section>

        <section id="layanan" className="border-t border-separator">
          <div className="mx-auto grid max-w-[68rem] gap-8 px-6 py-16 md:grid-cols-[15rem_1fr] md:gap-16">
            <div>
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-tight">Yang kami kerjakan</h2>
              <p className="mt-4 max-w-[24rem] text-[15px] text-text-muted">
                Tiga bentuk pekerjaan yang paling sering masuk. Kalau kebutuhan Anda di luar ini, tulis saja.
              </p>
            </div>
            <ol className="divide-y divide-separator border-t border-separator">
              {layanan.map((l, i) => (
                <li key={l.t} className="grid gap-2 py-6 sm:grid-cols-[2.5rem_1fr] sm:gap-6">
                  <span className="font-display text-[1.4rem] leading-none text-text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-[1.35rem] leading-snug">{l.t}</h3>
                    <p className="mt-2 max-w-[38rem] text-[15px] text-text-muted">{l.d}</p>
                    <p className="mt-3 text-[14px] text-text-muted">{l.alat}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="proses" className="border-t border-separator">
          <div className="mx-auto max-w-[68rem] px-6 py-16">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)]">Cara kerja</h2>
              <p className="max-w-[26rem] text-[15px] text-text-muted">
                Empat langkah. Setiap langkah selesai dulu sebelum yang berikutnya dimulai.
              </p>
            </div>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {proses.map((p, i) => (
                <li key={p.t} className="border-t border-ink pt-4">
                  <span className="font-display text-[2rem] leading-none">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-[1.25rem]">{p.t}</h3>
                  <p className="mt-2 text-[15px] text-text-muted">{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="karya" className="border-t border-separator">
          <div className="mx-auto max-w-[68rem] px-6 py-16">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)]">Yang sudah dikerjakan</h2>
              <p className="max-w-[24rem] text-[14px] text-text-muted">
                Contoh isi. Ganti dengan proyek Anda, atau hapus bagian ini kalau belum ada yang bisa ditampilkan.
              </p>
            </div>
            <ul className="mt-8 border-b border-separator">
              {karya.map((k, i) => (
                <li key={k.nama} className="border-t border-separator">
                  <a href={SITUS} className="group grid gap-3 py-8 sm:grid-cols-[2.5rem_1fr_11rem] sm:gap-8">
                    <span className="text-[14px] text-text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-snug transition-colors group-hover:text-accent">
                        {k.nama}
                      </h3>
                      <p className="mt-2 max-w-[42rem] text-text-muted">{k.d}</p>
                    </div>
                    <p className="text-[14px] text-text-muted sm:text-right">{k.meta}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-separator bg-inverse text-on-inverse">
          <div className="mx-auto grid max-w-[68rem] items-end gap-8 px-6 py-14 sm:grid-cols-[1fr_auto]">
            <h2 className="max-w-[38rem] font-display text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
              Ada pekerjaan yang menumpuk karena belum ada sistemnya?
            </h2>
            <div className="justify-self-start sm:justify-self-end">
              <a
                href={KONTAK}
                className="inline-block border border-on-inverse px-5 py-2.5 text-[15px] text-on-inverse transition-colors hover:bg-canvas hover:text-text"
              >
                Kirim email
              </a>
              <p className="mt-3 text-[14px] text-on-accent/80">{EMAIL}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-separator">
        <div className="mx-auto flex max-w-[68rem] flex-col gap-4 px-6 py-8 text-[14px] text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>{BRAND}</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-6">
            {nav.map((n) => (
              <a key={n.label} href={n.href} className="hover:text-text">
                {n.label}
              </a>
            ))}
          </nav>
          <span>2026</span>
        </div>
      </footer>
    </div>
  );
}