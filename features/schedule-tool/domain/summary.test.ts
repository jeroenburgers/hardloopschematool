import { describe, expect, it } from "vitest"
import { composeInitialFormData, type ScheduleFormData } from "./form"
import { getPlanEndDate, getSummaryRows } from "./summary"

const form: ScheduleFormData = {
  ...composeInitialFormData("2026-12-07"),
  goal: "marathon",
  level: "intermediate",
  frequency: "threeDays",
  gender: "female",
  ageGroup: "36-45",
  trainingMethod: "balanced",
  trainingWeeks: 16,
}

describe("getSummaryRows", () => {
  it("shows the weeks, start date and method that set the price", () => {
    expect(getSummaryRows(form)).toEqual(
      expect.arrayContaining(["weeks", "startDate", "method", "days"]),
    )
  })

  it("shows target time and recent performance only for a performance goal", () => {
    expect(getSummaryRows(form)).not.toContain("targetTime")
    const performance = {
      ...form,
      focus: "performance" as const,
      targetTime: "03:45:00",
      recentDistance: "halfMarathon" as const,
      recentTime: "01:50:00",
    }
    expect(getSummaryRows(performance)).toEqual(
      expect.arrayContaining(["targetTime", "recentPerformance"]),
    )
  })

  it("leaves out focus for the fitness goal", () => {
    expect(getSummaryRows({ ...form, goal: "fitness" })).not.toContain("focus")
  })
})

describe("getPlanEndDate", () => {
  it("ends on the Sunday of the last week", () => {
    expect(getPlanEndDate(form)).toBe("2027-03-28")
  })
})
