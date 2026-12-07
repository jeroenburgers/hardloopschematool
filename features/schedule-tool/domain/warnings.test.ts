import { describe, expect, it } from "vitest"
import { getGoalWarning } from "./warnings"

describe("getGoalWarning", () => {
  it("warns a starter who picks a marathon", () => {
    expect(getGoalWarning("marathon", "starter")).toBe("longDistanceForNewRunner")
  })

  it("warns a beginner who picks a half marathon", () => {
    expect(getGoalWarning("halfMarathon", "beginner")).toBe("longDistanceForNewRunner")
  })

  it("does not warn for short distances or experienced runners", () => {
    expect(getGoalWarning("10k", "starter")).toBeNull()
    expect(getGoalWarning("marathon", "intermediate")).toBeNull()
    expect(getGoalWarning("", "starter")).toBeNull()
  })
})
