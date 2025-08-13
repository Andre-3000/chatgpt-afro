export default function Home() {
  return (
    <main className="min-h-[100dvh]">
      <section className="relative mx-auto max-w-6xl px-6 pt-28 pb-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-black/30" />
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs text-amber-300">
          <span className="h-2 w-2 rounded-full bg-amber-400" /> Afro‑futurist theme preview
        </div>
        <h1 className="mt-6 text-balance text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Chat experiences for everyone
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base text-foreground/70 sm:text-lg">
          Build with intelligent assistants, designed with an African aesthetic—rich charcoal, gold accents, and emerald highlights.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="/chat"
            className="rounded-md bg-amber-400 px-5 py-3 text-sm font-medium text-zinc-900 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300"
          >
            Try the chat demo
          </a>
          <a
            href="#features"
            className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm font-medium text-emerald-200 transition hover:bg-emerald-500/20"
          >
            Explore features
          </a>
        </div>
        <div className="mt-14 overflow-hidden rounded-xl border border-emerald-500/20 bg-card/40 p-4 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="h-72 w-full rounded-lg bg-gradient-to-br from-emerald-900/40 via-emerald-700/20 to-amber-700/20 ring-1 ring-inset ring-white/10" />
          <div className="mt-3 text-xs text-foreground/50">Illustrative preview area</div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Fast & capable",
              desc: "Optimized UI shells with thoughtful defaults and accessible patterns.",
            },
            {
              title: "Beautiful by default",
              desc: "A palette inspired by African design—gold, emerald, and earthen warmth.",
            },
            {
              title: "Responsive & accessible",
              desc: "Works across devices with semantic HTML and ARIA where it matters.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-white/10 bg-card/40 p-6 shadow-sm ring-1 ring-inset ring-white/5"
            >
              <div className="h-10 w-10 rounded-md bg-emerald-600/30 ring-1 ring-emerald-400/30" />
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-emerald-600/10 p-10">
          <h2 className="text-2xl font-semibold tracking-tight">Start building</h2>
          <p className="mt-2 max-w-2xl text-sm text-foreground/70">
            Use this starter as a base to craft your own assistant experiences. The chat demo shows a minimal UX you can extend.
          </p>
          <div className="mt-6">
            <a
              href="/chat"
              className="inline-flex items-center rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
            >
              Open chat demo
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
