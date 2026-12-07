import { INTL_LOCALE } from "@/lib/i18n/format"
import { GOAL_CONFIGS, getWeekOptions } from "./goals"
import type { GoalId } from "./options"

export function getPrice(goal: GoalId | "", weeks: number): number | null {
  if (!goal) return null
  return GOAL_CONFIGS[goal].priceByWeeks[weeks] ?? null
}

/** The lowest price a visitor can actually choose for this goal. */
export function getMinPrice(goal: GoalId): number {
  const prices = getWeekOptions(goal).map((weeks) => GOAL_CONFIGS[goal].priceByWeeks[weeks])
  return Math.min(...prices)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat(INTL_LOCALE, { style: "currency", currency: "EUR" }).format(price)
}
