"use client"

import { useState, useRef } from "react"
import { useAppStore } from "@/lib/store"
import { TRANSLATIONS, CATEGORIES, type Language } from "@/lib/data"
import { Lock, LogOut, Check, Upload } from "lucide-react"

export function AdminView() {
  const { 
    lang, 
    isAdmin, 
    setAdmin, 
    menu, 
    shifts,
    updateMenuItem, 
    addNews, 
    addChange, 
    updateShift,
    uploads,
    addUpload,
    removeUpload
  } = useAppStore()
  const t = TRANSLATIONS[lang]
  
  const [pin, setPin] = useState("")
  const [pinError, setPinError] = useState(false)
  
  const [editLang, setEditLang] = useState<Language>('de')
  const [editWeek, setEditWeek] = useState<'1' | '2'>('1')
  const [editDay, setEditDay] = useState(0)
  const [editCat, setEditCat] = useState(CATEGORIES.de[0])
  const [editText, setEditText] = useState(menu.de["1"][0].items[CATEGORIES.de[0]] || '')
  const [saved, setSaved] = useState(false)
  
  const [changeDay, setChangeDay] = useState('')
  const [changeCat, setChangeCat] = useState('')
  const [changeText, setChangeText] = useState('')
  
  const [newsTitle, setNewsTitle] = useState('')
  const [newsMsg, setNewsMsg] = useState('')
  
  const [shiftDay, setShiftDay] = useState(0)
  const [shiftKitchen, setShiftKitchen] = useState('')
  const [shiftService, setShiftService] = useState('')
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const handleLogin = () => {
    if (pin === '2026') {
      setAdmin(true)
      setPinError(false)
    } else {
      setPinError(true)
    }
  }
  
  const handleLogout = () => {
    setAdmin(false)
    setPin('')
  }
  
  const handleEditChange = (newLang: Language, newWeek: '1' | '2', newDay: number, newCat: string) => {
    setEditLang(newLang)
    setEditWeek(newWeek)
    setEditDay(newDay)
    const categories = CATEGORIES[newLang]
    const validCat = categories.includes(newCat) ? newCat : categories[0]
    setEditCat(validCat)
    setEditText(menu[newLang][newWeek][newDay].items[validCat] || '')
  }
  
  const handleSaveMenu = () => {
    updateMenuItem(editLang, editWeek, editDay, editCat, editText)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }
  
  const handleAddChange = () => {
    if (changeText.trim()) {
      addChange({
        day: changeDay,
        category: changeCat,
        text: changeText,
        date: new Date().toLocaleString(lang === 'de' ? 'de-DE' : 'en-US')
      })
      setChangeDay('')
      setChangeCat('')
      setChangeText('')
    }
  }
  
  const handleAddNews = () => {
    if (newsTitle.trim() && newsMsg.trim()) {
      addNews({
        title: newsTitle,
        message: newsMsg,
        date: new Date().toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-US')
      })
      setNewsTitle('')
      setNewsMsg('')
    }
  }
  
  const handleSaveShift = () => {
    updateShift(shiftDay, [
      shifts[shiftDay][0],
      shiftKitchen || shifts[shiftDay][1],
      shiftService || shifts[shiftDay][2]
    ])
  }
  
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return
    
    Array.from(files).forEach(file => {
      const reader = new FileReader()
      reader.onload = () => {
        addUpload({
          name: file.name,
          size: file.size,
          data: reader.result as string,
          date: new Date().toLocaleString(lang === 'de' ? 'de-DE' : 'en-US')
        })
      }
      reader.readAsDataURL(file)
    })
    
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }
  
  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="bg-card border border-border rounded-3xl p-8 shadow-sm w-full max-w-sm">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-muted-foreground" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-foreground text-center mb-6">{t.adminLogin}</h2>
          <input
            type="password"
            placeholder={t.pin}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring mb-3"
          />
          {pinError && (
            <p className="text-red-600 text-sm mb-3">{t.wrong}</p>
          )}
          <button
            onClick={handleLogin}
            className="w-full bg-foreground text-background py-3 rounded-xl font-bold hover:bg-foreground/90 transition-colors"
          >
            {t.login}
          </button>
        </div>
      </div>
    )
  }
  
  const days = menu[editLang][editWeek]
  const categories = CATEGORIES[editLang]
  
  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t.adminPanel}</h2>
            <p className="text-muted-foreground text-sm">{t.localOnly}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full font-bold hover:bg-red-700 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            {t.logout}
          </button>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-foreground mb-4">{t.editMenu}</h3>
          <div className="space-y-3">
            <select
              value={editLang}
              onChange={(e) => handleEditChange(e.target.value as Language, editWeek, editDay, editCat)}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="de">Deutsch</option>
              <option value="en">English</option>
            </select>
            <select
              value={editWeek}
              onChange={(e) => handleEditChange(editLang, e.target.value as '1' | '2', editDay, editCat)}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="1">{t.week} 1</option>
              <option value="2">{t.week} 2</option>
            </select>
            <select
              value={editDay}
              onChange={(e) => handleEditChange(editLang, editWeek, parseInt(e.target.value), editCat)}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {days.map((day, index) => (
                <option key={index} value={index}>{day.day}</option>
              ))}
            </select>
            <select
              value={editCat}
              onChange={(e) => {
                setEditCat(e.target.value)
                setEditText(menu[editLang][editWeek][editDay].items[e.target.value] || '')
              }}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
            <button
              onClick={handleSaveMenu}
              className="flex items-center justify-center gap-2 w-full bg-foreground text-background py-2 rounded-xl font-bold hover:bg-foreground/90 transition-colors"
            >
              {saved ? <Check className="w-4 h-4" /> : null}
              {saved ? t.saved : t.save}
            </button>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-foreground mb-4">{t.changes}</h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder={t.day}
              value={changeDay}
              onChange={(e) => setChangeDay(e.target.value)}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              type="text"
              placeholder={t.category}
              value={changeCat}
              onChange={(e) => setChangeCat(e.target.value)}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <textarea
              placeholder={t.changeText}
              value={changeText}
              onChange={(e) => setChangeText(e.target.value)}
              rows={3}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
            <button
              onClick={handleAddChange}
              className="w-full bg-foreground text-background py-2 rounded-xl font-bold hover:bg-foreground/90 transition-colors"
            >
              {t.save}
            </button>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-foreground mb-4">{t.news}</h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder={t.title}
              value={newsTitle}
              onChange={(e) => setNewsTitle(e.target.value)}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <textarea
              placeholder={t.message}
              value={newsMsg}
              onChange={(e) => setNewsMsg(e.target.value)}
              rows={3}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
            <button
              onClick={handleAddNews}
              className="w-full bg-foreground text-background py-2 rounded-xl font-bold hover:bg-foreground/90 transition-colors"
            >
              {t.publish}
            </button>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-foreground mb-4">{t.shifts}</h3>
          <div className="space-y-3">
            <select
              value={shiftDay}
              onChange={(e) => setShiftDay(parseInt(e.target.value))}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {shifts.map((shift, index) => (
                <option key={index} value={index}>{shift[0]}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Küche / Kitchen"
              value={shiftKitchen}
              onChange={(e) => setShiftKitchen(e.target.value)}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              type="text"
              placeholder="Service"
              value={shiftService}
              onChange={(e) => setShiftService(e.target.value)}
              className="w-full px-4 py-2 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              onClick={handleSaveShift}
              className="w-full bg-foreground text-background py-2 rounded-xl font-bold hover:bg-foreground/90 transition-colors"
            >
              {t.save}
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-foreground mb-4">{t.upload}</h3>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          multiple
          onChange={handleUpload}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full font-bold hover:bg-red-700 transition-colors"
        >
          <Upload className="w-4 h-4" />
          {t.upload}
        </button>
        {uploads.length > 0 && (
          <div className="mt-4 space-y-2">
            {uploads.map((pdf, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-secondary rounded-xl">
                <span className="text-foreground text-sm">{pdf.name}</span>
                <button
                  onClick={() => removeUpload(index)}
                  className="text-red-600 text-sm font-bold hover:underline"
                >
                  {lang === 'de' ? 'Entfernen' : 'Remove'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
