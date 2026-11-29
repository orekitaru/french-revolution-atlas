---
name: historical-verification
description: Procedure for auditing historical claims, primary/secondary sources, physical presence vs. association, and quotations in src/data/model/*.json.
---
# Historical Verification Skill

## Workflow
1. **Audit `sources.json` first:** Verify author, date (`date.start` / `date.display`), `type` (`primary` | `secondary`), and `sourceCategory` (`official_record`, `contemporary_eyewitness`, `contemporary_journalism`, `retrospective_memoir`, `later_scholarship`, `visual_object`). Never cite a source published after an event as contemporary evidence (e.g., Marat's *L'Ami du peuple* started Sept 12, 1789).
2. **Verify claims in `events.json` & `figures.json`:**
   - Every non-`unknown` claim must cite at least one valid `sourceId` that actually supports that specific statement.
   - Separate `figureIds` (documented/corroborated physical presence) from `associatedFigureIds` (ideological, ministerial, or later association).
3. **Audit quotations & numbers in `journeys.json`:**
   - Remove paraphrased or unverified slogans presented as direct quotes.
   - Qualify casualty/crowd/weapon counts as `estimate` when sources vary, and avoid invented exact times-of-day.
4. **Validate:** Run `npm.cmd run validate-data` and `npm.cmd test`.
