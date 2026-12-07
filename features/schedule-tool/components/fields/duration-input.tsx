"use client"

import type { ChangeEvent } from "react"
import { composeDuration, getDurationParts, type DurationParts } from "../../domain/durations"
import { useToolLabels } from "../../hooks/use-tool-labels"

interface DurationInputProps {
  /** "HH:MM:SS" or empty. */
  value: string
  hasError?: boolean
  onChange: (value: string) => void
}

const PART_LIMITS: Record<keyof DurationParts, number> = { hours: 99, minutes: 59, seconds: 59 }
const PART_NAMES: Array<keyof DurationParts> = ["hours", "minutes", "seconds"]

export function DurationInput({ value, hasError = false, onChange }: DurationInputProps) {
  const { labels } = useToolLabels()
  const parts = getDurationParts(value)

  const handlePartChange =
    (part: keyof DurationParts) => (event: ChangeEvent<HTMLInputElement>) => {
      const number = Number.parseInt(event.target.value, 10) || 0
      const clamped = Math.min(Math.max(number, 0), PART_LIMITS[part])
      onChange(composeDuration({ ...parts, [part]: clamped }))
    }

  return (
    <div
      className={`relative p-3 sm:p-4 bg-white dark:bg-zinc-900/50 border-2 rounded-xl transition-colors ${
        hasError
          ? "border-red-500 focus-within:border-red-600 dark:focus-within:border-red-400"
          : "border-zinc-200 dark:border-zinc-800 focus-within:border-zinc-950 dark:focus-within:border-zinc-600"
      }`}
    >
      <div className="flex items-center gap-1.5 sm:gap-2">
        {PART_NAMES.map((part, index) => (
          <div key={part} className="flex items-center gap-1.5 sm:gap-2">
            {index > 0 && (
              <span className="text-base sm:text-lg font-semibold text-zinc-400 dark:text-zinc-600 self-start mt-1 sm:mt-1.5">
                :
              </span>
            )}
            <label className="flex flex-col items-center">
              <input
                type="number"
                inputMode="numeric"
                min="0"
                max={PART_LIMITS[part]}
                placeholder={index === 0 ? "0" : "00"}
                value={parts[part] || ""}
                onChange={handlePartChange(part)}
                aria-label={labels.timeUnitLabels[part]}
                aria-invalid={hasError || undefined}
                className="w-12 sm:w-16 bg-transparent text-center text-base sm:text-lg font-semibold text-zinc-950 dark:text-zinc-50 outline-none placeholder:text-zinc-300 dark:placeholder:text-zinc-700 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span className="text-[10px] sm:text-xs text-zinc-500 mt-0.5 sm:mt-1">
                {labels.timeUnits[part]}
              </span>
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}
