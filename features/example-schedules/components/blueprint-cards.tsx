"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { storePreset } from "@/features/schedule-tool/data/preset-storage"
import { ROUTES } from "@/lib/i18n/routes/route-slugs"
import { translations } from "@/lib/i18n/types"
import { BLUEPRINTS, type Blueprint } from "../domain/blueprints"

const BUTTON_CLASS =
  "block w-full text-center py-4 rounded-2xl font-semibold text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950"

/** The example schedule cards, shared by the home page and the example schedules page. */
export function BlueprintCards() {
  const router = useRouter()
  const { t } = useLanguage()
  const levelLabels = translations.tool.levels

  const handleStart = (blueprint: Blueprint) => {
    storePreset(blueprint.preset)
    router.push(ROUTES.createSchedule)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {BLUEPRINTS.map((blueprint) => (
        <div
          key={blueprint.key}
          className="bg-zinc-50 dark:bg-zinc-900/50 rounded-[2.5rem] p-8 border border-zinc-200/70 dark:border-zinc-800/80 hover:bg-white dark:hover:bg-zinc-900/70 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-300 flex flex-col relative overflow-hidden"
        >
          {blueprint.isMostChosen && (
            <div className="absolute top-0 right-0 bg-orange-600 text-white text-[9px] font-semibold px-4 py-1.5 tracking-wide rounded-bl-2xl">
              {t("home.blueprints.tagMostChosen")}
            </div>
          )}

          <div className="flex justify-between items-start mb-8">
            <span className="px-3 py-1 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 text-[10px] font-semibold tracking-wide rounded-lg border border-zinc-200 dark:border-zinc-800">
              {levelLabels[blueprint.preset.level].label}
            </span>
          </div>

          <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50 mb-4 leading-tight">
            {blueprint.title}
          </h3>
          <ul className="space-y-2 mb-6 flex-1 min-h-[72px]">
            {blueprint.usps.map((usp) => (
              <li
                key={usp}
                className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300"
              >
                <span className="text-orange-600 dark:text-orange-500 mt-0.5 flex-shrink-0">•</span>
                <span className="font-medium">{usp}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-3 mb-8">
            <div className="flex justify-between items-center text-[10px] font-semibold tracking-wide text-zinc-500 dark:text-zinc-300 border-b border-zinc-200/70 dark:border-zinc-800/70 pb-2">
              <span>{t("home.blueprints.meta.duration")}</span>
              <span className="text-zinc-950 dark:text-zinc-50">
                {blueprint.weeks} {t("home.blueprints.meta.weeks")}
              </span>
            </div>
            <div className="flex justify-between items-center text-[10px] font-semibold tracking-wide text-zinc-500 dark:text-zinc-300">
              <span>{t("home.blueprints.meta.success")}</span>
              <span className="text-emerald-700 dark:text-emerald-500 font-semibold">
                {t(`home.blueprints.items.${blueprint.key}.success`)}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => handleStart(blueprint)}
              className={`${BUTTON_CLASS} bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 hover:bg-orange-600 dark:hover:bg-orange-500 active:scale-[0.99]`}
            >
              {t("home.blueprints.primaryCta")}
            </button>
            <Link
              href={blueprint.schemaHref}
              className={`${BUTTON_CLASS} bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:text-zinc-950 dark:hover:text-zinc-50`}
            >
              {t("home.blueprints.secondaryCta")}
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}
