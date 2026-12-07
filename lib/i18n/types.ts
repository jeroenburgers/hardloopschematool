import nl from "@/locales/nl.json"

/** The app is Dutch only; nl.json holds every text. */
export type TranslationKeys = typeof nl

export const translations: TranslationKeys = nl

// Helper type for nested object paths
type PathImpl<T, Key extends keyof T> = Key extends string
  ? T[Key] extends Record<string, unknown>
    ?
        | `${Key}.${PathImpl<T[Key], Exclude<keyof T[Key], keyof unknown[]>> & string}`
        | `${Key}.${Exclude<keyof T[Key], keyof unknown[]> & string}`
    : never
  : never

type PathImpl2<T> = PathImpl<T, keyof T> | keyof T

export type TranslationPath = PathImpl2<TranslationKeys> & string
