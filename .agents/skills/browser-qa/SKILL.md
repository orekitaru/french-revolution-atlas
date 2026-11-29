---
name: browser-qa
description: End-to-end browser verification procedure for desktop (1440x900) and mobile (390x844), accessibility, and console error gates.
---
# Browser QA Skill

## Verification Checklist
1. **Build & Server:** Ensure `npm.cmd run validate-data`, `npm.cmd test`, and `npm.cmd run build` pass before browser inspection.
2. **Desktop (`1440×900`) & Mobile (`390×844`):**
   - Verify `document.documentElement.scrollWidth <= window.innerWidth` across `All` (all ticks), `1789`, `1790`, `1791`, and `1792` year filters.
   - Verify `#toggle-scale` (`France View` ↔ `Paris View`) zooms cleanly with non-overlapping labels.
   - Verify Explore dossiers (`Direct Participants` vs `Associated Figures`, structured relationships), Sites & Institutions category map highlights, Ideas view, Search dropdown, Journey playback (`Play`/`Pause`/`Next`), and lazy-loaded 3D Bastille hotspots.
3. **Zero-Error Gate:** Confirm **0 console errors**, **0 uncaught page errors**, and **0 failed non-tile asset requests**.
