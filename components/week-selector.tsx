"use client"

import { useAppStore } from "@/lib/store"
import { TRANSLATIONS } from "@/lib/data"
import { cn } from "@/lib/utils"

export function WeekSelector() {
  const { lang, week, setWeek } = useAppStore()
  const t = TRANSLATIONS[lang]
  
  return (
    <div className="flex items-center bg-card rounded-full p-1 shadow-sm">
      <button
        onClick={() => setWeek('1')}
        className={cn(
          "px-4 py-2 rounded-full text-sm font-bold transition-colors",
          week === '1' ? "bg-foreground text-background" : "text-foreground"
        )}
      >
        {t.week} 1
      </button>
      <button
        onClick={() => setWeek('2')}
        className={cn(
          "px-4 py-2 rounded-full text-sm font-bold transition-colors",
          week === '2' ? "bg-foreground text-background" : "text-foreground"
        )}
      >
        {t.week} 2
      </button>
    </div>
  )
}
