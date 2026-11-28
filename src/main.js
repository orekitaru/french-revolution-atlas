import './styles/atlas.css';
import {
  EVIDENCE_LEVELS,
  MOMENTS_1789,
  LOCATIONS,
  FIGURES,
  JOURNEYS,
  CITY_CONTEXT_1789
} from './data/atlasStore.js';
import { createAtlasMap } from './map/atlasMap.js';
import {
  attachLightDismissFallback,
  renderEvidenceBadge,
  renderSourcesList,
  renderArchivalPlate,
  createEntityPill,
  createPortraitGrid
} from './ui/components.js';
import { initSearchBar } from './ui/searchBar.js';
import { createModal3DController } from './ui/modal3d.js';
import { renderExploreView } from './ui/exploreView.js';
import { renderCityView } from './ui/cityView.js';

const state = {
  mode: 'explore', // 'explore' | 'city' | 'journey'
  momentIndex: 0,
  selectedLocationId: null,
  selectedFigureId: null,
  cityTheme: 'all', // 'all' | 'press' | 'markets' | 'power'
  journeyId: JOURNEYS[0].id,
  journeyStopIndex: 0,
  cassiniVisible: false,
  quartiersVisible: false,
  // Autonomous Journey Playback
  isPlaying: false,
  playbackSpeed: 1,
  cameraFollow: true,
  legProgress: 0 // 0..1 while traveling between stops
};

const locById = new Map(LOCATIONS.map((l) => [l.id, l]));
const figById = new Map(FIGURES.map((f) => [f.id, f]));
const journeyById = new Map(JOURNEYS.map((j) => [j.id, j]));

function getLocationZoom(loc, defaultZoom = 13.5) {
  return loc?.zoomHint || defaultZoom;
}

// DOM references
const tabButtons = [...document.querySelectorAll('.mode-tab')];
const panels = {
  explore: document.getElementById('panel-explore'),
  city: document.getElementById('panel-city'),
  journey: document.getElementById('panel-journey')
};
const dossierPanelEl = document.querySelector('.dossier-panel');
const slider = document.getElementById('moment-slider');
const timelineDateEl = document.getElementById('timeline-date');
const timelineClimateEl = document.getElementById('timeline-climate');
const ticksEl = document.getElementById('timeline-ticks');
const cassiniBtn = document.getElementById('toggle-cassini');
const quartiersBtn = document.getElementById('toggle-quartiers');
const sourcesDialog = document.getElementById('sources-dialog');
const openSourcesBtn = document.getElementById('open-sources-modal');

attachLightDismissFallback(sourcesDialog);
openSourcesBtn.addEventListener('click', () => {
  sourcesDialog.showModal();
});

const modal3d = createModal3DController({
  dialogEl: document.getElementById('bastille-3d-dialog'),
  stageEl: document.getElementById('bastille-3d-stage'),
  infoEl: document.getElementById('bastille-3d-info'),
  toggleRotateBtn: document.getElementById('toggle-3d-rotate'),
  resetViewBtn: document.getElementById('reset-3d-view'),
  onBeforeOpen: () => pausePlayback()
});

initSearchBar({
  inputEl: document.getElementById('atlas-search-input'),
  resultsEl: document.getElementById('atlas-search-results'),
  figures: FIGURES,
  locations: LOCATIONS,
  moments: MOMENTS_1789,
  onSelectFigure: (figId) => {
    pausePlayback();
    state.selectedFigureId = figId;
    state.selectedLocationId = null;
    setMode('explore');
  },
  onSelectLocation: (loc) => {
    pausePlayback();
    state.selectedLocationId = loc.id;
    state.selectedFigureId = null;
    setMode('explore');
    atlasMap.focusLocation(loc.coords, getLocationZoom(loc, 13.6));
  },
  onSelectMoment: (idx) => {
    setMode('explore');
    setMoment(idx);
  }
});

function handlePortraitSelect(figId) {
  pausePlayback();
  state.selectedFigureId = figId;
  setMode('explore');
}

function handleLocationSelect(loc) {
  state.selectedFigureId = null;
  state.selectedLocationId = loc.id;
  setMode('explore');
  atlasMap.focusLocation(loc.coords, getLocationZoom(loc, 13.6));
}

