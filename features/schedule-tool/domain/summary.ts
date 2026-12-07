import { getEndDate } from "./dates"
import type { ScheduleFormData } from "./form"
import { isFitnessGoal } from "./goals"

export type SummaryRowId =
  | "goal"
  | "focus"
  | "targetTime"
  | "level"
  | "frequency"
  | "profile"
  | "health"
  | "recentPerformance"
  | "method"
  | "startDate"
  | "weeks"
  | "days"

/** The rows the checkout summary shows, in order; empty answers are left out. */
export function getSummaryRows(form: ScheduleFormData): SummaryRowId[] {
  const rows: Array<[SummaryRowId, boolean]> = [
    ["goal", form.goal !== ""],
    ["focus", form.goal !== "" && !isFitnessGoal(form.goal)],
    ["targetTime", form.focus === "performance" && form.targetTime !== ""],
    ["level", form.level !== ""],
    ["frequency", form.frequency !== ""],
    ["profile", form.gender !== "" || form.ageGroup !== ""],
    ["health", true],
    ["recentPerformance", form.focus === "performance" && form.recentDistance !== ""],
    ["method", form.trainingMethod !== ""],
    ["startDate", form.startDate !== ""],
    ["weeks", form.trainingWeeks > 0],
    ["days", form.targetDays > 0],
  ]
  return rows.filter(([, shouldShow]) => shouldShow).map(([row]) => row)
}

export function getPlanEndDate(form: ScheduleFormData): string | null {
  return form.startDate ? getEndDate(form.startDate, form.trainingWeeks) : null
}
