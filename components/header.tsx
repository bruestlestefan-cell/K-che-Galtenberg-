"use client"

import { useAppStore } from "@/lib/store"
import { TRANSLATIONS, type TabType } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Header() {
  const { lang, setLang, tab, setTab, isAdmin } = useAppStore()
  const t = TRANSLATIONS[lang]
  
  const tabs: { id: TabType; label: string }[] = [
    { id: 'start', label: t.start },
    { id: 'menu', label: t.menu },
    { id: 'posters', label: t.posters },
    { id: 'team', label: t.team },
    { id: 'admin', label: t.admin },
  ]
  
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-600 via-amber-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg">
            👨‍🍳
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">Galtenberg Mitarbeiter App</h1>
            <p className="text-xs text-muted-foreground">{t.menu} · {t.team} · {t.posters}</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-2">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-bold transition-colors",
                tab === item.id
                  ? "bg-foreground text-background"
                  : "bg-card text-foreground hover:bg-secondary shadow-sm"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="flex items-center bg-card rounded-full p-1 shadow-sm">
          <button
            onClick={() => setLang('de')}
            className={cn(
              "px-3 py-2 rounded-full text-sm font-bold transition-colors",
              lang === 'de' ? "bg-foreground text-background" : "text-foreground"
            )}
          >
            DE
          </button>
          <button
            onClick={() => setLang('en')}
            className={cn(
              "px-3 py-2 rounded-full text-sm font-bold transition-colors",
              lang === 'en' ? "bg-foreground text-background" : "text-foreground"
            )}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  )
}
