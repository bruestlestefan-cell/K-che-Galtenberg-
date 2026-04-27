"use client"

import { useEffect, useState } from "react"
import { useAppStore } from "@/lib/store"
import { TRANSLATIONS } from "@/lib/data"

export function StatusBar() {
  const { lang, isAdmin } = useAppStore()
  const t = TRANSLATIONS[lang]
  const [isOnline, setIsOnline] = useState(true)
  
  useEffect(() => {
    setIsOnline(navigator.onLine)
    
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])
  
  return (
    <div className="flex justify-between items-center text-sm mb-4">
      <span className={isOnline ? "text-emerald-600" : "text-amber-600"}>
        {isOnline ? t.online : t.offline}
      </span>
      <span className="text-muted-foreground">
        {isAdmin ? t.adminMode : t.staff}
      </span>
    </div>
  )
}
