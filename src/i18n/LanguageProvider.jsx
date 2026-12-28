import { useEffect, useState } from 'react'
import { LanguageContext } from './useLanguage.js'
import { translations } from './translations.js'

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('siteLanguage') || 'fr')

  useEffect(() => {
    localStorage.setItem('siteLanguage', language)
    document.documentElement.lang = language
  }, [language])

  const tr = (text) => translations[language]?.[text] || text

  return (
    <LanguageContext.Provider value={{ language, setLanguage, tr }}>
      {children}
    </LanguageContext.Provider>
  )
}
