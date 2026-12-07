"use client"

import { useScheduleFormContext } from "../components/schedule-form-context"
import { getStepErrors, type StepErrors, type StepId } from "../domain/steps"

/** The step's errors, but only once the runner tried to continue. */
export function useStepErrors(step: StepId, shouldShowErrors: boolean): StepErrors {
  const { form, personalInfo } = useScheduleFormContext()
  return shouldShowErrors ? getStepErrors(step, form, personalInfo) : {}
}
