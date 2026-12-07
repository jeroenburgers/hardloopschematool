import type { ReactNode } from "react"
import { FieldError } from "./field-error"

interface FieldProps {
  label: string
  /** Shown under the field when set. */
  errorMessage?: string | null
  /** Hides the label visually when a heading right above already asks the question. */
  isLabelHidden?: boolean
  children: ReactNode
}

/** A labelled group of options with an optional error underneath. */
export function Field({ label, errorMessage, isLabelHidden = false, children }: FieldProps) {
  return (
    <div role="group" aria-label={label} className="space-y-3 sm:space-y-4">
      {!isLabelHidden && (
        <p className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4 sm:mb-6">
          {label}
        </p>
      )}
      {children}
      {errorMessage && <FieldError message={errorMessage} />}
    </div>
  )
}
