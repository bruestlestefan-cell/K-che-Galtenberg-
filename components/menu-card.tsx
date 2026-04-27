"use client"

import { useAppStore } from "@/lib/store"
import { CATEGORIES, type MenuItem } from "@/lib/data"
import { cn } from "@/lib/utils"

function getCategoryStyle(category: string) {
  const c = category.toLowerCase()
  if (c.includes('suppe') || c.includes('soup') || c.includes('fisch') || c.includes('fish')) {
    return "bg-blue-100 text-blue-700"
  }
  if (c.includes('veget') || c.includes('creme') || c.includes('cream')) {
    return "bg-emerald-100 text-emerald-700"
  }
  if (c.includes('dessert')) {
    return "bg-pink-100 text-pink-700"
  }
  if (c.includes('haupt') || c.includes('main')) {
    return "bg-amber-100 text-amber-700"
  }
  return "bg-red-100 text-red-700"
}

interface MenuCardProps {
  menuItem: MenuItem
}

export function MenuCard({ menuItem }: MenuCardProps) {
  const { lang } = useAppStore()
  const categories = CATEGORIES[lang]
  
  return (
    <div className="bg-card border border-border rounded-3xl shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-foreground to-foreground/90 text-background px-5 py-3 font-bold text-lg">
        {menuItem.day}
      </div>
      <div className="p-5 space-y-3">
        {categories.map((category) => (
          <div key={category} className="flex gap-3 items-start">
            <span className={cn(
              "shrink-0 px-3 py-1 rounded-full text-xs font-bold",
              getCategoryStyle(category)
            )}>
              {category}
            </span>
            <span className="text-sm text-foreground">
              {menuItem.items[category] || '—'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
