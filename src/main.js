import './styles/atlas.css';
import {
  MOMENTS_1789,
  LOCATIONS,
  FIGURES,
  JOURNEYS,
  CITY_CONTEXT_1789
} from './data/paris1789.js';
import { createAtlasMap } from './map/atlasMap.js';

const state = {
  mode: 'explore', // 'explore' | 'city' | 'journey'
  momentIndex: 0,
  selectedLocationId: null,
  selectedFigureId: null,
  journeyId: JOURNEYS[0].id,
  journeyStopIndex: 0,
  cassiniVisible: false
};

const locById = new Map(LOCATIONS.map((l) => [l.id, l]));
const figById = new Map(FIGURES.map((f) => [f.id, f]));
const journeyById = new Map(JOURNEYS.map((j) => [j.id, j]));

// DOM references
const tabButtons = [...document.querySelectorAll('.mode-tab')];
const panels = {
  explore: document.getElementById('panel-explore'),
  city: document.getElementById('panel-city'),
  journey: document.getElementById('panel-journey')
};
const slider = document.getElementById('moment-slider');
const timelineDateEl = document.getElementById('timeline-date');
const timelineClimateEl = document.getElementById('timeline-climate');
const ticksEl = document.getElementById('timeline-ticks');
const cassiniBtn = document.getElementById('toggle-cassini');
const sourcesDialog = document.getElementById('sources-dialog');
const openSourcesBtn = document.getElementById('open-sources-modal');

// Light-dismiss fallback for browsers without <dialog closedby="any">
if (sourcesDialog && !('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  sourcesDialog.addEventListener('pointerdown', (e) => {
    pressedOutside = outside(e, sourcesDialog);
  });
  sourcesDialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && outside(e, sourcesDialog)) sourcesDialog.close();
  });
}

openSourcesBtn.addEventListener('click', () => {
  sourcesDialog.showModal();
});

// Initialize Map
const atlasMap = createAtlasMap({
  containerId: 'map',
  locations: LOCATIONS,
  onSelectLocation: (locId) => {
    state.selectedLocationId = locId;
    state.selectedFigureId = null;
    if (state.mode === 'journey') {
      // Allow "Pause & Inspect": switch to explore dossier while preserving journey state
      setMode('explore');
    } else {
      render();
    }
    const loc = locById.get(locId);
    if (loc) atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.5 : 13.6);
  }
});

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
  state.momentIndex = idx;
  state.selectedLocationId = null;
  state.selectedFigureId = null;
  const moment = MOMENTS_1789[idx];
  const focusLoc = locById.get(moment.focusLocationId);
  if (focusLoc) {
    atlasMap.focusLocation(focusLoc.coords, focusLoc.id === 'versailles' ? 11.4 : 13.0);
  }
  render();
}

