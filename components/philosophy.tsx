export function Philosophy() {
  const values = [
    {
      number: "01",
      title: "Regionale Zutaten",
      description:
        "Wir beziehen unsere Produkte direkt von lokalen Bauern und Produzenten aus dem Alpbachtal.",
    },
    {
      number: "02",
      title: "Handwerkliche Tradition",
      description:
        "Überlieferte Rezepte und Techniken, verfeinert über vier Generationen unserer Familie.",
    },
    {
      number: "03",
      title: "Saisonale Küche",
      description:
        "Unser Menü wechselt mit den Jahreszeiten und spiegelt die Vielfalt der alpinen Natur wider.",
    },
  ];

  return (
    <section id="philosophy" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left Column - Text */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Unsere Philosophie
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl font-light leading-tight text-foreground md:text-5xl">
              <span className="text-balance">
                Authentische Küche aus dem Herzen der Alpen
              </span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Die Galtenberg Küche steht für eine tiefe Verbundenheit mit der
              Natur und den Menschen unserer Region. Jedes Gericht erzählt eine
              Geschichte von Respekt, Leidenschaft und der Schönheit der
              Einfachheit.
            </p>

            <div className="mt-12 space-y-8">
              {values.map((value) => (
                <div
                  key={value.number}
                  className="group flex gap-6 border-l-2 border-border pl-6 transition-colors hover:border-primary"
                >
                  <span className="font-[family-name:var(--font-playfair)] text-3xl font-light text-primary/50">
                    {value.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop"
                alt="Koch bei der Zubereitung"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 hidden rounded-xl bg-card p-6 shadow-xl lg:block">
              <p className="font-[family-name:var(--font-playfair)] text-4xl font-light text-primary">
                130+
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Jahre Familientradition
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
