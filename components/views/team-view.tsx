"use client"

import { useAppStore } from "@/lib/store"
import { TRANSLATIONS } from "@/lib/data"

export function TeamView() {
  const { lang, news, changes, shifts } = useAppStore()
  const t = TRANSLATIONS[lang]
  
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-foreground mb-4">{t.news}</h2>
          <div className="space-y-4">
            {news.map((item, index) => (
              <div key={index} className="p-4 bg-secondary rounded-xl">
                <p className="font-bold text-foreground">{item.title}</p>
                <p className="text-foreground text-sm mt-1">{item.message}</p>
                <p className="text-xs text-muted-foreground mt-2">{item.date}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-foreground mb-4">{t.changes}</h2>
          <div className="space-y-4">
            {changes.length > 0 ? (
              changes.map((item, index) => (
                <div key={index} className="p-4 bg-secondary rounded-xl">
                  <p className="font-bold text-foreground">
                    {item.day} · {item.category}
                  </p>
                  <p className="text-foreground text-sm mt-1">{item.text}</p>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground">{t.noChanges}</p>
            )}
          </div>
        </div>
      </div>
      
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-foreground mb-4">{t.shifts}</h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
          {shifts.map((shift, index) => (
            <div key={index} className="p-4 bg-secondary rounded-xl">
              <p className="font-bold text-foreground mb-2">{shift[0]}</p>
              <p className="text-sm text-foreground">{shift[1]}</p>
              <p className="text-sm text-foreground">{shift[2]}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-foreground mb-4">{t.allergens}</h2>
        <p className="text-muted-foreground">{t.allergensInfo}</p>
      </div>
    </div>
  )
}