// Initialize Map
const atlasMap = createAtlasMap({
  containerId: 'map',
  locations: LOCATIONS,
  onSelectLocation: (locId) => {
    pausePlayback();
    state.selectedLocationId = locId;
    state.selectedFigureId = null;
    if (state.mode === 'journey') {
      setMode('explore');
    } else {
      render();
    }
    const loc = locById.get(locId);
    if (loc) atlasMap.focusLocation(loc.coords, getLocationZoom(loc, 13.6));
  },
  onUserMapInteract: () => {
    if (state.isPlaying && state.cameraFollow) {
      state.cameraFollow = false;
      const recenterBtn = document.getElementById('journey-recenter');
      if (recenterBtn) recenterBtn.hidden = false;
    }
  }
});

// Autonomous Journey Playback Engine
let rafId = 0;
let lastFrameTime = 0;
let playbackPhase = 'dwelling'; // 'dwelling' | 'traveling'
let phaseElapsedMs = 0;

function getStopPathCoords(journey, toIndex) {
  const stop = journey.stops[toIndex];
  if (stop.waypoints && stop.waypoints.length >= 2) return stop.waypoints;
  const from = locById.get(journey.stops[toIndex - 1]?.locationId)?.coords;
  const to = locById.get(stop.locationId)?.coords;
  return from && to ? [from, to] : [];
}

function interpolateAlongPolyline(coords, t) {
  if (!coords || coords.length === 0) return { point: null, partialLine: [] };
  if (coords.length === 1 || t <= 0) return { point: coords[0], partialLine: [coords[0]] };
  if (t >= 1) return { point: coords[coords.length - 1], partialLine: coords };

  const segLengths = [];
  let total = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const dx = coords[i + 1][0] - coords[i][0];
    const dy = coords[i + 1][1] - coords[i][1];
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }
  const targetDist = total * t;
  let acc = 0;
  const partialLine = [coords[0]];
  for (let i = 0; i < segLengths.length; i++) {
    const segLen = segLengths[i];
    if (acc + segLen >= targetDist) {
      const localT = segLen === 0 ? 0 : (targetDist - acc) / segLen;
      const pt = [
        coords[i][0] + (coords[i + 1][0] - coords[i][0]) * localT,
        coords[i][1] + (coords[i + 1][1] - coords[i][1]) * localT
      ];
      partialLine.push(pt);
      return { point: pt, partialLine };
    }
    acc += segLen;
    partialLine.push(coords[i + 1]);
  }
  return { point: coords[coords.length - 1], partialLine: coords };
}

function getJourneyRouteSegments(journey, upToIndex, partialCoords = null) {
  const segments = [];
  for (let i = 1; i <= upToIndex; i++) {
    const path = getStopPathCoords(journey, i);
    if (path.length >= 2) {
      segments.push({
        coords: path,
        certaintyLevel: journey.stops[i].routeCertaintyLevel || 'estimate'
      });
    }
  }
  if (partialCoords && partialCoords.length >= 2 && upToIndex < journey.stops.length - 1) {
    segments.push({
      coords: partialCoords,
      certaintyLevel: journey.stops[upToIndex + 1].routeCertaintyLevel || 'estimate'
    });
  }
  return segments;
}

