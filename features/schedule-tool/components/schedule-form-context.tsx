"use client"

import { createContext, useContext, type ReactNode } from "react"
import type { SchedulePreset } from "../domain/presets"
import { useScheduleForm, type ScheduleFormState } from "../hooks/use-schedule-form"

const ScheduleFormContext = createContext<ScheduleFormState | undefined>(undefined)

interface ScheduleFormProviderProps {
  children: ReactNode
  initialPreset?: SchedulePreset
}

export function ScheduleFormProvider({ children, initialPreset }: ScheduleFormProviderProps) {
  const formState = useScheduleForm(initialPreset)
  return <ScheduleFormContext.Provider value={formState}>{children}</ScheduleFormContext.Provider>
}

export function useScheduleFormContext(): ScheduleFormState {
  const context = useContext(ScheduleFormContext)
  if (!context) {
    throw new Error("useScheduleFormContext must be used within ScheduleFormProvider")
  }
  return context
}
