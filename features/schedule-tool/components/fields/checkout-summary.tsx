"use client"

import { fillTemplate } from "@/lib/i18n/format"
import { formatShortDate } from "../../domain/date-labels"
import type { ScheduleFormData } from "../../domain/form"
import { formatPrice, getPrice } from "../../domain/pricing"
import { getPlanEndDate, getSummaryRows, type SummaryRowId } from "../../domain/summary"
import { useToolLabels } from "../../hooks/use-tool-labels"

interface CheckoutSummaryProps {
  form: ScheduleFormData
}

export function CheckoutSummary({ form }: CheckoutSummaryProps) {
  const { labels } = useToolLabels()
  const checkoutLabels = labels.checkout
  const price = getPrice(form.goal, form.trainingWeeks)
  const formattedPrice = price === null ? "" : formatPrice(price)

  const getDaysValue = (): string => {
    const timesPerWeek = fillTemplate(labels.timesPerWeek, { count: form.targetDays })
    if (form.planningMode === "automatic" || form.selectedDays.length === 0) return timesPerWeek
    const days = form.selectedDays.map((day) => labels.dayAbbreviations[day]).join(", ")
    return `${timesPerWeek} (${days})`
  }

  const getWeeksValue = (): string => {
    const endDate = getPlanEndDate(form)
    if (!endDate) return `${form.trainingWeeks} ${labels.weeks}`
    return fillTemplate(checkoutLabels.weeksUntil, {
      weeks: form.trainingWeeks,
      date: formatShortDate(endDate, true),
    })
  }

  const ROWS: Record<SummaryRowId, () => [string, string]> = {
    goal: () => [checkoutLabels.summaryGoal, form.goal ? labels.goals[form.goal] : ""],
    focus: () => [checkoutLabels.summaryFocus, labels.focusOptions[form.focus]],
    targetTime: () => [checkoutLabels.summaryTargetTime, form.targetTime],
    level: () => [checkoutLabels.summaryLevel, form.level ? labels.levels[form.level].label : ""],
    frequency: () => [
      checkoutLabels.summaryFrequency,
      form.frequency ? labels.frequencyOptions[form.frequency] : "",
    ],
    profile: () => [
      checkoutLabels.summaryProfile,
      [form.gender ? labels.genders[form.gender] : "", form.ageGroup].filter(Boolean).join(", "),
    ],
    health: () => [checkoutLabels.summaryHealth, labels.healthOptions[form.health]],
    recentPerformance: () => [
      checkoutLabels.summaryRecentPerformance,
      form.recentDistance ? `${labels.goals[form.recentDistance]}: ${form.recentTime}` : "",
    ],
    method: () => [
      checkoutLabels.summaryMethod,
      form.trainingMethod ? labels.trainingMethod.methods[form.trainingMethod].name : "",
    ],
    startDate: () => [checkoutLabels.summaryStartDate, formatShortDate(form.startDate, true)],
    weeks: () => [checkoutLabels.summaryWeeks, getWeeksValue()],
    days: () => [checkoutLabels.summaryDays, getDaysValue()],
  }

  return (
    <div className="p-4 sm:p-6 bg-zinc-950 dark:bg-zinc-900 text-white rounded-xl shadow-lg relative overflow-hidden">
      <div className="relative space-y-4 sm:space-y-6">
        <h3 className="text-base sm:text-lg font-bold border-b border-white/10 pb-2 sm:pb-3">
          {checkoutLabels.summary}
        </h3>

        <dl className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
          {getSummaryRows(form).map((row) => {
            const [label, value] = ROWS[row]()
            return (
              <div key={row} className="flex justify-between items-center gap-4">
                <dt className="text-zinc-400">{label}:</dt>
                <dd className="text-zinc-200 font-semibold text-right">{value}</dd>
              </div>
            )
          })}
        </dl>

        <div className="pt-3 border-t border-white/10 flex justify-between items-end">
          <span className="text-xs sm:text-sm text-zinc-200 font-medium">
            {checkoutLabels.investment}
          </span>
          <div className="flex flex-col items-end">
            <span className="text-xl sm:text-2xl font-bold text-orange-500 leading-none">
              {formattedPrice}
            </span>
            <span className="text-[9px] sm:text-[10px] font-medium text-zinc-400 mt-1 uppercase">
              {checkoutLabels.vat}
            </span>
          </div>
        </div>

        <p className="pt-3 border-t border-white/10 text-[10px] sm:text-xs text-zinc-300 leading-relaxed">
          {fillTemplate(checkoutLabels.comparison, { price: formattedPrice })}
        </p>
      </div>
    </div>
  )
}
