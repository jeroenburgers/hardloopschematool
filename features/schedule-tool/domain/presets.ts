import { getWeekOptions } from "./goals"
import {
  isGoalId,
  isLevelId,
  isTrainingMethodId,
  type GoalId,
  type LevelId,
  type TrainingMethodId,
} from "./options"

/** A shortcut into the tool from another page, such as an example schedule. */
export interface SchedulePreset {
  goal: GoalId
  level?: LevelId
  trainingWeeks?: number
  trainingMethod?: TrainingMethodId
}

/** Reads a stored preset, dropping every value the tool does not offer. */
export function getPresetFromJson(json: string | null): SchedulePreset | null {
  if (!json) return null
  let value: Record<string, unknown>
  try {
    value = JSON.parse(json)
  } catch {
    return null
  }
  if (!isGoalId(value.goal)) return null

  const weeks = Number(value.trainingWeeks)
  return {
    goal: value.goal,
    level: isLevelId(value.level) ? value.level : undefined,
    trainingWeeks: getWeekOptions(value.goal).includes(weeks) ? weeks : undefined,
    trainingMethod: isTrainingMethodId(value.trainingMethod) ? value.trainingMethod : undefined,
  }
}
