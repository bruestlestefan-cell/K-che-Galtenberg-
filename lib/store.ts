"use client"

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { BASE_MENU, DEFAULT_NEWS, DEFAULT_SHIFTS, type MenuData, type NewsItem, type ChangeItem, type ShiftItem, type Language, type TabType } from './data'

type UploadedPdf = {
  name: string
  size: number
  data: string
  date: string
}

interface AppState {
  lang: Language
  tab: TabType
  isAdmin: boolean
  week: '1' | '2'
  menu: MenuData
  news: NewsItem[]
  changes: ChangeItem[]
  shifts: ShiftItem[]
  uploads: UploadedPdf[]
  
  setLang: (lang: Language) => void
  setTab: (tab: TabType) => void
  setAdmin: (isAdmin: boolean) => void
  setWeek: (week: '1' | '2') => void
  updateMenuItem: (lang: Language, week: '1' | '2', dayIndex: number, category: string, value: string) => void
  addNews: (news: NewsItem) => void
  addChange: (change: ChangeItem) => void
  updateShift: (index: number, shift: ShiftItem) => void
  addUpload: (upload: UploadedPdf) => void
  removeUpload: (index: number) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      lang: 'de',
      tab: 'start',
      isAdmin: false,
      week: '1',
      menu: BASE_MENU,
      news: DEFAULT_NEWS,
      changes: [],
      shifts: DEFAULT_SHIFTS,
      uploads: [],
      
      setLang: (lang) => set({ lang }),
      setTab: (tab) => set({ tab }),
      setAdmin: (isAdmin) => set({ isAdmin }),
      setWeek: (week) => set({ week }),
      
      updateMenuItem: (lang, week, dayIndex, category, value) => set((state) => {
        const newMenu = JSON.parse(JSON.stringify(state.menu)) as MenuData
        newMenu[lang][week][dayIndex].items[category] = value
        return { menu: newMenu }
      }),
      
      addNews: (news) => set((state) => ({
        news: [news, ...state.news]
      })),
      
      addChange: (change) => set((state) => ({
        changes: [change, ...state.changes]
      })),
      
      updateShift: (index, shift) => set((state) => {
        const newShifts = [...state.shifts]
        newShifts[index] = shift
        return { shifts: newShifts }
      }),
      
      addUpload: (upload) => set((state) => ({
        uploads: [...state.uploads, upload]
      })),
      
      removeUpload: (index) => set((state) => ({
        uploads: state.uploads.filter((_, i) => i !== index)
      }))
    }),
    {
      name: 'galtenberg-app-storage'
    }
  )
)
