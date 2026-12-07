import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ExampleSchedulePage } from "@/components/pages/example-schedule-page"
import { getSchedulePage } from "@/features/example-schedules/domain/schedule-pages"
import { ROUTE_COMPONENTS } from "@/lib/i18n/routes/route-components"
import { getRouteKey } from "@/lib/i18n/routes/route-slugs"
import { getPageMetadata } from "@/lib/seo/page-metadata"
import { BASE_URL } from "@/lib/seo/site-urls"

interface SlugPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params

  const schedulePage = getSchedulePage(slug)
  if (schedulePage) {
    const { seo, schedule } = schedulePage
    const description = `${schedule.overview} ${seo.description}`
    return {
      title: seo.title,
      description,
      keywords: seo.keywords,
      openGraph: { title: seo.title, description, type: "article" },
      alternates: { canonical: `${BASE_URL}/${slug}` },
    }
  }

  const routeKey = getRouteKey(slug)
  return routeKey ? getPageMetadata(routeKey, { path: `/${slug}` }) : {}
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { slug } = await params

  const schedulePage = getSchedulePage(slug)
  if (schedulePage) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schedulePage.structuredData) }}
        />
        <ExampleSchedulePage schedule={schedulePage.schedule} />
      </>
    )
  }

  const routeKey = getRouteKey(slug)
  if (!routeKey) notFound()

  const Page = ROUTE_COMPONENTS[routeKey]
  return <Page />
}