function setMode(mode) {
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
    if (loc) atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.4 : 13.5);
  } else {
    atlasMap.setJourneyRoute([]);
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

function renderExplorePanel() {
  const container = panels.explore;

  if (state.selectedFigureId) {
    const fig = figById.get(state.selectedFigureId);
    container.innerHTML = `
      <button type="button" class="atlas-btn atlas-btn-outline" id="back-to-moment">← Back to ${MOMENTS_1789[state.momentIndex].label} 1789</button>
      <hr class="divider">
      <p class="dossier-kicker">Historical Figure · ${fig.dates}</p>
      <h2 class="dossier-title">${fig.name}</h2>
      <p class="dossier-subtitle">${fig.role} · ${fig.faction1789}</p>
      <div class="badge-row">
        <span class="badge badge-fact">${fig.certainty}</span>
      </div>
      <p class="dossier-body">${fig.bio}</p>
      <p class="section-label">Key Ideas (1789)</p>
      <p class="dossier-body">${fig.ideas}</p>
      <p class="section-label">Key Writings</p>
      <p class="dossier-body">${fig.writings}</p>
      <p class="section-label">Documented Locations</p>
      <div class="pill-list" id="fig-locations"></div>
      <details class="archival-details">
        <summary>Primary Source &amp; Reference</summary>
        <p>${fig.source}</p>
      </details>
    `;
    container.querySelector('#back-to-moment').addEventListener('click', () => {
      state.selectedFigureId = null;
      render();
    });
    const locList = container.querySelector('#fig-locations');
    fig.keyLocationIds.forEach((id) => {
      const loc = locById.get(id);
      if (!loc) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'entity-pill';
      b.textContent = loc.name;
      b.addEventListener('click', () => {
        state.selectedFigureId = null;
        state.selectedLocationId = loc.id;
        atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.4 : 13.6);
        render();
      });
      locList.appendChild(b);
    });
    return;
  }

  if (state.selectedLocationId) {
    const loc = locById.get(state.selectedLocationId);
    container.innerHTML = `
      <button type="button" class="atlas-btn atlas-btn-outline" id="back-to-moment">← Back to ${MOMENTS_1789[state.momentIndex].label} 1789</button>
      <hr class="divider">
      <p class="dossier-kicker">${loc.category}</p>
      <h2 class="dossier-title">${loc.name}</h2>
      <p class="dossier-subtitle">${loc.district}</p>
      <div class="badge-row">
        <span class="badge badge-fact">${loc.certainty}</span>
      </div>
      <p class="dossier-body">${loc.significance}</p>
      <p class="section-label">Events in 1789</p>
      <ul class="dossier-body">
        ${loc.events1789.map((ev) => `<li>${ev}</li>`).join('')}
      </ul>
      <p class="section-label">Associated Figures</p>
      <div class="pill-list" id="loc-figures"></div>
      <details class="archival-details">
        <summary>Archival Source</summary>
        <p>${loc.source}</p>
      </details>
    `;
    container.querySelector('#back-to-moment').addEventListener('click', () => {
      state.selectedLocationId = null;
      render();
    });
    const figList = container.querySelector('#loc-figures');
    if (loc.figureIds.length === 0) {
      figList.innerHTML = '<span class="dossier-subtitle">Collective crowd action (unnamed citizens)</span>';
    } else {
      loc.figureIds.forEach((id) => {
        const fig = figById.get(id);
        if (!fig) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'entity-pill';
        b.textContent = fig.name;
        b.addEventListener('click', () => {
          state.selectedFigureId = fig.id;
          render();
        });
        figList.appendChild(b);
      });
    }
    return;
  }

  const moment = MOMENTS_1789[state.momentIndex];
  container.innerHTML = `
    <p class="dossier-kicker">${moment.label}, 1789 · Turning Point</p>
    <h2 class="dossier-title">${moment.title}</h2>
    <p class="dossier-subtitle">Political climate: ${moment.climate}</p>
    <div class="badge-row">
      <span class="badge badge-fact">${moment.certainty}</span>
    </div>
    <p class="dossier-body">${moment.summary}</p>
    <p class="section-label">Active Locations (Click to Inspect)</p>
    <div class="pill-list" id="moment-locations"></div>
    <p class="section-label">Key Figures in This Moment</p>
    <div class="pill-list" id="moment-figures"></div>
    <details class="archival-details">
      <summary>Primary Source</summary>
      <p>${moment.source}</p>
    </details>
  `;

  const locList = container.querySelector('#moment-locations');
  moment.activeLocationIds.forEach((id) => {
    const loc = locById.get(id);
    if (!loc) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'entity-pill';
    b.textContent = loc.name;
    b.addEventListener('click', () => {
      state.selectedLocationId = loc.id;
      atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.4 : 13.6);
      render();
    });
    locList.appendChild(b);
  });

  const figList = container.querySelector('#moment-figures');
  moment.activeFigureIds.forEach((id) => {
    const fig = figById.get(id);
    if (!fig) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'entity-pill';
    b.textContent = fig.name;
    b.addEventListener('click', () => {
      state.selectedFigureId = fig.id;
      render();
    });
    figList.appendChild(b);
  });
}

function renderCityPanel() {
  const container = panels.city;
  container.innerHTML = `
    <p class="dossier-kicker">City Environment · 1789</p>
    <h2 class="dossier-title">${CITY_CONTEXT_1789.title}</h2>
    <p class="dossier-body">${CITY_CONTEXT_1789.summary}</p>
    <div class="city-grid">
      ${CITY_CONTEXT_1789.pillars
        .map(
          (p) => `
          <div class="city-card">
            <h3>${p.label}</h3>
            <p>${p.detail}</p>
          </div>
        `
        )
        .join('')}
    </div>
    <p class="section-label">All 1789 Landmarks</p>
    <div class="pill-list" id="city-landmarks"></div>
  `;

  const list = container.querySelector('#city-landmarks');
  LOCATIONS.forEach((loc) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'entity-pill';
    b.textContent = loc.name;
    b.addEventListener('click', () => {
      state.selectedLocationId = loc.id;
      setMode('explore');
      atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.4 : 13.6);
    });
    list.appendChild(b);
  });
}

