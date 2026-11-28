/**
 * Historical cartographic overlays for Paris & Versailles (May–October 1789).
 * Approximate 1789 quartier zones and documented geographical shifts across 1789.
 */

export const PARIS_QUARTIERS_1789 = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Palais-Royal & Saint-Roch', role: 'Free-speech sanctuary & cafés', tint: '#d8c5a0' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[2.329, 48.869], [2.342, 48.869], [2.342, 48.861], [2.329, 48.861], [2.329, 48.869]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: 'Les Halles & Grève', role: 'Markets & Municipal Commune', tint: '#cbb792' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[2.342, 48.867], [2.357, 48.867], [2.357, 48.854], [2.342, 48.854], [2.342, 48.867]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: 'Faubourg Saint-Antoine', role: 'Artisans & Bastille East', tint: '#c9a68b' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[2.362, 48.860], [2.386, 48.860], [2.386, 48.846], [2.362, 48.846], [2.362, 48.860]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: 'Cordeliers & Left Bank', role: 'District democracy & radical presses', tint: '#b8c3cc' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[2.328, 48.856], [2.348, 48.856], [2.348, 48.843], [2.328, 48.843], [2.328, 48.856]]]
      }
    },
    {
      type: 'Feature',
      properties: { name: 'Tuileries & Gros-Caillou', role: 'Royal gardens & Invalides arsenal', tint: '#d4c39e' },
      geometry: {
        type: 'Polygon',
        coordinates: [[[2.304, 48.868], [2.329, 48.868], [2.329, 48.852], [2.304, 48.852], [2.304, 48.868]]]
      }
    }
  ]
};

// Key customs tollgates (barrières) burned on July 12–13, 1789 along the Wall of the Farmers-General
export const TOLLGATES_BURNED_1789 = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { name: 'Barrière de la Conférence' }, geometry: { type: 'Point', coordinates: [2.299, 48.864] } },
    { type: 'Feature', properties: { name: 'Barrière Blanche' }, geometry: { type: 'Point', coordinates: [2.332, 48.883] } },
    { type: 'Feature', properties: { name: 'Barrière Saint-Martin' }, geometry: { type: 'Point', coordinates: [2.369, 48.884] } },
    { type: 'Feature', properties: { name: 'Barrière du Trône' }, geometry: { type: 'Point', coordinates: [2.398, 48.848] } },
    { type: 'Feature', properties: { name: 'Barrière d’Enfer' }, geometry: { type: 'Point', coordinates: [2.332, 48.834] } },
    { type: 'Feature', properties: { name: 'Barrière de Vaugirard' }, geometry: { type: 'Point', coordinates: [2.304, 48.843] } }
  ]
};

// Documented royal troop encampments around Paris during the June 20 – July 14, 1789 crisis
export const ROYAL_TROOP_CAMPS_1789 = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { name: 'Champ de Mars Camp (Besenval)' }, geometry: { type: 'Point', coordinates: [2.298, 48.855] } },
    { type: 'Feature', properties: { name: 'Sèvres Bridge Guard' }, geometry: { type: 'Point', coordinates: [2.221, 48.824] } },
    { type: 'Feature', properties: { name: 'Saint-Denis Road Camp' }, geometry: { type: 'Point', coordinates: [2.360, 48.898] } }
  ]
};
