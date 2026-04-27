"use client"

import { useState, useMemo } from "react"
import { useAppStore } from "@/lib/store"
import { TRANSLATIONS } from "@/lib/data"
import { WeekSelector } from "@/components/week-selector"
import { MenuCard } from "@/components/menu-card"
import { Search } from "lucide-react"

export function MenuView() {
  const { lang, week, menu } = useAppStore()
  const t = TRANSLATIONS[lang]
  const [search, setSearch] = useState("")
  
  const days = menu[lang][week]
  
  const filteredDays = useMemo(() => {
    if (!search.trim()) return days
    const q = search.toLowerCase()
    return days.filter(day => {
      const text = day.day + ' ' + Object.values(day.items).join(' ')
      return text.toLowerCase().includes(q)
    })
  }, [days, search])
  
  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t.menu} Sommer 2026</h2>
            <p className="text-muted-foreground">{t.week} {week}</p>
          </div>
          <div className="flex items-center gap-4">
            <WeekSelector />
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder={t.search}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 bg-input border border-border rounded-full text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDays.length > 0 ? (
          filteredDays.map((day, index) => (
            <MenuCard key={index} menuItem={day} />
          ))
        ) : (
          <div className="col-span-full bg-card border border-border rounded-3xl p-6 text-center">
            <p className="text-muted-foreground">{t.noResults}</p>
          </div>
        )}
      </div>
    </div>
  )
}