function renderJourneyPanel() {
  const container = panels.journey;
  const journey = journeyById.get(state.journeyId);
  const stop = journey.stops[state.journeyStopIndex];
  const loc = locById.get(stop.locationId);

  // Draw route up to current stop
  const routeCoords = journey.stops
    .slice(0, state.journeyStopIndex + 1)
    .map((s) => locById.get(s.locationId)?.coords)
    .filter(Boolean);
  atlasMap.setJourneyRoute(routeCoords);

  container.innerHTML = `
    <p class="dossier-kicker">Autonomous Historical Storytelling</p>
    <div class="journey-selector" id="journey-selector"></div>
    <hr class="divider">
    <p class="dossier-kicker">Stop ${stop.step} of ${journey.stops.length} · ${stop.date}</p>
    <h2 class="dossier-title">${stop.headline}</h2>
    <p class="dossier-subtitle">Location: <strong>${loc ? loc.name : ''}</strong></p>
    <div class="badge-row">
      <span class="badge badge-fact">${stop.certainty}</span>
      <span class="badge badge-estimate">${stop.routeCertainty}</span>
    </div>
    <p class="dossier-body">${stop.narrative}</p>
    <p class="section-label">Why It Mattered</p>
    <p class="dossier-body">${stop.whyItMattered}</p>
    <figure class="source-figure">
      <blockquote>${stop.quote}</blockquote>
      <figcaption>Source: <cite>${stop.source}</cite></figcaption>
    </figure>
    <div class="pill-list" id="stop-actions"></div>
    <div class="journey-controls">
      <button type="button" class="atlas-btn atlas-btn-outline" id="journey-prev" ${state.journeyStopIndex === 0 ? 'disabled' : ''}>← Previous</button>
      <span class="journey-progress">${state.journeyStopIndex + 1} / ${journey.stops.length}</span>
      <button type="button" class="atlas-btn atlas-btn-primary" id="journey-next" ${state.journeyStopIndex === journey.stops.length - 1 ? 'disabled' : ''}>Next Stop →</button>
    </div>
  `;

  const selector = container.querySelector('#journey-selector');
  JOURNEYS.forEach((j) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'journey-option';
    btn.setAttribute('aria-pressed', String(j.id === state.journeyId));
    btn.innerHTML = `<strong>${j.title}</strong><span>${j.durationLabel}</span>`;
    btn.addEventListener('click', () => {
      state.journeyId = j.id;
      state.journeyStopIndex = 0;
      const firstLoc = locById.get(j.stops[0].locationId);
      if (firstLoc) atlasMap.focusLocation(firstLoc.coords, 13.4);
      render();
    });
    selector.appendChild(btn);
  });

  const actions = container.querySelector('#stop-actions');
  if (loc) {
    const inspectBtn = document.createElement('button');
    inspectBtn.type = 'button';
    inspectBtn.className = 'entity-pill';
    inspectBtn.textContent = `Pause & Inspect ${loc.name}`;
    inspectBtn.addEventListener('click', () => {
      state.selectedLocationId = loc.id;
      setMode('explore');
    });
    actions.appendChild(inspectBtn);
  }
  stop.figureIds.forEach((fid) => {
    const fig = figById.get(fid);
    if (!fig) return;
    const fBtn = document.createElement('button');
    fBtn.type = 'button';
    fBtn.className = 'entity-pill';
    fBtn.textContent = `Inspect ${fig.name}`;
    fBtn.addEventListener('click', () => {
      state.selectedFigureId = fig.id;
      setMode('explore');
    });
    actions.appendChild(fBtn);
  });

  container.querySelector('#journey-prev').addEventListener('click', () => {
    if (state.journeyStopIndex > 0) {
      state.journeyStopIndex -= 1;
      const target = locById.get(journey.stops[state.journeyStopIndex].locationId);
      if (target) atlasMap.focusLocation(target.coords, target.id === 'versailles' ? 11.4 : 13.5);
      render();
    }
  });

  container.querySelector('#journey-next').addEventListener('click', () => {
    if (state.journeyStopIndex < journey.stops.length - 1) {
      state.journeyStopIndex += 1;
      const target = locById.get(journey.stops[state.journeyStopIndex].locationId);
      if (target) atlasMap.focusLocation(target.coords, target.id === 'versailles' ? 11.4 : 13.5);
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

  if (state.mode === 'explore') renderExplorePanel();
  if (state.mode === 'city') renderCityPanel();
  if (state.mode === 'journey') renderJourneyPanel();
}

render();
