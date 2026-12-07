import "server-only"
import type { RunningSchedule } from "@/features/example-schedules/domain/running-schedule"
import type { ScheduleFormData } from "../domain/form"
import { composeSchedulePrompt } from "../domain/prompt/compose-schedule-prompt"

/** Generates a schedule; the AI provider sits behind this one function. */
export async function createSchedule(form: ScheduleFormData): Promise<RunningSchedule> {
  const prompt = composeSchedulePrompt(form)
  // Generation is not live yet: it ships together with payment (see the tech-results-page branch).
  throw new Error(
    `Schedule generation is not available yet (prompt of ${prompt.length} characters ready).`,
  )
}
