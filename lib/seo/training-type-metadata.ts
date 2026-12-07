import type { Metadata } from "next"
import { translations } from "../i18n/types"
import { ROUTE_SLUGS } from "../i18n/routes/route-slugs"
import { MetadataBuilder, type MetadataContent } from "./metadata-builder"
import { BASE_URL } from "./site-urls"

/**
 * Get training type metadata
 */
export function getTrainingTypeMetadata(typeKey: string, slug: string): Metadata {
  const builder = new MetadataBuilder()
  const typeData =
    translations.pages?.trainingTypes?.types?.[
      typeKey as keyof typeof translations.pages.trainingTypes.types
    ]
  const appName = translations.common?.appName || "Hardloopschematool"
  const trainingTypesSlug = ROUTE_SLUGS.trainingTypes
  const defaultDescription =
    translations.seo?.trainingTypes?.description || translations.common?.description || ""

  const title = typeData?.title ? `${typeData.title} - ${appName}` : `${appName} - Training Type`
  const description = typeData?.description || typeData?.subtitle || defaultDescription
  const url = `${BASE_URL}/${trainingTypesSlug}/${slug}`

  const content: MetadataContent = {
    title,
    description,
    url,
    appName,
    type: "article",
  }

  return builder.build(content)
}
