import { hasDuration, isTimePlausible } from "./durations"
import { shouldAskFrequency } from "./frequency"
import type { PersonalInfo, ScheduleFormData } from "./form"
import { isFitnessGoal } from "./goals"
import { isTrainingMethodAvailable } from "./training-methods"

export const STEP_IDS = [
  "goal",
  "level",
  "profile",
  "health",
  "performance",
  "planning",
  "checkout",
] as const
export type StepId = (typeof STEP_IDS)[number]

/** Each field is true when it blocks the step. */
export type StepErrors = Record<string, boolean>

// Requires a dot in the domain and no spaces; the email we send is the real check.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isEmailValid(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim())
}

/** Recent performance only matters for a performance-oriented race goal. */
export function shouldSkipPerformanceStep(form: ScheduleFormData): boolean {
  return isFitnessGoal(form.goal) || form.focus === "recreational"
}

export function getVisibleSteps(form: ScheduleFormData): StepId[] {
  const shouldSkip = shouldSkipPerformanceStep(form)
  return STEP_IDS.filter((step) => !(shouldSkip && step === "performance"))
}

function getGoalErrors(form: ScheduleFormData): StepErrors {
  const needsTargetTime = form.goal !== "" && form.focus === "performance"
  return {
    goal: !form.goal,
    targetTime: needsTargetTime && !hasDuration(form.targetTime),
    implausibleTargetTime:
      needsTargetTime &&
      hasDuration(form.targetTime) &&
      form.goal !== "" &&
      !isTimePlausible(form.goal, form.targetTime),
  }
}

function getPerformanceErrors(form: ScheduleFormData): StepErrors {
  return {
    recentDistance: !form.recentDistance,
    recentTime: !hasDuration(form.recentTime),
    implausibleRecentTime:
      form.recentDistance !== "" &&
      hasDuration(form.recentTime) &&
      !isTimePlausible(form.recentDistance, form.recentTime),
  }
}

function getPlanningErrors(form: ScheduleFormData): StepErrors {
  const isMethodAvailable =
    form.trainingMethod !== "" && isTrainingMethodAvailable(form.trainingMethod, form)
  return {
    startDate: !form.startDate,
    targetDays: !form.targetDays,
    trainingWeeks: !form.trainingWeeks,
    selectedDays: form.planningMode === "manual" && form.selectedDays.length !== form.targetDays,
    trainingMethod: !isMethodAvailable,
  }
}

function getCheckoutErrors(personalInfo: PersonalInfo): StepErrors {
  return {
    firstName: !personalInfo.firstName.trim(),
    lastName: !personalInfo.lastName.trim(),
    email: !isEmailValid(personalInfo.email),
  }
}

export function getStepErrors(
  step: StepId,
  form: ScheduleFormData,
  personalInfo: PersonalInfo,
): StepErrors {
  switch (step) {
    case "goal":
      return getGoalErrors(form)
    case "level":
      return { level: !form.level, frequency: shouldAskFrequency(form.level) && !form.frequency }
    case "profile":
      return { gender: !form.gender, ageGroup: !form.ageGroup }
    case "health":
      return { health: !form.health }
    case "performance":
      return getPerformanceErrors(form)
    case "planning":
      return getPlanningErrors(form)
    case "checkout":
      return getCheckoutErrors(personalInfo)
  }
}

export function isStepValid(
  step: StepId,
  form: ScheduleFormData,
  personalInfo: PersonalInfo,
): boolean {
  return !Object.values(getStepErrors(step, form, personalInfo)).some(Boolean)
}
