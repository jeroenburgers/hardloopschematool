import { translations } from "../types"

type TrainingTypes = Record<string, { slug?: string }>

const TRAINING_TYPES = translations.pages.trainingTypes.types as TrainingTypes

/** The training type key for a slug, e.g. "tempo-run" → "tempoRun". */
export function getTrainingTypeKeyFromSlug(slug: string): string | null {
  const match = Object.entries(TRAINING_TYPES).find(([, type]) => type.slug === slug)
  return match?.[0] ?? null
}

export function getTrainingTypeSlug(typeKey: string): string | null {
  return TRAINING_TYPES[typeKey]?.slug ?? null
}

export function getTrainingTypeKeys(): string[] {
  return Object.keys(TRAINING_TYPES)
}
