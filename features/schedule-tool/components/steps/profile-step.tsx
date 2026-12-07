"use client"

import { AGE_GROUPS, GENDER_IDS } from "../../domain/options"
import { useStepErrors } from "../../hooks/use-step-errors"
import { useToolLabels } from "../../hooks/use-tool-labels"
import { useScheduleFormContext } from "../schedule-form-context"
import { StepHeader } from "../step-header"
import { Field } from "../fields/field"
import { OptionGrid } from "../fields/option-grid"

interface ProfileStepProps {
  shouldShowErrors: boolean
}

export function ProfileStep({ shouldShowErrors }: ProfileStepProps) {
  const { labels } = useToolLabels()
  const { form, updateForm } = useScheduleFormContext()
  const errors = useStepErrors("profile", shouldShowErrors)

  const genderOptions = GENDER_IDS.map((gender) => ({ id: gender, label: labels.genders[gender] }))
  const ageGroupOptions = AGE_GROUPS.map((ageGroup) => ({ id: ageGroup, label: ageGroup }))

  return (
    <div className="space-y-4 sm:space-y-6">
      <StepHeader title={labels.coachProfile} />

      <Field label={labels.gender} errorMessage={errors.gender ? labels.errors.gender : null}>
        <OptionGrid
          options={genderOptions}
          selectedId={form.gender}
          hasError={errors.gender}
          onSelect={(gender) => updateForm({ gender })}
        />
      </Field>

      <Field label={labels.ageGroup} errorMessage={errors.ageGroup ? labels.errors.ageGroup : null}>
        <OptionGrid
          options={ageGroupOptions}
          selectedId={form.ageGroup}
          hasError={errors.ageGroup}
          onSelect={(ageGroup) => updateForm({ ageGroup })}
        />
      </Field>
    </div>
  )
}
