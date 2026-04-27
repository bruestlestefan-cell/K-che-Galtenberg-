"use client";

import { useState } from "react";

const todayShifts = [
  { time: "06:00 - 14:00", role: "Frühstück", team: ["Anna M.", "Thomas K."], status: "active" },
  { time: "11:00 - 15:00", role: "Mittagsservice", team: ["Max K.", "Lisa B."], status: "upcoming" },
  { time: "17:00 - 23:00", role: "Abendservice", team: ["Sarah W.", "Michael H.", "Julia F."], status: "upcoming" },
];

const quickStats = [
  { label: "Heute im Dienst", value: "12", icon: "users", color: "primary" },
  { label: "Offene Schichten", value: "3", icon: "calendar", color: "warning" },
  { label: "Neue Nachrichten", value: "5", icon: "message", color: "info" },
  { label: "Aktive Rezepte", value: "47", icon: "book", color: "success" },
];

const recentNews = [
  {
    id: 1,
    title: "Neue Saisonkarte ab Mai",
    preview: "Die neue Frühlingskarte ist ab dem 1. Mai verfügbar. Bitte alle Rezepte durchsehen...",
    time: "vor 2 Stunden",
    author: "Küchenchef Stefan",
    priority: "high",
  },
  {
    id: 2,
    title: "Teambesprechung Freitag",
    preview: "Wöchentliche Teambesprechung findet um 15:00 Uhr im Konferenzraum statt.",
    time: "vor 5 Stunden",
    author: "Management",
    priority: "normal",
  },
  {
    id: 3,
    title: "Neue Hygienevorschriften",
    preview: "Bitte beachtet die aktualisierten Hygienevorschriften im Anhang.",
    time: "gestern",
    author: "Qualitätsmanagement",
    priority: "normal",
  },
];

const upcomingShifts = [
  { day: "Morgen", date: "29. Apr", time: "11:00 - 19:00", role: "Service" },
  { day: "Mittwoch", date: "30. Apr", time: "17:00 - 23:00", role: "Abendservice" },
  { day: "Donnerstag", date: "1. Mai", time: "Frei", role: "" },
  { day: "Freitag", date: "2. Mai", time: "06:00 - 14:00", role: "Frühstück" },
];

export function Dashboard() {
  const [greeting] = useState(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Guten Morgen";
    if (hour < 18) return "Guten Tag";
    return "Guten Abend";
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">{greeting}, Max!</h1>
          <p className="text-muted-foreground mt-1">
            Hier ist dein Überblick für heute, {new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Schicht tauschen
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  stat.color === "primary"
                    ? "bg-primary/10 text-primary"
                    : stat.color === "warning"
                    ? "bg-warning/10 text-warning"
                    : stat.color === "info"
                    ? "bg-info/10 text-info"
                    : "bg-success/10 text-success"
                }`}
              >
                {stat.icon === "users" && (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                  </svg>
                )}
                {stat.icon === "calendar" && (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                )}
                {stat.icon === "message" && (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                  </svg>
                )}
                {stat.icon === "book" && (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                )}
              </div>
            </div>
            <p className="text-2xl font-semibold text-foreground mt-3">{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Shifts */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="font-semibold text-foreground">Heutige Schichten</h2>
            <a href="/schichtplan" className="text-sm text-primary hover:underline">
              Alle anzeigen
            </a>
          </div>
          <div className="p-4 space-y-3">
            {todayShifts.map((shift, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-4 p-3 rounded-lg border transition-colors ${
                  shift.status === "active"
                    ? "bg-primary/5 border-primary/30"
                    : "bg-muted/50 border-transparent hover:border-border"
                }`}
              >
                <div className="flex-shrink-0">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      shift.status === "active" ? "bg-primary animate-pulse" : "bg-muted-foreground"
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{shift.time}</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="text-muted-foreground">{shift.role}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex -space-x-2">
                      {shift.team.slice(0, 3).map((member, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded-full bg-secondary border-2 border-card flex items-center justify-center"
                        >
                          <span className="text-[10px] font-medium text-foreground">
                            {member.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">{shift.team.join(", ")}</span>
                  </div>
                </div>
                {shift.status === "active" && (
                  <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    Aktiv
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* My Schedule */}
        <div className="bg-card border border-border rounded-xl">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="font-semibold text-foreground">Meine Woche</h2>
          </div>
          <div className="p-4 space-y-2">
            {upcomingShifts.map((shift, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  shift.time === "Frei" ? "bg-success/5" : "hover:bg-muted/50"
                } transition-colors`}
              >
                <div>
                  <p className="font-medium text-foreground text-sm">{shift.day}</p>
                  <p className="text-xs text-muted-foreground">{shift.date}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${shift.time === "Frei" ? "text-success" : "text-foreground"}`}>
                    {shift.time}
                  </p>
                  {shift.role && <p className="text-xs text-muted-foreground">{shift.role}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent News */}
      <div className="bg-card border border-border rounded-xl">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-semibold text-foreground">Neueste Nachrichten</h2>
          <a href="/news" className="text-sm text-primary hover:underline">
            Alle anzeigen
          </a>
        </div>
        <div className="divide-y divide-border">
          {recentNews.map((news) => (
            <div key={news.id} className="p-4 hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                {news.priority === "high" && (
                  <span className="mt-1 w-2 h-2 rounded-full bg-destructive flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-foreground">{news.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{news.preview}</p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <span>{news.author}</span>
                    <span>·</span>
                    <span>{news.time}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
