---
name: interactive-map-development
description: Engineering conventions for MapLibre GL JS, IGN Cassini 1750s WMTS, temporal overlays, and 3D Bastille integration.
---
# Interactive Map Development Skill

## Conventions
1. **Map Engine (`src/map/atlasMap.js`):**
   - Camera presets live in `MAP_VIEW_PRESETS` (`src/data/atlasLayers1789.js`), not inline magic coordinates.
   - `minZoom` must remain `<= 4.5` so `France View` covers all provincial locations.
   - `updateTemporalContext(isoDate)` toggles date-ranged layers (`TOLLGATES_BURNED_1789`, `ROYAL_TROOP_CAMPS_1789`, `GREAT_FEAR_REGIONS_1789`).
   - Escape all popup strings with `escapeHtml()`, handle `window.resize`, and honor `prefers-reduced-motion` via `getMotionDuration()`.
2. **3D Monument Modal (`src/ui/modal3d.js` + `src/components/bastille3d.js`):**
   - Keep `bastille3d.js` dynamically imported inside `modal3d.js` `open()` with a `try/catch` WebGL fallback.
   - Dispose Three.js renderer/controls on modal `close` to prevent WebGL memory leaks.
