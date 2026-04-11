import { createContext, useContext, ReactNode } from 'react'
import { useKV } from '@github/spark/hooks'
import { translations, Language } from './translations'

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: typeof translations['en'] | typeof translations['ar']
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageValue] = useKV<Language>('app-language', 'en')
  
  const currentLanguage = language || 'en'
  const isRTL = currentLanguage === 'ar'
  const t = translations[currentLanguage]
  
  const setLanguage = (lang: Language) => {
    setLanguageValue(lang)
  }
  
  return (
    <LanguageContext.Provider value={{ language: currentLanguage, setLanguage, t, isRTL }}>
      <div dir={isRTL ? 'rtl' : 'ltr'} lang={currentLanguage}>
        {children}
      </div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
