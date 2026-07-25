const BRASS = "#e0902a";

export function BoldText() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white antialiased">
      {/* faux top bar for context */}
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

      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 right-1/4 h-[36rem] w-[36rem] rounded-full blur-3xl" style={{ background: `${BRASS}18` }} />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.4) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-8 pt-24 pb-28 text-center">
          <span className="mb-6 inline-block text-xs font-bold uppercase tracking-[0.3em]" style={{ color: BRASS }}>
            About AL Razzaq
          </span>
          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Industrial machinery, sourced from the world&rsquo;s best manufacturers.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
            A sourcing partner with real operational experience, bridging world-class European and global factories with clients across Asia and Africa.
          </p>

          <div className="mt-12 flex items-center justify-center gap-12">
            {[
              { n: "20+", label: "Years Experience" },
              { n: "25+", label: "Equipment Categories" },
            ].map((s) => (
              <div key={s.label} className="text-left">
                <div className="text-4xl font-bold" style={{ color: BRASS }}>{s.n}</div>
                <div className="mt-1 text-xs font-bold uppercase tracking-wider text-zinc-400">{s.label}</div>
              </div>
            ))}
            <div className="hidden h-12 w-px bg-white/10 sm:block" />
            <div className="hidden items-center gap-2 text-xs font-semibold text-zinc-300 sm:flex">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: BRASS }} />
              Trusted exporter since 2005
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
