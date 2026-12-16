import { mailto, site } from "@/site.config";

const num = (i: number) => String(i + 1).padStart(2, "0");
const indeks = [
  { n: "01", label: site.layanan.title, href: "#layanan" },
  { n: "02", label: site.proses.title, href: "#proses" },
  { n: "03", label: site.karya.title, href: "#karya" },
  { n: "04", label: site.tanya.title, href: "#tanya" },
];

export default function Page() {
  return (
    <div className="lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="border-b border-separator lg:sticky lg:top-0 lg:h-dvh lg:border-r lg:border-b-0">
        <div className="flex h-full flex-col gap-6 px-6 py-5 lg:justify-between lg:px-8 lg:py-10">
          <div className="flex items-center justify-between gap-4 lg:block">
            <a href="#atas" className="tap-target font-display text-[1.35rem] leading-none tracking-tight">
              {site.name}
            </a>
            <p className="hidden text-[13px] text-text-muted lg:mt-3 lg:block">{site.tagline}</p>
            <a
              href={mailto}
              className="tap-target border border-accent bg-accent px-4 py-2.5 text-[13px] text-on-accent transition-colors hover:border-inverse hover:bg-inverse lg:hidden"
            >
              Hubungi
            </a>
          </div>

          <nav aria-label="Indeks" className="hidden lg:block">
            <p className="text-[12px] uppercase tracking-[0.12em] text-text-muted">Indeks</p>
            <ol className="mt-4 space-y-1">
              {indeks.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    className="group flex items-baseline gap-3 py-1.5 text-[15px] transition-colors hover:text-accent"
                  >
                    <span className="font-display text-[13px] text-text-muted group-hover:text-accent">{s.n}</span>
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <nav aria-label="Navigasi ponsel" className="flex gap-5 overflow-x-auto text-[14px] text-text-muted lg:hidden">
            {site.nav.map((n) => (
              <a key={n.href} href={n.href} className="tap-target py-2 whitespace-nowrap hover:text-text">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden text-[13px] leading-relaxed text-text-muted lg:block">
            <a href={mailto} className="underline decoration-separator underline-offset-4 hover:decoration-accent">
              {site.email}
            </a>
            <p className="mt-4">{new Date().getFullYear()}</p>
          </div>
        </div>
      </aside>

      <main id="atas" className="min-w-0">
        <section className="border-b border-separator px-6 pt-16 pb-14 lg:px-14 lg:pt-24">
          <div className="max-w-[62rem]">
            <h1 className="font-display text-[clamp(2.8rem,7vw,5.6rem)] leading-[1.02] tracking-[-0.03em]">
              {site.hero.title} <mark className="bg-highlight px-1 text-text">{site.hero.highlight}</mark>
            </h1>
            <div className="mt-10 grid gap-10 border-t border-separator pt-8 lg:grid-cols-[1fr_18rem] lg:gap-16">
              <div>
                <p className="max-w-[36rem] text-[17px] leading-relaxed text-text-muted">{site.hero.intro}</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a
                    href={mailto}
                    className="border border-accent bg-accent px-5 py-2.5 text-[15px] text-on-accent transition-colors hover:border-inverse hover:bg-inverse"
                  >
                    {site.hero.primaryCta}
                  </a>
                  <a
                    href="#karya"
                    className="tap-target text-[15px] underline decoration-text/40 decoration-1 underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {site.hero.secondaryCta}
                  </a>
                </div>
              </div>

              {site.status.items.length > 0 && (
                <div>
                  <p className="text-[12px] uppercase tracking-[0.12em] text-text-muted">{site.status.title}</p>
                  <ol className="mt-3 divide-y divide-separator border-t border-separator">
                    {site.status.items.map((d) => (
                      <li key={d.nama} className="flex items-baseline justify-between gap-3 py-2.5">
                        <span className="text-[14px]">{d.nama}</span>
                        <span className={d.status === "dipakai" ? "text-[12px] text-text-muted" : "text-[12px] text-accent"}>
                          {d.status}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </section>

        {site.layanan.items.length > 0 && (
          <section id="layanan" className="border-b border-separator px-6 py-16 lg:px-14 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[3rem_16rem_1fr] lg:gap-12">
              <span className="font-display text-[1.5rem] leading-none text-text-muted">01</span>
              <div>
                <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">{site.layanan.title}</h2>
                {site.layanan.intro && (
                  <p className="mt-3 max-w-[22rem] text-[15px] leading-relaxed text-text-muted">{site.layanan.intro}</p>
                )}
              </div>
              <ol className="divide-y divide-separator border-t border-separator">
                {site.layanan.items.map((l) => (
                  <li key={l.t} className="py-6">
                    <div className="lg:grid lg:grid-cols-[14rem_1fr] lg:gap-10">
                      <h3 className="font-display text-[1.3rem] leading-snug">{l.t}</h3>
                      <div className="mt-2 lg:mt-0">
                        <p className="max-w-[36rem] text-[15px] leading-relaxed text-text-muted">{l.d}</p>
                        {l.alat && <p className="mt-2 text-[13px] text-text-muted">{l.alat}</p>}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {site.proses.items.length > 0 && (
          <section id="proses" className="border-b border-separator px-6 py-16 lg:px-14 lg:py-20">
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
              <span className="font-display text-[1.5rem] leading-none text-text-muted">02</span>
              <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">{site.proses.title}</h2>
              {site.proses.intro && (
                <p className="max-w-[28rem] text-[15px] leading-relaxed text-text-muted">{site.proses.intro}</p>
              )}
            </div>
            <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {site.proses.items.map((p, i) => (
                <li key={p.t} className="relative border-t border-inverse pt-4">
                  <span className="absolute -top-[5px] left-0 block h-[9px] w-[9px] bg-accent" aria-hidden="true" />
                  <span className="font-display text-[1.9rem] leading-none">{num(i)}</span>
                  <h3 className="mt-2 font-display text-[1.2rem]">{p.t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-text-muted">{p.d}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {site.karya.items.length > 0 && (
          <section id="karya" className="border-b border-separator px-6 py-16 lg:px-14 lg:py-20">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
                <span className="font-display text-[1.5rem] leading-none text-text-muted">03</span>
                <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">{site.karya.title}</h2>
              </div>
              {site.karya.note && (
                <p className="max-w-[22rem] text-[13px] leading-relaxed text-text-muted">{site.karya.note}</p>
              )}
            </div>
            <ul className="mt-8 border-t border-separator">
              {site.karya.items.map((k, i) => (
                <li key={k.nama} className="border-b border-separator">
                  <a
                    href={k.href}
                    className="group grid gap-x-8 gap-y-2 py-7 transition-colors hover:bg-surface lg:grid-cols-[3rem_1fr_11rem] lg:px-2"
                  >
                    <span className="font-display text-[15px] text-text-muted">{num(i)}</span>
                    <div>
                      <h3 className="font-display text-[clamp(1.6rem,3.4vw,2.5rem)] leading-[1.05] tracking-[-0.02em] transition-colors group-hover:text-accent">
                        {k.nama}
                      </h3>
                      <p className="mt-2 max-w-[44rem] text-[15px] leading-relaxed text-text-muted">{k.d}</p>
                    </div>
                    <p className="text-[13px] text-text-muted lg:text-right">{k.meta}</p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {site.tanya.items.length > 0 && (
          <section id="tanya" className="border-b border-separator px-6 py-16 lg:px-14 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[3rem_16rem_1fr] lg:gap-12">
              <span className="font-display text-[1.5rem] leading-none text-text-muted">04</span>
              <div className="lg:sticky lg:top-10 lg:self-start">
                <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">{site.tanya.title}</h2>
                {site.tanya.intro && (
                  <p className="mt-3 max-w-[20rem] text-[15px] leading-relaxed text-text-muted">{site.tanya.intro}</p>
                )}
              </div>
              <div className="divide-y divide-separator border-t border-separator">
                {site.tanya.items.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="tap-target flex cursor-pointer items-center justify-between gap-6 py-4 text-[17px] font-medium">
                      {f.q}
                      <span aria-hidden="true" className="text-[20px] leading-none text-accent transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="max-w-[42rem] pb-5 text-[15px] leading-relaxed text-text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-inverse px-6 py-16 text-on-inverse lg:px-14 lg:py-20">
          <p className="text-[12px] uppercase tracking-[0.12em] text-on-inverse/60">Kolofon</p>
          <h2 className="mt-4 max-w-[40rem] font-display text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.03] tracking-[-0.02em]">
            {site.kontak.title}
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={mailto}
              className="border border-on-inverse px-5 py-2.5 text-[15px] transition-colors hover:bg-canvas hover:text-text"
            >
              {site.kontak.cta}
            </a>
            <a href={mailto} className="tap-target text-[15px] text-on-inverse/80 underline underline-offset-4 hover:text-on-inverse">
              {site.email}
            </a>
          </div>
        </section>

        <footer className="px-6 py-8 lg:px-14">
          <div className="flex flex-col gap-3 text-[13px] text-text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>
              {site.name} · {site.tagline}
            </span>
            <nav aria-label="Footer" className="flex flex-wrap gap-5">
              {site.nav.map((n) => (
                <a key={n.href} href={n.href} className="tap-target hover:text-text">
                  {n.label}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </main>
    </div>
  );
}