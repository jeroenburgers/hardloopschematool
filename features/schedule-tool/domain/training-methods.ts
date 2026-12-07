import { hasDuration } from "./durations"
import { GOAL_CONFIGS } from "./goals"
import {
  TRAINING_METHOD_IDS,
  type FocusId,
  type GoalId,
  type HealthId,
  type LevelId,
  type TrainingMethodId,
} from "./options"

export type DisabledReason =
  | "tooBeginner"
  | "tooAdvanced"
  | "tooShortDistance"
  | "tooIntense"
  | "needsPerformance"
  | "needsMoreDays"
  | "recovering"

export interface RunnerProfile {
  goal: GoalId | ""
  focus: FocusId
  targetTime: string
  level: LevelId | ""
  health: HealthId
  targetDays: number
  trainingWeeks: number
}

export interface TrainingMethodOption {
  method: TrainingMethodId
  isRecommended: boolean
  /** The reason the method does not fit; null when it can be chosen. */
  disabledReason: DisabledReason | null
}

interface ProfileTraits {
  isShortDistance: boolean
  isHalfMarathon: boolean
  isLongDistance: boolean
  isFitness: boolean
  isRecreational: boolean
  isPerformance: boolean
  isNewRunner: boolean
  isIntermediate: boolean
  isAdvanced: boolean
  hasComplaints: boolean
  isRecovering: boolean
  hasTargetTime: boolean
  targetDays: number
  trainingWeeks: number
}

function getProfileTraits(profile: RunnerProfile): ProfileTraits {
  const category = profile.goal ? GOAL_CONFIGS[profile.goal].category : null
  return {
    isShortDistance: category === "short",
    isHalfMarathon: category === "half",
    isLongDistance: category === "long",
    isFitness: category === "fitness",
    isRecreational: profile.focus === "recreational",
    isPerformance: profile.focus === "performance",
    isNewRunner: profile.level === "starter" || profile.level === "beginner",
    isIntermediate: profile.level === "intermediate",
    isAdvanced: profile.level === "advanced" || profile.level === "expert",
    hasComplaints: profile.health === "minorPain" || profile.health === "fatigued",
    isRecovering: profile.health === "recovering",
    hasTargetTime: hasDuration(profile.targetTime),
    targetDays: profile.targetDays,
    trainingWeeks: profile.trainingWeeks,
  }
}

type Rule = (traits: ProfileTraits) => {
  isRecommended: boolean
  disabledReason: DisabledReason | null
}

/**
 * The checks per method run in order of importance: the first reason that applies is shown.
 */
const METHOD_RULES: Record<TrainingMethodId, Rule> = {
  balanced: (traits) => ({
    isRecommended:
      traits.isNewRunner || traits.isIntermediate || traits.isRecreational || traits.isFitness,
    disabledReason: null,
  }),
  polarized: (traits) => ({
    isRecommended: traits.isIntermediate || traits.isAdvanced,
    disabledReason: traits.isRecovering ? "recovering" : null,
  }),
  maf: (traits) => ({
    isRecommended:
      traits.isNewRunner || traits.hasComplaints || traits.isRecovering || traits.isFitness,
    disabledReason: null,
  }),
  runWalk: (traits) => ({
    isRecommended: traits.isNewRunner && (traits.isLongDistance || traits.isHalfMarathon),
    disabledReason: traits.isAdvanced && !traits.isLongDistance ? "tooAdvanced" : null,
  }),
  daniels: (traits) => ({
    isRecommended: traits.isIntermediate && traits.isPerformance && traits.hasTargetTime,
    disabledReason: getFirstReason([
      [!traits.isPerformance && !traits.hasTargetTime, "needsPerformance"],
      [traits.hasComplaints || traits.isRecovering, "tooIntense"],
      [traits.isNewRunner, "tooBeginner"],
    ]),
  }),
  lydiard: (traits) => ({
    isRecommended: traits.isAdvanced && traits.isLongDistance,
    disabledReason: getFirstReason([
      [traits.hasComplaints || traits.isRecovering, "tooIntense"],
      [traits.isNewRunner || traits.isIntermediate, "tooBeginner"],
      [traits.isShortDistance, "tooShortDistance"],
    ]),
  }),
  hansons: (traits) => ({
    isRecommended:
      traits.isAdvanced &&
      traits.isLongDistance &&
      traits.targetDays >= 4 &&
      traits.trainingWeeks >= 12,
    disabledReason: getFirstReason([
      [traits.targetDays < 4 || traits.trainingWeeks < 12, "needsMoreDays"],
      [traits.hasComplaints || traits.isRecovering, "tooIntense"],
      [traits.isNewRunner || (traits.isHalfMarathon && !traits.isAdvanced), "tooBeginner"],
      [traits.isShortDistance, "tooShortDistance"],
    ]),
  }),
  pfitzinger: (traits) => ({
    isRecommended:
      traits.isAdvanced &&
      traits.isLongDistance &&
      traits.targetDays >= 5 &&
      traits.trainingWeeks >= 16,
    disabledReason: getFirstReason([
      [traits.targetDays < 5 || traits.trainingWeeks < 16, "needsMoreDays"],
      [traits.hasComplaints || traits.isRecovering, "tooIntense"],
      [!traits.isAdvanced, "tooBeginner"],
      [traits.isShortDistance || traits.isHalfMarathon, "tooShortDistance"],
    ]),
  }),
}

function getFirstReason(checks: Array<[boolean, DisabledReason]>): DisabledReason | null {
  return checks.find(([applies]) => applies)?.[1] ?? null
}

function getSortRank(option: TrainingMethodOption): number {
  if (option.isRecommended && !option.disabledReason) return 0
  if (!option.disabledReason) return 1
  return 2
}

/** All methods for this profile: recommended first, then available, then unavailable. */
export function getTrainingMethodOptions(profile: RunnerProfile): TrainingMethodOption[] {
  const traits = getProfileTraits(profile)
  const options = TRAINING_METHOD_IDS.map((method) => ({ method, ...METHOD_RULES[method](traits) }))
  return options.sort((first, second) => getSortRank(first) - getSortRank(second))
}

export function isTrainingMethodAvailable(
  method: TrainingMethodId,
  profile: RunnerProfile,
): boolean {
  return METHOD_RULES[method](getProfileTraits(profile)).disabledReason === null
}
