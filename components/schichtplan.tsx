"use client";

import { useState } from "react";

const weekDays = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const currentWeek = [
  { day: "Mo", date: 28 },
  { day: "Di", date: 29 },
  { day: "Mi", date: 30 },
  { day: "Do", date: 1 },
  { day: "Fr", date: 2 },
  { day: "Sa", date: 3 },
  { day: "So", date: 4 },
];

const shifts = {
  28: [
    { time: "06:00 - 14:00", role: "Frühstück", employee: "Max K.", color: "primary" },
    { time: "11:00 - 15:00", role: "Mittag", employee: "Lisa B.", color: "info" },
    { time: "17:00 - 23:00", role: "Abend", employee: "Sarah W.", color: "warning" },
  ],
  29: [
    { time: "11:00 - 19:00", role: "Service", employee: "Max K.", color: "primary" },
    { time: "06:00 - 14:00", role: "Frühstück", employee: "Anna M.", color: "info" },
    { time: "17:00 - 23:00", role: "Abend", employee: "Michael H.", color: "warning" },
  ],
  30: [
    { time: "17:00 - 23:00", role: "Abend", employee: "Max K.", color: "primary" },
    { time: "06:00 - 14:00", role: "Frühstück", employee: "Thomas K.", color: "info" },
    { time: "11:00 - 15:00", role: "Mittag", employee: "Julia F.", color: "warning" },
  ],
  1: [
    { time: "Frei", role: "", employee: "Max K.", color: "success" },
    { time: "06:00 - 14:00", role: "Frühstück", employee: "Lisa B.", color: "info" },
    { time: "17:00 - 23:00", role: "Abend", employee: "Sarah W.", color: "warning" },
  ],
  2: [
    { time: "06:00 - 14:00", role: "Frühstück", employee: "Max K.", color: "primary" },
    { time: "11:00 - 19:00", role: "Service", employee: "Anna M.", color: "info" },
    { time: "17:00 - 23:00", role: "Abend", employee: "Thomas K.", color: "warning" },
  ],
  3: [
    { time: "11:00 - 19:00", role: "Service", employee: "Max K.", color: "primary" },
    { time: "06:00 - 14:00", role: "Frühstück", employee: "Michael H.", color: "info" },
    { time: "17:00 - 23:00", role: "Abend", employee: "Julia F.", color: "warning" },
  ],
  4: [
    { time: "Frei", role: "", employee: "Max K.", color: "success" },
    { time: "11:00 - 19:00", role: "Service", employee: "Lisa B.", color: "info" },
    { time: "17:00 - 23:00", role: "Abend", employee: "Anna M.", color: "warning" },
  ],
};

const openShifts = [
  { date: "29. Apr", time: "06:00 - 14:00", role: "Frühstück", needed: 1 },
  { date: "3. Mai", time: "17:00 - 23:00", role: "Abendservice", needed: 2 },
  { date: "5. Mai", time: "11:00 - 15:00", role: "Mittagsservice", needed: 1 },
];

export function Schichtplan() {
  const [selectedDay, setSelectedDay] = useState(28);
  const [view, setView] = useState<"week" | "list">("week");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Schichtplan</h1>
          <p className="text-muted-foreground mt-1">April - Mai 2025</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setView("week")}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                view === "week" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Woche
            </button>
            <button
              onClick={() => setView("list")}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                view === "list" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Liste
            </button>
          </div>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors">
            Schicht tauschen
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar View */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl">
          {/* Week Navigation */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h2 className="font-semibold text-foreground">28. Apr - 4. Mai 2025</h2>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Week Days */}
          <div className="grid grid-cols-7 border-b border-border">
            {currentWeek.map((day, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedDay(day.date)}
                className={`p-4 text-center transition-colors ${
                  selectedDay === day.date
                    ? "bg-primary/10 border-b-2 border-primary"
                    : "hover:bg-muted/50"
                }`}
              >
                <p className="text-xs text-muted-foreground mb-1">{day.day}</p>
                <p className={`text-lg font-semibold ${selectedDay === day.date ? "text-primary" : "text-foreground"}`}>
                  {day.date}
                </p>
              </button>
            ))}
          </div>

          {/* Day Details */}
          <div className="p-4">
            <h3 className="font-medium text-foreground mb-4">
              {weekDays[currentWeek.findIndex((d) => d.date === selectedDay)]}, {selectedDay}. {selectedDay <= 30 ? "April" : "Mai"}
            </h3>
            <div className="space-y-3">
              {(shifts[selectedDay as keyof typeof shifts] || []).map((shift, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-4 p-4 rounded-lg border transition-all ${
                    shift.employee === "Max K."
                      ? "bg-primary/5 border-primary/30"
                      : "bg-muted/30 border-transparent"
                  }`}
                >
                  <div
                    className={`w-1 h-12 rounded-full ${
                      shift.color === "primary"
                        ? "bg-primary"
                        : shift.color === "info"
                        ? "bg-info"
                        : shift.color === "warning"
                        ? "bg-warning"
                        : "bg-success"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${shift.time === "Frei" ? "text-success" : "text-foreground"}`}>
                        {shift.time}
                      </span>
                      {shift.role && (
                        <>
                          <span className="text-muted-foreground">·</span>
                          <span className="text-muted-foreground">{shift.role}</span>
                        </>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{shift.employee}</p>
                  </div>
                  {shift.employee === "Max K." && shift.time !== "Frei" && (
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      Meine Schicht
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Open Shifts */}
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl">
            <div className="p-4 border-b border-border">
              <h2 className="font-semibold text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-warning animate-pulse" />
                Offene Schichten
              </h2>
            </div>
            <div className="p-4 space-y-3">
              {openShifts.map((shift, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg border border-warning/30 bg-warning/5 hover:bg-warning/10 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground text-sm">{shift.date}</p>
                      <p className="text-xs text-muted-foreground">{shift.time}</p>
                    </div>
                    <span className="px-2 py-1 bg-warning/20 text-warning text-xs font-medium rounded-full">
                      {shift.needed} gesucht
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{shift.role}</p>
                  <button className="mt-3 w-full py-2 bg-warning/10 hover:bg-warning/20 text-warning font-medium text-sm rounded-lg transition-colors">
                    Übernehmen
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-medium text-foreground text-sm mb-3">Legende</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground">Meine Schicht</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-info" />
                <span className="text-sm text-muted-foreground">Frühschicht</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-warning" />
                <span className="text-sm text-muted-foreground">Spätschicht</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-success" />
                <span className="text-sm text-muted-foreground">Frei</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
