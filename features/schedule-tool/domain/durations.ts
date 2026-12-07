import { GOAL_CONFIGS } from "./goals"
import type { GoalId } from "./options"

const SECONDS_PER_MINUTE = 60
const SECONDS_PER_HOUR = 3600

/** Faster than this is beyond the world record pace for any distance we offer. */
export const MIN_PACE_SECONDS_PER_KM = 150
/** Slower than this is walking pace; a run-walk plan still stays well under it. */
export const MAX_PACE_SECONDS_PER_KM = 1200

export interface DurationParts {
  hours: number
  minutes: number
  seconds: number
}

/** Parses "HH:MM:SS" into its parts; missing or invalid parts count as 0. */
export function getDurationParts(duration: string): DurationParts {
  const [hours, minutes, seconds] = duration.split(":").map((part) => Number.parseInt(part, 10))
  return {
    hours: Number.isFinite(hours) ? hours : 0,
    minutes: Number.isFinite(minutes) ? minutes : 0,
    seconds: Number.isFinite(seconds) ? seconds : 0,
  }
}

export function composeDuration({ hours, minutes, seconds }: DurationParts): string {
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":")
}

export function getDurationInSeconds(duration: string): number {
  const { hours, minutes, seconds } = getDurationParts(duration)
  return hours * SECONDS_PER_HOUR + minutes * SECONDS_PER_MINUTE + seconds
}

export function hasDuration(duration: string): boolean {
  return getDurationInSeconds(duration) > 0
}

/** A time is plausible when its pace lies between world-record and walking pace. */
export function isTimePlausible(goal: GoalId, duration: string): boolean {
  const distanceKm = GOAL_CONFIGS[goal].distanceKm
  if (distanceKm === null) return true

  const paceSecondsPerKm = getDurationInSeconds(duration) / distanceKm
  return paceSecondsPerKm >= MIN_PACE_SECONDS_PER_KM && paceSecondsPerKm <= MAX_PACE_SECONDS_PER_KM
}
