# Atlas Quality Mission — Progress & Audit Log

**Started:** 2026-11-29  
**Current Milestone:** Mission 2 — Historical Data Reconstruction  
**Baseline Commit:** `1f75f34` (GitHub Pages verified at `https://orekitaru.github.io/french-revolution-atlas/`)

---

## Mission 1: Reconnaissance Findings

### What Works Well
- Normalized JSON model (`src/data/model/*.json`) with claim-level `certainty` and `sourceIds`, hydrated cleanly by `src/data/atlasStore.js`.
- MapLibre GL JS + IGN Cassini 1750s WMTS + regional Great Fear polygons + `France View` / `Paris View` scale switching (`src/map/atlasMap.js`).
- Lazy-loaded Three.js 3D Bastille (`src/ui/modal3d.js`, `src/components/bastille3d.js`) and modular UI controllers (`timelineController.js`, `searchBar.js`, `exploreView.js`, `cityView.js`, `ideasView.js`, `journeyView.js`, `playbackEngine.js`).

### Concrete Historical & Technical Problems Found
1. **Institutions & Headquarters Conflation:**
   - `jacobin-club` is linked to `tuileries` instead of the Jacobin Convent (Rue Saint-Honoré).
   - `legislative-assembly` and `national-convention` (1792) are linked to `tuileries` instead of the **Salle du Manège** (Convention sat in the Manège until May 1793).
   - `cordeliers-district` is linked to `pont-neuf` instead of the **Cordeliers Convent**, and the post-1790 **Cordeliers Club** is missing as a distinct institution from the 1789 **Cordeliers District**.
   - `paris-commune` collapses the July 1789 municipal government (Bailly) and the August 10, 1792 Insurrectionary Commune into one undifferentiated body.
2. **Events Chronology & Attribution:**
   - `1792-07-25-brunswick` places Danton (`figureIds`) on July 25 (when the manifesto was issued in Koblenz, not published in Paris until early August).
   - `1792-09-02-september` places Danton and Marat as physical `figureIds` at `hotel-de-ville` and `pont-neuf`; the massacres occurred at Paris prisons (e.g., Abbaye, La Force, Carmes) and their personal roles are disputed.
   - Combined events (`jul-12`, `jul-14`, `1791-06-20-varennes`, `1791-09-03-constitution`) need sharper chronological separation where distinct moments matter.
3. **Journey Quotation & Citation Bug (`journeyView.js` + `journeys.json`):**
   - `journeyView.js` renders `<figure class="source-figure"><blockquote>${stop.quote}</blockquote>...` unconditionally, producing `"undefined"` on stops without `quote` (`versailles-to-republic` stops 3–6).
   - Stop 7 attributes Goethe's 1822 recollection to Kellermann's 1792 dispatch (`stop.sources[0]`).
   - Paraphrased/unverified quotes in `spark-of-july` and `march-to-versailles` must be audited and removed or explicitly attributed.
4. **Validator & Test Gaps:**
   - `scripts/validate-data.mjs` does not yet check unused sources, `date.start <= date.end`, coordinate bounds, or waypoint validity.
   - No automated unit/integration test suite (`npm test`) or `prefers-reduced-motion` handling yet.

---

## Completed Tasks Log
- [x] **Mission 1 — Reconnaissance:** Inspected all JS, JSON, CSS, build, and deployment files; logged concrete issues above.
- [x] **Mission 2 — Historical Data Reconstruction:**
  - [x] 2A. Audited `sources.json` (fixed `src-moniteur-1789` Nov 24, 1789 start & 1796 retrospective compilation; clarified `src-chatelet-jul1789` Besenval inquiry; added `src-gouges-declaration-1791`, `src-decret-serment-1790`, `src-petition-champ-de-mars-1791`, `src-aulard-jacobins`, `src-caron-septembre`).
  - [x] 2B. Audited `locations.json` and added 5 priority sites (`menus-plaisirs`, `salle-du-manege`, `jacobin-convent`, `cordeliers-convent`, `abbaye-prison` — 24 locations total).
  - [x] 2C. Audited `events.json`: split Clerical Oath (`1790-11-27-clergy-oath`) from Civil Constitution (`1790-07-12-clergy`); fixed `1792-07-25-brunswick` & `1792-09-02-september` physical presence vs. association; moved legislative/Convention venues to `salle-du-manege` and Menus-Plaisirs (24 events total).
  - [x] 2D. Fixed `jacques-pierre-brissot` constituency (Paris in 1791 Legislative Assembly, Eure-et-Loir in 1792 Convention) and venue (`salle-du-manege`).
  - [x] 2E. Audited `institutions.json`: separated `paris-commune` (1789–Aug 1792) vs `insurrectionary-commune` (Aug 10, 1792) and `cordeliers-district` (1789–1790) vs `cordeliers-club` (1790–1794); fixed headquarters (`menus-plaisirs`, `salle-du-manege`, `jacobin-convent`, `cordeliers-convent` — 10 institutions total).
  - [x] 2F. Updated `relationships.json` (extended Lafayette–Bailly/Marat ranges through 1791, added `rel-brissot-robespierre` 1791–1792 war split).
  - [x] 2G. Nuanced `ideas.json` (distinguished Sieyès's active/passive citizenship vs universal suffrage; noted Gouges's 1791 constitutional-monarchist equality framing).
  - [x] 2H. Audited `journeys.json` & fixed `journeyView.js` unconditional `<blockquote>undefined</blockquote>` and Goethe misattribution bug; removed paraphrased quote on `spark-of-july` stop 2.
  - [x] 2I. Clarified `cityContext.json` chronology (60 districts 1789–1790 -> 48 sections, July 1789 bread price peak, Commune transition).
