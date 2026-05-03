# Screenshot Review Flow

## Required Captures by Route
- `/`: hero, online counter pill, CTA card, 3-step cards, footer disclaimer.
- `/arena`: ALIGN, SCANNING, SCORING, COMPLETE.
- `/battle`: pre-round state, active vote state, result state (win/loss).
- `/leaderboard`: default and one non-default filter.
- `/profile/[id]`: stats summary, chart block, recent battles list.

## Capture Standards
- Desktop baseline: 1440x900.
- Mobile baseline: 390x844.
- Include deterministic fixture data where possible.
- Filename format: `<route>__<state>__<utc-date>__<short-sha>.png`.

## Artifact Layout
- `artifacts/screenshots/<milestone>/<route>/<state>.png`
- `artifacts/screenshots/<milestone>/manifest.json`

## Review Checklist
- Layout and spacing align with spec.
- Color tokens and typography classes are correct.
- Motion states visible for scan-line/progress transitions.
- Real-time states represented (counter, vote split, timer pressure).

## PR Gate
A milestone PR is not ready for review until required screenshots and checklist are attached.
