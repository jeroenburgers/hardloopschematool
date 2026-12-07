"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { storePreset } from "@/features/schedule-tool/data/preset-storage"
import { GOAL_IDS, type GoalId } from "@/features/schedule-tool/domain/options"
import { ROUTES } from "@/lib/i18n/routes/route-slugs"
import { translations } from "@/lib/i18n/types"
import { useLanguage } from "./language-provider"
import { Badge } from "./ui/badge"

export function Hero() {
  const { t } = useLanguage()
  const router = useRouter()
  const routes = ROUTES
  const goalLabels = translations.tool.goals
  const [selectedGoal, setSelectedGoal] = useState<GoalId>("5k")

  const handleStart = () => {
    storePreset({ goal: selectedGoal })
    router.push(routes.createSchedule)
  }

  return (
    <div className="flex flex-col items-center w-full">
      <Badge variant="dark" size="lg" className="mb-4 sm:mb-6 md:mb-8 shadow-xl text-xs sm:text-sm">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
        </span>
        <span>{t("hero.badge")}</span>
      </Badge>
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-4 sm:mb-6 md:mb-8 text-center drop-shadow-2xl w-full px-2">
        {t("hero.title")} <br />
        <span className="text-orange-500 italic">{t("hero.titleHighlight")}</span>
      </h1>
      <p className="text-base sm:text-lg md:text-xl text-zinc-300 dark:text-zinc-400 font-medium leading-relaxed mb-8 sm:mb-10 md:mb-12 text-center max-w-2xl w-full px-4">
        {t("hero.description")}
      </p>
      <div className="w-full max-w-lg relative mx-auto">
        <div className="absolute -top-3 -right-2 sm:-top-4 sm:-right-4 bg-orange-600 text-white text-[8px] sm:text-[9px] font-black px-2 sm:px-3 py-0.5 sm:py-1 rounded-full z-20 shadow-lg uppercase tracking-widest">
          {t("hero.form.price")}
        </div>
        <div className="p-2.5 sm:p-3 bg-white dark:bg-zinc-800 rounded-2xl sm:rounded-[2.5rem] shadow-2xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
          <div className="flex-1 w-full px-4 sm:px-6 py-2">
            <label
              htmlFor="hero-goal"
              className="block text-left text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-0.5"
            >
              {t("hero.form.label")}
            </label>
            <select
              id="hero-goal"
              value={selectedGoal}
              onChange={(event) => setSelectedGoal(event.target.value as GoalId)}
              className="w-full bg-transparent text-base sm:text-lg font-black text-zinc-950 dark:text-zinc-50 outline-none appearance-none cursor-pointer hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
            >
              {GOAL_IDS.map((goal) => (
                <option key={goal} value={goal}>
                  {goalLabels[goal]}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={handleStart}
            className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-orange-600 text-white rounded-2xl sm:rounded-3xl font-black text-xs sm:text-sm uppercase tracking-[0.1em] hover:bg-orange-700 hover:scale-[1.02] transition-all shadow-xl active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950"
          >
            {t("hero.form.button")}
          </button>
        </div>
      </div>
      <div className="mt-6 sm:mt-8 flex flex-col items-center gap-3 sm:gap-4 w-full max-w-2xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
          <span className="flex items-center gap-2">{t("hero.features.professional")}</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-2">{t("hero.features.proven")}</span>
        </div>
      </div>
    </div>
  )
}
