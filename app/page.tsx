"use client"

import { useAppStore } from "@/lib/store"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { StatusBar } from "@/components/status-bar"
import { StartView } from "@/components/views/start-view"
import { MenuView } from "@/components/views/menu-view"
import { PostersView } from "@/components/views/posters-view"
import { TeamView } from "@/components/views/team-view"
import { AdminView } from "@/components/views/admin-view"

export default function Home() {
  const { tab } = useAppStore()
  
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-4 pb-24 md:pb-8">
        <StatusBar />
        
        {tab === 'start' && <StartView />}
        {tab === 'menu' && <MenuView />}
        {tab === 'posters' && <PostersView />}
        {tab === 'team' && <TeamView />}
        {tab === 'admin' && <AdminView />}
        
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          Galtenberg Mitarbeiter App · Next.js Version
        </footer>
      </main>
      
      <BottomNav />
    </div>
  )
}
