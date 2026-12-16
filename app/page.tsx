import { mailto, site } from "@/site.config";

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function Page() {
  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-separator bg-canvas">
        <div className="mx-auto flex max-w-[68rem] items-center justify-between gap-6 px-6 py-4">
          <a href="#atas" className="text-[15px] font-semibold tracking-tight">
            {site.name}
          </a>
          <nav aria-label="Utama" className="hidden gap-8 text-[15px] text-text-muted sm:flex">
            {site.nav.slice(0, 3).map((n) => (
              <a key={n.href} href={n.href} className="hover:text-text">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={mailto}
            className="border border-accent bg-accent px-4 py-2.5 text-[14px] text-on-accent transition-colors hover:border-inverse hover:bg-inverse"
          >
            Hubungi kami
          </a>
        </div>
      </header>

      <main id="atas">
        <section className="mx-auto max-w-[68rem] px-6 pt-20 pb-16">
          <h1 className="max-w-[48rem] font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-[1.03]">
            {site.hero.title} <mark className="bg-highlight px-1.5 text-text">{site.hero.highlight}</mark>
          </h1>

          <div className="mt-12 grid gap-10 border-t border-separator pt-8 sm:grid-cols-[1.05fr_0.95fr] sm:gap-16">
            <div>
              <p className="max-w-[34rem] text-text-muted">{site.hero.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  href={mailto}
                  className="border border-accent bg-accent px-5 py-2.5 text-[15px] text-on-accent transition-colors hover:border-inverse hover:bg-inverse"
                >
                  {site.hero.primaryCta}
                </a>
                <a
                  href="#karya"
                  className="tap-target text-[15px] underline decoration-separator decoration-1 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {site.hero.secondaryCta}
                </a>
              </div>
            </div>

            {site.status.items.length > 0 && (
              <div>
                <h2 className="text-[15px] font-semibold">{site.status.title}</h2>
                <ol className="mt-4 divide-y divide-separator border-y border-separator">
                  {site.status.items.map((d) => (
                    <li key={d.nama} className="flex items-baseline justify-between gap-4 py-3">
                      <span className="text-[15px]">{d.nama}</span>
                      <span className={d.status === "dipakai" ? "text-[14px] text-text-muted" : "text-[14px] text-accent"}>
                        {d.status}
                      </span>
                    </li>
                  ))}
                </ol>
                {site.status.note && <p className="mt-3 text-[14px] text-text-muted">{site.status.note}</p>}
              </div>
            )}
          </div>
        </section>

        {site.layanan.items.length > 0 && (
          <section id="layanan" className="border-t border-separator">
            <div className="mx-auto grid max-w-[68rem] gap-8 px-6 py-16 md:grid-cols-[15rem_1fr] md:gap-16">
              <div>
                <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-tight">{site.layanan.title}</h2>
                {site.layanan.intro && (
                  <p className="mt-4 max-w-[24rem] text-[15px] text-text-muted">{site.layanan.intro}</p>
                )}
              </div>
              <ol className="divide-y divide-separator border-t border-separator">
                {site.layanan.items.map((l, i) => (
                  <li key={l.t} className="grid gap-2 py-6 sm:grid-cols-[2.5rem_1fr] sm:gap-6">
                    <span className="font-display text-[1.4rem] leading-none text-text-muted">{num(i)}</span>
                    <div>
                      <h3 className="font-display text-[1.35rem] leading-snug">{l.t}</h3>
                      <p className="mt-2 max-w-[38rem] text-[15px] text-text-muted">{l.d}</p>
                      {l.alat && <p className="mt-3 text-[14px] text-text-muted">{l.alat}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {site.proses.items.length > 0 && (
          <section id="proses" className="border-t border-separator">
            <div className="mx-auto max-w-[68rem] px-6 py-16">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)]">{site.proses.title}</h2>
                {site.proses.intro && <p className="max-w-[26rem] text-[15px] text-text-muted">{site.proses.intro}</p>}
              </div>
              <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {site.proses.items.map((p, i) => (
                  <li key={p.t} className="border-t border-inverse pt-4">
                    <span className="font-display text-[2rem] leading-none">{num(i)}</span>
                    <h3 className="mt-3 font-display text-[1.25rem]">{p.t}</h3>
                    <p className="mt-2 text-[15px] text-text-muted">{p.d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {site.karya.items.length > 0 && (
          <section id="karya" className="border-t border-separator">
            <div className="mx-auto max-w-[68rem] px-6 py-16">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)]">{site.karya.title}</h2>
                {site.karya.note && <p className="max-w-[24rem] text-[14px] text-text-muted">{site.karya.note}</p>}
              </div>
              <ul className="mt-8 border-b border-separator">
                {site.karya.items.map((k, i) => (
                  <li key={k.nama} className="border-t border-separator">
                    <a href={k.href} className="group grid gap-3 py-8 sm:grid-cols-[2.5rem_1fr_11rem] sm:gap-8">
                      <span className="text-[14px] text-text-muted">{num(i)}</span>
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
        )}

        {site.tanya.items.length > 0 && (
          <section id="tanya" className="border-t border-separator">
            <div className="mx-auto grid max-w-[68rem] gap-10 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
              <div>
                <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-tight">{site.tanya.title}</h2>
                {site.tanya.intro && <p className="mt-4 max-w-[24rem] text-[15px] text-text-muted">{site.tanya.intro}</p>}
              </div>
              <div className="divide-y divide-separator border-y border-separator">
                {site.tanya.items.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="tap-target flex cursor-pointer items-center justify-between gap-6 py-4 text-[17px] font-medium">
                      {f.q}
                      <span aria-hidden="true" className="text-[20px] leading-none text-accent transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="pb-5 pr-8 text-[15px] text-text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="border-t border-separator bg-inverse text-on-inverse">
          <div className="mx-auto grid max-w-[68rem] items-end gap-8 px-6 py-14 sm:grid-cols-[1fr_auto]">
            <h2 className="max-w-[38rem] font-display text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">{site.kontak.title}</h2>
            <div className="justify-self-start sm:justify-self-end">
              <a
                href={mailto}
                className="inline-block border border-on-inverse px-5 py-2.5 text-[15px] text-on-inverse transition-colors hover:bg-canvas hover:text-text"
              >
                {site.kontak.cta}
              </a>
              <p className="mt-3 text-[14px] text-on-inverse/80">{site.email}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-separator">
        <div className="mx-auto flex max-w-[68rem] flex-col gap-4 px-6 py-8 text-[14px] text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <span className="font-semibold">{site.name}</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-6">
            {site.nav.map((n) => (
              <a key={n.label} href={n.href} className="hover:text-text">
                {n.label}
              </a>
            ))}
            <a href={mailto} className="hover:text-text">
              {site.email}
            </a>
          </nav>
          <span>{new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}