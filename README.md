# The French Revolution — Interactive Historical Atlas (1789 Prototype)

An interactive historical atlas, digital archive, and documentary-style storytelling platform exploring Paris and Versailles in **1789** (May–October).

## Quick Start (Running Locally)

1. **Install dependencies** (only needed once):
   ```sh
   npm install
   ```
2. **Start the local website:**
   ```sh
   npm run dev
   ```
   Then open `http://localhost:5173` in your browser.
3. **Check historical data integrity** (run anytime you edit JSON files):
   ```sh
   npm run validate-data
   ```
4. **Build for production:**
   ```sh
   npm run build
   ```

*(On Windows PowerShell, if `npm` scripts are restricted, use `npm.cmd run dev`, `npm.cmd run validate-data`, and `npm.cmd run build`.)*

---

## Sharing the Website with a Viewer

Because `vite.config.js` uses `base: './'`, the built `dist/` folder is completely portable and runs on any static host without a backend:

1. **Fastest (Instant Link, No Account Needed):**
   - Run `npm.cmd run build` (already built in `dist/`).
   - Drag and drop the `dist/` folder onto [Netlify Drop](https://app.netlify.com/drop) to get a shareable `https://...` link immediately.
2. **GitHub Pages (Automatic via Included Workflow):**
   - Push this repository to GitHub (`master` or `main`).
   - In **Settings → Pages**, set **Source** to **GitHub Actions**. The included `.github/workflows/deploy.yml` validates the data, builds `dist/`, and publishes the live site automatically.

---

## Project Structure

- `index.html` — Page shell, semantic landmarks, and native `<dialog>` modals.
- `src/main.js` — Application coordinator connecting the map, timeline, search, and views.
- `src/data/model/` — All historical content stored as plain JSON files:
  - `sources.json` — Central registry of primary and secondary citations.
  - `locations.json` — 1789 landmarks, coordinates, zoom hints, and claims.
  - `figures.json` — Historical figures, portraits, dated presences, and claims.
  - `events.json` — Dated 1789 turning points linking places, people, institutions, and ideas.
  - `institutions.json` — Revolutionary & municipal bodies (Paris Commune, National Guard, etc.).
  - `ideas.json` — Political ideas & movements (Popular Sovereignty, Press Freedom, etc.).
  - `relationships.json` — Documented, corroborated, or unrecorded links between figures.
  - `journeys.json` — Narrative stops, reading-time estimates, and route waypoints.
  - `cityContext.json` — Overview pillars for *City: Paris 1789*.
- `src/data/atlasStore.js` — Lightweight query layer connecting the JSON files.
- `src/map/atlasMap.js` — MapLibre GL JS engine (engraved OSM base, IGN Cassini 1750s WMTS toggle, 1789 Quartiers, date-driven tollgates & royal troop camps).
- `src/components/bastille3d.js` — Interactive Three.js architectural scale model of the Bastille with 5 clickable hotspots.
- `src/journey/playbackEngine.js` — Reading-time-aware documentary playback engine.
- `src/ui/` — Modular UI views (`exploreView.js`, `cityView.js`, `journeyView.js`, `ideasView.js`, `modal3d.js`, `searchBar.js`, `components.js`).
- `scripts/validate-data.mjs` — Automated integrity checker for IDs, citations, dates, and image attributions.

---

## How to Extend the Historical Data

1. Add any new primary or secondary source to `src/data/model/sources.json` with a unique `id`.
2. Add or update entries in `locations.json`, `figures.json`, `events.json`, `ideas.json`, or `journeys.json`, referencing `sourceIds` and choosing an honest `certainty` (`documented`, `corroborated`, `estimate`, `disputed`, or `unknown`).
3. Run `npm run validate-data` to verify zero broken links or missing citations.
