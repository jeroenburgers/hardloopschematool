"use client"

import { useToolLabels } from "../hooks/use-tool-labels"

interface ToolNavigationProps {
  isFirstStep: boolean
  isLastStep: boolean
  nextStepName?: string
  isLoading: boolean
  onBack: () => void
  onNext: () => void
  onGenerate: () => void
}

const BUTTON_CLASS =
  "px-6 py-3 sm:px-8 sm:py-4 md:px-12 md:py-5 rounded-2xl sm:rounded-3xl font-black text-xs sm:text-sm uppercase tracking-[0.1em] transition-colors leading-none w-full sm:w-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950"
const PRIMARY_CLASS = `${BUTTON_CLASS} bg-orange-600 dark:bg-orange-500 text-white hover:bg-orange-700 dark:hover:bg-orange-600 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.35)] active:translate-y-[1px] disabled:opacity-60 disabled:cursor-not-allowed`

export function ToolNavigation({
  isFirstStep,
  isLastStep,
  nextStepName,
  isLoading,
  onBack,
  onNext,
  onGenerate,
}: ToolNavigationProps) {
  const { labels } = useToolLabels()
  const nextLabel = nextStepName ? `${labels.navigation.nextTo} ${nextStepName}` : labels.next

  return (
    <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sticky bottom-0 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur -mx-4 sm:-mx-6 md:mx-0 px-4 sm:px-6 md:px-0">
      <div className="flex justify-start w-full sm:w-auto">
        {!isFirstStep && (
          <button
            type="button"
            onClick={onBack}
            className={`${BUTTON_CLASS} border-2 border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-zinc-50 hover:border-zinc-950 dark:hover:border-zinc-600 bg-white dark:bg-zinc-950`}
          >
            {labels.back}
          </button>
        )}
      </div>
      <div className="flex justify-end w-full sm:w-auto">
        {isLastStep ? (
          <button type="button" onClick={onGenerate} disabled={isLoading} className={PRIMARY_CLASS}>
            {labels.generate}
          </button>
        ) : (
          <button type="button" onClick={onNext} className={PRIMARY_CLASS}>
            {nextLabel}
          </button>
        )}
      </div>
    </div>
  )
}
