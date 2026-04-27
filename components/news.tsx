"use client";

import { useState } from "react";

const newsItems = [
  {
    id: 1,
    title: "Neue Saisonkarte ab Mai",
    content: "Die neue Frühlingskarte ist ab dem 1. Mai verfügbar. Bitte schaut euch alle neuen Rezepte in der App an und macht euch mit den Zutaten vertraut. Die wichtigsten Änderungen betreffen die Vorspeisen und Desserts.",
    author: "Küchenchef Stefan",
    authorRole: "Küchenchef",
    time: "vor 2 Stunden",
    date: "28. April 2025",
    priority: "high",
    category: "Küche",
    comments: 5,
    pinned: true,
  },
  {
    id: 2,
    title: "Teambesprechung Freitag",
    content: "Die wöchentliche Teambesprechung findet am Freitag um 15:00 Uhr im Konferenzraum statt. Themen: Sommersaison-Vorbereitung, neue Mitarbeiter, Feedback zum letzten Event. Teilnahme ist für alle Abteilungsleiter verpflichtend.",
    author: "Maria Hofer",
    authorRole: "Management",
    time: "vor 5 Stunden",
    date: "28. April 2025",
    priority: "normal",
    category: "Team",
    comments: 2,
    pinned: false,
  },
  {
    id: 3,
    title: "Neue Hygienevorschriften",
    content: "Ab sofort gelten die aktualisierten Hygienevorschriften. Bitte lest euch die Änderungen im Anhang durch und bestätigt die Kenntnisnahme. Bei Fragen wendet euch an das Qualitätsmanagement.",
    author: "Dr. Peter Müller",
    authorRole: "Qualitätsmanagement",
    time: "gestern",
    date: "27. April 2025",
    priority: "high",
    category: "Wichtig",
    comments: 8,
    pinned: false,
  },
  {
    id: 4,
    title: "Mitarbeiter des Monats: Lisa B.",
    content: "Wir gratulieren Lisa B. zum Mitarbeiter des Monats April! Lisa hat durch ihren außergewöhnlichen Service und ihre Teamfähigkeit überzeugt. Herzlichen Glückwunsch!",
    author: "Geschäftsführung",
    authorRole: "Management",
    time: "vor 2 Tagen",
    date: "26. April 2025",
    priority: "normal",
    category: "Team",
    comments: 15,
    pinned: false,
  },
  {
    id: 5,
    title: "Sommersaison-Vorbereitung",
    content: "Die Vorbereitungen für die Sommersaison laufen. Ab Mai werden wir die Terrasse wieder öffnen. Das Serviceteam wird entsprechend eingeteilt. Details folgen in der Teambesprechung.",
    author: "Johann Galtenberg",
    authorRole: "Geschäftsführer",
    time: "vor 3 Tagen",
    date: "25. April 2025",
    priority: "normal",
    category: "Betrieb",
    comments: 3,
    pinned: false,
  },
];

const categories = ["Alle", "Wichtig", "Küche", "Team", "Betrieb"];

export function News() {
  const [activeCategory, setActiveCategory] = useState("Alle");
  const [expandedNews, setExpandedNews] = useState<number | null>(null);

  const filteredNews = newsItems.filter(
    (item) => activeCategory === "Alle" || item.category === activeCategory
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Nachrichten</h1>
          <p className="text-muted-foreground mt-1">Bleib auf dem Laufenden</p>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News List */}
      <div className="space-y-4">
        {filteredNews.map((news) => (
          <article
            key={news.id}
            className={`bg-card border rounded-xl overflow-hidden transition-all ${
              news.pinned ? "border-primary/50" : "border-border"
            } ${expandedNews === news.id ? "ring-2 ring-primary/20" : ""}`}
          >
            {news.pinned && (
              <div className="bg-primary/10 px-4 py-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.293 15.707a1 1 0 010-1.414L14.586 10l-4.293-4.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" />
                  <path d="M4.293 15.707a1 1 0 010-1.414L8.586 10 4.293 5.707a1 1 0 011.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" />
                </svg>
                <span className="text-xs font-medium text-primary">Angepinnt</span>
              </div>
            )}
            
            <div className="p-4 sm:p-6">
              <div className="flex items-start gap-4">
                {/* Author Avatar */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-sm font-medium text-foreground">
                    {news.author.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="font-semibold text-foreground">{news.title}</h2>
                        {news.priority === "high" && (
                          <span className="px-2 py-0.5 bg-destructive/10 text-destructive text-xs font-medium rounded-full">
                            Wichtig
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">{news.author}</span>
                        <span>·</span>
                        <span>{news.authorRole}</span>
                        <span>·</span>
                        <span>{news.time}</span>
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                      {news.category}
                    </span>
                  </div>

                  {/* Content */}
                  <p className={`mt-3 text-muted-foreground ${expandedNews === news.id ? "" : "line-clamp-2"}`}>
                    {news.content}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center gap-4 mt-4">
                    <button
                      onClick={() => setExpandedNews(expandedNews === news.id ? null : news.id)}
                      className="text-sm text-primary hover:underline font-medium"
                    >
                      {expandedNews === news.id ? "Weniger anzeigen" : "Mehr lesen"}
                    </button>
                    <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                      </svg>
                      {news.comments} Kommentare
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
