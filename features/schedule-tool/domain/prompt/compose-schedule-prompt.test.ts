import { describe, expect, it } from "vitest"
import { composeInitialFormData, type ScheduleFormData } from "../form"
import { composeSchedulePrompt } from "./compose-schedule-prompt"
import { METHOD_RULES } from "./method-rules"

const form: ScheduleFormData = {
  ...composeInitialFormData("2026-12-07"),
  goal: "halfMarathon",
  level: "intermediate",
  frequency: "threeDays",
  health: "minorPain",
  trainingWeeks: 16,
  targetDays: 4,
  planningMode: "manual",
  selectedDays: ["monday", "thursday"],
  trainingMethod: "polarized",
}

describe("composeSchedulePrompt", () => {
  const prompt = composeSchedulePrompt(form)

  it("writes the answers as Dutch labels, never as ids", () => {
    expect(prompt).toContain("- Doel: Halve marathon (21,1 kilometer)")
    expect(prompt).toContain("- Blessure / belastbaarheid: Pijntjes (doe voorzichtig)")
    expect(prompt).toContain("- Voorkeursdagen: Maandag, Donderdag")
    expect(prompt).not.toContain("halfMarathon")
  })

  it("asks for a Dutch schedule", () => {
    expect(prompt).toContain("- Taal: Nederlands")
  })

  it("adds only the rules of the chosen method", () => {
    expect(prompt).toContain(METHOD_RULES.polarized[0])
    expect(prompt).not.toContain(METHOD_RULES.maf[0])
  })

  it("has rules for every training method", () => {
    for (const rules of Object.values(METHOD_RULES)) expect(rules.length).toBeGreaterThan(0)
  })
})
