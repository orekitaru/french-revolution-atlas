import './styles/atlas.css';
import {
  EVIDENCE_LEVELS,
  MOMENTS_1789,
  LOCATIONS,
  FIGURES,
  JOURNEYS,
  CITY_CONTEXT_1789
} from './data/paris1789.js';
import { createAtlasMap } from './map/atlasMap.js';
import { mountBastille3D } from './components/bastille3d.js';

const state = {
  mode: 'explore', // 'explore' | 'city' | 'journey'
  momentIndex: 0,
  selectedLocationId: null,
  selectedFigureId: null,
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
const bastilleDialog = document.getElementById('bastille-3d-dialog');
const bastilleStage = document.getElementById('bastille-3d-stage');
const bastilleInfoEl = document.getElementById('bastille-3d-info');
const toggle3dRotateBtn = document.getElementById('toggle-3d-rotate');
const reset3dViewBtn = document.getElementById('reset-3d-view');

let bastilleViewer = null;
let autoRotate3D = true;

function attachLightDismissFallback(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
  const outside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = outside(e);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && outside(e)) dialog.close();
  });
}

attachLightDismissFallback(sourcesDialog);
attachLightDismissFallback(bastilleDialog);

openSourcesBtn.addEventListener('click', () => {
  sourcesDialog.showModal();
});

function renderHotspotInfo(hs) {
  if (!bastilleInfoEl || !hs) return;
  bastilleInfoEl.innerHTML = `
    <span class="dossier-kicker">Hotspot ${hs.num} of 5</span>
    <h2>${hs.title}</h2>
    <p>${hs.detail}</p>
    <hr class="divider">
    <p><strong>Tip:</strong> Click any numbered pin on the fortress to fly the camera directly to that site.</p>
  `;
}

function openBastille3D() {
  pausePlayback();
  bastilleDialog.showModal();
  if (bastilleViewer) bastilleViewer.dispose();
  bastilleViewer = mountBastille3D(bastilleStage, renderHotspotInfo);
  autoRotate3D = true;
  toggle3dRotateBtn.setAttribute('aria-pressed', 'true');
  bastilleViewer.setAutoRotate(true);
}

bastilleDialog.addEventListener('close', () => {
  if (bastilleViewer) {
    bastilleViewer.dispose();
    bastilleViewer = null;
  }
});

toggle3dRotateBtn.addEventListener('click', () => {
  autoRotate3D = !autoRotate3D;
  toggle3dRotateBtn.setAttribute('aria-pressed', String(autoRotate3D));
  if (bastilleViewer) bastilleViewer.setAutoRotate(autoRotate3D);
});

reset3dViewBtn.addEventListener('click', () => {
  if (bastilleViewer) bastilleViewer.resetView();
});

function renderEvidenceBadge(levelKey, customLabel = null) {
  const info = EVIDENCE_LEVELS[levelKey] || EVIDENCE_LEVELS.documented;
  return `<span class="badge ${info.badgeClass}" title="${info.description}">${info.symbol} ${customLabel || info.label}</span>`;
}

function renderSourcesList(sources) {
  if (!sources || sources.length === 0) return '';
  return `
    <ul class="sources-list">
      ${sources.map((s) => `<li><strong>[${s.type}]</strong> <cite>${s.title}</cite> — ${s.detail}</li>`).join('')}
    </ul>
  `;
}

function renderArchivalPlate(image, alt) {
  if (!image?.url) return '';
  return `
    <figure class="archival-plate">
      <img src="${image.url}" alt="${alt}" loading="lazy" onerror="this.closest('.archival-plate').classList.add('is-fallback')">
      <figcaption>${image.caption}</figcaption>
    </figure>
  `;
}

function createEntityPill({ label, imageUrl, alt, onClick }) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'entity-pill';
  if (imageUrl) {
    const img = document.createElement('img');
    img.className = 'pill-thumb';
    img.src = imageUrl;
    img.alt = alt || '';
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      img.style.display = 'none';
    });
    btn.appendChild(img);
  }
  const span = document.createElement('span');
  span.textContent = label;
  btn.appendChild(span);
  btn.addEventListener('click', onClick);
  return btn;
}

function createPortraitGrid(figureIds, roleOverrides = null) {
  const grid = document.createElement('div');
  grid.className = 'portrait-grid';

  figureIds.forEach((id) => {
    const fig = figById.get(id);
    if (!fig) return;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'portrait-card';
    const note = roleOverrides?.[id] || '';
    card.innerHTML = `
      <img class="portrait-card-img" src="${fig.image?.url || ''}" alt="Portrait of ${fig.name}" loading="lazy" onerror="this.style.display='none'">
      <div class="portrait-card-body">
        <span class="portrait-card-name">${fig.name}</span>
        <span class="portrait-card-role">${fig.role}</span>
        ${note ? `<span class="portrait-card-note">${note}</span>` : ''}
      </div>
    `;
    card.addEventListener('click', () => {
      pausePlayback();
      state.selectedFigureId = fig.id;
      setMode('explore');
    });
    grid.appendChild(card);
  });
  return grid;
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
    if (loc) atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.5 : 13.6);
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

