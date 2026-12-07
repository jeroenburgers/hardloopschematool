"use client"

import { useLanguage } from "@/components/language-provider"
import { BlueprintCards } from "@/features/example-schedules/components/blueprint-cards"

export function BlueprintsSection() {
  const { t } = useLanguage()

  return (
    <section className="py-24 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-zinc-950 dark:text-zinc-50 tracking-tighter mb-4">
            {t("home.blueprints.title")}
          </h2>
          <p className="text-lg text-zinc-500 dark:text-zinc-300 max-w-xl mx-auto font-medium">
            {t("home.blueprints.subtitle")}
          </p>
        </div>

        <BlueprintCards />
      </div>
    </section>
  )
}
