import { schedule10km } from "../data/10km-schedule"
import { schedule5kmPr } from "../data/5km-pr-schedule"
import { schedule5km } from "../data/5km-schedule"
import { scheduleMarathon } from "../data/marathon-schedule"
import type { RunningSchedule } from "./running-schedule"

/** When the example schedules were published; kept fixed so search engines see a stable date. */
const PUBLISHED_AT = "2026-01-22"
const COMMON_KEYWORDS = ["hardloopschema", "trainingsschema hardlopen", "gratis hardloopschema"]
const SEO_SUFFIX = "Inclusief weekoverzicht, trainingsdetails en coach strategie."

interface SchedulePageSeo {
  title: string
  headline: string
  /** Appended to the schedule's overview. */
  description: string
  keywords: string[]
}

interface SchedulePageConfig {
  schedule: RunningSchedule
  seo: SchedulePageSeo
}

const SCHEDULE_PAGES: Record<string, SchedulePageConfig> = {
  "5km-hardloopschema": {
    schedule: schedule5km,
    seo: {
      title: "5km Hardloopschema | Gratis Trainingsschema 5km",
      headline: "5km Hardloopschema",
      description: `Download dit gratis 5km hardloopschema en begin vandaag nog met trainen. ${SEO_SUFFIX}`,
      keywords: ["5km hardloopschema", "hardloopschema 5km", "trainingsschema 5km", "5km schema"],
    },
  },
  "10km-hardloopschema": {
    schedule: schedule10km,
    seo: {
      title: "10km Hardloopschema | Gratis Trainingsschema 10km",
      headline: "10km Hardloopschema",
      description: `Download dit gratis 10km hardloopschema en begin vandaag nog met trainen. ${SEO_SUFFIX}`,
      keywords: [
        "10km hardloopschema",
        "hardloopschema 10km",
        "trainingsschema 10km",
        "10km schema",
      ],
    },
  },
  "5km-pr-hardloopschema": {
    schedule: schedule5kmPr,
    seo: {
      title: "5km PR Schema | Snelle 5km Hardloopschema onder 25 minuten",
      headline: "5km PR Hardloopschema",
      description: `Download dit gratis 5km PR hardloopschema met Jack Daniels methodiek en verbeter je persoonlijk record. ${SEO_SUFFIX}`,
      keywords: [
        "5km PR schema",
        "5km persoonlijk record",
        "snelle 5km hardloopschema",
        "5km onder 25 minuten",
        "Jack Daniels 5km schema",
      ],
    },
  },
  "marathon-hardloopschema": {
    schedule: scheduleMarathon,
    seo: {
      title: "Marathon Schema | 16 Weken Hardloopschema voor 42,2 km",
      headline: "Marathon Hardloopschema",
      description: `Download dit gratis marathon hardloopschema en bereid je voor op 42,2 kilometer. ${SEO_SUFFIX}`,
      keywords: [
        "marathon schema",
        "marathon hardloopschema",
        "42.2 km schema",
        "marathon voorbereiding",
        "marathon schema 16 weken",
      ],
    },
  },
}

export const SCHEDULE_PAGE_SLUGS = Object.keys(SCHEDULE_PAGES)

export function getSchedulePage(slug: string) {
  const page = SCHEDULE_PAGES[slug]
  if (!page) return null

  const keywords = [...page.seo.keywords, ...COMMON_KEYWORDS]
  return {
    schedule: page.schedule,
    seo: { ...page.seo, keywords },
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.seo.headline,
      description: page.schedule.overview,
      author: { "@type": "Organization", name: "Hardloopschematool" },
      publisher: { "@type": "Organization", name: "Hardloopschematool" },
      datePublished: PUBLISHED_AT,
      dateModified: PUBLISHED_AT,
      keywords,
    },
  }
}