function getJourneyRouteSegments(journey, upToIndex, partialNextCoords = null) {
  const segments = [];
  for (let i = 0; i < upToIndex; i++) {
    const from = locById.get(journey.stops[i].locationId)?.coords;
    const to = locById.get(journey.stops[i + 1].locationId)?.coords;
    if (from && to) {
      segments.push({
        coords: [from, to],
        certaintyLevel: journey.stops[i + 1].routeCertaintyLevel || 'estimate'
      });
    }
  }
  if (partialNextCoords && upToIndex < journey.stops.length - 1) {
    const from = locById.get(journey.stops[upToIndex].locationId)?.coords;
    if (from) {
      segments.push({
        coords: [from, partialNextCoords],
        certaintyLevel: journey.stops[upToIndex + 1].routeCertaintyLevel || 'estimate'
      });
    }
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

    const from = locById.get(journey.stops[state.journeyStopIndex].locationId)?.coords;
    const to = locById.get(journey.stops[state.journeyStopIndex + 1].locationId)?.coords;
    if (from && to) {
      const current = [
        from[0] + (to[0] - from[0]) * eased,
        from[1] + (to[1] - from[1]) * eased
      ];
      atlasMap.setTravelerPosition(current);
      atlasMap.setJourneySegments(getJourneyRouteSegments(journey, state.journeyStopIndex, current));
      if (state.cameraFollow) {
        const nextIsVersailles = journey.stops[state.journeyStopIndex + 1].locationId === 'versailles';
        atlasMap.easeToPoint(current, nextIsVersailles ? 11.6 : 13.4);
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
  if (loc) atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.4 : 13.5);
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
  atlasMap.updateTemporalContext(idx);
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
    if (loc) atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.4 : 13.5);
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

function renderExplorePanel() {
  const container = panels.explore;

  if (state.selectedFigureId) {
    const fig = figById.get(state.selectedFigureId);
    container.innerHTML = `
      <button type="button" class="atlas-btn atlas-btn-outline" id="back-to-moment">← Back to ${MOMENTS_1789[state.momentIndex].label} 1789</button>
      <hr class="divider">
      ${renderArchivalPlate(fig.image, `Historical portrait of ${fig.name}`)}
      <p class="dossier-kicker">Historical Figure · ${fig.dates}</p>
      <h2 class="dossier-title">${fig.name}</h2>
      <p class="dossier-subtitle">${fig.role} · ${fig.faction1789}</p>
      <div class="badge-row">
        ${renderEvidenceBadge(fig.certaintyLevel)}
      </div>
      ${fig.certaintyNote ? `<p class="certainty-note">${fig.certaintyNote}</p>` : ''}
      <p class="dossier-body">${fig.bio}</p>
      <div class="scene-callout">${fig.turningPoint1789}</div>
      <details class="archival-details" open>
        <summary>Ideas, Writings &amp; Alliances (1789)</summary>
        <p><strong>Ideas:</strong> ${fig.ideas}</p>
        <p><strong>Key Writings:</strong> ${fig.writings}</p>
        <p><strong>Relationships:</strong> ${fig.relationships}</p>
      </details>
      <p class="section-label" style="margin-top:0.85rem;">Documented Locations</p>
      <div class="pill-list" id="fig-locations"></div>
      <details class="archival-details">
        <summary>Primary &amp; Historical Sources</summary>
        ${renderSourcesList(fig.sources)}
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
      locList.appendChild(
        createEntityPill({
          label: loc.name,
          imageUrl: loc.image?.url,
          onClick: () => {
            state.selectedFigureId = null;
            state.selectedLocationId = loc.id;
            atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.4 : 13.6);
            render();
          }
        })
      );
    });
    return;
  }

  if (state.selectedLocationId) {
    const loc = locById.get(state.selectedLocationId);
    container.innerHTML = `
      <button type="button" class="atlas-btn atlas-btn-outline" id="back-to-moment">← Back to ${MOMENTS_1789[state.momentIndex].label} 1789</button>
      <hr class="divider">
      ${renderArchivalPlate(loc.image, `18th-century view of ${loc.name}`)}
      <p class="dossier-kicker">${loc.category}</p>
      <h2 class="dossier-title">${loc.name}</h2>
      <p class="dossier-subtitle">${loc.district}</p>
      <div class="badge-row">
        ${renderEvidenceBadge(loc.certaintyLevel)}
        ${loc.has3D ? `<button type="button" class="atlas-btn atlas-btn-primary" id="open-3d-btn">Inspect 3D Bastille Fortress</button>` : ''}
      </div>
      ${loc.certaintyNote ? `<p class="certainty-note">${loc.certaintyNote}</p>` : ''}
      <div class="scene-callout">${loc.atmosphere}</div>
      <p class="dossier-body">${loc.significance}</p>
      <p class="section-label">Events in 1789</p>
      <ul class="dossier-body">
        ${loc.events1789.map((ev) => `<li>${ev}</li>`).join('')}
      </ul>
      <details class="archival-details">
        <summary>Deep Context &amp; Archival Sources</summary>
        <p>${loc.deepContext}</p>
        ${renderSourcesList(loc.sources)}
      </details>
      <p class="section-label" style="margin-top:0.9rem;">People Documented Here (${loc.figureIds.length})</p>
      <div id="loc-figures-slot"></div>
    `;
    container.querySelector('#back-to-moment').addEventListener('click', () => {
      state.selectedLocationId = null;
      render();
    });
    const open3dBtn = container.querySelector('#open-3d-btn');
    if (open3dBtn) open3dBtn.addEventListener('click', openBastille3D);

    const figSlot = container.querySelector('#loc-figures-slot');
    if (loc.figureIds.length === 0) {
      figSlot.innerHTML = '<span class="dossier-subtitle">Collective crowd action (unnamed citizens)</span>';
    } else {
      figSlot.appendChild(createPortraitGrid(loc.figureIds, loc.figureRoles));
    }
    return;
  }

  const moment = MOMENTS_1789[state.momentIndex];
  container.innerHTML = `
    <p class="dossier-kicker">${moment.label}, 1789 · Turning Point</p>
    <h2 class="dossier-title">${moment.title}</h2>
    <p class="dossier-subtitle">Political climate: ${moment.climate}</p>
    <div class="badge-row">
      ${renderEvidenceBadge(moment.certaintyLevel)}
    </div>
    ${moment.certaintyNote ? `<p class="certainty-note">${moment.certaintyNote}</p>` : ''}
    <div class="scene-callout">${moment.scene}</div>
    <p class="dossier-body">${moment.summary}</p>
    <details class="archival-details">
      <summary>Competing Perspectives &amp; Tensions</summary>
      <ul class="perspectives-list">
        ${moment.competingViews.map((v) => `<li><strong>${v.actor}</strong>${v.stance}</li>`).join('')}
      </ul>
    </details>
    <details class="archival-details">
      <summary>Deep Context &amp; Primary Sources</summary>
      <p>${moment.deepContext}</p>
      ${renderSourcesList(moment.sources)}
    </details>
    <p class="section-label" style="margin-top:0.9rem;">Active Locations</p>
    <div class="pill-list" id="moment-locations"></div>
    <p class="section-label">Key Figures Present (${moment.activeFigureIds.length})</p>
    <div id="moment-figures-slot"></div>
  `;

  const locList = container.querySelector('#moment-locations');
  moment.activeLocationIds.forEach((id) => {
    const loc = locById.get(id);
    if (!loc) return;
    locList.appendChild(
      createEntityPill({
        label: loc.name,
        imageUrl: loc.image?.url,
        onClick: () => {
          state.selectedLocationId = loc.id;
          atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.4 : 13.6);
          render();
        }
      })
    );
  });

  container.querySelector('#moment-figures-slot').appendChild(createPortraitGrid(moment.activeFigureIds));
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
    list.appendChild(
      createEntityPill({
        label: loc.name,
        imageUrl: loc.image?.url,
        onClick: () => {
          state.selectedLocationId = loc.id;
          setMode('explore');
          atlasMap.focusLocation(loc.coords, loc.id === 'versailles' ? 11.4 : 13.6);
        }
      })
    );
  });
}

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

  // Journey selector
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
      if (firstLoc) atlasMap.focusLocation(firstLoc.coords, 13.4);
      render();
    });
    selector.appendChild(btn);
  });

  // Play / Pause & Speed & Stop dots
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
    if (target) atlasMap.focusLocation(target.coords, target.id === 'versailles' ? 11.4 : 13.5);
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
      if (target) atlasMap.focusLocation(target.coords, target.id === 'versailles' ? 11.4 : 13.5);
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
    if (loc.has3D) {
      const btn3d = document.createElement('button');
      btn3d.type = 'button';
      btn3d.className = 'atlas-btn atlas-btn-primary';
      btn3d.textContent = '3D Bastille Model';
      btn3d.addEventListener('click', openBastille3D);
      actions.appendChild(btn3d);
    }
  }

  container.querySelector('#stop-figures-slot').appendChild(
    createPortraitGrid(stop.figureIds, loc?.figureRoles)
  );

  container.querySelector('#journey-prev').addEventListener('click', () => {
    if (state.journeyStopIndex > 0) {
      pausePlayback();
      state.journeyStopIndex -= 1;
      const target = locById.get(journey.stops[state.journeyStopIndex].locationId);
      if (target) atlasMap.focusLocation(target.coords, target.id === 'versailles' ? 11.4 : 13.5);
      render();
    }
  });

  container.querySelector('#journey-next').addEventListener('click', () => {
    if (state.journeyStopIndex < journey.stops.length - 1) {
      pausePlayback();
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
  if (dossierPanelEl) dossierPanelEl.scrollTop = 0;
}

render();
