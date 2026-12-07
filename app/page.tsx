import type { Metadata } from "next"
import { getPageMetadata } from "@/lib/seo/page-metadata"
import { HomePage } from "@/components/pages/home-page"

export const metadata: Metadata = getPageMetadata("home")

export default function Home() {
  return <HomePage />
}
