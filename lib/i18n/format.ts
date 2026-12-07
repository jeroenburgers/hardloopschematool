/** The Intl locale for numbers, prices and dates. */
export const INTL_LOCALE = "nl-NL"

/** Replaces every "{name}" in a translation with its value. */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in values ? String(values[name]) : match,
  )
}
