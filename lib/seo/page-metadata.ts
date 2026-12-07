import type { Metadata } from "next"
import { translations } from "../i18n/types"
import { MetadataBuilder, type MetadataContent } from "./metadata-builder"
import { BASE_URL } from "./site-urls"

/**
 * Page types for SEO
 */
export type PageType = "home" | "method" | "trainingTypes" | "createSchedule"

/**
 * Options for page metadata
 */
export interface PageMetadataOptions {
  title?: string
  description?: string
  path?: string
  type?: "website" | "article"
}

/**
 * Get SEO metadata for a page
 */
export function getPageMetadata(page: PageType, options?: PageMetadataOptions): Metadata {
  const builder = new MetadataBuilder()
  const seo = translations.seo?.[page]
  const appName = translations.common?.appName || "Hardloopschematool"

  const title = options?.title || seo?.title || appName
  const description =
    options?.description || seo?.description || translations.common?.description || ""
  const url = options?.path ? `${BASE_URL}${options.path}` : BASE_URL

  const content: MetadataContent = {
    title,
    description,
    url,
    appName,
    type: options?.type || "website",
  }

  return builder.build(content)
}
