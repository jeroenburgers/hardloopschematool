import type { TranslationKeys } from "./types"

/**
 * Type-safe function to get nested translation value
 */
export function getNestedValue(obj: TranslationKeys, path: string): string {
  const keys = path.split(".")
  let current: unknown = obj

  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      current = (current as Record<string, unknown>)[key]
    } else {
      throw new Error(`Translation key not found: ${path}`)
    }
  }

  if (typeof current !== "string") {
    throw new Error(`Translation key "${path}" does not resolve to a string`)
  }

  return current
}
