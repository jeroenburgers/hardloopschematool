import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { TrainingTypeDetailPage } from "@/components/pages/training-type-detail-page"
import { getRouteKey } from "@/lib/i18n/routes/route-slugs"
import { getTrainingTypeKeyFromSlug } from "@/lib/i18n/routes/training-type-routes"
import { getTrainingTypeMetadata } from "@/lib/seo/training-type-metadata"

interface TrainingTypePageProps {
  params: Promise<{ slug: string; trainingType: string }>
}

/** The training type key, or null when the URL is not a training type page. */
function findTrainingTypeKey(slug: string, trainingType: string): string | null {
  if (getRouteKey(slug) !== "trainingTypes") return null
  return getTrainingTypeKeyFromSlug(trainingType)
}

export async function generateMetadata({ params }: TrainingTypePageProps): Promise<Metadata> {
  const { slug, trainingType } = await params
  const typeKey = findTrainingTypeKey(slug, trainingType)
  return typeKey ? getTrainingTypeMetadata(typeKey, trainingType) : {}
}

export default async function TrainingTypeDetailSlugPage({ params }: TrainingTypePageProps) {
  const { slug, trainingType } = await params
  const typeKey = findTrainingTypeKey(slug, trainingType)
  if (!typeKey) notFound()
  return <TrainingTypeDetailPage typeKey={typeKey} />
}
