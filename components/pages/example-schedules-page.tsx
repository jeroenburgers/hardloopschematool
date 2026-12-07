"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/components/language-provider"
import { SectionHeader } from "@/components/ui/section-header"
import { BlueprintCards } from "@/features/example-schedules/components/blueprint-cards"

export function ExampleSchedulesPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t("pages.exampleSchedules.badge")}
            title={
              <>
                {t("pages.exampleSchedules.title")}
                {t("pages.exampleSchedules.titleHighlight") && (
                  <>
                    {" "}
                    <span className="text-orange-600 dark:text-orange-500">
                      {t("pages.exampleSchedules.titleHighlight")}
                    </span>
                  </>
                )}
              </>
            }
            description={t("pages.exampleSchedules.description")}
          />

          <BlueprintCards />
        </div>
      </div>
      <Footer />
    </div>
  )
}
