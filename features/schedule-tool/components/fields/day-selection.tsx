"use client"

import { WEEKDAY_IDS, type WeekdayId } from "../../domain/options"
import { useToolLabels } from "../../hooks/use-tool-labels"

interface DaySelectionProps {
  selectedDays: WeekdayId[]
  maxDays: number
  onToggle: (day: WeekdayId) => void
}

export function DaySelection({ selectedDays, maxDays, onToggle }: DaySelectionProps) {
  const { labels } = useToolLabels()
  const isFull = selectedDays.length >= maxDays

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          {maxDays} {maxDays === 1 ? labels.day : labels.days}
        </span>
        <span className="px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-[10px] sm:text-xs font-bold rounded-full border border-orange-200 dark:border-orange-800">
          {selectedDays.length}/{maxDays}
        </span>
      </div>
      <div className="grid gap-2 sm:gap-3 grid-cols-3 md:grid-cols-7">
        {WEEKDAY_IDS.map((day) => {
          const isSelected = selectedDays.includes(day)
          const isDisabled = !isSelected && isFull
          return (
            <button
              key={day}
              type="button"
              onClick={() => onToggle(day)}
              disabled={isDisabled}
              aria-pressed={isSelected}
              aria-label={labels.daysOfWeek[day]}
              className={`p-3 sm:p-4 rounded-xl border-2 text-center text-xs sm:text-sm font-semibold transition-all ${
                isSelected
                  ? "bg-zinc-950 dark:bg-zinc-900 border-zinc-950 dark:border-zinc-800 text-white shadow-md"
                  : "bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600"
              } ${isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:ring-offset-2`}
            >
              {labels.dayAbbreviations[day]}
            </button>
          )
        })}
      </div>
    </div>
  )
}
