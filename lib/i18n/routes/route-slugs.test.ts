import { describe, expect, it } from "vitest"
import { ROUTES, getRouteKey } from "./route-slugs"

describe("getRouteKey", () => {
  it("finds the page for a slug", () => {
    expect(getRouteKey("onze-methode")).toBe("method")
  })

  it("does not know other slugs", () => {
    expect(getRouteKey("training-types")).toBeNull()
  })
})

describe("ROUTES", () => {
  it("prefixes every slug with a slash", () => {
    expect(ROUTES.createSchedule).toBe("/schema-maken")
  })
})