function updatePlaybackProgressUI() {
  const fill = document.getElementById('journey-progress-fill');
  if (!fill) return;
  const journey = journeyById.get(state.journeyId);
  const totalLegs = Math.max(1, journey.stops.length - 1);
  const pct = ((state.journeyStopIndex + state.legProgress) / totalLegs) * 100;
  fill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

function playbackTick(now) {
  if (!state.isPlaying || state.mode !== 'journey') return;
  if (!lastFrameTime) lastFrameTime = now;
  const dt = (now - lastFrameTime) * state.playbackSpeed;
  lastFrameTime = now;

  const journey = journeyById.get(state.journeyId);
  const DWELL_MS = 4200;
  const TRAVEL_MS = 2200;

  if (playbackPhase === 'dwelling') {
    phaseElapsedMs += dt;
    if (phaseElapsedMs >= DWELL_MS) {
      if (state.journeyStopIndex >= journey.stops.length - 1) {
        pausePlayback();
        renderJourneyPanel();
        return;
      }
      playbackPhase = 'traveling';
      phaseElapsedMs = 0;
    }
  } else if (playbackPhase === 'traveling') {
    phaseElapsedMs += dt;
    const t = Math.min(1, phaseElapsedMs / TRAVEL_MS);
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    state.legProgress = eased;

    const path = getStopPathCoords(journey, state.journeyStopIndex + 1);
    const { point, partialLine } = interpolateAlongPolyline(path, eased);
    if (point) {
      atlasMap.setTravelerPosition(point);
      atlasMap.setJourneySegments(getJourneyRouteSegments(journey, state.journeyStopIndex, partialLine));
      if (state.cameraFollow) {
        const nextLoc = locById.get(journey.stops[state.journeyStopIndex + 1].locationId);
        atlasMap.easeToPoint(point, getLocationZoom(nextLoc, 13.4));
      }
    }
    updatePlaybackProgressUI();

    if (t >= 1) {
      state.journeyStopIndex += 1;
      state.legProgress = 0;
      playbackPhase = 'dwelling';
      phaseElapsedMs = 0;
      render();
    }
  }

  rafId = requestAnimationFrame(playbackTick);
}

function startPlayback() {
  const journey = journeyById.get(state.journeyId);
  if (state.journeyStopIndex >= journey.stops.length - 1) {
    state.journeyStopIndex = 0;
  }
  state.isPlaying = true;
  state.cameraFollow = true;
  state.legProgress = 0;
  playbackPhase = 'dwelling';
  phaseElapsedMs = 0;
  lastFrameTime = 0;
  const loc = locById.get(journey.stops[state.journeyStopIndex].locationId);
  if (loc) atlasMap.focusLocation(loc.coords, getLocationZoom(loc, 13.5));
  render();
  rafId = requestAnimationFrame(playbackTick);
}

function pausePlayback() {
  if (!state.isPlaying) return;
  state.isPlaying = false;
  state.legProgress = 0;
  cancelAnimationFrame(rafId);
  if (state.mode === 'journey') renderJourneyPanel();
}

// Build timeline ticks
MOMENTS_1789.forEach((m, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tick-btn';
  btn.textContent = m.label;
  btn.addEventListener('click', () => setMoment(idx));
  ticksEl.appendChild(btn);
});

function syncSlider() {
  slider.value = String(state.momentIndex);
  slider.style.setProperty('--attr-min', slider.min || '0');
  slider.style.setProperty('--attr-max', slider.max || '5');
  slider.style.setProperty('--control-value', slider.value);
  const moment = MOMENTS_1789[state.momentIndex];
  slider.setAttribute('aria-valuetext', `${moment.label}, 1789: ${moment.title}`);
}

slider.addEventListener('input', () => {
  setMoment(Number(slider.value));
});

function setMoment(idx) {
  pausePlayback();
  state.momentIndex = idx;
  state.selectedLocationId = null;
  state.selectedFigureId = null;
  const moment = MOMENTS_1789[idx];
  const coordsList = moment.activeLocationIds
    .map((id) => locById.get(id)?.coords)
    .filter(Boolean);
  atlasMap.fitLocations(coordsList);
  atlasMap.updateTemporalContext(moment.date);
  render();
}

function setMode(mode) {
  if (mode !== 'journey') pausePlayback();
  state.mode = mode;
  for (const tab of tabButtons) {
    const active = tab.dataset.mode === mode;
    tab.setAttribute('aria-selected', String(active));
  }
  for (const [key, panel] of Object.entries(panels)) {
    panel.hidden = key !== mode;
  }

  if (mode === 'journey') {
    const journey = journeyById.get(state.journeyId);
    const stop = journey.stops[state.journeyStopIndex];
    const loc = locById.get(stop.locationId);
    if (loc) atlasMap.focusLocation(loc.coords, getLocationZoom(loc, 13.5));
  } else {
    atlasMap.setJourneySegments([]);
    atlasMap.setTravelerPosition(null);
  }
  render();
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});

cassiniBtn.addEventListener('click', () => {
  state.cassiniVisible = !state.cassiniVisible;
  cassiniBtn.setAttribute('aria-pressed', String(state.cassiniVisible));
  atlasMap.toggleCassini(state.cassiniVisible);
});

quartiersBtn.addEventListener('click', () => {
  state.quartiersVisible = !state.quartiersVisible;
  quartiersBtn.setAttribute('aria-pressed', String(state.quartiersVisible));
  atlasMap.toggleQuartiers(state.quartiersVisible);
});

