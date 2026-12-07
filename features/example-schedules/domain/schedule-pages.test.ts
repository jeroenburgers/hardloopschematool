import { describe, expect, it } from "vitest"
import { getSchedulePage, SCHEDULE_PAGE_SLUGS } from "./schedule-pages"

describe("getSchedulePage", () => {
  it.each(SCHEDULE_PAGE_SLUGS)("has a title, a schedule and stable dates for %s", (slug) => {
    const page = getSchedulePage(slug)
    expect(page?.seo.title).toBeTruthy()
    expect(page?.schedule.weeks.length).toBeGreaterThan(0)
    expect(page?.structuredData.datePublished).toBe("2026-01-22")
  })

  it("returns null for other slugs", () => {
    expect(getSchedulePage("onze-methode")).toBeNull()
  })
})
