import { Map as MapLibreMap, NavigationControl, ScaleControl, Marker, Popup, LngLatBounds } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { escapeHtml } from '../ui/components.js';
import {
  PARIS_QUARTIERS_1789,
  TOLLGATES_BURNED_1789,
  TOLLGATES_BURNED_DATE_RANGE,
  ROYAL_TROOP_CAMPS_1789,
  ROYAL_TROOPS_DATE_RANGE,
  GREAT_FEAR_REGIONS_1789,
  GREAT_FEAR_DATE_RANGE,
  MAP_VIEW_PRESETS
} from '../data/atlasLayers1789.js';

function isIsoDateInRange(isoDate, range) {
  if (!isoDate || !range || !range.start) return false;
  if (isoDate < range.start) return false;
  if (range.end && isoDate > range.end) return false;
  return true;
}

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

export function createAtlasMap({ containerId, locations, onSelectLocation, onUserMapInteract }) {
  const map = new MapLibreMap({
    container: containerId,
    center: MAP_VIEW_PRESETS.paris.center,
    zoom: MAP_VIEW_PRESETS.paris.zoom,
    minZoom: 4.5,
    maxZoom: 16,
    attributionControl: true,
    style: {
      version: 8,
      sources: {
        osm: {
          type: 'raster',
          tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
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
          paint: { 'background-color': '#e4cda3' }
        },
        {
          id: 'osm-engraved',
          type: 'raster',
          source: 'osm',
          paint: {
            'raster-opacity': 0.5,
            'raster-saturation': -0.92,
            'raster-contrast': 0.22,
            'raster-brightness-min': 0.14,
            'raster-brightness-max': 0.9,
            'raster-hue-rotate': 20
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
  map.addControl(new ScaleControl({ maxWidth: 110, unit: 'metric' }), 'bottom-left');

  if (onUserMapInteract) {
    map.on('dragstart', onUserMapInteract);
    map.on('wheel', onUserMapInteract);
  }

  const markers = new Map();
  let isLoaded = false;
  let pendingIsoDate = '1789-05-05';

  map.on('load', () => {
    isLoaded = true;

    // 1789 Approximate Quartiers (toggleable)
    map.addSource('paris-quartiers', { type: 'geojson', data: PARIS_QUARTIERS_1789 });
    map.addLayer({
      id: 'paris-quartiers-fill',
      type: 'fill',
      source: 'paris-quartiers',
      layout: { visibility: 'none' },
      paint: {
        'fill-color': ['get', 'tint'],
        'fill-opacity': 0.28
      }
    });
    map.addLayer({
      id: 'paris-quartiers-line',
      type: 'line',
      source: 'paris-quartiers',
      layout: { visibility: 'none' },
      paint: {
        'line-color': '#6e5c45',
        'line-width': 1.2,
        'line-dasharray': [2, 2]
      }
    });
    map.addLayer({
      id: 'paris-quartiers-label',
      type: 'symbol',
      source: 'paris-quartiers',
      layout: {
        visibility: 'none',
        'text-field': ['get', 'name'],
        'text-size': 11,
        'text-letter-spacing': 0.08
      },
      paint: {
        'text-color': '#4a3c2c',
        'text-halo-color': '#f5efe2',
        'text-halo-width': 1.5
      }
    });

    // 1789 Paris boundary (Wall of the Farmers-General)
    map.addSource('paris-wall', { type: 'geojson', data: PARIS_WALL_1789_GEOJSON });
    map.addLayer({
      id: 'paris-wall-fill',
      type: 'fill',
      source: 'paris-wall',
      paint: { 'fill-color': '#e7dcc2', 'fill-opacity': 0.18 }
    });
    map.addLayer({
      id: 'paris-wall-line',
      type: 'line',
      source: 'paris-wall',
      paint: {
        'line-color': '#8b775b',
        'line-width': 1.8,
        'line-dasharray': [4, 3]
      }
    });

    // Burned Tollgates (July 12+ 1789)
    map.addSource('tollgates-burned', { type: 'geojson', data: TOLLGATES_BURNED_1789 });
    map.addLayer({
      id: 'tollgates-burned-pts',
      type: 'circle',
      source: 'tollgates-burned',
      layout: { visibility: 'none' },
      paint: {
        'circle-radius': 5,
        'circle-color': '#b84a27',
        'circle-stroke-color': '#fbf7ee',
        'circle-stroke-width': 1.5
      }
    });

    // Royal Troop Camps (June 20 - July 14 1789)
    map.addSource('royal-troops', { type: 'geojson', data: ROYAL_TROOP_CAMPS_1789 });
    map.addLayer({
      id: 'royal-troops-pts',
      type: 'circle',
      source: 'royal-troops',
      layout: { visibility: 'none' },
      paint: {
        'circle-radius': 6,
        'circle-color': '#214563',
        'circle-stroke-color': '#d8b467',
        'circle-stroke-width': 2
      }
    });

    // Great Fear Regional Panics (July 20 - Aug 6 1789)
    map.addSource('great-fear-regions', { type: 'geojson', data: GREAT_FEAR_REGIONS_1789 });
    map.addLayer({
      id: 'great-fear-fill',
      type: 'fill',
      source: 'great-fear-regions',
      layout: { visibility: 'none' },
      paint: {
        'fill-color': '#b84a27',
        'fill-opacity': 0.16
      }
    });
    map.addLayer({
      id: 'great-fear-line',
      type: 'line',
      source: 'great-fear-regions',
      layout: { visibility: 'none' },
      paint: {
        'line-color': '#962b2b',
        'line-width': 1.8,
        'line-dasharray': [3, 2]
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

    // Act geographic axis line (e.g. Versailles->Paris, Paris->Departements, Paris->Varennes/Valmy)
    map.addSource('act-axis', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: [] }
    });
    map.addLayer({
      id: 'act-axis-line',
      type: 'line',
      source: 'act-axis',
      paint: {
        'line-color': '#263445',
        'line-width': 2.2,
        'line-opacity': 0.55,
        'line-dasharray': [4, 3]
      }
    });

    // Journey route layers (solid for documented corridors, dashed for estimated/unknown)
    map.addSource('journey-route-documented', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: [] }
    });
    map.addLayer({
      id: 'journey-route-documented-line',
      type: 'line',
      source: 'journey-route-documented',
      paint: {
        'line-color': '#962b2b',
        'line-width': 3.5,
        'line-opacity': 0.92
      }
    });

    map.addSource('journey-route-estimated', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: [] }
    });
    map.addLayer({
      id: 'journey-route-estimated-line',
      type: 'line',
      source: 'journey-route-estimated',
      paint: {
        'line-color': '#962b2b',
        'line-width': 3,
        'line-dasharray': [3, 2.5],
        'line-opacity': 0.85
      }
    });

    // Animated traveler/crowd marker
    map.addSource('journey-traveler', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: [] }
    });
    map.addLayer({
      id: 'journey-traveler-halo',
      type: 'circle',
      source: 'journey-traveler',
      paint: {
        'circle-radius': 13,
        'circle-color': '#962b2b',
        'circle-opacity': 0.22
      }
    });
    map.addLayer({
      id: 'journey-traveler-dot',
      type: 'circle',
      source: 'journey-traveler',
      paint: {
        'circle-radius': 7,
        'circle-color': '#962b2b',
        'circle-stroke-color': '#fbf7ee',
        'circle-stroke-width': 2.5
      }
    });

    // Interactive engraved landmark markers
    for (const loc of locations) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'atlas-marker';
      el.dataset.locId = loc.id;
      el.dataset.scale = loc.scale || 'paris';
      el.dataset.theme = loc.theme || 'power';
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

    updateTemporalContext(pendingIsoDate);

    const syncZoomClass = () => {
      map.getContainer().classList.toggle('is-national-zoom', map.getZoom() < 8.5);
    };
    syncZoomClass();
    map.on('zoomend', syncZoomClass);
    const handleWindowResize = () => map.resize();
    window.addEventListener('resize', handleWindowResize, { passive: true });
    map.on('error', () => {
      // Keep non-fatal tile/network cancellations quiet without crashing map state
    });
    map.__cleanupResize = () => window.removeEventListener('resize', handleWindowResize);

    // Clickable historical popups for Quartiers, Burned Tollgates, and Royal Troop Camps
    const infoPopup = new Popup({ closeButton: true, closeOnClick: true, maxWidth: '280px' });

    function bindPopupLayer(layerId, badgeHtml) {
      map.on('mouseenter', layerId, () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', layerId, () => {
        map.getCanvas().style.cursor = '';
      });
      map.on('click', layerId, (e) => {
        const feat = e.features?.[0];
        if (!feat) return;
        const { name, description, certainty } = feat.properties;
        infoPopup
          .setLngLat(e.lngLat)
          .setHTML(`
            <div class="atlas-popup">
              ${badgeHtml}
              <h3>${escapeHtml(name)}</h3>
              <p>${escapeHtml(description || '')}</p>
              ${certainty ? `<span class="atlas-popup-note">${escapeHtml(certainty)}</span>` : ''}
            </div>
          `)
          .addTo(map);
      });
    }

    bindPopupLayer('paris-quartiers-fill', '<span class="atlas-popup-kicker">1789 Quartier</span>');
    bindPopupLayer('tollgates-burned-pts', '<span class="atlas-popup-kicker">July 12–13 · Burned Tollgate</span>');
    bindPopupLayer('royal-troops-pts', '<span class="atlas-popup-kicker">June–July 1789 · Royal Camp</span>');
    bindPopupLayer('great-fear-fill', '<span class="atlas-popup-kicker">July–Aug 1789 · La Grande Peur</span>');
  });

  function updateHighlights({ activeLocationIds = [], selectedLocationId = null }) {
    for (const [id, { el }] of markers.entries()) {
      el.classList.toggle('is-active', activeLocationIds.includes(id));
      el.classList.toggle('is-selected', id === selectedLocationId);
    }
  }

  function setJourneySegments(segments) {
    const docSrc = map.getSource('journey-route-documented');
    const estSrc = map.getSource('journey-route-estimated');
    if (!docSrc || !estSrc) return;

    const docFeatures = [];
    const estFeatures = [];
    for (const seg of segments || []) {
      if (!seg.coords || seg.coords.length < 2) continue;
      const feat = {
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: seg.coords }
      };
      if (seg.certaintyLevel === 'documented') {
        docFeatures.push(feat);
      } else {
        estFeatures.push(feat);
      }
    }
    docSrc.setData({ type: 'FeatureCollection', features: docFeatures });
    estSrc.setData({ type: 'FeatureCollection', features: estFeatures });
  }

  function setTravelerPosition(coords) {
    const src = map.getSource('journey-traveler');
    if (!src) return;
    if (!coords) {
      src.setData({ type: 'FeatureCollection', features: [] });
      return;
    }
    src.setData({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: coords }
    });
  }

  function updateTemporalContext(isoDate) {
    pendingIsoDate = isoDate;
    if (!isLoaded) return;

    const tollgatesBurned = isIsoDateInRange(isoDate, TOLLGATES_BURNED_DATE_RANGE);
    const troopsSurrounding = isIsoDateInRange(isoDate, ROYAL_TROOPS_DATE_RANGE);
    const greatFearActive = isIsoDateInRange(isoDate, GREAT_FEAR_DATE_RANGE);

    if (map.getLayer('paris-wall-line')) {
      map.setPaintProperty('paris-wall-line', 'line-color', tollgatesBurned ? '#962b2b' : '#8b775b');
      map.setPaintProperty('paris-wall-line', 'line-dasharray', tollgatesBurned ? [2, 3] : [4, 2]);
    }
    if (map.getLayer('tollgates-burned-pts')) {
      map.setLayoutProperty('tollgates-burned-pts', 'visibility', tollgatesBurned ? 'visible' : 'none');
    }
    if (map.getLayer('royal-troops-pts')) {
      map.setLayoutProperty('royal-troops-pts', 'visibility', troopsSurrounding ? 'visible' : 'none');
    }
    for (const id of ['great-fear-fill', 'great-fear-line']) {
      if (map.getLayer(id)) {
        map.setLayoutProperty(id, 'visibility', greatFearActive ? 'visible' : 'none');
      }
    }
  }

  function getMotionDuration(defaultMs) {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 0;
    }
    return defaultMs;
  }

  function setViewScale(scale) {
    const preset = MAP_VIEW_PRESETS[scale] || MAP_VIEW_PRESETS.paris;
    map.flyTo({
      center: preset.center,
      zoom: preset.zoom,
      duration: getMotionDuration(900),
      essential: true
    });
  }

  function toggleQuartiers(visible) {
    const vis = visible ? 'visible' : 'none';
    for (const id of ['paris-quartiers-fill', 'paris-quartiers-line', 'paris-quartiers-label']) {
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', vis);
    }
  }

  function focusLocation(coords, zoom = 13.4) {
    map.flyTo({
      center: coords,
      zoom,
      duration: getMotionDuration(900),
      essential: true
    });
  }

  function easeToPoint(coords, zoom = 13.4) {
    map.easeTo({ center: coords, zoom, duration: getMotionDuration(120), easing: (t) => t });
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
      duration: getMotionDuration(900)
    });
  }

  function toggleCassini(visible) {
    if (map.getLayer('cassini-1750s')) {
      map.setLayoutProperty('cassini-1750s', 'visibility', visible ? 'visible' : 'none');
    }
  }

  function updateMarkerLabels(locs) {
    for (const loc of locs) {
      const entry = markers.get(loc.id);
      if (!entry) continue;
      const labelEl = entry.el.querySelector('.atlas-marker-label');
      if (labelEl) labelEl.textContent = loc.name;
      entry.el.setAttribute('aria-label', `${loc.name} (${loc.category})`);
    }
  }

  function setActGeography(coords = []) {
    if (!isLoaded) return;
    const src = map.getSource('act-axis');
    if (!src) return;
    if (!coords || coords.length < 2) {
      src.setData({ type: 'FeatureCollection', features: [] });
      return;
    }
    src.setData({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'LineString', coordinates: coords }
        }
      ]
    });
  }

  return {
    map,
    updateHighlights,
    setJourneySegments,
    setActGeography,
    setTravelerPosition,
    updateTemporalContext,
    setViewScale,
    toggleQuartiers,
    focusLocation,
    easeToPoint,
    fitLocations,
    toggleCassini,
    updateMarkerLabels,
    destroy() {
      if (map.__cleanupResize) map.__cleanupResize();
      map.remove();
    }
  };
}
