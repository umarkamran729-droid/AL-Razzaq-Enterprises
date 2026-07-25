const BRASS = "#e0902a";

export function PortraitFocus() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white antialiased">
      <div className="flex items-center justify-between px-8 py-5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-md bg-white font-black text-zinc-950">A</div>
          <div className="leading-none">
            <div className="text-sm font-bold tracking-wide">AL RAZZAQ</div>
            <div className="text-[0.6rem] tracking-[0.25em] text-zinc-400">ENTERPRISES</div>
          </div>
        </div>
        <div className="hidden gap-7 text-xs font-semibold text-zinc-300 md:flex">
          <span>HOME</span><span style={{ color: BRASS }}>ABOUT</span><span>PRODUCTS</span><span>SERVICES</span><span>CONTACT</span>
        </div>
      </div>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 right-1/3 h-[34rem] w-[34rem] rounded-full blur-3xl" style={{ background: `${BRASS}14` }} />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-8 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* text */}
          <div>
            <span className="mb-5 block text-xs font-bold uppercase tracking-[0.28em]" style={{ color: BRASS }}>
              About AL Razzaq
            </span>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Industrial machinery, sourced from the world&rsquo;s best manufacturers.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400">
              Founded by Kamran Hafeez, a qualified electrical engineer with 20+ years in large-scale industrial manufacturing.
            </p>
            <div className="mt-9 flex flex-wrap gap-10">
              {[
                { n: "20+", label: "Years Experience" },
                { n: "25+", label: "Equipment Categories" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-4xl font-bold" style={{ color: BRASS }}>{s.n}</div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-wider text-zinc-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* portrait */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 rounded-3xl" style={{ background: `linear-gradient(160deg, ${BRASS}44, transparent 60%)` }} />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50">
              <img src="/__mockup/images/kamran-hafeez.jpg" alt="Kamran Hafeez, Founder" className="block aspect-[4/5] w-full object-cover object-top" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/90 to-transparent p-5">
                <div className="text-base font-bold">Kamran Hafeez</div>
                <div className="text-xs text-zinc-300">Founder &amp; Electrical Engineer</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
