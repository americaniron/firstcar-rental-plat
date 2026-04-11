import { Button } from './ui/button'
import { useLanguage } from '../lib/i18n/LanguageContext'
import { Globe } from '@phosphor-icons/react'

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en')
  }
  
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="gap-2"
    >
      <Globe size={18} weight="bold" />
      <span className="font-medium">{language === 'en' ? 'العربية' : 'English'}</span>
    </Button>
  )
}
