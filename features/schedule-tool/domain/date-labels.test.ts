import { describe, expect, it } from "vitest"
import { formatShortDate } from "./date-labels"

describe("formatShortDate", () => {
  it("shows day and month in Dutch", () => {
    expect(formatShortDate("2026-12-07")).toBe("7 dec")
  })

  it("adds the year when asked", () => {
    expect(formatShortDate("2027-02-28", true)).toBe("28 feb 2027")
  })
})
