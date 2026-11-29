---
name: editorial-art-direction
description: Visual identity, typography, archival imagery, and responsive museum-grade UI standards for the French Revolution Interactive Atlas.
---
# Editorial Art Direction Skill

## Design Tokens (`src/styles/atlas.css`)
- **Palette:** Warm parchment surfaces (`--parchment-bg`, `--parchment-surface`), carmine accent (`--carmine`), Prussian blue (`--prussian`), and ink hierarchy (`--ink-primary`, `--ink-secondary`, `--ink-muted`).
- **Typography:** `Cormorant Garamond` / display serif for headings, `EB Garamond` for editorial prose, `Inter` for compact UI controls and evidence badges.
- **Imagery & Provenance:** Every `image.url` in `locations.json` and `figures.json` requires a `caption` citing provenance. When no verified open-access portrait is available, omit `image` so `createPortraitGrid()` renders a clean `.portrait-card-monogram` fallback.
- **Anti-Patterns:** Never introduce neon gradients, generic SaaS cards, unattributed stock photos, or decorative animations that obscure historical text. Ensure `aria-pressed="true"` buttons maintain high contrast (`#fbf7ee` on `--prussian` or `--carmine`).
