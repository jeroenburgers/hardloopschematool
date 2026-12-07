import { GOAL_CONFIGS } from "./goals"
import type { GoalId, LevelId } from "./options"

export type GoalWarning = "longDistanceForNewRunner"

/** A starter or beginner aiming for a half marathon or longer gets a warning, not a block. */
export function getGoalWarning(goal: GoalId | "", level: LevelId | ""): GoalWarning | null {
  if (!goal || !level) return null
  const isNewRunner = level === "starter" || level === "beginner"
  const isLongDistance = ["half", "long"].includes(GOAL_CONFIGS[goal].category)
  return isNewRunner && isLongDistance ? "longDistanceForNewRunner" : null
}
