# The French Revolution — Interactive Historical Atlas (1789–1792)

An interactive historical atlas, digital archive, and cinema-style documentary platform exploring Paris, Versailles, and France from **1789 to 1792** — presented inside an 8-panel folded parchment letter with trilingual support (**English**, **Français**, and **العربية** with full RTL layout).

Live site: **https://orekitaru.github.io/french-revolution-atlas/**

---

## Key Features

- **1789–1792 Documentary Structure & Causal Chains:** Covers 4 connected Acts (*Collapse of the Ancien Régime*, *Reorganizing France*, *Constitutional Monarchy in Crisis*, *War & Birth of the Republic*) and 27 dated turning points with explicit **Preceded By / Led To** causal links, linked institutions, and political ideas.
- **Folded Parchment Letter Interface:** Unfolding 8-panel manuscript opening and unified parchment-letter workspace with feathered map borders, fold-crease overlays, 18th-century Fell/Garamond/Amiri typography, escutcheon/wax-seal markers, and a slide-in dossier drawer.
- **Trilingual Support (`EN` / `FR` / `عربي`):** On-demand lazy-loaded French and Arabic translations across all UI controls, map labels, timeline ticks, historical records, and 3D Bastille hotspots, including full RTL layout.
- **Multi-Layer Cartography & 3D Reconstruction:** Warm-toned OSM engraving, toggleable IGN Cassini 1750s WMTS layer, 1789 Quartiers, Act-driven geographic axes, Paris/France scale switching, and a lazy-loaded Three.js 3D model of the Bastille.
- **Shareable Deep Links & Security:** Supports direct URL hash links (`#act=1791`, `#event=jul-14-bastille`, `#figure=louis-xvi`, `#institution=jacobin-club`, `#journey=versailles-to-republic`), strict CSP, HTML escaping, and URL sanitization.
- **Evidence Standards:** Five-tier certainty badges (`documented`, `corroborated`, `estimate`, `disputed`, `unknown`) backed by 56 registered primary and scholarly sources.

---

## Quick Start (Running Locally)

1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Start the local dev server:**
   ```sh
   npm run dev
   ```
   Then open `http://localhost:5173`.
3. **Run full QA (data validation, unit tests, production build):**
   ```sh
   npm run qa
   ```
4. **Run Playwright end-to-end browser verification** (with dev server running on port 5173):
   ```sh
   npm run test:e2e
   ```

*(On Windows PowerShell, use `npm.cmd` — e.g. `npm.cmd run dev`, `npm.cmd run qa`, `npm.cmd run test:e2e`, `npm.cmd run build`.)*

---

## Deployment

Because `vite.config.js` uses `base: './'`, the built `dist/` folder is portable across static hosts:

- **GitHub Pages (Automatic):** Pushing to `master` triggers `.github/workflows/deploy.yml`, which runs `validate-data`, builds `dist/`, and deploys to GitHub Pages.
- **Static Drop:** Run `npm.cmd run build` and upload `dist/` to any static host.

---

## Project Structure

- `index.html` — Page shell, folded-letter opening overlay, masthead, timeline, and native `<dialog>` modals.
- `src/main.js` — Application coordinator connecting the map, timeline, search, language switcher, and views.
- `src/styles/atlas.css` — Archival folded-letter styling, feathered map mask, 18th-century typography, and RTL rules.
- `src/data/model/` — Canonical historical dataset in JSON (`acts.json`, `sources.json`, `locations.json`, `figures.json`, `events.json`, `institutions.json`, `ideas.json`, `relationships.json`, `journeys.json`, `cityContext.json`).
- `src/data/locales/` — Full **French** (`fr.json`) and **Arabic** (`ar.json`) translations of the historical dataset.
- `src/data/i18n.js` — Trilingual UI strings, RTL switcher, and `getLocalizedAtlasData()` projection.
- `src/data/atlasStore.js` — Query layer connecting the JSON models.
- `src/map/atlasMap.js` — MapLibre GL JS engine (warm OSM engraving, IGN Cassini 1750s WMTS, 1789 Quartiers, temporal overlays, localized marker labels).
- `src/components/bastille3d.js` — Lazy-loaded Three.js architectural scale model of the Bastille.
- `src/journey/playbackEngine.js` — Reading-time-aware documentary playback engine.
- `src/ui/` — Modular UI views (`exploreView.js`, `cityView.js`, `journeyView.js`, `ideasView.js`, `timelineController.js`, `modal3d.js`, `searchBar.js`, `components.js`).
- `scripts/` — Automated verification scripts (`validate-data.mjs`, `test-atlas.mjs`, `playwright-smoke.mjs`, `capture-screenshots.mjs`).

---

## Extending the Historical Data

1. Add primary or secondary sources to `src/data/model/sources.json` with a unique `id`.
2. Add or update records in `src/data/model/*.json`, referencing `sourceIds` and marking certainty honestly (`documented`, `corroborated`, `estimate`, `disputed`, or `unknown`).
3. Add matching translations in `src/data/locales/fr.json` and `src/data/locales/ar.json`.
4. Run `npm.cmd run qa` and `npm.cmd run test:e2e` to verify integrity, unit tests, build, and browser behavior.
