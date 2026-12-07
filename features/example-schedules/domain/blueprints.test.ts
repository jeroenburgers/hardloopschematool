import { describe, expect, it } from "vitest"
import { getWeekOptions } from "@/features/schedule-tool/domain/goals"
import { BLUEPRINTS } from "./blueprints"

describe("BLUEPRINTS", () => {
  it.each(BLUEPRINTS)("opens the tool with a week count it offers: $key", (blueprint) => {
    expect(getWeekOptions(blueprint.preset.goal)).toContain(blueprint.preset.trainingWeeks)
  })
})
