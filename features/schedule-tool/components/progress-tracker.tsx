import { Check, type LucideIcon } from "lucide-react"

export interface ProgressStep {
  name: string
  icon: LucideIcon
}

interface ProgressTrackerProps {
  steps: ProgressStep[]
  /** 0-based index of the current step. */
  currentIndex: number
  celebrationText?: string
}

export function ProgressTracker({ steps, currentIndex, celebrationText }: ProgressTrackerProps) {
  return (
    <ol className="mb-8 sm:mb-12 md:mb-24 relative px-1 sm:px-4 md:px-12 flex justify-between items-center">
      <div
        aria-hidden
        className="h-1.5 sm:h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full absolute top-1/2 -translate-y-1/2 left-0 overflow-hidden"
      >
        <div
          className="h-full bg-zinc-950 dark:bg-zinc-700 transition-all duration-1000 ease-in-out rounded-full"
          style={{ width: `${((currentIndex + 0.5) / steps.length) * 100}%` }}
        />
      </div>
      {steps.map((step, index) => {
        const Icon = step.icon
        const isActive = index === currentIndex
        const isCompleted = index < currentIndex
        return (
          <li
            key={step.name}
            aria-current={isActive ? "step" : undefined}
            className="flex flex-col items-center relative"
          >
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 rounded-xl sm:rounded-[1.2rem] md:rounded-[1.5rem] border-2 sm:border-3 md:border-4 flex items-center justify-center z-20 transition-all duration-500 ${
                isActive || isCompleted
                  ? "bg-zinc-950 dark:bg-zinc-900 border-zinc-950 dark:border-zinc-800 text-white shadow-xl scale-105 sm:scale-110"
                  : "bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-500"
              }`}
            >
              {isCompleted ? (
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              ) : (
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
              )}
            </div>
            {isActive && celebrationText && (
              <div className="hidden lg:flex absolute -top-14 flex-col items-center animate-bounce z-30">
                <div className="px-5 py-2 bg-orange-600 text-white text-[9px] font-black rounded-full shadow-xl whitespace-nowrap border-2 border-white">
                  {celebrationText}
                </div>
              </div>
            )}
            <span
              className={`absolute -bottom-8 sm:-bottom-10 text-[8px] sm:text-[9px] font-black uppercase tracking-widest hidden md:block ${
                isActive || isCompleted
                  ? "text-zinc-950 dark:text-zinc-50"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              {step.name}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
