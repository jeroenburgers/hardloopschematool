"use client"

import { useState } from "react"
import { RadioButton } from "@/components/ui/radio-button"
import { fillTemplate } from "@/lib/i18n/format"
import { getTrainingMethodOptions } from "../../domain/training-methods"
import type { ScheduleFormData } from "../../domain/form"
import type { TrainingMethodId } from "../../domain/options"
import { useToolLabels } from "../../hooks/use-tool-labels"
import { Field } from "./field"
import { TrainingMethodDialog } from "./training-method-dialog"

interface TrainingMethodFieldProps {
  form: ScheduleFormData
  hasError: boolean
  onSelect: (method: TrainingMethodId) => void
}

export function TrainingMethodField({ form, hasError, onSelect }: TrainingMethodFieldProps) {
  const { labels } = useToolLabels()
  const methodLabels = labels.trainingMethod
  const [infoMethod, setInfoMethod] = useState<TrainingMethodId | null>(null)
  const options = getTrainingMethodOptions(form)

  return (
    <Field label={methodLabels.question} errorMessage={hasError ? methodLabels.error : null}>
      <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 -mt-2">
        {methodLabels.subtitle}
      </p>
      <div
        role="radiogroup"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3"
      >
        {options.map(({ method, isRecommended, disabledReason }) => {
          const isSelected = form.trainingMethod === method
          const methodName = methodLabels.methods[method].name
          return (
            <RadioButton
              key={method}
              checked={isSelected}
              disabled={disabledReason !== null}
              onChange={() => disabledReason === null && onSelect(method)}
              error={hasError && !isSelected}
              className={disabledReason ? "opacity-50 cursor-not-allowed grayscale" : ""}
            >
              <div className="flex flex-col items-start justify-center w-full min-h-[72px] text-left">
                <span className="text-xs md:text-sm font-semibold leading-tight">{methodName}</span>
                {isRecommended && !disabledReason && (
                  <span
                    className={`text-[9px] md:text-[10px] font-medium uppercase tracking-wide mt-1 ${
                      isSelected ? "text-orange-400" : "text-zinc-500 dark:text-zinc-400"
                    }`}
                  >
                    {methodLabels.recommended}
                  </span>
                )}
                {disabledReason && (
                  <span className="text-[9px] md:text-[10px] text-red-700 dark:text-red-400 font-medium mt-1">
                    {methodLabels.disabled[disabledReason]}
                  </span>
                )}
                {!disabledReason && (
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(event) => {
                      event.stopPropagation()
                      setInfoMethod(method)
                    }}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" && event.key !== " ") return
                      event.preventDefault()
                      event.stopPropagation()
                      setInfoMethod(method)
                    }}
                    aria-label={fillTemplate(methodLabels.moreInfoAriaLabel, {
                      method: methodName,
                    })}
                    className={`mt-1 text-[11px] md:text-xs font-semibold underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 ${
                      isSelected
                        ? "text-zinc-300 hover:text-white"
                        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
                    }`}
                  >
                    {methodLabels.moreInfo}
                  </span>
                )}
              </div>
            </RadioButton>
          )
        })}
      </div>
      <TrainingMethodDialog method={infoMethod} onClose={() => setInfoMethod(null)} />
    </Field>
  )
}
