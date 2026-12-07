import type { GoalId } from "./options"

export type DistanceCategory = "short" | "medium" | "half" | "long" | "fitness"

interface OptionRange {
  min: number
  max: number
  step: number
  recommended: number
}

export interface GoalConfig {
  /** Race distance in kilometres; null for the fitness goal, which has no race. */
  distanceKm: number | null
  category: DistanceCategory
  weeks: OptionRange
  daysPerWeek: OptionRange
  /** Price in euros (incl. VAT) for every week option. */
  priceByWeeks: Record<number, number>
}

/**
 * The single source of truth per goal. Week options and prices sit side by side,
 * and `goals.test.ts` checks that every week option has a price.
 */
export const GOAL_CONFIGS: Record<GoalId, GoalConfig> = {
  "5k": {
    distanceKm: 5,
    category: "short",
    weeks: { min: 4, max: 12, step: 2, recommended: 6 },
    daysPerWeek: { min: 2, max: 3, step: 1, recommended: 2 },
    priceByWeeks: { 4: 9.95, 6: 14.95, 8: 16.95, 10: 16.95, 12: 17.95 },
  },
  "10k": {
    distanceKm: 10,
    category: "short",
    weeks: { min: 4, max: 12, step: 2, recommended: 10 },
    daysPerWeek: { min: 2, max: 4, step: 1, recommended: 3 },
    priceByWeeks: { 4: 12.95, 6: 17.95, 8: 19.95, 10: 19.95, 12: 19.95 },
  },
  "15k": {
    distanceKm: 15,
    category: "short",
    weeks: { min: 8, max: 14, step: 2, recommended: 12 },
    daysPerWeek: { min: 2, max: 5, step: 1, recommended: 3 },
    priceByWeeks: { 8: 19.95, 10: 21.95, 12: 22.95, 14: 22.95 },
  },
  "10Miles": {
    distanceKm: 16.09,
    category: "medium",
    weeks: { min: 8, max: 16, step: 2, recommended: 12 },
    daysPerWeek: { min: 2, max: 5, step: 1, recommended: 3 },
    priceByWeeks: { 8: 19.95, 10: 21.95, 12: 22.95, 14: 22.95, 16: 24.95 },
  },
  halfMarathon: {
    distanceKm: 21.1,
    category: "half",
    weeks: { min: 12, max: 24, step: 4, recommended: 12 },
    daysPerWeek: { min: 3, max: 5, step: 1, recommended: 3 },
    priceByWeeks: { 12: 24.95, 16: 26.95, 20: 27.95, 24: 29.95 },
  },
  "30k": {
    distanceKm: 30,
    category: "long",
    weeks: { min: 12, max: 24, step: 4, recommended: 16 },
    daysPerWeek: { min: 3, max: 5, step: 1, recommended: 4 },
    priceByWeeks: { 12: 24.95, 16: 27.95, 20: 28.95, 24: 29.95 },
  },
  marathon: {
    distanceKm: 42.2,
    category: "long",
    weeks: { min: 12, max: 24, step: 4, recommended: 16 },
    daysPerWeek: { min: 3, max: 5, step: 1, recommended: 5 },
    priceByWeeks: { 12: 27.95, 16: 34.95, 20: 34.95, 24: 34.95 },
  },
  fitness: {
    distanceKm: null,
    category: "fitness",
    weeks: { min: 4, max: 12, step: 4, recommended: 8 },
    daysPerWeek: { min: 2, max: 4, step: 1, recommended: 3 },
    priceByWeeks: { 4: 9.95, 8: 14.95, 12: 14.95 },
  },
}

function getRangeOptions({ min, max, step }: OptionRange): number[] {
  const options: number[] = []
  for (let value = min; value <= max; value += step) options.push(value)
  return options
}

export function isFitnessGoal(goal: GoalId | ""): boolean {
  return goal === "fitness"
}

export function getWeekOptions(goal: GoalId): number[] {
  return getRangeOptions(GOAL_CONFIGS[goal].weeks)
}

export function getRecommendedWeeks(goal: GoalId): number {
  return GOAL_CONFIGS[goal].weeks.recommended
}

export function getDayOptions(goal: GoalId): number[] {
  return getRangeOptions(GOAL_CONFIGS[goal].daysPerWeek)
}

export function getRecommendedDays(goal: GoalId): number {
  return GOAL_CONFIGS[goal].daysPerWeek.recommended
}
