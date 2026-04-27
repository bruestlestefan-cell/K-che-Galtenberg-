"use client"

import { useRef } from "react"
import { useAppStore } from "@/lib/store"
import { TRANSLATIONS } from "@/lib/data"
import { FileText, Download, Upload, X, ExternalLink } from "lucide-react"

export function PostersView() {
  const { lang, isAdmin, uploads, addUpload, removeUpload } = useAppStore()
  const t = TRANSLATIONS[lang]
  const fileInputRef = useRef<HTMLInputElement>(null)
  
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
  
  const openPdf = (data: string) => {
    const win = window.open()
    if (win) {
      win.document.write(`<iframe src="${data}" style="border:0;width:100%;height:100vh"></iframe>`)
    }
  }
  
  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-foreground mb-2">{t.posterTitle}</h2>
        <p className="text-muted-foreground mb-4">{t.posterText}</p>
        <p className="text-sm text-amber-600 bg-amber-50 px-4 py-2 rounded-xl mb-4">
          {t.localOnly}
        </p>
        
        <div className="flex flex-wrap gap-3 mb-6">
          <a
            href="/menue_sommer_2026_a3.pdf"
            target="_blank"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full font-bold hover:bg-blue-700 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            {t.open}
          </a>
          <a
            href="/menue_sommer_2026_a3.pdf"
            download
            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-full font-bold hover:bg-emerald-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            {t.download}
          </a>
          {isAdmin && (
            <>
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
            </>
          )}
        </div>
        
        <div className="aspect-[1/1.414] bg-secondary rounded-2xl overflow-hidden border border-border">
          <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-muted-foreground">
            <FileText className="w-16 h-16" />
            <p className="text-center px-4">
              {lang === 'de' 
                ? 'PDF-Vorschau - Klicke auf "Öffnen" um das Menü-PDF zu sehen' 
                : 'PDF preview - Click "Open" to view the menu PDF'}
            </p>
          </div>
        </div>
      </div>
      
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        <h3 className="text-xl font-bold text-foreground mb-4">{t.uploaded}</h3>
        {uploads.length > 0 ? (
          <div className="space-y-3">
            {uploads.map((pdf, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                <div>
                  <p className="font-bold text-foreground">{pdf.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {Math.round(pdf.size / 1024)} KB · {pdf.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openPdf(pdf.data)}
                    className="flex items-center gap-2 bg-blue-600 text-white px-3 py-1.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-colors"
                  >
                    {t.open}
                  </button>
                  {isAdmin && (
                    <button
                      onClick={() => removeUpload(index)}
                      className="p-2 bg-card text-foreground rounded-full hover:bg-secondary transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">{t.noPdfs}</p>
        )}
      </div>
    </div>
  )
}