function renderJourneyPanel() {
  const container = panels.journey;
  const journey = journeyById.get(state.journeyId);
  const stop = journey.stops[state.journeyStopIndex];
  const loc = locById.get(stop.locationId);

  atlasMap.setJourneySegments(getJourneyRouteSegments(journey, state.journeyStopIndex));
  if (loc) atlasMap.setTravelerPosition(loc.coords);

  container.innerHTML = `
    <p class="dossier-kicker">Autonomous Historical Storytelling</p>
    <div class="journey-selector" id="journey-selector"></div>
    <div class="journey-playback-bar">
      <div class="playback-row">
        <div class="header-actions">
          <button type="button" class="atlas-btn atlas-btn-primary" id="journey-play-toggle">
            ${state.isPlaying ? '⏸ Pause' : '▶ Play Journey'}
          </button>
          <button type="button" class="atlas-btn atlas-btn-outline" id="journey-recenter" ${state.cameraFollow ? 'hidden' : ''}>
            Re-center Map
          </button>
        </div>
        <div class="playback-speed" role="group" aria-label="Playback speed">
          ${[0.5, 1, 1.5]
            .map(
              (spd) =>
                `<button type="button" class="speed-btn" data-speed="${spd}" aria-pressed="${state.playbackSpeed === spd}">${spd}×</button>`
            )
            .join('')}
        </div>
      </div>
      <div class="playback-track"><div id="journey-progress-fill" class="playback-fill"></div></div>
      <div class="playback-stops" id="playback-stops"></div>
    </div>
    <p class="dossier-kicker">Stop ${stop.step} of ${journey.stops.length} · ${stop.date}</p>
    <h2 class="dossier-title">${stop.headline}</h2>
    <p class="dossier-subtitle">Location: <strong>${loc ? loc.name : ''}</strong></p>
    ${loc ? renderArchivalPlate(loc.image, `Historical view of ${loc.name}`) : ''}
    <div class="badge-row">
      ${renderEvidenceBadge(stop.certaintyLevel)}
      ${renderEvidenceBadge(stop.routeCertaintyLevel, `Route: ${EVIDENCE_LEVELS[stop.routeCertaintyLevel]?.label || 'Estimate'}`)}
    </div>
    <p class="certainty-note">${stop.certaintyNote} · ${stop.routeCertainty}</p>
    <div class="scene-callout">${stop.scene}</div>
    <p class="dossier-body">${stop.narrative}</p>
    <p class="section-label">Why It Mattered</p>
    <p class="dossier-body">${stop.whyItMattered}</p>
    <details class="archival-details">
      <summary>Competing Perspectives &amp; Deep Context</summary>
      <p><strong>Competing Views:</strong> ${stop.competingViews}</p>
      <p><strong>Context:</strong> ${stop.deepContext}</p>
      ${renderSourcesList(stop.sources)}
    </details>
    <figure class="source-figure">
      <blockquote>${stop.quote}</blockquote>
      <figcaption>Source: <cite>${stop.sources?.[0]?.title || ''}</cite></figcaption>
    </figure>
    <div class="pill-list" id="stop-actions"></div>
    <p class="section-label">Figures at This Stop (${stop.figureIds.length})</p>
    <div id="stop-figures-slot"></div>
    <div class="journey-controls">
      <button type="button" class="atlas-btn atlas-btn-outline" id="journey-prev" ${state.journeyStopIndex === 0 ? 'disabled' : ''}>← Previous</button>
      <span class="journey-progress">${state.journeyStopIndex + 1} / ${journey.stops.length}</span>
      <button type="button" class="atlas-btn atlas-btn-primary" id="journey-next" ${state.journeyStopIndex === journey.stops.length - 1 ? 'disabled' : ''}>Next Stop →</button>
    </div>
  `;

  updatePlaybackProgressUI();

  const selector = container.querySelector('#journey-selector');
  JOURNEYS.forEach((j) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'journey-option';
    btn.setAttribute('aria-pressed', String(j.id === state.journeyId));
    btn.innerHTML = `<strong>${j.title}</strong><span>${j.durationLabel}</span>`;
    btn.addEventListener('click', () => {
      pausePlayback();
      state.journeyId = j.id;
      state.journeyStopIndex = 0;
      const firstLoc = locById.get(j.stops[0].locationId);
      if (firstLoc) atlasMap.focusLocation(firstLoc.coords, getLocationZoom(firstLoc, 13.4));
      render();
    });
    selector.appendChild(btn);
  });

  container.querySelector('#journey-play-toggle').addEventListener('click', () => {
    if (state.isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  });

  container.querySelector('#journey-recenter').addEventListener('click', () => {
    state.cameraFollow = true;
    const target = locById.get(stop.locationId);
    if (target) atlasMap.focusLocation(target.coords, getLocationZoom(target, 13.5));
    renderJourneyPanel();
  });

  container.querySelectorAll('.speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.playbackSpeed = Number(btn.dataset.speed);
      renderJourneyPanel();
    });
  });

  const stopsContainer = container.querySelector('#playback-stops');
  journey.stops.forEach((s, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'stop-dot';
    dot.textContent = `Stop ${s.step}`;
    if (idx === state.journeyStopIndex) dot.setAttribute('aria-current', 'step');
    dot.addEventListener('click', () => {
      pausePlayback();
      state.journeyStopIndex = idx;
      const target = locById.get(s.locationId);
      if (target) atlasMap.focusLocation(target.coords, getLocationZoom(target, 13.5));
      render();
    });
    stopsContainer.appendChild(dot);
  });

  const actions = container.querySelector('#stop-actions');
  if (loc) {
    actions.appendChild(
      createEntityPill({
        label: `Pause & Inspect ${loc.name}`,
        imageUrl: loc.image?.url,
        onClick: () => {
          pausePlayback();
          state.selectedLocationId = loc.id;
          setMode('explore');
        }
      })
    );
    if (loc.media3D) {
      const btn3d = document.createElement('button');
      btn3d.type = 'button';
      btn3d.className = 'atlas-btn atlas-btn-primary';
      btn3d.textContent = loc.media3D.label;
      btn3d.addEventListener('click', () => modal3d.open(loc.media3D));
      actions.appendChild(btn3d);
    }
  }

  container.querySelector('#stop-figures-slot').appendChild(
    createPortraitGrid(stop.figureIds, figById, loc?.figureRoles, handlePortraitSelect)
  );

  container.querySelector('#journey-prev').addEventListener('click', () => {
    if (state.journeyStopIndex > 0) {
      pausePlayback();
      state.journeyStopIndex -= 1;
      const target = locById.get(journey.stops[state.journeyStopIndex].locationId);
      if (target) atlasMap.focusLocation(target.coords, getLocationZoom(target, 13.5));
      render();
    }
  });

  container.querySelector('#journey-next').addEventListener('click', () => {
    if (state.journeyStopIndex < journey.stops.length - 1) {
      pausePlayback();
      state.journeyStopIndex += 1;
      const target = locById.get(journey.stops[state.journeyStopIndex].locationId);
      if (target) atlasMap.focusLocation(target.coords, getLocationZoom(target, 13.5));
      render();
    }
  });
}

