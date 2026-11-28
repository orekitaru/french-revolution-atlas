import { Map as MapLibreMap, NavigationControl, Marker, LngLatBounds } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

// Approximate 1789 Seine River path through Paris & western bend toward Sèvres
const SEINE_GEOJSON = {
  type: 'Feature',
  geometry: {
    type: 'LineString',
    coordinates: [
      [2.382, 48.836],
      [2.369, 48.844],
      [2.357, 48.851],
      [2.346, 48.855],
      [2.337, 48.858],
      [2.326, 48.862],
      [2.313, 48.863],
      [2.299, 48.861],
      [2.288, 48.854],
      [2.275, 48.845],
      [2.248, 48.833],
      [2.222, 48.823]
    ]
  }
};

// Approximate 1789 Wall of the Farmers-General (Mur des Fermiers généraux)
const PARIS_WALL_1789_GEOJSON = {
  type: 'Feature',
  geometry: {
    type: 'Polygon',
    coordinates: [[
      [2.295, 48.873],
      [2.322, 48.881],
      [2.350, 48.884],
      [2.375, 48.878],
      [2.393, 48.863],
      [2.394, 48.847],
      [2.378, 48.833],
      [2.352, 48.829],
      [2.326, 48.831],
      [2.305, 48.840],
      [2.292, 48.855],
      [2.295, 48.873]
    ]]
  }
};

export function createAtlasMap({ containerId, locations, onSelectLocation }) {
  const map = new MapLibreMap({
    container: containerId,
    center: [2.339, 48.858],
    zoom: 12.6,
    minZoom: 10.2,
    maxZoom: 16,
    attributionControl: true,
    style: {
      version: 8,
      sources: {
        osm: {
          type: 'raster',
          tiles: [
            'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
          ],
          tileSize: 256,
          attribution: '© OpenStreetMap contributors · Cassini 1750s © IGN'
        },
        cassini: {
          type: 'raster',
          tiles: [
            'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.CASSINI&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=image/png'
          ],
          tileSize: 256
        }
      },
      layers: [
        {
          id: 'parchment-base',
          type: 'background',
          paint: { 'background-color': '#ece3cf' }
        },
        {
          id: 'osm-engraved',
          type: 'raster',
          source: 'osm',
          paint: {
            'raster-opacity': 0.52,
            'raster-saturation': -0.92,
            'raster-contrast': 0.15,
            'raster-brightness-min': 0.18
          }
        },
        {
          id: 'cassini-1750s',
          type: 'raster',
          source: 'cassini',
          layout: { visibility: 'none' },
          paint: {
            'raster-opacity': 0.85,
            'raster-saturation': -0.25
          }
        }
      ]
    }
  });

  map.addControl(new NavigationControl({ showCompass: false }), 'top-left');

  const markers = new Map();

  map.on('load', () => {
    // 1789 Paris boundary
    map.addSource('paris-wall', { type: 'geojson', data: PARIS_WALL_1789_GEOJSON });
    map.addLayer({
      id: 'paris-wall-fill',
      type: 'fill',
      source: 'paris-wall',
      paint: { 'fill-color': '#e7dcc2', 'fill-opacity': 0.25 }
    });
    map.addLayer({
      id: 'paris-wall-line',
      type: 'line',
      source: 'paris-wall',
      paint: {
        'line-color': '#8b775b',
        'line-width': 1.5,
        'line-dasharray': [4, 3]
      }
    });

    // Seine River
    map.addSource('seine-river', { type: 'geojson', data: SEINE_GEOJSON });
    map.addLayer({
      id: 'seine-river-line',
      type: 'line',
      source: 'seine-river',
      paint: {
        'line-color': '#8aa4b8',
        'line-width': 7,
        'line-opacity': 0.65
      }
    });

    // Journey route layer
    map.addSource('journey-route', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: [] }
    });
    map.addLayer({
      id: 'journey-route-line',
      type: 'line',
      source: 'journey-route',
      paint: {
        'line-color': '#962b2b',
        'line-width': 3,
        'line-dasharray': [3, 2],
        'line-opacity': 0.9
      }
    });

    // Create interactive engraved markers (with archival thumbnail medallions)
    for (const loc of locations) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'atlas-marker';
      el.setAttribute('aria-label', `${loc.name} (${loc.category})`);
      if (loc.image?.url) {
        el.style.backgroundImage = `url("${loc.image.url}")`;
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
      }

      const label = document.createElement('span');
      label.className = 'atlas-marker-label';
      label.textContent = loc.name;
      el.appendChild(label);

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        onSelectLocation(loc.id);
      });

      const marker = new Marker({ element: el, anchor: 'center' })
        .setLngLat(loc.coords)
        .addTo(map);

      markers.set(loc.id, { marker, el });
    }
  });

  function updateHighlights({ activeLocationIds = [], selectedLocationId = null }) {
    for (const [id, { el }] of markers.entries()) {
      el.classList.toggle('is-active', activeLocationIds.includes(id));
      el.classList.toggle('is-selected', id === selectedLocationId);
    }
  }

  function setJourneyRoute(coordsList) {
    const src = map.getSource('journey-route');
    if (!src) return;
    if (!coordsList || coordsList.length < 2) {
      src.setData({ type: 'FeatureCollection', features: [] });
      return;
    }
    src.setData({
      type: 'Feature',
      geometry: { type: 'LineString', coordinates: coordsList }
    });
  }

  function focusLocation(coords, zoom = 13.4) {
    map.flyTo({ center: coords, zoom, duration: 900, essential: true });
  }

  function fitLocations(coordsList) {
    if (!coordsList || coordsList.length === 0) return;
    if (coordsList.length === 1) {
      focusLocation(coordsList[0], 13.2);
      return;
    }
    const bounds = coordsList.reduce(
      (b, c) => b.extend(c),
      new LngLatBounds(coordsList[0], coordsList[0])
    );
    map.fitBounds(bounds, {
      padding: { top: 75, bottom: 65, left: 75, right: 75 },
      maxZoom: 13.4,
      duration: 900
    });
  }

  function toggleCassini(visible) {
    if (map.getLayer('cassini-1750s')) {
      map.setLayoutProperty('cassini-1750s', 'visibility', visible ? 'visible' : 'none');
    }
  }

  return {
    map,
    updateHighlights,
    setJourneyRoute,
    focusLocation,
    fitLocations,
    toggleCassini
  };
}
