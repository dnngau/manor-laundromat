'use client'

import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { localePath, stripLocale, type Language } from './language'

export type { Language }

type LanguageContextType = {
  language: Language
  // Switch to the other language's version of the current page.
  toggleLanguage: () => void
  // Turn an internal link like "/faq" into the current language's URL.
  href: (path: string) => string
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  toggleLanguage: () => {},
  href: path => path,
})

// The language of a page is decided by its URL (/es/... is Spanish), so search
// engines can index both. The visitor's last choice is remembered only to send
// a returning Spanish reader from an English URL to the Spanish one.
const STORAGE_KEY = 'ml-language'
// Scroll position carried across the language switch; read by ScrollRestoration.
export const SCROLL_KEY = 'ml-language-scroll'

function readStoredLanguage(): Language | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'es' || stored === 'en' ? stored : null
  } catch {
    return null
  }
}

export function LanguageProvider({ language, children }: { language: Language; children: ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    if (language === 'en' && readStoredLanguage() === 'es') {
      window.location.replace(localePath('es', window.location.pathname) + window.location.search + window.location.hash)
    }
    // Only on arrival; switching language afterwards updates the stored choice first.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleLanguage = () => {
    const target: Language = language === 'en' ? 'es' : 'en'
    try {
      localStorage.setItem(STORAGE_KEY, target)
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY))
    } catch {
      // Private mode or blocked storage: the switch still works, without the extras.
    }
    // The two languages have separate root layouts, so this is a full page load.
    window.location.assign(localePath(target, stripLocale(pathname)) + window.location.search + window.location.hash)
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, href: path => localePath(language, path) }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
