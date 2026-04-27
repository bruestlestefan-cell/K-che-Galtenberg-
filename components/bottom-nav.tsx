"use client"

import { useAppStore } from "@/lib/store"
import { TRANSLATIONS, type TabType } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Home, UtensilsCrossed, FileText, Users, Settings } from "lucide-react"

const icons = {
  start: Home,
  menu: UtensilsCrossed,
  posters: FileText,
  team: Users,
  admin: Settings,
}

export function BottomNav() {
  const { lang, tab, setTab } = useAppStore()
  const t = TRANSLATIONS[lang]
  
  const tabs: { id: TabType; label: string }[] = [
    { id: 'start', label: t.start },
    { id: 'menu', label: t.menu },
    { id: 'posters', label: t.posters },
    { id: 'team', label: t.team },
    { id: 'admin', label: t.admin },
  ]
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-card border-t border-border z-50">
      <div className="flex justify-around items-center py-2">
        {tabs.map((item) => {
          const Icon = icons[item.id]
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-colors",
                tab === item.id
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
