"use client"

import { GOAL_IDS, FOCUS_IDS } from "../../domain/options"
import { isFitnessGoal } from "../../domain/goals"
import { formatPrice, getMinPrice } from "../../domain/pricing"
import { useStepErrors } from "../../hooks/use-step-errors"
import { useToolLabels } from "../../hooks/use-tool-labels"
import { useScheduleFormContext } from "../schedule-form-context"
import { StepHeader } from "../step-header"
import { DurationInput } from "../fields/duration-input"
import { Field } from "../fields/field"
import { OptionGrid } from "../fields/option-grid"

interface GoalStepProps {
  shouldShowErrors: boolean
}

export function GoalStep({ shouldShowErrors }: GoalStepProps) {
  const { labels } = useToolLabels()
  const { form, setGoal, setFocus, updateForm } = useScheduleFormContext()
  const errors = useStepErrors("goal", shouldShowErrors)
  const shouldAskFocus = form.goal !== "" && !isFitnessGoal(form.goal)

  const goalOptions = GOAL_IDS.map((goal) => ({
    id: goal,
    label: labels.goals[goal],
    badges: [`${labels.pricingFrom} ${formatPrice(getMinPrice(goal))}`],
  }))
  const focusOptions = FOCUS_IDS.map((focus) => ({ id: focus, label: labels.focusOptions[focus] }))

  return (
    <div className="space-y-4 sm:space-y-6">
      <StepHeader title={labels.coachIntro} tag={labels.expertTag} />

      <Field
        label={labels.coachIntro}
        isLabelHidden
        errorMessage={errors.goal ? labels.errors.goal : null}
      >
        <OptionGrid
          options={goalOptions}
          selectedId={form.goal}
          hasError={errors.goal}
          onSelect={setGoal}
        />
      </Field>

      {shouldAskFocus && (
        <Field label={labels.focus}>
          <OptionGrid options={focusOptions} selectedId={form.focus} onSelect={setFocus} />
        </Field>
      )}

      {shouldAskFocus && form.focus === "performance" && (
        <Field
          label={labels.targetTime}
          errorMessage={
            errors.targetTime
              ? labels.errors.targetTime
              : errors.implausibleTargetTime
                ? labels.errors.implausibleTargetTime
                : null
          }
        >
          <DurationInput
            value={form.targetTime}
            hasError={errors.targetTime || errors.implausibleTargetTime}
            onChange={(targetTime) => updateForm({ targetTime })}
          />
        </Field>
      )}
    </div>
  )
}
