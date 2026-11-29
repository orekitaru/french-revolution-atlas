---
trigger: always_on
---
# Atlas Engineering & Historical Data Rules

- Never interpolate unescaped dynamic strings into `innerHTML`—use `escapeHtml()` from `src/ui/components.js` or `textContent` DOM nodes.
- All historical data lives in `src/data/model/*.json` and is queried via `src/data/atlasStore.js`. Do not hardcode historical narratives in UI view files.
- Use `npm.cmd` and `npx.cmd` on Windows PowerShell, and `;` instead of `&&` as command separators.
- Respect `prefers-reduced-motion` in CSS and MapLibre transitions (`getMotionDuration` in `src/map/atlasMap.js`).
- Keep Three.js (`src/components/bastille3d.js`) lazy-loaded via `src/ui/modal3d.js`.
