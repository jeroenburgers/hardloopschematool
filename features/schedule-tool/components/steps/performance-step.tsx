"use client"

import { GOAL_IDS } from "../../domain/options"
import { useStepErrors } from "../../hooks/use-step-errors"
import { useToolLabels } from "../../hooks/use-tool-labels"
import { useScheduleFormContext } from "../schedule-form-context"
import { StepHeader } from "../step-header"
import { DurationInput } from "../fields/duration-input"
import { Field } from "../fields/field"
import { OptionGrid } from "../fields/option-grid"

const RACE_DISTANCES = GOAL_IDS.filter((goal) => goal !== "fitness")

interface PerformanceStepProps {
  shouldShowErrors: boolean
}

export function PerformanceStep({ shouldShowErrors }: PerformanceStepProps) {
  const { labels } = useToolLabels()
  const { form, updateForm } = useScheduleFormContext()
  const errors = useStepErrors("performance", shouldShowErrors)
  const distanceOptions = RACE_DISTANCES.map((goal) => ({ id: goal, label: labels.goals[goal] }))

  return (
    <div className="space-y-4 sm:space-y-6">
      <StepHeader title={labels.coachRecent} subtitle={labels.stepRecentSubtitle} />

      <Field
        label={labels.recentDist}
        errorMessage={errors.recentDistance ? labels.errors.recentDistance : null}
      >
        <OptionGrid
          options={distanceOptions}
          selectedId={form.recentDistance}
          hasError={errors.recentDistance}
          onSelect={(recentDistance) => updateForm({ recentDistance })}
        />
      </Field>

      <Field
        label={labels.recentTime}
        errorMessage={
          errors.recentTime
            ? labels.errors.recentTime
            : errors.implausibleRecentTime
              ? labels.errors.implausibleRecentTime
              : null
        }
      >
        <DurationInput
          value={form.recentTime}
          hasError={errors.recentTime || errors.implausibleRecentTime}
          onChange={(recentTime) => updateForm({ recentTime })}
        />
      </Field>
    </div>
  )
}
