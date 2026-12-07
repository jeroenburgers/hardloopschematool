import { describe, expect, it } from "vitest"
import { composeInitialFormData, EMPTY_PERSONAL_INFO, type ScheduleFormData } from "./form"
import { getStepErrors, getVisibleSteps, isEmailValid, isStepValid } from "./steps"

const form: ScheduleFormData = { ...composeInitialFormData("2026-12-07"), goal: "10k" }

describe("isEmailValid", () => {
  it.each(["jan@voorbeeld.nl", " jan@voorbeeld.nl "])("accepts %s", (email) => {
    expect(isEmailValid(email)).toBe(true)
  })

  it.each(["@", "jan@", "jan@voorbeeld", "jan voorbeeld@x.nl", ""])("rejects %s", (email) => {
    expect(isEmailValid(email)).toBe(false)
  })
})

describe("getVisibleSteps", () => {
  it("skips recent performance for a recreational runner", () => {
    expect(getVisibleSteps(form)).not.toContain("performance")
  })

  it("asks recent performance for a performance-oriented runner", () => {
    expect(getVisibleSteps({ ...form, focus: "performance" })).toContain("performance")
  })
})

describe("goal step", () => {
  it("needs a target time for a performance goal", () => {
    expect(
      getStepErrors("goal", { ...form, focus: "performance" }, EMPTY_PERSONAL_INFO),
    ).toMatchObject({
      targetTime: true,
    })
  })

  it("flags an implausible target time", () => {
    const errors = getStepErrors(
      "goal",
      { ...form, goal: "marathon", focus: "performance", targetTime: "00:59:59" },
      EMPTY_PERSONAL_INFO,
    )
    expect(errors.implausibleTargetTime).toBe(true)
  })

  it("accepts a plausible target time", () => {
    const valid = { ...form, focus: "performance" as const, targetTime: "00:50:00" }
    expect(isStepValid("goal", valid, EMPTY_PERSONAL_INFO)).toBe(true)
  })
})

describe("level step", () => {
  it("needs a frequency unless the runner is a starter", () => {
    expect(isStepValid("level", { ...form, level: "starter" }, EMPTY_PERSONAL_INFO)).toBe(true)
    expect(isStepValid("level", { ...form, level: "expert" }, EMPTY_PERSONAL_INFO)).toBe(false)
  })
})

describe("planning step", () => {
  it("needs exactly as many selected days as training days when planning manually", () => {
    const manual = {
      ...form,
      trainingMethod: "balanced" as const,
      planningMode: "manual" as const,
      selectedDays: ["monday" as const],
    }
    expect(getStepErrors("planning", manual, EMPTY_PERSONAL_INFO).selectedDays).toBe(true)
  })

  it("rejects a method that no longer fits the profile", () => {
    const hansons = { ...form, trainingMethod: "hansons" as const, level: "starter" as const }
    expect(getStepErrors("planning", hansons, EMPTY_PERSONAL_INFO).trainingMethod).toBe(true)
  })
})

describe("checkout step", () => {
  it("needs a name and a valid email address", () => {
    const personalInfo = { firstName: "Jan", lastName: "Jansen", email: "@" }
    expect(getStepErrors("checkout", form, personalInfo).email).toBe(true)
    expect(isStepValid("checkout", form, { ...personalInfo, email: "jan@voorbeeld.nl" })).toBe(true)
  })
})
