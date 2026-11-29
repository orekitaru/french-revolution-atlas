---
name: historical-cartography
description: Standards for historical coordinates, geographical precision, regional polygons, and journey route geometry in locations.json, atlasLayers1789.js, and journeys.json.
---
# Historical Cartography Skill

## Standards
1. **Precision & Scale:** Every location in `src/data/model/locations.json` must declare `scale` (`paris` | `versailles` | `national`) and `geoPrecision` (`exact_site` | `city_center`). Never present a municipal center as an exact building site.
2. **Broad/Regional Movements:** Represent rural or multi-region events (such as `GREAT_FEAR_REGIONS_1789` in `src/data/atlasLayers1789.js`) with GeoJSON polygons and explicit `≈ Regional Extent` certainty notes rather than unrelated city pins.
3. **Distinguish Historical Venues:** Do not conflate adjacent sites (e.g., `salle-du-manege` vs. `tuileries`, `jacobin-convent` vs. `tuileries`, `cordeliers-convent` vs. `pont-neuf`, `menus-plaisirs` vs. `versailles`).
4. **Routes:** Every journey stop `route` must carry `waypoints` (`[lng, lat]` within France/Europe bounds) and `route.certainty` (`documented` vs. `estimate` vs. `unknown`).
5. **Clutter Control:** Use `.is-national-zoom` rules in `src/styles/atlas.css` to suppress inactive Paris/Versailles labels at national zoom and stagger adjacent provincial labels (e.g., `Varennes-en-Argonne` and `Valmy`).
