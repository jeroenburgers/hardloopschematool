"use client"

import type { PersonalInfo } from "../../domain/form"
import { useStepErrors } from "../../hooks/use-step-errors"
import { useToolLabels } from "../../hooks/use-tool-labels"
import { useScheduleFormContext } from "../schedule-form-context"
import { StepHeader } from "../step-header"
import { CheckoutSummary } from "../fields/checkout-summary"
import { PersonalInfoFields } from "../fields/personal-info-fields"

interface CheckoutStepProps {
  shouldShowErrors: boolean
}

export function CheckoutStep({ shouldShowErrors }: CheckoutStepProps) {
  const { labels } = useToolLabels()
  const { form, personalInfo, updatePersonalInfo } = useScheduleFormContext()
  const errors = useStepErrors("checkout", shouldShowErrors)
  const invalidFields = (Object.keys(errors) as Array<keyof PersonalInfo>).filter(
    (field) => errors[field],
  )

  return (
    <div className="space-y-4 sm:space-y-6">
      <StepHeader title={labels.coachCheckout} subtitle={labels.stepCheckoutSubtitle} />
      <PersonalInfoFields
        personalInfo={personalInfo}
        invalidFields={invalidFields}
        onChange={updatePersonalInfo}
      />
      <CheckoutSummary form={form} />
    </div>
  )
}
