import type { ReactNode } from "react"
import { RadioButton } from "@/components/ui/radio-button"

export interface Option<Id extends string | number> {
  id: Id
  label: string
  description?: string
  /** Small uppercase line under the label, such as a price or "Recommended". */
  badges?: ReactNode[]
  isDisabled?: boolean
}

interface OptionGridProps<Id extends string | number> {
  options: Option<Id>[]
  selectedId: Id | ""
  hasError?: boolean
  onSelect: (id: Id) => void
}

const COLUMN_CLASSES: Record<number, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5",
}
const MAX_COLUMNS = 4

function getColumnClass(optionCount: number): string {
  if (optionCount === 5) return COLUMN_CLASSES[5]
  return COLUMN_CLASSES[Math.max(2, Math.min(optionCount, MAX_COLUMNS))]
}

/** A grid of radio options; used by every single-choice question in the tool. */
export function OptionGrid<Id extends string | number>({
  options,
  selectedId,
  hasError = false,
  onSelect,
}: OptionGridProps<Id>) {
  return (
    <div role="radiogroup" className={`grid gap-2 sm:gap-3 ${getColumnClass(options.length)}`}>
      {options.map((option) => {
        const isSelected = option.id === selectedId
        return (
          <RadioButton
            key={option.id}
            checked={isSelected}
            onChange={() => !option.isDisabled && onSelect(option.id)}
            error={hasError && !isSelected}
            disabled={option.isDisabled}
            className={option.isDisabled ? "opacity-50 cursor-not-allowed grayscale" : ""}
          >
            <div className="flex flex-col items-start justify-center w-full min-h-[50px] sm:min-h-[60px] text-left">
              <span className="text-xs sm:text-sm font-semibold leading-tight">{option.label}</span>
              {option.description && (
                <span className="text-[10px] md:text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mt-0.5">
                  {option.description}
                </span>
              )}
              {option.badges?.map((badge, index) => (
                <span
                  key={index}
                  className={`text-[9px] sm:text-[10px] font-medium uppercase tracking-wide mt-0.5 sm:mt-1 ${
                    isSelected ? "text-orange-400" : "text-zinc-500 dark:text-zinc-400"
                  }`}
                >
                  {badge}
                </span>
              ))}
            </div>
          </RadioButton>
        )
      })}
    </div>
  )
}
