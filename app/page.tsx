import Reveal from "@/components/Reveal";

// ---------------------------------------------------------------------------
// Ganti bagian ini dengan isi studio Anda.
// ---------------------------------------------------------------------------
const BRAND = "Nama Studio";
const KONTAK = "#"; // ganti dengan URL halaman kontak atau "mailto:halo@domainanda.id"
const SITUS = "#"; // ganti dengan URL situs utama

const layanan = [
  {
    n: "01",
    t: "Aplikasi web",
    d: "Dari skema database sampai layar yang dipakai orang setiap hari. Laravel dan Livewire untuk aplikasi bisnis, Next.js untuk web modern.",
    chips: ["Laravel", "Livewire", "Next.js", "MySQL"],
  },
  {
    n: "02",
    t: "Otomasi & integrasi",
    d: "Webhook, sinkronisasi data, laporan terjadwal. Pekerjaan manual yang berulang dipindahkan ke mesin, lalu diuji dengan data nyata.",
    chips: ["API", "Webhook", "Python", "Cron"],
  },
  {
    n: "03",
    t: "Alat internal & eksperimen AI",
    d: "Skrip, CLI, gateway model, agen kecil. Alat yang menghemat waktu tim, bukan demo yang dihentikan setelah peluncuran.",
    chips: ["CLI", "LLM gateway", "Go", "Swift"],
  },
];

const proses = [
  { n: "1", t: "Dengar", d: "Tujuan, batasan, dan siapa yang akan memakai. Pertanyaan dulu, penawaran kemudian." },
  { n: "2", t: "Rencana", d: "Lingkup ditulis. Yang tidak dikerjakan juga ditulis, supaya jelas." },
  { n: "3", t: "Bangun", d: "Iterasi kecil yang bisa dilihat tiap minggu, bukan kejutan di akhir." },
  { n: "4", t: "Serah", d: "Jalan di produksi, ada tes, ada catatan cara merawatnya." },
];

const karya = [
  {
    tag: "KATEGORI",
    nama: "Proyek Satu",
    d: "Satu atau dua kalimat tentang proyek ini: masalahnya, yang dikerjakan, dan hasilnya.",
    meta: "Teknologi · Tahun",
    status: "Contoh",
  },
  {
    tag: "KATEGORI",
    nama: "Proyek Dua",
    d: "Satu atau dua kalimat tentang proyek ini: masalahnya, yang dikerjakan, dan hasilnya.",
    meta: "Teknologi · Tahun",
    status: "Contoh",
  },
  {
    tag: "KATEGORI",
    nama: "Proyek Tiga",
    d: "Satu atau dua kalimat tentang proyek ini: masalahnya, yang dikerjakan, dan hasilnya.",
    meta: "Teknologi · Tahun",
    status: "Contoh",
  },
];

const proyekBerjalan = [
  ["PROYEK SATU", "Ringkasan singkat proyek pertama", "Teknologi · Tahun", "DALAM PENGEMBANGAN"],
  ["PROYEK DUA", "Ringkasan singkat proyek kedua", "Teknologi · Tahun", "DALAM PENGEMBANGAN"],
  ["PROYEK TIGA", "Ringkasan singkat proyek ketiga", "Teknologi · Tahun", "DIPAKAI"],
];

const faq = [
  {
    q: "Berapa lama satu proyek?",
    a: "Tergantung lingkup. Alat internal kecil bisa hitungan hari; aplikasi dengan database, peran pengguna, dan laporan butuh minggu. Perkiraan waktu ditulis sebelum mulai, bukan sesudah.",
  },
  {
    q: "Bisa mulai dari sistem yang sudah ada?",
    a: "Bisa. Perbaikan, penambahan fitur, atau menulis ulang bagian yang menghambat. Yang pertama dilakukan adalah membaca kode dan mencari tahu di mana sebenarnya masalahnya.",
  },
  {
    q: "Teknologi apa yang dipakai?",
    a: "Laravel dan Livewire untuk aplikasi PHP, Next.js untuk web modern, Python untuk otomasi, Go untuk layanan yang butuh cepat. Dipilih sesuai kebutuhan.",
  },
  {
    q: "Bagaimana cara memulai?",
    a: "Ceritakan masalahnya lewat halaman kontak. Balasan pertama biasanya berisi pertanyaan untuk memperjelas, baru kemudian lingkup dan perkiraan biaya.",
  },
];

