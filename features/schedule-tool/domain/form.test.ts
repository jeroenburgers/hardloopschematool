import { describe, expect, it } from "vitest"
import {
  composeFormWithDayToggled,
  composeFormWithFocus,
  composeFormWithGoal,
  composeFormWithLevel,
  composeFormWithPlanningMode,
  composeFormWithTargetDays,
  composeInitialFormData,
} from "./form"

const form = composeInitialFormData("2026-12-07")

describe("composeFormWithGoal", () => {
  it("moves days and weeks to the goal's recommendation on the first choice", () => {
    expect(composeFormWithGoal(form, "marathon")).toMatchObject({
      targetDays: 5,
      trainingWeeks: 16,
    })
  })

  it("keeps a chosen week count that still fits the new goal", () => {
    const marathon = { ...composeFormWithGoal(form, "marathon"), trainingWeeks: 20 }
    expect(composeFormWithGoal(marathon, "30k").trainingWeeks).toBe(20)
  })

  it("resets a week count that does not fit the new goal", () => {
    const marathon = { ...composeFormWithGoal(form, "marathon"), trainingWeeks: 20 }
    expect(composeFormWithGoal(marathon, "5k").trainingWeeks).toBe(6)
  })

  it("clears focus and target time for the fitness goal", () => {
    const performance = { ...form, focus: "performance" as const, targetTime: "00:25:00" }
    expect(composeFormWithGoal(performance, "fitness")).toMatchObject({
      focus: "recreational",
      targetTime: "",
    })
  })
})

describe("composeFormWithFocus / composeFormWithLevel", () => {
  it("clears the target time when switching to recreational", () => {
    const performance = { ...form, focus: "performance" as const, targetTime: "00:25:00" }
    expect(composeFormWithFocus(performance, "recreational").targetTime).toBe("")
  })

  it("clears the frequency for a starter", () => {
    expect(composeFormWithLevel({ ...form, frequency: "twoDays" }, "starter").frequency).toBe("")
  })
})

describe("planning", () => {
  it("drops selected days when switching to automatic planning", () => {
    const manual = { ...form, planningMode: "manual" as const, selectedDays: ["monday" as const] }
    expect(composeFormWithPlanningMode(manual, "automatic").selectedDays).toEqual([])
  })

  it("trims selected days when the number of training days drops", () => {
    const manual = { ...form, selectedDays: ["monday", "wednesday", "friday"] as const }
    expect(
      composeFormWithTargetDays({ ...manual, selectedDays: [...manual.selectedDays] }, 2)
        .selectedDays,
    ).toEqual(["monday", "wednesday"])
  })

  it("toggles a day and stops at the number of training days", () => {
    const twoDays = { ...form, targetDays: 2 }
    const monday = composeFormWithDayToggled(twoDays, "monday")
    const mondayTuesday = composeFormWithDayToggled(monday, "tuesday")
    expect(composeFormWithDayToggled(mondayTuesday, "friday").selectedDays).toEqual([
      "monday",
      "tuesday",
    ])
    expect(composeFormWithDayToggled(mondayTuesday, "monday").selectedDays).toEqual(["tuesday"])
  })
})
