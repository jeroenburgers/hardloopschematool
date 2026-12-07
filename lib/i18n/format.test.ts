import { describe, expect, it } from "vitest"
import { fillTemplate } from "./format"

describe("fillTemplate", () => {
  it("replaces every placeholder", () => {
    expect(fillTemplate("{weeks} weken (tot {date})", { weeks: 12, date: "28 feb" })).toBe(
      "12 weken (tot 28 feb)",
    )
  })

  it("leaves unknown placeholders alone", () => {
    expect(fillTemplate("voor {price}", {})).toBe("voor {price}")
  })
})
