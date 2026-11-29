---
name: data-integrity
description: Automated schema, reference, chronology, and coordinate validation workflow using validate-data.mjs and test-atlas.mjs.
---
# Data Integrity Skill

## Automated Checks
Run `npm.cmd run validate-data` and `npm.cmd test` after every edit to `src/data/model/*.json` or `src/data/atlasStore.js`:
- **Unique IDs:** Rejects missing or duplicate `id` across all 8 JSON collections.
- **Reference Resolution:** Verifies every `sourceId`, `locationId`, `figureId`, `associatedFigureId`, `institutionId`, `ideaId`, `eventId`, and relationship endpoint.
- **Chronology & Dates:** Validates `date.precision`, `date.display`, `date.start <= date.end`, and sequential non-decreasing journey stop dates.
- **Coordinates & Routes:** Verifies `[lng, lat]` within France/Europe bounds (`lng` `-10..15`, `lat` `40..53`) for all locations and journey `route.waypoints`.
- **Orphaned Sources:** Fails if any record in `sources.json` is unreferenced.
