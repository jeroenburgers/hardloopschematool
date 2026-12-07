import type { SchedulePreset } from "@/features/schedule-tool/domain/presets"
import { schedule10km } from "@/features/example-schedules/data/10km-schedule"
import { schedule5kmPr } from "@/features/example-schedules/data/5km-pr-schedule"
import { schedule5km } from "@/features/example-schedules/data/5km-schedule"
import { scheduleMarathon } from "@/features/example-schedules/data/marathon-schedule"

export type BlueprintKey = "startToRun5k" | "fast5kPr" | "debut10k" | "fullMarathon"

export interface Blueprint {
  key: BlueprintKey
  isMostChosen: boolean
  title: string
  weeks: number
  usps: string[]
  schemaHref: string
  preset: SchedulePreset & { level: NonNullable<SchedulePreset["level"]> }
}

/** The example schedules, each with the preset that opens the tool with the same choices. */
export const BLUEPRINTS: Blueprint[] = [
  {
    key: "startToRun5k",
    isMostChosen: true,
    title: schedule5km.title,
    weeks: schedule5km.summary.totalWeeks,
    usps: [
      "Gebalanceerde methode voor beginners",
      "3 trainingen per week",
      "10 weken gestructureerde opbouw",
    ],
    schemaHref: "/5km-hardloopschema",
    preset: {
      goal: "5k",
      level: "starter",
      trainingWeeks: schedule5km.summary.totalWeeks,
      trainingMethod: "balanced",
    },
  },
  {
    key: "fast5kPr",
    isMostChosen: false,
    title: schedule5kmPr.title,
    weeks: schedule5kmPr.summary.totalWeeks,
    usps: [
      "Jack Daniels tempozones methodiek",
      "12 weken gerichte PR-training",
      "Systematische VO2-max verbetering",
    ],
    schemaHref: "/5km-pr-hardloopschema",
    preset: {
      goal: "5k",
      level: "advanced",
      trainingWeeks: schedule5kmPr.summary.totalWeeks,
      trainingMethod: "daniels",
    },
  },
  {
    key: "debut10k",
    isMostChosen: true,
    title: schedule10km.title,
    weeks: schedule10km.summary.totalWeeks,
    usps: [
      "Gebalanceerde progressieve opbouw",
      "10 weken naar je eerste 10km",
      "3 trainingen per week",
    ],
    schemaHref: "/10km-hardloopschema",
    preset: {
      goal: "10k",
      level: "intermediate",
      trainingWeeks: schedule10km.summary.totalWeeks,
      trainingMethod: "balanced",
    },
  },
  {
    key: "fullMarathon",
    isMostChosen: false,
    title: scheduleMarathon.title,
    weeks: scheduleMarathon.summary.totalWeeks,
    usps: [
      "16 weken complete voorbereiding",
      "4-5 trainingen per week",
      "Gebalanceerde volume-opbouw",
    ],
    schemaHref: "/marathon-hardloopschema",
    preset: {
      goal: "marathon",
      level: "expert",
      trainingWeeks: scheduleMarathon.summary.totalWeeks,
      trainingMethod: "balanced",
    },
  },
]
