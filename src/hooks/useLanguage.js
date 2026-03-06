import { useState, useCallback } from 'react'
import translations from '../i18n/translations'

const STORAGE_KEY = 'madrasa_lang'

export function useLanguage() {
  const [lang, setLangState] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || 'en'
  })

  const setLang = useCallback((newLang) => {
    localStorage.setItem(STORAGE_KEY, newLang)
    setLangState(newLang)
    const htmlEl = document.documentElement
    if (newLang === 'ur') {
      htmlEl.setAttribute('dir', 'rtl')
      htmlEl.setAttribute('lang', 'ur')
    } else {
      htmlEl.setAttribute('dir', 'ltr')
      htmlEl.setAttribute('lang', 'en')
    }
  }, [])

  const t = useCallback((key) => {
    return translations[lang]?.[key] ?? translations['en']?.[key] ?? key
  }, [lang])

  const isRTL = lang === 'ur'

  return { lang, setLang, t, isRTL }
}
