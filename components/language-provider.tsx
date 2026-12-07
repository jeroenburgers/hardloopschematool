"use client"

import * as React from "react"
import { getNestedValue } from "@/lib/i18n/get-nested-value"
import { translations, type TranslationPath } from "@/lib/i18n/types"

interface LanguageContextType {
  t: (key: TranslationPath) => string
}

const LanguageContext = React.createContext<LanguageContextType | undefined>(undefined)

function translate(key: TranslationPath): string {
  try {
    return getNestedValue(translations, key)
  } catch (error) {
    console.error(`Translation error for key "${key}":`, error)
    return key
  }
}

const VALUE: LanguageContextType = { t: translate }

/** Gives components the Dutch texts from nl.json through `t`. */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  return <LanguageContext.Provider value={VALUE}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = React.useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
