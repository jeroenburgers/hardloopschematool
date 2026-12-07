import { describe, expect, it } from "vitest"
import {
  getTrainingMethodOptions,
  isTrainingMethodAvailable,
  type RunnerProfile,
} from "./training-methods"

const baseProfile: RunnerProfile = {
  goal: "marathon",
  focus: "recreational",
  targetTime: "",
  level: "advanced",
  health: "fit",
  targetDays: 5,
  trainingWeeks: 16,
}

function getOption(profile: RunnerProfile, method: string) {
  return getTrainingMethodOptions(profile).find((option) => option.method === method)
}

describe("getTrainingMethodOptions", () => {
  it("always offers the balanced method", () => {
    expect(
      getOption({ ...baseProfile, health: "recovering" }, "balanced")?.disabledReason,
    ).toBeNull()
  })

  it("blocks intense methods for a runner with complaints", () => {
    const profile: RunnerProfile = { ...baseProfile, health: "minorPain" }
    expect(getOption(profile, "lydiard")?.disabledReason).toBe("tooIntense")
    expect(getOption(profile, "pfitzinger")?.disabledReason).toBe("tooIntense")
  })

  it("blocks 80/20 while recovering", () => {
    expect(getOption({ ...baseProfile, health: "recovering" }, "polarized")?.disabledReason).toBe(
      "recovering",
    )
  })

  it("asks for a performance goal before Jack Daniels", () => {
    expect(getOption(baseProfile, "daniels")?.disabledReason).toBe("needsPerformance")
  })

  it("recommends Jack Daniels for an intermediate runner with a target time", () => {
    const profile: RunnerProfile = {
      ...baseProfile,
      goal: "10k",
      level: "intermediate",
      focus: "performance",
      targetTime: "00:45:00",
    }
    expect(getOption(profile, "daniels")).toMatchObject({
      isRecommended: true,
      disabledReason: null,
    })
  })

  it("needs 5 days and 16 weeks for Pfitzinger", () => {
    expect(getOption({ ...baseProfile, targetDays: 4 }, "pfitzinger")?.disabledReason).toBe(
      "needsMoreDays",
    )
    expect(getOption(baseProfile, "pfitzinger")).toMatchObject({
      isRecommended: true,
      disabledReason: null,
    })
  })

  it("keeps Lydiard away from short distances", () => {
    expect(getOption({ ...baseProfile, goal: "5k" }, "lydiard")?.disabledReason).toBe(
      "tooShortDistance",
    )
  })

  it("lists recommended methods first and unavailable ones last", () => {
    const options = getTrainingMethodOptions({ ...baseProfile, level: "starter" })
    const ranks = options.map((option) =>
      option.disabledReason ? 2 : option.isRecommended ? 0 : 1,
    )
    expect(ranks).toEqual([...ranks].sort())
  })
})

describe("isTrainingMethodAvailable", () => {
  it("matches the options list", () => {
    expect(isTrainingMethodAvailable("hansons", { ...baseProfile, level: "starter" })).toBe(false)
    expect(isTrainingMethodAvailable("balanced", baseProfile)).toBe(true)
  })
})
