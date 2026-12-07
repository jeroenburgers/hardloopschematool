import { describe, expect, it } from "vitest"
import {
  composeDuration,
  getDurationInSeconds,
  getDurationParts,
  hasDuration,
  isTimePlausible,
} from "./durations"

describe("getDurationParts", () => {
  it("parses hours, minutes and seconds", () => {
    expect(getDurationParts("03:30:15")).toEqual({ hours: 3, minutes: 30, seconds: 15 })
  })

  it("treats empty or invalid parts as 0", () => {
    expect(getDurationParts("")).toEqual({ hours: 0, minutes: 0, seconds: 0 })
    expect(getDurationParts("x:5")).toEqual({ hours: 0, minutes: 5, seconds: 0 })
  })
})

describe("composeDuration", () => {
  it("pads every part to two digits", () => {
    expect(composeDuration({ hours: 1, minutes: 5, seconds: 9 })).toBe("01:05:09")
  })
})

describe("getDurationInSeconds / hasDuration", () => {
  it("adds up the parts", () => {
    expect(getDurationInSeconds("01:00:30")).toBe(3630)
  })

  it("has no duration for 00:00:00 or empty", () => {
    expect(hasDuration("00:00:00")).toBe(false)
    expect(hasDuration("")).toBe(false)
    expect(hasDuration("00:00:01")).toBe(true)
  })
})

describe("isTimePlausible", () => {
  it("rejects a marathon under an hour", () => {
    expect(isTimePlausible("marathon", "00:59:59")).toBe(false)
  })

  it("accepts a 3:30 marathon and a 25 minute 5 km", () => {
    expect(isTimePlausible("marathon", "03:30:00")).toBe(true)
    expect(isTimePlausible("5k", "00:25:00")).toBe(true)
  })

  it("rejects walking pace: 5 km in 2 hours", () => {
    expect(isTimePlausible("5k", "02:00:00")).toBe(false)
  })

  it("accepts the boundaries: 2:30/km and 20:00/km over 10 km", () => {
    expect(isTimePlausible("10k", "00:25:00")).toBe(true)
    expect(isTimePlausible("10k", "03:20:00")).toBe(true)
  })

  it("accepts any time for the fitness goal", () => {
    expect(isTimePlausible("fitness", "00:00:01")).toBe(true)
  })
})