function render() {
  const moment = MOMENTS_1789[state.momentIndex];
  timelineDateEl.textContent = `${moment.label}, 1789`;
  timelineClimateEl.textContent = moment.climate;
  syncSlider();

  [...ticksEl.children].forEach((btn, idx) => {
    if (idx === state.momentIndex) {
      btn.setAttribute('aria-current', 'step');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  let activeLocationIds = moment.activeLocationIds;
  let selectedLocationId = state.selectedLocationId;
  if (state.mode === 'journey') {
    const journey = journeyById.get(state.journeyId);
    const stop = journey.stops[state.journeyStopIndex];
    activeLocationIds = journey.stops.slice(0, state.journeyStopIndex + 1).map((s) => s.locationId);
    selectedLocationId = stop.locationId;
  }

  atlasMap.updateHighlights({ activeLocationIds, selectedLocationId });

  if (state.mode === 'explore') {
    renderExploreView({
      container: panels.explore,
      state,
      moments: MOMENTS_1789,
      locById,
      figById,
      onClearSelection: () => {
        state.selectedFigureId = null;
        state.selectedLocationId = null;
        render();
      },
      onSelectLocation: handleLocationSelect,
      onSelectFigure: handlePortraitSelect,
      onOpen3D: (media3D) => modal3d.open(media3D)
    });
  }
  if (state.mode === 'city') {
    renderCityView({
      container: panels.city,
      cityTheme: state.cityTheme,
      cityContext: CITY_CONTEXT_1789,
      locations: LOCATIONS,
      onThemeChange: (theme) => {
        state.cityTheme = theme;
        render();
      },
      onSelectLocation: handleLocationSelect
    });
  }
  if (state.mode === 'journey') renderJourneyPanel();
  if (dossierPanelEl) dossierPanelEl.scrollTop = 0;
}

render();
