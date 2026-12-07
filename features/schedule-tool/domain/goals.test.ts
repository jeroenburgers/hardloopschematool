import { describe, expect, it } from "vitest"
import {
  GOAL_CONFIGS,
  getDayOptions,
  getRecommendedDays,
  getRecommendedWeeks,
  getWeekOptions,
  isFitnessGoal,
} from "./goals"
import { GOAL_IDS } from "./options"

describe("goal configs", () => {
  it.each(GOAL_IDS)("has a price for every week option of %s", (goal) => {
    for (const weeks of getWeekOptions(goal)) {
      expect(GOAL_CONFIGS[goal].priceByWeeks[weeks]).toBeGreaterThan(0)
    }
  })

  it.each(GOAL_IDS)("only prices week options that can be chosen for %s", (goal) => {
    const pricedWeeks = Object.keys(GOAL_CONFIGS[goal].priceByWeeks).map(Number)
    expect(pricedWeeks).toEqual(getWeekOptions(goal))
  })

  it.each(GOAL_IDS)("recommends a week and day option that exists for %s", (goal) => {
    expect(getWeekOptions(goal)).toContain(getRecommendedWeeks(goal))
    expect(getDayOptions(goal)).toContain(getRecommendedDays(goal))
  })
})

describe("getWeekOptions", () => {
  it("offers 12 to 24 weeks in steps of 4 for a marathon", () => {
    expect(getWeekOptions("marathon")).toEqual([12, 16, 20, 24])
  })

  it("offers 4 to 12 weeks in steps of 2 for 5 km", () => {
    expect(getWeekOptions("5k")).toEqual([4, 6, 8, 10, 12])
  })
})

describe("getDayOptions", () => {
  it("offers 2 or 3 days for 5 km", () => {
    expect(getDayOptions("5k")).toEqual([2, 3])
  })

  it("offers 3 to 5 days for a half marathon", () => {
    expect(getDayOptions("halfMarathon")).toEqual([3, 4, 5])
  })
})

describe("isFitnessGoal", () => {
  it("is true only for the fitness goal", () => {
    expect(isFitnessGoal("fitness")).toBe(true)
    expect(isFitnessGoal("marathon")).toBe(false)
    expect(isFitnessGoal("")).toBe(false)
  })
})
