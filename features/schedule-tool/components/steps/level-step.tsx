"use client"

import { getFrequencyOptions, shouldAskFrequency } from "../../domain/frequency"
import { LEVEL_IDS } from "../../domain/options"
import { getGoalWarning } from "../../domain/warnings"
import { useStepErrors } from "../../hooks/use-step-errors"
import { useToolLabels } from "../../hooks/use-tool-labels"
import { useScheduleFormContext } from "../schedule-form-context"
import { StepHeader } from "../step-header"
import { Field } from "../fields/field"
import { Notice } from "../fields/notice"
import { OptionGrid } from "../fields/option-grid"

interface LevelStepProps {
  shouldShowErrors: boolean
}

export function LevelStep({ shouldShowErrors }: LevelStepProps) {
  const { labels } = useToolLabels()
  const { form, setLevel, updateForm } = useScheduleFormContext()
  const errors = useStepErrors("level", shouldShowErrors)
  const warning = getGoalWarning(form.goal, form.level)

  const levelOptions = LEVEL_IDS.map((level) => ({
    id: level,
    label: labels.levels[level].label,
    description: labels.levels[level].desc,
  }))
  const frequencyOptions = getFrequencyOptions(form.level).map((frequency) => ({
    id: frequency,
    label: labels.frequencyOptions[frequency],
  }))

  return (
    <div className="space-y-4 sm:space-y-6">
      <StepHeader title={labels.coachLevel} subtitle={labels.stepLevelSubtitle} />

      <Field
        label={labels.coachLevel}
        isLabelHidden
        errorMessage={errors.level ? labels.errors.level : null}
      >
        <OptionGrid
          options={levelOptions}
          selectedId={form.level}
          hasError={errors.level}
          onSelect={setLevel}
        />
      </Field>

      {warning && <Notice message={labels.warnings[warning]} />}

      {shouldAskFrequency(form.level) && (
        <Field
          label={labels.frequency}
          errorMessage={errors.frequency ? labels.errors.frequency : null}
        >
          <OptionGrid
            options={frequencyOptions}
            selectedId={form.frequency}
            hasError={errors.frequency}
            onSelect={(frequency) => updateForm({ frequency })}
          />
        </Field>
      )}
    </div>
  )
}
