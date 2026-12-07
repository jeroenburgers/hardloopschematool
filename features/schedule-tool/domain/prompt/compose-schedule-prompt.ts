import nl from "@/locales/nl.json"
import type { ScheduleFormData } from "../form"
import { METHOD_RULES } from "./method-rules"
import { CLOSING_INSTRUCTIONS, OUTPUT_INSTRUCTIONS } from "./output-instructions"

const UNKNOWN = "Onbekend"
const labels = nl.tool

/** The runner's answers as the Dutch labels the prompt is written in. */
function composeInputLines(form: ScheduleFormData): string[] {
  const selectedDays = form.selectedDays.map((day) => labels.daysOfWeek[day]).join(", ")
  return [
    `- Doel: ${form.goal ? labels.goals[form.goal] : UNKNOWN}`,
    `- Doeltype (focus): ${labels.focusOptions[form.focus]}`,
    `- Streeftijd: ${form.targetTime || "Geen streeftijd"}`,
    `- Ervaring: ${form.level ? labels.levels[form.level].label : UNKNOWN}`,
    `- Huidige trainingsfrequentie: ${form.frequency ? labels.frequencyOptions[form.frequency] : UNKNOWN}`,
    `- Blessure / belastbaarheid: ${labels.healthOptions[form.health]}`,
    `- Recente afstand: ${form.recentDistance ? labels.goals[form.recentDistance] : UNKNOWN}`,
    `- Recente tijd: ${form.recentTime || UNKNOWN}`,
    `- Startdatum: ${form.startDate || UNKNOWN}`,
    `- Max trainingsdagen per week: ${form.targetDays}`,
    `- Schema duur (weken): ${form.trainingWeeks}`,
    `- Inplannen: ${labels.planningModeOptions[form.planningMode]}`,
    `- Voorkeursdagen: ${selectedDays || "Geen voorkeur opgegeven"}`,
    "- Taal: Nederlands",
    `- Geslacht: ${form.gender ? labels.genders[form.gender] : UNKNOWN}`,
    `- Leeftijdscategorie: ${form.ageGroup || UNKNOWN}`,
    `- Gekozen trainingsmethode: ${form.trainingMethod ? labels.trainingMethod.methods[form.trainingMethod].name : UNKNOWN}`,
  ]
}

/** The full prompt for the AI coach; it only builds text and calls nothing. */
export function composeSchedulePrompt(form: ScheduleFormData): string {
  const methodRules = form.trainingMethod
    ? METHOD_RULES[form.trainingMethod]
    : ["Gebruik alleen de regels van de gekozen methode. Combineer geen methodes."]

  return [
    "Je bent een digitale hardloopcoach. Genereer een persoonlijk hardloopschema in JSON,",
    "passend bij de velden hieronder. Houd rekening met belastbaarheid, herstel en haalbaarheid.",
    "",
    "Input (gebruik exact deze waarden):",
    ...composeInputLines(form),
    "",
    ...OUTPUT_INSTRUCTIONS,
    "",
    "Regels voor de gekozen trainingsmethode:",
    ...methodRules.map((rule) => `- ${rule}`),
    "",
    ...CLOSING_INSTRUCTIONS,
  ].join("\n")
}
