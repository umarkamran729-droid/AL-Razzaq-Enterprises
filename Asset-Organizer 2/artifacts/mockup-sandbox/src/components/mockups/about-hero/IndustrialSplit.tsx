const BRASS = "#e0902a";

export function IndustrialSplit() {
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
        <div className="pointer-events-none absolute -top-40 -right-40 h-[34rem] w-[34rem] rounded-full blur-3xl" style={{ background: `${BRASS}18` }} />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-8 py-20 lg:grid-cols-2 lg:gap-16">
          {/* text */}
          <div>
            <span className="mb-5 block text-xs font-bold uppercase tracking-[0.28em]" style={{ color: BRASS }}>
              About AL Razzaq
            </span>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Industrial machinery, sourced from the world&rsquo;s best manufacturers.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400">
              We bridge world-class European and global factories with clients across Asia and Africa, advising from real operational experience.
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

          {/* industrial image */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50" style={{ boxShadow: `0 0 0 1px ${BRASS}33, 0 25px 50px -12px rgba(0,0,0,.6)` }}>
              <img src="/__mockup/images/automation.jpg" alt="Industrial automation line" className="block h-[420px] w-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-xl border border-white/10 bg-zinc-900/90 px-5 py-4 backdrop-blur">
              <div className="text-2xl font-bold" style={{ color: BRASS }}>FAT</div>
              <div className="text-[0.65rem] uppercase tracking-wider text-zinc-400">Factory tested in Europe</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
