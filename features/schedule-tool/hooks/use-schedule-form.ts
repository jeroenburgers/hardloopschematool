"use client"

import { useEffect, useState } from "react"
import { getUpcomingMondays } from "../domain/dates"
import {
  composeFormWithDayToggled,
  composeFormWithFocus,
  composeFormWithGoal,
  composeFormWithLevel,
  composeFormWithPlanningMode,
  composeFormWithTargetDays,
  composeInitialFormData,
  EMPTY_PERSONAL_INFO,
  type PersonalInfo,
  type ScheduleFormData,
} from "../domain/form"
import type { FocusId, GoalId, LevelId, PlanningModeId, WeekdayId } from "../domain/options"
import { clearStoredPreset, getStoredPreset } from "../data/preset-storage"
import type { SchedulePreset } from "../domain/presets"

const START_DATE_OPTION_COUNT = 6

function composeFormWithPreset(form: ScheduleFormData, preset: SchedulePreset): ScheduleFormData {
  const withGoal = composeFormWithGoal(form, preset.goal)
  return {
    ...withGoal,
    level: preset.level ?? withGoal.level,
    trainingWeeks: preset.trainingWeeks ?? withGoal.trainingWeeks,
    trainingMethod: preset.trainingMethod ?? withGoal.trainingMethod,
  }
}

/**
 * The tool's form state; every rule behind a change lives in `domain/form.ts`.
 * The tool renders in the browser only, so the initial state can read today's date and session storage.
 */
export function useScheduleForm(initialPreset?: SchedulePreset) {
  const [startDateOptions] = useState(() => getUpcomingMondays(new Date(), START_DATE_OPTION_COUNT))
  const [form, setForm] = useState(() => {
    const initialForm = composeInitialFormData(startDateOptions[0])
    const preset = initialPreset ?? getStoredPreset()
    return preset ? composeFormWithPreset(initialForm, preset) : initialForm
  })
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(EMPTY_PERSONAL_INFO)

  useEffect(() => clearStoredPreset(), [])

  return {
    form,
    personalInfo,
    startDateOptions,
    updateForm: (changes: Partial<ScheduleFormData>) =>
      setForm((prevForm) => ({ ...prevForm, ...changes })),
    setGoal: (goal: GoalId) => setForm((prevForm) => composeFormWithGoal(prevForm, goal)),
    setFocus: (focus: FocusId) => setForm((prevForm) => composeFormWithFocus(prevForm, focus)),
    setLevel: (level: LevelId) => setForm((prevForm) => composeFormWithLevel(prevForm, level)),
    setTargetDays: (days: number) =>
      setForm((prevForm) => composeFormWithTargetDays(prevForm, days)),
    setPlanningMode: (mode: PlanningModeId) =>
      setForm((prevForm) => composeFormWithPlanningMode(prevForm, mode)),
    toggleDay: (day: WeekdayId) => setForm((prevForm) => composeFormWithDayToggled(prevForm, day)),
    updatePersonalInfo: (changes: Partial<PersonalInfo>) =>
      setPersonalInfo((prevInfo) => ({ ...prevInfo, ...changes })),
  }
}

export type ScheduleFormState = ReturnType<typeof useScheduleForm>
