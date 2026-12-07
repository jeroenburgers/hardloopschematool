import { FREQUENCY_IDS, type FrequencyId, type LevelId } from "./options"

const LOW_FREQUENCIES: FrequencyId[] = ["irregular", "twoDays", "threeDays"]

export function shouldAskFrequency(level: LevelId | ""): boolean {
  return level !== "" && level !== "starter"
}

/** Frequencies that fit a level: newer runners do not train 4+ days, experienced runners train regularly. */
export function getFrequencyOptions(level: LevelId | ""): FrequencyId[] {
  if (!shouldAskFrequency(level)) return []
  if (level === "beginner" || level === "intermediate") return LOW_FREQUENCIES
  return FREQUENCY_IDS.filter((frequency) => frequency !== "irregular")
}
