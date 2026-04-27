"use client"

import { useAppStore } from "@/lib/store"
import { TRANSLATIONS, CATEGORIES } from "@/lib/data"
import { WeekSelector } from "@/components/week-selector"
import { UtensilsCrossed, FileText, Users, Settings, Bell, Repeat, FileCheck } from "lucide-react"

export function StartView() {
  const { lang, setTab, week, menu, changes, news, uploads } = useAppStore()
  const t = TRANSLATIONS[lang]
  
  const todayMenu = menu[lang][week][1]
  const categories = CATEGORIES[lang]
  
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-5 gap-4">
        <div className="md:col-span-3 bg-card border border-border rounded-3xl p-6 shadow-sm">
          <span className="inline-block px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold mb-4">
            Galtenberg Team
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance leading-tight mb-3">
            {t.heroTitle}
          </h2>
          <p className="text-muted-foreground mb-6 text-pretty">
            {t.heroText}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => setTab('menu')}
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors"
            >
              <UtensilsCrossed className="w-4 h-4" />
              {t.menu}
            </button>
            <button
              onClick={() => setTab('posters')}
              className="flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-3 rounded-full font-bold hover:bg-red-700 transition-colors"
            >
              <FileText className="w-4 h-4" />
              {t.posters}
            </button>
            <button
              onClick={() => setTab('team')}
              className="flex items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-3 rounded-full font-bold hover:bg-emerald-700 transition-colors"
            >
              <Users className="w-4 h-4" />
              {t.team}
            </button>
            <button
              onClick={() => setTab('admin')}
              className="flex items-center justify-center gap-2 bg-foreground text-background px-4 py-3 rounded-full font-bold hover:bg-foreground/90 transition-colors"
            >
              <Settings className="w-4 h-4" />
              {t.admin}
            </button>
          </div>
        </div>
        
        <div className="md:col-span-2 bg-card border border-border rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">{t.week} {week}</h3>
            <WeekSelector />
          </div>
          <p className="text-muted-foreground text-sm mb-4">{t.today}</p>
          <hr className="border-border mb-4" />
          <p className="font-bold text-foreground mb-2">{todayMenu.day}</p>
          <p className="text-foreground text-sm mb-1">
            {todayMenu.items[categories[4]]}
          </p>
          <p className="text-muted-foreground text-sm">
            {todayMenu.items[categories[5]]}
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Repeat className="w-5 h-5 text-amber-600" />
            <span className="font-bold text-foreground">{t.changes}</span>
          </div>
          <p className="text-4xl font-bold text-foreground">{changes.length}</p>
        </div>
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Bell className="w-5 h-5 text-blue-600" />
            <span className="font-bold text-foreground">{t.news}</span>
          </div>
          <p className="text-4xl font-bold text-foreground">{news.length}</p>
        </div>
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <FileCheck className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-foreground">PDF</span>
          </div>
          <p className="text-4xl font-bold text-foreground">{uploads.length + 1}</p>
        </div>
      </div>
    </div>
  )
}
