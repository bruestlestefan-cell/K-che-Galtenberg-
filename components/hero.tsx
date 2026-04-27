import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-white/80">
          Alpine Kulinarik seit 1892
        </p>
        <h1 className="font-[family-name:var(--font-playfair)] text-5xl font-light leading-tight text-white md:text-7xl lg:text-8xl">
          <span className="block text-balance">Galtenberg</span>
          <span className="mt-2 block italic">Küche</span>
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/80">
          Wo Tradition auf Innovation trifft. Erleben Sie die Aromen der Tiroler
          Alpen in einem unvergesslichen kulinarischen Erlebnis.
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <Link
            href="#menu"
            className="group flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-medium text-foreground transition-all hover:bg-white/90"
          >
            Speisekarte entdecken
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
          <Link
            href="#reservation"
            className="rounded-full border border-white/40 px-8 py-4 text-sm font-medium text-white transition-all hover:bg-white/10"
          >
            Tisch reservieren
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest text-white/60">
            Scroll
          </span>
          <div className="h-12 w-px bg-gradient-to-b from-white/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
