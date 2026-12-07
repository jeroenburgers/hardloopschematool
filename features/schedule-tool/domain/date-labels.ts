import { INTL_LOCALE } from "@/lib/i18n/format"
import { getDateFromIso } from "./dates"

/** "7 dec" or, with the year, "7 dec 2026". */
export function formatShortDate(isoDate: string, shouldShowYear = false): string {
  return getDateFromIso(isoDate).toLocaleDateString(INTL_LOCALE, {
    day: "numeric",
    month: "short",
    year: shouldShowYear ? "numeric" : undefined,
  })
}
