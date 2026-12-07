# Teksten

De app is alleen Nederlands. Alle teksten staan in `/locales/nl.json`.

## Gebruik in componenten

```tsx
import { useLanguage } from "@/components/language-provider"

const { t } = useLanguage()
return <h1>{t("hero.title")}</h1>
```

Voor lijsten of objecten (zoals de labels van de schematool) importeer je `translations` uit
`@/lib/i18n/types` en lees je de waarde direct uit, bijvoorbeeld `translations.tool.goals`.

## Nieuwe tekst toevoegen

1. Voeg de key toe aan `/locales/nl.json`.
2. Gebruik hem met `t("pad.naar.key")`. TypeScript controleert of het pad bestaat.

## Opmaak

- Bedragen en datums gebruiken `INTL_LOCALE` (`nl-NL`) uit `@/lib/i18n/format`.
- Placeholders zoals `{price}` vul je met `fillTemplate` uit hetzelfde bestand.
