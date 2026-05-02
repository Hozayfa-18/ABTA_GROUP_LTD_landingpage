'use client'

import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type { Locale } from './translations'

type LanguageContextValue = {
  locale: Locale
  toggle: (locale: Locale) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('tr')
  return (
    <LanguageContext.Provider value={{ locale, toggle: setLocale }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
