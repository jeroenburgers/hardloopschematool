import { BookOpen, Activity, FileText } from "lucide-react"
import { ROUTES } from "@/lib/i18n/routes/route-slugs"
import type { TranslationPath } from "@/lib/i18n/types"

export interface MenuItem {
  href: string
  labelKey: TranslationPath
  icon: React.ComponentType<{ className?: string }>
}

/**
 * Get menu items configuration
 * Separated for Single Responsibility Principle
 */
export function getMenuItems(): MenuItem[] {
  const routes = ROUTES
  return [
    { href: routes.method, labelKey: "header.nav.method", icon: BookOpen },
    { href: routes.trainingTypes, labelKey: "header.nav.trainingTypes", icon: Activity },
    { href: "/voorbeeldschemas", labelKey: "header.nav.exampleSchedules", icon: FileText },
  ]
}
