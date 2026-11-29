/**
 * Historical cartographic overlays for Paris & Versailles (May–October 1789).
 * Approximate 1789 quartier zones and documented geographical shifts across 1789.
 */

export const PARIS_QUARTIERS_1789 = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        name: 'Palais-Royal & Saint-Roch',
        role: 'Free-speech sanctuary & cafés',
        description: 'Barred to royal police, the Duc d’Orléans’s Palais-Royal arcades and cafés functioned as Paris’s unofficial open-air parliament in 1789.',
        certainty: '≈ Historical Estimate (approximate quartier zone)',
        tint: '#d8c5a0'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[2.329, 48.869], [2.342, 48.869], [2.342, 48.861], [2.329, 48.861], [2.329, 48.869]]]
      }
    },
    {
      type: 'Feature',
      properties: {
        name: 'Les Halles & Grève',
        role: 'Markets & Municipal Commune',
        description: 'Heart of Paris’s food markets and municipal government; bread-price fury at Les Halles repeatedly spilled directly onto Place de Grève.',
        certainty: '≈ Historical Estimate (approximate quartier zone)',
        tint: '#cbb792'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[2.342, 48.867], [2.357, 48.867], [2.357, 48.854], [2.342, 48.854], [2.342, 48.867]]]
      }
    },
    {
      type: 'Feature',
      properties: {
        name: 'Faubourg Saint-Antoine',
        role: 'Artisans & Bastille East',
        description: 'Dense working-class eastern suburb of furniture makers and craftsmen living in the shadow of the Bastille’s 24-meter towers.',
        certainty: '≈ Historical Estimate (approximate quartier zone)',
        tint: '#c9a68b'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[2.362, 48.860], [2.386, 48.860], [2.386, 48.846], [2.362, 48.846], [2.362, 48.860]]]
      }
    },
    {
      type: 'Feature',
      properties: {
        name: 'Cordeliers & Left Bank',
        role: 'District democracy & radical presses',
        description: 'Home to Danton’s Cordeliers District, printers, and Marat’s neighborhood—famous for defending radical journalists and neighborhood autonomy.',
        certainty: '≈ Historical Estimate (approximate quartier zone)',
        tint: '#b8c3cc'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[2.328, 48.856], [2.348, 48.856], [2.348, 48.843], [2.328, 48.843], [2.328, 48.856]]]
      }
    },
    {
      type: 'Feature',
      properties: {
        name: 'Tuileries & Gros-Caillou',
        role: 'Royal gardens & Invalides arsenal',
        description: 'Western riverfront linking the Tuileries Palace, Place Louis XV, and the Hôtel des Invalides arms depot.',
        certainty: '≈ Historical Estimate (approximate quartier zone)',
        tint: '#d4c39e'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[2.304, 48.868], [2.329, 48.868], [2.329, 48.852], [2.304, 48.852], [2.304, 48.868]]]
      }
    }
  ]
};

// Key customs tollgates (barrières) burned on July 12–13, 1789 along the Wall of the Farmers-General
export const TOLLGATES_BURNED_DATE_RANGE = { start: '1789-07-12', end: null };

export const TOLLGATES_BURNED_1789 = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { name: 'Barrière de la Conférence', description: 'Western riverfront customs gate; attacked during the night of July 12–13 as crowds protested food & wine duties.' }, geometry: { type: 'Point', coordinates: [2.299, 48.864] } },
    { type: 'Feature', properties: { name: 'Barrière Blanche', description: 'Northern customs gate along the Farmers-General wall; burned July 12–13, 1789.' }, geometry: { type: 'Point', coordinates: [2.332, 48.883] } },
    { type: 'Feature', properties: { name: 'Barrière Saint-Martin', description: 'Northeastern tollgate; one of ~40 barrières burned before the Bastille assault.' }, geometry: { type: 'Point', coordinates: [2.369, 48.884] } },
    { type: 'Feature', properties: { name: 'Barrière du Trône', description: 'Eastern entrance to Paris; customs registers destroyed July 12–13, 1789.' }, geometry: { type: 'Point', coordinates: [2.398, 48.848] } },
    { type: 'Feature', properties: { name: 'Barrière d’Enfer', description: 'Southern gate on the Orléans road; burned during the July 12–13 tax-wall uprising.' }, geometry: { type: 'Point', coordinates: [2.332, 48.834] } },
    { type: 'Feature', properties: { name: 'Barrière de Vaugirard', description: 'Southwestern gate near the Left Bank; attacked July 12–13, 1789.' }, geometry: { type: 'Point', coordinates: [2.304, 48.843] } }
  ]
};

// Documented royal troop encampments around Paris during the June 20 – July 14, 1789 crisis
export const ROYAL_TROOPS_DATE_RANGE = { start: '1789-06-20', end: '1789-07-14' };

export const ROYAL_TROOP_CAMPS_1789 = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { name: 'Champ de Mars Camp (Besenval)', description: 'Royal regiments—including Swiss and German mercenaries—camped here under Baron de Besenval; stood down on July 14 fearing mutiny.' }, geometry: { type: 'Point', coordinates: [2.298, 48.855] } },
    { type: 'Feature', properties: { name: 'Sèvres Bridge Guard', description: 'Controlled the main river crossing between Paris and Versailles during late June – July 14, 1789.' }, geometry: { type: 'Point', coordinates: [2.221, 48.824] } },
    { type: 'Feature', properties: { name: 'Saint-Denis Road Camp', description: 'Northern military staging ground monitoring grain and traveler routes into Paris.' }, geometry: { type: 'Point', coordinates: [2.360, 48.898] } }
  ]
};

// Approximate regional zones of the Great Fear (La Grande Peur), July 20 – August 6, 1789
export const GREAT_FEAR_DATE_RANGE = { start: '1789-07-20', end: '1789-08-06' };

export const GREAT_FEAR_REGIONS_1789 = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        name: 'Great Fear: Normandy & Maine Zone',
        description: 'Rural panic waves in late July 1789 sparked by rumors of brigands; peasants armed themselves and burned feudal rent rolls.',
        certainty: '≈ Regional Extent (approximate historical zone, Lefebvre 1932)'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[-0.8, 49.3], [0.9, 49.3], [0.9, 47.9], [-0.8, 47.9], [-0.8, 49.3]]]
      }
    },
    {
      type: 'Feature',
      properties: {
        name: 'Great Fear: Franche-Comté, Burgundy & Champagne',
        description: 'Eastern panic corridors radiating from Vesoul and Mâcon in late July 1789, triggering widespread attacks on seigneurial châteaux.',
        certainty: '≈ Regional Extent (approximate historical zone, Lefebvre 1932)'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[4.2, 48.8], [6.4, 48.8], [6.4, 46.2], [4.2, 46.2], [4.2, 48.8]]]
      }
    },
    {
      type: 'Feature',
      properties: {
        name: 'Great Fear: Dauphiné & Rhône Valley',
        description: 'Southeastern rural uprisings around Lyon and Dauphiné in late July–early August 1789 that helped push deputies to the Night of August 4.',
        certainty: '≈ Regional Extent (approximate historical zone, Lefebvre 1932)'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[4.4, 46.1], [6.0, 46.1], [6.0, 44.3], [4.4, 44.3], [4.4, 46.1]]]
      }
    }
  ]
};

export const MAP_VIEW_PRESETS = {
  paris: { center: [2.339, 48.858], zoom: 12.6 },
  national: { center: [2.4, 46.6], zoom: 5.4 }
};
