import { describe, expect, it } from "vitest"
import { formatIsoDate, getDateFromIso, getEndDate, getUpcomingMondays } from "./dates"

describe("formatIsoDate", () => {
  it("uses the local date, also just after midnight", () => {
    expect(formatIsoDate(new Date(2026, 11, 7, 0, 30))).toBe("2026-12-07")
  })
})

describe("getDateFromIso", () => {
  it("reads the date as local midnight", () => {
    const date = getDateFromIso("2026-12-07")
    expect([date.getFullYear(), date.getMonth(), date.getDate(), date.getHours()]).toEqual([
      2026, 11, 7, 0,
    ])
  })
})

describe("getUpcomingMondays", () => {
  it("starts today when today is a Monday", () => {
    expect(getUpcomingMondays(new Date(2026, 11, 7, 0, 30), 2)).toEqual([
      "2026-12-07",
      "2026-12-14",
    ])
  })

  it("starts at the next Monday on a Sunday", () => {
    expect(getUpcomingMondays(new Date(2026, 11, 13, 23, 59), 1)).toEqual(["2026-12-14"])
  })

  it("crosses the year boundary", () => {
    expect(getUpcomingMondays(new Date(2026, 11, 22), 3)).toEqual([
      "2026-12-28",
      "2027-01-04",
      "2027-01-11",
    ])
  })
})

describe("getEndDate", () => {
  it("ends on the Sunday of the last week", () => {
    expect(getEndDate("2026-12-07", 12)).toBe("2027-02-28")
  })

  it("ends on the Sunday of the same week for one week", () => {
    expect(getEndDate("2026-12-07", 1)).toBe("2026-12-13")
  })
})
