import { describe, expect, it } from "vitest"
import { getPresetFromJson } from "./presets"

describe("getPresetFromJson", () => {
  it("reads a complete preset", () => {
    const json = JSON.stringify({
      goal: "marathon",
      level: "expert",
      trainingWeeks: 16,
      trainingMethod: "balanced",
    })
    expect(getPresetFromJson(json)).toEqual({
      goal: "marathon",
      level: "expert",
      trainingWeeks: 16,
      trainingMethod: "balanced",
    })
  })

  it("drops values the tool does not offer", () => {
    const json = JSON.stringify({ goal: "5k", level: "Starter", trainingWeeks: 16 })
    expect(getPresetFromJson(json)).toEqual({
      goal: "5k",
      level: undefined,
      trainingWeeks: undefined,
      trainingMethod: undefined,
    })
  })

  it("ignores missing, broken or goal-less presets", () => {
    expect(getPresetFromJson(null)).toBeNull()
    expect(getPresetFromJson("{")).toBeNull()
    expect(getPresetFromJson(JSON.stringify({ goal: "5 kilometer" }))).toBeNull()
  })
})
