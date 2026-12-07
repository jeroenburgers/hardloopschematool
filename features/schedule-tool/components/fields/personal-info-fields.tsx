"use client"

import type { PersonalInfo } from "../../domain/form"
import { useToolLabels } from "../../hooks/use-tool-labels"
import { FieldError } from "./field-error"

interface PersonalInfoFieldsProps {
  personalInfo: PersonalInfo
  /** Field names that block the step. */
  invalidFields: Array<keyof PersonalInfo>
  onChange: (changes: Partial<PersonalInfo>) => void
}

const FIELD_TYPES: Record<keyof PersonalInfo, { type: string; autoComplete: string }> = {
  firstName: { type: "text", autoComplete: "given-name" },
  lastName: { type: "text", autoComplete: "family-name" },
  email: { type: "email", autoComplete: "email" },
}
const FIELD_NAMES = Object.keys(FIELD_TYPES) as Array<keyof PersonalInfo>

export function PersonalInfoFields({
  personalInfo,
  invalidFields,
  onChange,
}: PersonalInfoFieldsProps) {
  const { labels } = useToolLabels()
  const checkoutLabels = labels.checkout

  return (
    <div className="space-y-3 sm:space-y-4">
      {FIELD_NAMES.map((field) => {
        const isInvalid = invalidFields.includes(field)
        return (
          <label key={field} className="block space-y-2">
            <span className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100 block mb-2">
              {checkoutLabels[field]}
            </span>
            <input
              name={field}
              type={FIELD_TYPES[field].type}
              autoComplete={FIELD_TYPES[field].autoComplete}
              placeholder={checkoutLabels.placeholders[field]}
              value={personalInfo[field]}
              onChange={(event) => onChange({ [field]: event.target.value })}
              aria-invalid={isInvalid || undefined}
              className={`w-full p-3 sm:p-4 bg-white dark:bg-zinc-900/50 border-2 rounded-xl text-sm outline-none text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 transition-colors ${
                isInvalid
                  ? "border-red-500 focus:border-red-600"
                  : "border-zinc-200 dark:border-zinc-800 focus:border-zinc-950 dark:focus:border-zinc-600"
              }`}
            />
          </label>
        )
      })}
      {invalidFields.length > 0 && <FieldError message={checkoutLabels.errorAllFields} />}
    </div>
  )
}
