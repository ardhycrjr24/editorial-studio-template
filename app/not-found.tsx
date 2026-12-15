export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center px-5">
      <p className="font-mono text-[11px] tracking-[0.18em] text-clay">ERROR 404</p>
      <h1 className="mt-4 font-display text-4xl leading-tight">Halaman yang dicari tidak ada.</h1>
      <p className="mt-4 text-[15px] leading-relaxed text-ash">
        Mungkin sudah dipindahkan atau tautannya salah ketik.
      </p>
      <a
        href="/"
        className="mt-8 w-fit rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-card transition-colors hover:bg-clay"
      >
        Kembali ke beranda
      </a>
    </main>
  );
}
