# French Revolution Interactive Historical Atlas — Project Instructions

This repository is a historically rigorous, data-driven interactive atlas covering **1789–1792** across Paris, Versailles, and France.

## Non-Negotiable Standards

1. **Historical accuracy over dramatic storytelling:** Never invent dialogue, direct quotations, dates, archival citations, coordinates, or psychological motives.
2. **Reliable sources over source quantity:** Prefer one strong primary source and one independent scholarly source. Distinguish contemporary evidence, retrospective memoirs, later scholarship, and visual objects (`sourceCategory`).
3. **Physical presence vs. political association:** Never infer physical presence at a location/event from ideological support or later commentary. Use `figureIds` only for documented/corroborated presence and `associatedFigureIds` for indirect/ideological links.
4. **Preserve stable IDs:** Keep existing IDs in `src/data/model/*.json` stable unless splitting a conflated record is historically required.
5. **Explicit uncertainty:** Mark estimates, disputes, and archival gaps honestly (`documented`, `corroborated`, `estimate`, `disputed`, `unknown`) and document unresolved questions in `docs/ATLAS_QUALITY_MISSION.md`.
6. **Preserve the editorial visual identity:** Keep the archival parchment, carmine, and Prussian-blue museum aesthetic in `src/styles/atlas.css`; avoid generic SaaS dashboards or decorative clutter.
7. **Quality control before completion:** Always run `npm.cmd run validate-data`, `npm.cmd test`, and `npm.cmd run build` (plus live browser checks for UI/map changes) before committing in logical stages.
