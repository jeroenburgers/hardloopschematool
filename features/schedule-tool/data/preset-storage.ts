import { getPresetFromJson, type SchedulePreset } from "../domain/presets"

const PRESET_STORAGE_KEY = "schedulePreset"

/** Hands a preset to the tool on the next page without putting it in the URL. */
export function storePreset(preset: SchedulePreset): void {
  sessionStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(preset))
}

export function getStoredPreset(): SchedulePreset | null {
  return getPresetFromJson(sessionStorage.getItem(PRESET_STORAGE_KEY))
}

/** Called once the tool has read the preset, so a reload starts fresh. */
export function clearStoredPreset(): void {
  sessionStorage.removeItem(PRESET_STORAGE_KEY)
}
