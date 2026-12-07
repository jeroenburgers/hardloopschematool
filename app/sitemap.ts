import type { MetadataRoute } from "next"
import { SCHEDULE_PAGE_SLUGS } from "@/features/example-schedules/domain/schedule-pages"
import { ROUTE_SLUGS } from "@/lib/i18n/routes/route-slugs"
import { getTrainingTypeKeys, getTrainingTypeSlug } from "@/lib/i18n/routes/training-type-routes"
import { BASE_URL } from "@/lib/seo/site-urls"

type ChangeFrequency = MetadataRoute.Sitemap[number]["changeFrequency"]

/** Every public page of the site. */
export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = ROUTE_SLUGS
  const lastModified = new Date()
  const page = (path: string, changeFrequency: ChangeFrequency, priority: number) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  })

  const trainingTypePages = getTrainingTypeKeys()
    .map((typeKey) => getTrainingTypeSlug(typeKey))
    .filter((typeSlug): typeSlug is string => Boolean(typeSlug))
    .map((typeSlug) => page(`/${slugs.trainingTypes}/${typeSlug}`, "monthly", 0.7))

  return [
    page("", "weekly", 1),
    page(`/${slugs.method}`, "monthly", 0.9),
    page(`/${slugs.trainingTypes}`, "monthly", 0.9),
    page(`/${slugs.createSchedule}`, "weekly", 0.8),
    page("/voorbeeldschemas", "weekly", 0.9),
    ...SCHEDULE_PAGE_SLUGS.map((slug) => page(`/${slug}`, "monthly", 0.8)),
    ...trainingTypePages,
  ]
}
