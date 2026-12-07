"use client"

import { HEALTH_IDS } from "../../domain/options"
import { useToolLabels } from "../../hooks/use-tool-labels"
import { useScheduleFormContext } from "../schedule-form-context"
import { StepHeader } from "../step-header"
import { Field } from "../fields/field"
import { OptionGrid } from "../fields/option-grid"

export function HealthStep() {
  const { labels } = useToolLabels()
  const { form, updateForm } = useScheduleFormContext()
  const healthOptions = HEALTH_IDS.map((health) => ({
    id: health,
    label: labels.healthOptions[health],
  }))

  return (
    <div className="space-y-4 sm:space-y-6">
      <StepHeader title={labels.coachHealth} subtitle={labels.stepHealthSubtitle} />
      <Field label={labels.coachHealth} isLabelHidden>
        <OptionGrid
          options={healthOptions}
          selectedId={form.health}
          onSelect={(health) => updateForm({ health })}
        />
      </Field>
    </div>
  )
}
