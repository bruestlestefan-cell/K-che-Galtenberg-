"use client";

import { useState } from "react";

const menuCategories = [
  {
    id: "vorspeisen",
    name: "Vorspeisen",
    dishes: [
      {
        name: "Tiroler Speckknödel",
        description:
          "Hausgemachte Knödel mit geräuchertem Speck, serviert in klarer Rindssuppe",
        price: "14",
      },
      {
        name: "Alpkäse-Variation",
        description:
          "Selektion von drei gereiften Bergkäsesorten mit Feigensenf und Nussbrot",
        price: "18",
      },
      {
        name: "Gebeizter Alpensaibling",
        description:
          "Zart gebeizter Saibling mit Meerrettichschaum und Wachtelei",
        price: "22",
      },
    ],
  },
  {
    id: "hauptgerichte",
    name: "Hauptgerichte",
    dishes: [
      {
        name: "Wildragout vom Alpbachtaler Hirsch",
        description:
          "Geschmortes Hirschragout mit Serviettenknödeln und Preiselbeeren",
        price: "38",
      },
      {
        name: "Kalbstafelspitz",
        description:
          "Klassisch gekochtes Kalb mit Schnittlauchsauce und Rösti",
        price: "34",
      },
      {
        name: "Forelle aus dem Alpbach",
        description:
          "Im Ganzen gebratene Forelle mit Mandelbutter und Petersilienkartoffeln",
        price: "32",
      },
      {
        name: "Kaspressknödel",
        description:
          "Knusprig gebratene Käseknödel auf Sauerkraut mit brauner Butter",
        price: "24",
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    dishes: [
      {
        name: "Kaiserschmarrn",
        description:
          "Flaumiger Schmarrn mit Rosinen, Zwetschgenröster und Vanillesauce",
        price: "16",
      },
      {
        name: "Topfenstrudel",
        description: "Warmer Strudel mit Bergquark, Zitrone und Vanilleeis",
        price: "14",
      },
      {
        name: "Schokoladen-Soufflé",
        description:
          "Warmes Soufflé aus Tiroler Schokolade mit Himbeersorbet",
        price: "18",
      },
    ],
  },
];

export function Menu() {
  const [activeCategory, setActiveCategory] = useState("hauptgerichte");

  return (
    <section id="menu" className="bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Unsere Speisekarte
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl font-light text-foreground md:text-5xl">
            <span className="text-balance">Kulinarische Highlights</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Eine Auswahl unserer beliebtesten Gerichte, zubereitet mit
            saisonalen Zutaten aus der Region.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-card/80 hover:text-foreground"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="mt-12">
          {menuCategories.map((category) => (
            <div
              key={category.id}
              className={`grid gap-6 md:grid-cols-2 ${
                activeCategory === category.id ? "block" : "hidden"
              }`}
            >
              {category.dishes.map((dish) => (
                <div
                  key={dish.name}
                  className="group rounded-xl bg-card p-6 transition-all hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-[family-name:var(--font-playfair)] text-xl font-medium text-foreground">
                        {dish.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {dish.description}
                      </p>
                    </div>
                    <span className="font-[family-name:var(--font-playfair)] text-2xl font-light text-primary">
                      {dish.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            Vollständige Speisekarte als PDF
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
