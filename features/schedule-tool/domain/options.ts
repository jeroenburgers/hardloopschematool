/**
 * Stable ids for every choice in the schedule tool.
 * Labels live in the locale files under the same ids, so logic never depends on display text.
 */
export const GOAL_IDS = [
  "5k",
  "10k",
  "15k",
  "10Miles",
  "halfMarathon",
  "30k",
  "marathon",
  "fitness",
] as const
export type GoalId = (typeof GOAL_IDS)[number]

export const FOCUS_IDS = ["recreational", "performance"] as const
export type FocusId = (typeof FOCUS_IDS)[number]

export const LEVEL_IDS = ["starter", "beginner", "intermediate", "advanced", "expert"] as const
export type LevelId = (typeof LEVEL_IDS)[number]

export const FREQUENCY_IDS = [
  "irregular",
  "twoDays",
  "threeDays",
  "fourDays",
  "fiveDays",
  "sixDaysOrMore",
] as const
export type FrequencyId = (typeof FREQUENCY_IDS)[number]

export const HEALTH_IDS = ["fit", "minorPain", "recovering", "fatigued"] as const
export type HealthId = (typeof HEALTH_IDS)[number]

export const GENDER_IDS = ["male", "female", "unspecified"] as const
export type GenderId = (typeof GENDER_IDS)[number]

export const AGE_GROUPS = ["<18", "18-25", "26-35", "36-45", "46-55", "56-65", "66+"] as const
export type AgeGroup = (typeof AGE_GROUPS)[number]

export const PLANNING_MODE_IDS = ["automatic", "manual"] as const
export type PlanningModeId = (typeof PLANNING_MODE_IDS)[number]

export const TRAINING_METHOD_IDS = [
  "balanced",
  "polarized",
  "maf",
  "runWalk",
  "daniels",
  "lydiard",
  "hansons",
  "pfitzinger",
] as const
export type TrainingMethodId = (typeof TRAINING_METHOD_IDS)[number]

export const WEEKDAY_IDS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const
export type WeekdayId = (typeof WEEKDAY_IDS)[number]

export function isGoalId(value: unknown): value is GoalId {
  return typeof value === "string" && (GOAL_IDS as readonly string[]).includes(value)
}

export function isLevelId(value: unknown): value is LevelId {
  return typeof value === "string" && (LEVEL_IDS as readonly string[]).includes(value)
}

export function isTrainingMethodId(value: unknown): value is TrainingMethodId {
  return typeof value === "string" && (TRAINING_METHOD_IDS as readonly string[]).includes(value)
}
