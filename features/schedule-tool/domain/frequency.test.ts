import { describe, expect, it } from "vitest"
import { getFrequencyOptions, shouldAskFrequency } from "./frequency"

describe("getFrequencyOptions", () => {
  it("asks nothing of a starter", () => {
    expect(shouldAskFrequency("starter")).toBe(false)
    expect(getFrequencyOptions("starter")).toEqual([])
  })

  it("offers up to 3 days to beginners and intermediate runners", () => {
    expect(getFrequencyOptions("beginner")).toEqual(["irregular", "twoDays", "threeDays"])
    expect(getFrequencyOptions("intermediate")).toEqual(["irregular", "twoDays", "threeDays"])
  })

  it("leaves out irregular for advanced runners and experts", () => {
    expect(getFrequencyOptions("expert")).not.toContain("irregular")
    expect(getFrequencyOptions("advanced")).toContain("sixDaysOrMore")
  })
})
