export function Ambience() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
      alt: "Restaurant Innenbereich",
      className: "col-span-2 row-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop",
      alt: "Gemütliche Sitzecke",
      className: "col-span-1 row-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=1974&auto=format&fit=crop",
      alt: "Terrasse mit Bergblick",
      className: "col-span-1 row-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1560053608-13721e0d69e8?q=80&w=2071&auto=format&fit=crop",
      alt: "Bar Bereich",
      className: "col-span-1 row-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1974&auto=format&fit=crop",
      alt: "Private Dining",
      className: "col-span-1 row-span-1",
    },
  ];

  return (
    <section id="ambience" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <div className="max-w-xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Unser Ambiente
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl font-light text-foreground md:text-5xl">
              <span className="text-balance">
                Ein Ort der Wärme und Gastfreundschaft
              </span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            Rustikaler Charme trifft auf zeitgemäßes Design. Unser Restaurant
            bietet den perfekten Rahmen für unvergessliche Momente.
          </p>
        </div>

        {/* Image Grid */}
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group overflow-hidden rounded-xl ${image.className}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <svg
                className="h-6 w-6 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-playfair)] text-xl font-medium text-foreground">
              Panoramablick
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Atemberaubende Aussicht auf die Tiroler Bergwelt
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <svg
                className="h-6 w-6 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-playfair)] text-xl font-medium text-foreground">
              Private Events
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Separater Raum für bis zu 30 Personen
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <svg
                className="h-6 w-6 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-playfair)] text-xl font-medium text-foreground">
              Sonnenterrasse
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Genießen Sie alpine Küche unter freiem Himmel
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
