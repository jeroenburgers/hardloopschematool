import { describe, expect, it } from "vitest"
import { formatPrice, getMinPrice, getPrice } from "./pricing"

describe("getPrice", () => {
  it("prices a 20-week marathon", () => {
    expect(getPrice("marathon", 20)).toBe(34.95)
  })

  it("prices a 20-week half marathon and 30 km", () => {
    expect(getPrice("halfMarathon", 20)).toBe(27.95)
    expect(getPrice("30k", 20)).toBe(28.95)
  })

  it("returns null without a goal or for a week count that is not offered", () => {
    expect(getPrice("", 12)).toBeNull()
    expect(getPrice("5k", 7)).toBeNull()
  })
})

describe("getMinPrice", () => {
  it("uses the cheapest week option that can be chosen", () => {
    expect(getMinPrice("halfMarathon")).toBe(24.95)
    expect(getMinPrice("5k")).toBe(9.95)
  })
})

describe("formatPrice", () => {
  it("formats euros the Dutch way", () => {
    expect(formatPrice(19.95)).toMatch(/€\s?19,95/)
  })
})
