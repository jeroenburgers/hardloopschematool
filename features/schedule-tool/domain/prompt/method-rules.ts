import type { TrainingMethodId } from "../options"

/** The rules per training method that the AI coach must follow (Dutch, like the prompt). */
export const METHOD_RULES: Record<TrainingMethodId, string[]> = {
  balanced: [
    "Structuur: 1 lange duurloop, 1 kwaliteitsprikkel (tempo/interval), rest rustig.",
    "Verdeling: 65–75% rustig, 15–20% tempo, 10–15% interval.",
    "Lange duurloop max 40% van weekvolume.",
    "Opbouw: weekvolume +5–10%, elke 4e week herstel.",
    "Taper: laatste 2–3 weken, volume −20% tot −40%, intensiteit behouden.",
  ],
  polarized: [
    "Verdeling: 80% lage intensiteit, 20% hoge intensiteit; middentempo vermijden.",
    "Max 2 intensieve sessies per week; kort en scherp.",
    "Opbouw: eerst volume, daarna intensiteit toevoegen.",
    "Taper: volume omlaag, intensieve prikkel behouden.",
  ],
  maf: [
    "Alle trainingen onder MAF-hartslag; geen tempo- of intervaltrainingen.",
    "Tempo ondergeschikt aan hartslag; alleen afstand/tijd opbouwen.",
    "Geen klassieke taper; laatste week lichte volumevermindering.",
  ],
  runWalk: [
    "Alle sessies run/walk; verhouding afhankelijk van ervaring.",
    "Opbouw: eerst langere looptijd, daarna kortere wandelpauzes.",
    "Lange duurloop blijft run-walk; geen volledige doorloop afdwingen.",
    "Taper: zelfde structuur, kortere trainingen.",
  ],
  daniels: [
    "Trainingstypes: Easy (E), Threshold (T), Interval (I), Repetition (R), Marathon (M).",
    "Max 2 kwaliteitstrainingen per week; tempo’s strikt berekenen en volgen.",
    "Verdeling: ±70% Easy, ±30% kwaliteit.",
    "Opbouw: eerst Threshold-volume, daarna Interval en Repetition toevoegen.",
    "Taper: volume omlaag, intensiteit behouden.",
  ],
  lydiard: [
    "Fases: aerobe basis → heuvel/kracht → snelheid → wedstrijd; niet mengen.",
    "Intensiteit pas na aerobe basis; alleen voor gevorderd/expert.",
    "Taper geïntegreerd in wedstrijdfase.",
  ],
  hansons: [
    "Alleen bij ≥5 trainingsdagen per week; hoge frequentie, weinig rustdagen.",
    "Lange duurloop relatief kort (max ~26 km); veel marathonpace.",
    "Vermoeidheid is bewust onderdeel; taper 10–14 dagen, kort en scherp.",
  ],
  pfitzinger: [
    "Alleen voor gevorderd/expert; hoge weekomvang.",
    "Middellange duurlopen verplicht; lange duurlopen vaak met progressief einde.",
    "Intensiteit vooral marathon- en tempogericht; taper 2–3 weken, volume −30–50%.",
  ],
}
