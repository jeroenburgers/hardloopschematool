import type { ComponentType } from "react"
import { CreateSchedulePage } from "@/components/pages/create-schedule-page"
import { MethodPage } from "@/components/pages/method-page"
import { TrainingTypesPage } from "@/components/pages/training-types-page"
import type { RouteKey } from "./route-slugs"

export const ROUTE_COMPONENTS: Record<RouteKey, ComponentType> = {
  method: MethodPage,
  trainingTypes: TrainingTypesPage,
  createSchedule: CreateSchedulePage,
}
