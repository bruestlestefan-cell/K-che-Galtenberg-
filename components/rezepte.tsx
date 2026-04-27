"use client";

import { useState } from "react";

const categories = [
  { id: "all", name: "Alle" },
  { id: "vorspeisen", name: "Vorspeisen" },
  { id: "hauptgerichte", name: "Hauptgerichte" },
  { id: "desserts", name: "Desserts" },
  { id: "drinks", name: "Getränke" },
];

const recipes = [
  {
    id: 1,
    name: "Tiroler Gröstl",
    category: "hauptgerichte",
    time: "35 min",
    difficulty: "Mittel",
    image: "/placeholder.svg?height=200&width=300",
    tags: ["Klassiker", "Regional"],
    portions: 4,
  },
  {
    id: 2,
    name: "Kaiserschmarrn",
    category: "desserts",
    time: "25 min",
    difficulty: "Einfach",
    image: "/placeholder.svg?height=200&width=300",
    tags: ["Süßspeise", "Klassiker"],
    portions: 2,
  },
  {
    id: 3,
    name: "Kaspressknödel",
    category: "vorspeisen",
    time: "45 min",
    difficulty: "Mittel",
    image: "/placeholder.svg?height=200&width=300",
    tags: ["Vegetarisch", "Regional"],
    portions: 4,
  },
  {
    id: 4,
    name: "Wiener Schnitzel",
    category: "hauptgerichte",
    time: "30 min",
    difficulty: "Mittel",
    image: "/placeholder.svg?height=200&width=300",
    tags: ["Klassiker"],
    portions: 1,
  },
  {
    id: 5,
    name: "Apfelstrudel",
    category: "desserts",
    time: "60 min",
    difficulty: "Schwer",
    image: "/placeholder.svg?height=200&width=300",
    tags: ["Süßspeise", "Klassiker"],
    portions: 8,
  },
  {
    id: 6,
    name: "Tiroler Speckknödel",
    category: "hauptgerichte",
    time: "40 min",
    difficulty: "Mittel",
    image: "/placeholder.svg?height=200&width=300",
    tags: ["Regional", "Traditionell"],
    portions: 4,
  },
  {
    id: 7,
    name: "Hugo Spritz",
    category: "drinks",
    time: "5 min",
    difficulty: "Einfach",
    image: "/placeholder.svg?height=200&width=300",
    tags: ["Aperitif", "Sommer"],
    portions: 1,
  },
  {
    id: 8,
    name: "Frittatensuppe",
    category: "vorspeisen",
    time: "20 min",
    difficulty: "Einfach",
    image: "/placeholder.svg?height=200&width=300",
    tags: ["Suppe", "Klassiker"],
    portions: 4,
  },
];

export function Rezepte() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState<number | null>(null);

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesCategory = activeCategory === "all" || recipe.category === activeCategory;
    const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Rezepte</h1>
          <p className="text-muted-foreground mt-1">{recipes.length} Rezepte verfügbar</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="text"
            placeholder="Rezept suchen..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              activeCategory === cat.id
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Recipe Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredRecipes.map((recipe) => (
          <button
            key={recipe.id}
            onClick={() => setSelectedRecipe(recipe.id)}
            className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all text-left group"
          >
            <div className="aspect-video bg-muted relative overflow-hidden">
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 flex gap-1">
                {recipe.tags.slice(0, 1).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-background/80 backdrop-blur-sm text-foreground text-xs font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {recipe.name}
              </h3>
              <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {recipe.time}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                  </svg>
                  {recipe.portions} Port.
                </span>
              </div>
              <div className="mt-3">
                <span
                  className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                    recipe.difficulty === "Einfach"
                      ? "bg-success/10 text-success"
                      : recipe.difficulty === "Mittel"
                      ? "bg-warning/10 text-warning"
                      : "bg-destructive/10 text-destructive"
                  }`}
                >
                  {recipe.difficulty}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in">
            <div className="relative">
              <img
                src={recipes.find((r) => r.id === selectedRecipe)?.image}
                alt=""
                className="w-full aspect-video object-cover"
              />
              <button
                onClick={() => setSelectedRecipe(null)}
                className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
              >
                <svg className="w-5 h-5 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-foreground">
                {recipes.find((r) => r.id === selectedRecipe)?.name}
              </h2>
              <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {recipes.find((r) => r.id === selectedRecipe)?.time}
                </span>
                <span>{recipes.find((r) => r.id === selectedRecipe)?.difficulty}</span>
                <span>{recipes.find((r) => r.id === selectedRecipe)?.portions} Portionen</span>
              </div>

              <div className="mt-6">
                <h3 className="font-semibold text-foreground mb-3">Zutaten</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    500g Kartoffeln
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    200g Speck
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    1 Zwiebel
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    4 Eier
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Salz, Pfeffer, Kümmel
                  </li>
                </ul>
              </div>

              <div className="mt-6">
                <h3 className="font-semibold text-foreground mb-3">Zubereitung</h3>
                <ol className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center justify-center">
                      1
                    </span>
                    <span>Kartoffeln kochen, schälen und in Scheiben schneiden.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center justify-center">
                      2
                    </span>
                    <span>Speck würfeln und in einer Pfanne knusprig braten.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center justify-center">
                      3
                    </span>
                    <span>Zwiebel hinzufügen und glasig dünsten.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center justify-center">
                      4
                    </span>
                    <span>Kartoffelscheiben dazugeben und goldbraun braten.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center justify-center">
                      5
                    </span>
                    <span>Mit Spiegelei servieren und mit Schnittlauch garnieren.</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