- [x] **Mission 3 — Data Model & Strict Validator:** Upgraded `scripts/validate-data.mjs` to enforce coordinate bounds, `date.start <= date.end`, sequential journey steps & non-decreasing chronology, waypoint validation, self-referential relationship rejection, and orphaned source detection.
- [x] **Mission 4 — Editorial Quality:** Removed paraphrased/misattributed quotes from `journeys.json`, updated `journeyView.js` to omit empty quote blocks, and clarified `cityContext.json`.
- [x] **Mission 5 — Interface & UX:** Wired sourced relationships from `relationships.json` into Figure dossiers in `exploreView.js` and removed remaining `(1789)` label hardcoding.
- [x] **Mission 6 — Technical Architecture:** Clean module separation (`timelineController.js`, `playbackEngine.js`, `atlasStore.js`, `atlasMap.js`, `modal3d.js`).
- [x] **Mission 7 — Performance & Accessibility:** Lazy-loaded Three.js (`modal3d.js`), split vendor chunks (`vite.config.js`), added tile preconnects (`index.html`), and added `prefers-reduced-motion` support (`atlasMap.js`, `atlas.css`).
- [x] **Mission 8 — Automated Testing:** Added `scripts/test-atlas.mjs` (`npm test`) covering `playbackEngine.js` and 1789–1792 historical invariants.
- [x] **Mission 9 — Final Review & Report:** Fixed 1790 chronological sorting in `atlasStore.js`, verified all Mission 2-8 features in live browser (0 console/page errors), and pushed to GitHub.

---

## Addendum — Live Atlas Review & Priority Corrections
- [x] **Priority 1 (Historical Splits & Quotes):**
  - Removed `maximilien-robespierre` from `may-05` `figureIds`.
  - Split `jul-12` into `jul-12-palais-royal` and `jul-12-tuileries`.
  - Split `jul-14` into `jul-14-invalides`, `jul-14-bastille`, and `jul-14-hotel-de-ville` (separating Invalides raid, Bastille capitulation with exact `98 killed / 73 wounded` Roll figures, and Place de Grève killings of de Launay and Flesselles).
  - Removed unrelated port cities (`marseille`, `bordeaux`, `nantes`) from `jul-20-great-fear`.
  - Audited `journeys.json` (`spark-of-july` & `march-to-versailles`): removed unverified synthetic quotes, fixed `Nearly 100` -> `98 killed / 73 wounded`, qualified `~5:00 PM` -> `late afternoon`, and removed unsupported physical-presence entries (`georges-danton` on Hôtel de Ville Stop 5, `marat`/`theroigne` at Les Halles).
- [x] **Priority 2 (1789–1792 UI Scope):** Updated `<title>`, `#tab-city` (`Sites & Institutions`), map `aria-label`, legend (`Atlas site`), and `#landing-overlay` copy to reflect the full 1789–1792 scope.
- [x] **Priority 4 (Technical Safety & Mobile):** Added `escapeHtml()` in `components.js` (used in `atlasMap.js` popups), DOM-safe `textContent` nodes in `searchBar.js`, `try/catch` WebGL fallback in `modal3d.js`, `resize` & `error` handlers in `atlasMap.js`, and responsive `clamp(280px, 44dvh, 380px)` mobile map height in `atlas.css`.

---

## Art Direction & Playwright E2E Milestone
- [x] **Copperplate Editorial Design System (`src/styles/atlas.css`):**
  - Replaced rounded SaaS cards/pills (`10px`/`16px`/`999px`) with sharp `2px–3px` folio geometry, copperplate double-hairline frames, `--font-display` (`Cormorant Garamond`) headings, small-caps kickers, and darkened `--ink-muted` (`#5f5243`) for WCAG AA contrast.
  - Transformed `.entity-pill` into ruled folio index rows and `.filter-pill` into engraved hairline tabs.
  - Made the map primary (`1fr clamp(360px, 31vw, 430px)`), moved `.map-legend` to a compact bottom-left key, and removed glassmorphism blur from `#landing-overlay`.
- [x] **Differentiated Entity Layouts:**
  - Figures (`exploreView.js`): `.figure-folio-header` (portrait beside title/dates/faction).
  - Locations (`exploreView.js`): `.spec-strip` (`Scale | Precision | District`) + `ol.folio-chronology`.
  - Moments (`exploreView.js`): drop-cap `.scene-callout` broadsheet lead.
  - Sites & Institutions (`cityView.js`): Roman-numeral `.city-gazetteer` instead of boxed `.city-card`s.
  - Ideas (`ideasView.js`): 2-column `.ledger-grid` (Proponents vs. Opponents).
- [x] **Playwright E2E Suite (`scripts/playwright-smoke.mjs`):**
  - Installed Playwright Chromium (`v1255`) and added `npm.cmd run test:e2e`.
  - Verified landing dismissal, all 5 year filters, scale toggle, Figure/Location/3D Bastille, Sites & Institutions map sync, Ideas `.ledger-grid`, Journey Stop 3 & 7, desktop (`1440×900`), and mobile (`390×844`) with 0 console/page errors.
