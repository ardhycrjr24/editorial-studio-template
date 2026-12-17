import { mailto, site } from "@/site.config";
import HeroScene from "@/components/HeroScene";

const num = (i: number) => String(i + 1).padStart(2, "0");

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">{children}</p>;
}

export default function Page() {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-separator bg-canvas">
        <div className="mx-auto flex max-w-[76rem] items-center justify-between gap-6 px-5 py-4">
          <a href="#atas" className="tap-target text-[15px] font-semibold tracking-tight">
            {site.name}
          </a>
          <nav aria-label="Utama" className="hidden gap-7 text-[14px] text-text-muted sm:flex">
            {site.nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-text">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={mailto}
            className="tap-target border border-accent px-4 py-2 text-[13px] font-medium text-accent transition-colors hover:bg-accent hover:text-on-accent"
          >
            Hubungi
          </a>
        </div>
      </header>

      <main id="atas">
        <section className="mx-auto max-w-[76rem] px-5 pt-14 pb-12 sm:pt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-separator pb-4 font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
            <span>{site.tagline}</span>
            <span>{site.url.replace(/^https?:\/\//, "")}</span>
          </div>

          <h1 className="mt-8 max-w-[54rem] text-[clamp(2.5rem,7.2vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.04em]">
            {site.hero.title} <span className="text-accent">{site.hero.highlight}</span>
          </h1>

          <div className="mt-12 grid gap-10 border-t border-separator pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="min-w-0">
              <p className="max-w-[34rem] text-[17px] leading-relaxed text-text-muted">{site.hero.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={mailto}
                  className="border border-accent bg-accent px-5 py-2.5 text-[15px] font-medium text-on-accent transition-colors hover:bg-transparent hover:text-accent"
                >
                  {site.hero.primaryCta}
                </a>
                <a
                  href="#karya"
                  className="tap-target border border-separator px-5 py-2.5 text-[15px] text-text transition-colors hover:border-accent hover:text-accent"
                >
                  {site.hero.secondaryCta}
                </a>
              </div>
            </div>

            {site.scene.enabled && <HeroScene aria={site.scene.caption} />}
          </div>

          {site.status.items.length > 0 && (
            <div className="mt-10 border-t border-separator pt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
                <span>{site.status.title}</span>
                <span>{site.status.items.length} proyek</span>
              </div>
              <ol className="mt-2 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {site.status.items.map((d) => (
                  <li key={d.nama} className="flex items-baseline justify-between gap-4 border-b border-separator py-2.5">
                    <span className="text-[15px]">{d.nama}</span>
                    <span className="font-mono text-[11px] text-text-muted">{d.status}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>

        {site.layanan.items.length > 0 && (
          <section id="layanan" className="border-t border-separator">
            <div className="mx-auto max-w-[76rem] px-5 py-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Label>01 / Layanan</Label>
                  <h2 className="mt-2 text-[clamp(1.6rem,3.2vw,2.4rem)]">{site.layanan.title}</h2>
                </div>
                {site.layanan.intro && (
                  <p className="max-w-[28rem] text-[15px] leading-relaxed text-text-muted">{site.layanan.intro}</p>
                )}
              </div>

              <ol className="mt-10 border-t border-separator">
                {site.layanan.items.map((l, i) => (
                  <li key={l.t} className="grid gap-3 border-b border-separator py-6 sm:grid-cols-[3rem_16rem_1fr] sm:gap-8">
                    <span className="font-mono text-[12px] text-text-muted">{num(i)}</span>
                    <h3 className="text-[1.25rem] leading-snug font-semibold">{l.t}</h3>
                    <div>
                      <p className="max-w-[38rem] text-[15px] leading-relaxed text-text-muted">{l.d}</p>
                      {l.alat && (
                        <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-text-muted uppercase">{l.alat}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {site.proses.items.length > 0 && (
          <section id="proses" className="border-t border-separator">
            <div className="mx-auto max-w-[76rem] px-5 py-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Label>02 / Proses</Label>
                  <h2 className="mt-2 text-[clamp(1.6rem,3.2vw,2.4rem)]">{site.proses.title}</h2>
                </div>
                {site.proses.intro && (
                  <p className="max-w-[28rem] text-[15px] leading-relaxed text-text-muted">{site.proses.intro}</p>
                )}
              </div>

              <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                {site.proses.items.map((p, i) => (
                  <li key={p.t} className="border-t-2 border-accent pt-3">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-text-muted">{num(i)}</span>
                    <h3 className="mt-2 text-[1.15rem] font-semibold">{p.t}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-text-muted">{p.d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {site.karya.items.length > 0 && (
          <section id="karya" className="border-t border-separator">
            <div className="mx-auto max-w-[76rem] px-5 py-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Label>03 / Karya</Label>
                  <h2 className="mt-2 text-[clamp(1.6rem,3.2vw,2.4rem)]">{site.karya.title}</h2>
                </div>
                {site.karya.note && (
                  <p className="max-w-[24rem] text-[13px] leading-relaxed text-text-muted">{site.karya.note}</p>
                )}
              </div>

              <ul className="mt-10 border-t border-separator">
                {site.karya.items.map((k, i) => (
                  <li key={k.nama} className="border-b border-separator">
                    <a
                      href={k.href}
                      className="group grid gap-x-8 gap-y-2 py-6 transition-colors hover:bg-surface sm:grid-cols-[3rem_1fr_10rem_2rem] sm:items-baseline sm:px-2"
                    >
                      <span className="font-mono text-[12px] text-text-muted">{num(i)}</span>
                      <div>
                        <h3 className="text-[clamp(1.5rem,3.4vw,2.3rem)] leading-[1.05] font-semibold tracking-[-0.03em] transition-colors group-hover:text-accent">
                          {k.nama}
                        </h3>
                        <p className="mt-2 max-w-[42rem] text-[15px] leading-relaxed text-text-muted">{k.d}</p>
                      </div>
                      <p className="font-mono text-[11px] tracking-[0.08em] text-text-muted uppercase sm:text-right">{k.meta}</p>
                      <span
                        aria-hidden="true"
                        className="hidden text-[18px] text-text-muted transition-colors group-hover:text-accent sm:block sm:text-right"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {site.tanya.items.length > 0 && (
          <section id="tanya" className="border-t border-separator">
            <div className="mx-auto grid max-w-[76rem] gap-10 px-5 py-14 lg:grid-cols-[16rem_1fr] lg:gap-16">
              <div>
                <Label>04 / Tanya</Label>
                <h2 className="mt-2 text-[clamp(1.6rem,3.2vw,2.2rem)]">{site.tanya.title}</h2>
                {site.tanya.intro && (
                  <p className="mt-3 max-w-[20rem] text-[15px] leading-relaxed text-text-muted">{site.tanya.intro}</p>
                )}
              </div>
              <div className="border-t border-separator">
                {site.tanya.items.map((f) => (
                  <details key={f.q} className="group border-b border-separator">
                    <summary className="tap-target flex cursor-pointer items-center justify-between gap-6 py-4 text-[16px] font-medium">
                      {f.q}
                      <span
                        aria-hidden="true"
                        className="font-mono text-[18px] leading-none text-accent transition-transform group-open:rotate-45"
                      >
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

        <section className="border-t-2 border-accent bg-surface">
          <div className="mx-auto max-w-[76rem] px-5 py-14">
            <Label>Kontak</Label>
            <h2 className="mt-3 max-w-[42rem] text-[clamp(1.7rem,4.4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.04em]">
              {site.kontak.title}
            </h2>
            <div className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-4">
              <a
                href={mailto}
                className="border border-accent bg-accent px-5 py-2.5 text-[15px] font-medium text-on-accent transition-colors hover:bg-transparent hover:text-accent"
              >
                {site.kontak.cta}
              </a>
              <a
                href={mailto}
                className="tap-target text-[clamp(1rem,2.4vw,1.35rem)] text-text underline decoration-separator underline-offset-4 hover:decoration-accent"
              >
                {site.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-separator">
        <div className="mx-auto flex max-w-[76rem] flex-col gap-3 px-5 py-8 font-mono text-[11px] tracking-[0.08em] text-text-muted uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>
            {site.name} · {new Date().getFullYear()}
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
    </div>
  );
}