const strip = [
  "Aplikasi web",
  "Otomasi",
  "Integrasi API",
  "Alat internal",
  "Otomasi laporan",
  "Eksperimen AI",
  "CLI tools",
  "Perbaikan sistem",
];

function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 16.5 12 7l5 9.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="14.5" r="1.6" fill="currentColor" />
    </svg>
  );
}

export default function Page() {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#atas" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <Mark />
            <span>{BRAND}</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-ash md:flex" aria-label="Utama">
            <a className="hover:text-ink" href="#layanan">Layanan</a>
            <a className="hover:text-ink" href="#proses">Proses</a>
            <a className="hover:text-ink" href="#karya">Karya</a>
            <a className="hover:text-ink" href="#tanya">Tanya</a>
          </nav>
          <a
            href={KONTAK}
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-card transition-colors hover:bg-clay"
          >
            Hubungi kami
          </a>
        </div>
      </header>

      <main id="atas">
        <section className="mx-auto grid max-w-6xl gap-12 px-5 pt-16 pb-14 md:grid-cols-[1.15fr_0.85fr] md:pt-24">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-clay">STUDIO PERANGKAT LUNAK · SEJAK 2026</p>
            <h1 className="mt-5 font-display text-[2.6rem] leading-[1.04] tracking-tight sm:text-6xl">
              Perangkat lunak yang dikerjakan sampai selesai.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ash">
              {BRAND} adalah studio perangkat lunak independen. Kami membangun aplikasi web, otomasi, dan alat internal
              yang benar-benar dipakai — bukan demo yang dihentikan setelah peluncuran.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#karya"
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-card transition-colors hover:bg-clay"
              >
                Lihat karya
              </a>
              <a href="#proses" className="rounded-full border border-ink/20 px-5 py-2.5 text-sm font-medium hover:border-ink">
                Cara kami bekerja
              </a>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6 text-sm">
              <div>
                <dt className="font-mono text-xs tracking-[0.14em] text-ash">DIDIRIKAN</dt>
                <dd className="mt-1 font-medium">2026</dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-[0.14em] text-ash">KARYA</dt>
                <dd className="mt-1 font-medium">3 proyek</dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-[0.14em] text-ash">BASIS</dt>
                <dd className="mt-1 font-medium">Indonesia</dd>
              </div>
            </dl>
          </div>

          <Reveal className="self-start">
            <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-[0_18px_50px_-30px_rgba(23,20,15,0.45)]">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <span className="font-mono text-xs tracking-[0.16em] text-ash">PROYEK BERJALAN</span>
                <span className="flex gap-1.5" aria-hidden="true">
                  <i className="size-2 rounded-full bg-line" />
                  <i className="size-2 rounded-full bg-line" />
                  <i className="size-2 rounded-full bg-clay" />
                </span>
              </div>
              <ol className="divide-y divide-line">
                {proyekBerjalan.map(([nama, d, meta, status]) => (
                  <li key={nama} className="px-4 py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <span className="font-mono text-xs tracking-[0.14em]">{nama}</span>
                      <span className={`font-mono text-xs tracking-[0.1em] ${status === "DIPAKAI" ? "text-pine" : "text-clay"}`}>
                        {status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[15px] leading-snug">{d}</p>
                    <p className="mt-1 font-mono text-xs text-ash">{meta}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track py-3 font-mono text-xs tracking-[0.18em] text-ash uppercase">
            {[...strip, ...strip].map((s, i) => (
              <span key={i} className="flex items-center">
                <span className="px-5">{s}</span>
                <span className="text-clay">✦</span>
              </span>
            ))}
          </div>
        </div>

        <section id="layanan" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.18em] text-clay">01 — LAYANAN</p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight sm:text-4xl">
              Tiga hal yang paling sering kami kerjakan.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {layanan.map((l, i) => (
              <Reveal key={l.n} delay={i * 90} as="article">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-colors hover:border-ink/40">
                  <span className="font-mono text-xs text-ash">{l.n}</span>
                  <h3 className="mt-6 font-display text-2xl">{l.t}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ash">{l.d}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {l.chips.map((c) => (
                      <li key={c} className="rounded-full border border-line px-2.5 py-1 font-mono text-xs tracking-wide text-ash">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="proses" className="border-y border-line bg-card/60">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.18em] text-clay">02 — PROSES</p>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">Cara kami bekerja.</h2>
            </Reveal>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {proses.map((p, i) => (
                <Reveal key={p.n} delay={i * 70} as="li">
                  <div className="border-t border-ink/25 pt-4">
                    <span className="font-mono text-xs text-ash">LANGKAH {p.n}</span>
                    <h3 className="mt-2 font-display text-2xl">{p.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ash">{p.d}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="karya" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.18em] text-clay">03 — KARYA</p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight sm:text-4xl">Yang sedang dibangun.</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {karya.map((k, i) => (
              <Reveal key={k.nama} delay={i * 90} as="article">
                <a
                  href={SITUS}
                  className="flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-colors hover:border-ink/40"
                >
                  <span className="font-mono text-xs tracking-[0.16em] text-ash">{k.tag}</span>
                  <h3 className="mt-5 font-display text-2xl">{k.nama}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ash">{k.d}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-xs">
                    <span className="text-ash">{k.meta}</span>
                    <span className={k.status === "Dipakai" ? "text-pine" : "text-clay"}>{k.status}</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="tanya" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.18em] text-clay">04 — TANYA</p>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">Pertanyaan yang sering masuk.</h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ash">
                Tidak ada jawaban yang cocok? Tulis langsung lewat halaman kontak.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="divide-y divide-line border-t border-b border-line">
                {faq.map((f) => (
                  <details key={f.q} className="faq group py-1">
                    <summary className="flex items-center justify-between gap-4 py-4 text-left text-[17px] font-medium">
                      {f.q}
                      <span className="faq-plus font-mono text-xl leading-none text-clay transition-transform duration-200">+</span>
                    </summary>
                    <p className="pb-5 pr-8 text-[15px] leading-relaxed text-ash">{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20">
          <Reveal>
            <div className="rounded-3xl bg-ink px-8 py-12 text-card sm:px-12">
              <p className="font-mono text-xs tracking-[0.18em] text-sand/70">MULAI PROYEK</p>
              <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight sm:text-4xl">
                Ceritakan masalahnya. Kami balas dengan pertanyaan.
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={KONTAK}
                  className="rounded-full bg-card px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-sand"
                >
                  Buka halaman kontak
                </a>
                <a href="#layanan" className="rounded-full border border-card/25 px-5 py-2.5 text-sm font-medium hover:border-card/60">
                  Baca layanan lagi
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Mark />
            <span className="font-semibold tracking-tight">{BRAND}</span>
          </div>
          <nav className="flex flex-wrap gap-5 text-sm text-ash" aria-label="Footer">
            <a className="hover:text-ink" href="#layanan">Layanan</a>
            <a className="hover:text-ink" href="#karya">Karya</a>
            <a className="hover:text-ink" href="#tanya">Tanya</a>
            <a className="hover:text-ink" href={SITUS}>situs utama</a>
          </nav>
          <p className="font-mono text-xs text-ash">© 2026 {BRAND}</p>
        </div>
      </footer>
    </div>
  );
}
