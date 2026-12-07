import {
  getDayOptions,
  getRecommendedDays,
  getRecommendedWeeks,
  getWeekOptions,
  isFitnessGoal,
} from "./goals"
import type {
  AgeGroup,
  FocusId,
  FrequencyId,
  GenderId,
  GoalId,
  HealthId,
  LevelId,
  PlanningModeId,
  TrainingMethodId,
  WeekdayId,
} from "./options"

export interface ScheduleFormData {
  goal: GoalId | ""
  focus: FocusId
  /** "HH:MM:SS", or empty when the runner has no target time. */
  targetTime: string
  level: LevelId | ""
  frequency: FrequencyId | ""
  health: HealthId
  recentDistance: GoalId | ""
  /** "HH:MM:SS", or empty. */
  recentTime: string
  /** "YYYY-MM-DD", always a Monday. */
  startDate: string
  targetDays: number
  trainingWeeks: number
  planningMode: PlanningModeId
  selectedDays: WeekdayId[]
  gender: GenderId | ""
  ageGroup: AgeGroup | ""
  trainingMethod: TrainingMethodId | ""
}

export interface PersonalInfo {
  firstName: string
  lastName: string
  email: string
}

export const EMPTY_PERSONAL_INFO: PersonalInfo = { firstName: "", lastName: "", email: "" }

const DEFAULT_TRAINING_WEEKS = 6
const DEFAULT_TARGET_DAYS = 3

export function composeInitialFormData(startDate: string): ScheduleFormData {
  return {
    goal: "",
    focus: "recreational",
    targetTime: "",
    level: "",
    frequency: "",
    health: "fit",
    recentDistance: "",
    recentTime: "",
    startDate,
    targetDays: DEFAULT_TARGET_DAYS,
    trainingWeeks: DEFAULT_TRAINING_WEEKS,
    planningMode: "automatic",
    selectedDays: [],
    gender: "",
    ageGroup: "",
    trainingMethod: "",
  }
}

/**
 * Choosing a goal resets what depends on it: the fitness goal has no focus or target time,
 * and days and weeks move to the goal's recommendation unless the runner's choice still fits.
 */
export function composeFormWithGoal(form: ScheduleFormData, goal: GoalId): ScheduleFormData {
  const isFitness = isFitnessGoal(goal)
  const weekOptions = getWeekOptions(goal)
  const dayOptions = getDayOptions(goal)
  return {
    ...form,
    goal,
    focus: isFitness ? "recreational" : form.focus,
    targetTime: isFitness ? "" : form.targetTime,
    targetDays: getRecommendedDays(goal),
    trainingWeeks:
      form.goal === "" || !weekOptions.includes(form.trainingWeeks)
        ? getRecommendedWeeks(goal)
        : form.trainingWeeks,
    selectedDays: form.selectedDays.slice(0, Math.max(...dayOptions)),
  }
}

export function composeFormWithFocus(form: ScheduleFormData, focus: FocusId): ScheduleFormData {
  return { ...form, focus, targetTime: focus === "recreational" ? "" : form.targetTime }
}

export function composeFormWithLevel(form: ScheduleFormData, level: LevelId): ScheduleFormData {
  return { ...form, level, frequency: level === "starter" ? "" : form.frequency }
}

export function composeFormWithTargetDays(
  form: ScheduleFormData,
  targetDays: number,
): ScheduleFormData {
  return { ...form, targetDays, selectedDays: form.selectedDays.slice(0, targetDays) }
}

export function composeFormWithPlanningMode(
  form: ScheduleFormData,
  planningMode: PlanningModeId,
): ScheduleFormData {
  return {
    ...form,
    planningMode,
    selectedDays: planningMode === "automatic" ? [] : form.selectedDays,
  }
}

/** Adds or removes a day; adding stops at the number of training days. */
export function composeFormWithDayToggled(
  form: ScheduleFormData,
  day: WeekdayId,
): ScheduleFormData {
  if (form.selectedDays.includes(day)) {
    return { ...form, selectedDays: form.selectedDays.filter((selected) => selected !== day) }
  }
  if (form.selectedDays.length >= form.targetDays) return form
  return { ...form, selectedDays: [...form.selectedDays, day] }
}
