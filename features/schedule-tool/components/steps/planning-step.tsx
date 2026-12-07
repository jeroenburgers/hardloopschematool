"use client"

import { fillTemplate } from "@/lib/i18n/format"
import { formatShortDate } from "../../domain/date-labels"
import { getEndDate } from "../../domain/dates"
import {
  getDayOptions,
  getRecommendedDays,
  getRecommendedWeeks,
  getWeekOptions,
} from "../../domain/goals"
import { PLANNING_MODE_IDS } from "../../domain/options"
import { formatPrice, getPrice } from "../../domain/pricing"
import { useStepErrors } from "../../hooks/use-step-errors"
import { useToolLabels } from "../../hooks/use-tool-labels"
import { useScheduleFormContext } from "../schedule-form-context"
import { StepHeader } from "../step-header"
import { DaySelection } from "../fields/day-selection"
import { Field } from "../fields/field"
import { OptionGrid } from "../fields/option-grid"
import { TrainingMethodField } from "../fields/training-method-field"

interface PlanningStepProps {
  shouldShowErrors: boolean
}

export function PlanningStep({ shouldShowErrors }: PlanningStepProps) {
  const { labels } = useToolLabels()
  const { form, startDateOptions, setTargetDays, setPlanningMode, toggleDay, updateForm } =
    useScheduleFormContext()
  const errors = useStepErrors("planning", shouldShowErrors)
  const goal = form.goal
  if (!goal) return null

  const startDateChoices = startDateOptions.map((date) => ({
    id: date,
    label: formatShortDate(date),
  }))
  const dayChoices = getDayOptions(goal).map((days) => ({
    id: days,
    label: fillTemplate(labels.timesPerWeek, { count: days }),
    badges: days === getRecommendedDays(goal) ? [labels.recommended] : [],
  }))
  const weekChoices = getWeekOptions(goal).map((weeks) => {
    const price = getPrice(goal, weeks)
    const badges: string[] = []
    if (price !== null) badges.push(formatPrice(price))
    if (weeks === getRecommendedWeeks(goal)) badges.push(labels.recommended)
    if (form.startDate) {
      badges.push(`${labels.until} ${formatShortDate(getEndDate(form.startDate, weeks), true)}`)
    }
    return { id: weeks, label: `${weeks} ${labels.weeks}`, badges }
  })
  const planningModeChoices = PLANNING_MODE_IDS.map((mode) => ({
    id: mode,
    label: labels.planningModeOptions[mode],
  }))

  return (
    <div className="space-y-4 sm:space-y-6">
      <StepHeader title={labels.coachPlanning} subtitle={labels.stepPlanningSubtitle} />

      <Field
        label={labels.startDate}
        errorMessage={errors.startDate ? labels.errors.startDate : null}
      >
        <OptionGrid
          options={startDateChoices}
          selectedId={form.startDate}
          hasError={errors.startDate}
          onSelect={(startDate) => updateForm({ startDate })}
        />
      </Field>

      <Field
        label={labels.targetDays}
        errorMessage={errors.targetDays ? labels.errors.targetDays : null}
      >
        <OptionGrid
          options={dayChoices}
          selectedId={form.targetDays}
          hasError={errors.targetDays}
          onSelect={setTargetDays}
        />
      </Field>

      <Field
        label={labels.trainingWeeks}
        errorMessage={errors.trainingWeeks ? labels.checkout.errorWeeks : null}
      >
        <OptionGrid
          options={weekChoices}
          selectedId={form.trainingWeeks}
          hasError={errors.trainingWeeks}
          onSelect={(trainingWeeks) => updateForm({ trainingWeeks })}
        />
      </Field>

      <Field label={labels.planningMode}>
        <OptionGrid
          options={planningModeChoices}
          selectedId={form.planningMode}
          onSelect={setPlanningMode}
        />
      </Field>

      {form.planningMode === "manual" && (
        <Field
          label={labels.selectDays}
          errorMessage={
            errors.selectedDays
              ? `${labels.selectDays}: ${form.targetDays} ${form.targetDays === 1 ? labels.day : labels.days}`
              : null
          }
        >
          <DaySelection
            selectedDays={form.selectedDays}
            maxDays={form.targetDays}
            onToggle={toggleDay}
          />
        </Field>
      )}

      <TrainingMethodField
        form={form}
        hasError={errors.trainingMethod}
        onSelect={(trainingMethod) => updateForm({ trainingMethod })}
      />
    </div>
  )
}
