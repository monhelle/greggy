# AI Story Journey

En modulbasert nettside som bryter ned historien fra Greg Isenberg sin AI-agent guide i mange mikro-steg.

## Hva appen gjør

- Deler historien opp i moduler og detaljerte mikro-steg.
- Tvinger lineær progresjon: neste steg er låst til forrige er fullført.
- Låser neste modul til hele nåværende modul er fullført.
- Viser total progresjon med check-marks, teller og progress-bar.
- Lagrer fremdrift lokalt i nettleseren (`localStorage`) slik at brukeren kan fortsette senere.

## Getting Started

First, run the development server:

```bash
npm run dev
```

For å unngå standardporter kan du kjøre:

```bash
npm run dev -- --port 4127 --hostname 127.0.0.1
```

Åpne deretter URL-en som vises i terminalen.

## Teknologi

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui komponenter

## Struktur

- `app/page.tsx` - hovedgrensesnitt og progresjonslogikk
- `lib/guide-data.ts` - moduler og mikro-steg (innhold)
- `components/ui/*` - shadcn/ui primitives

## Bygg

```bash
npm run build
```

## Lisenser og kilde

Innholdsstrukturen i modulene er laget med utgangspunkt i teksten som ble delt via X-lenken i chatten.
