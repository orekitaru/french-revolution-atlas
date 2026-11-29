import './styles/atlas.css';
import {
  MOMENTS_1789,
  LOCATIONS,
  FIGURES,
  JOURNEYS,
  CITY_CONTEXT_1789,
  ACTS,
  atlasStore
} from './data/atlasStore.js';
import { createAtlasMap } from './map/atlasMap.js';
import { attachLightDismissFallback } from './ui/components.js';
import { initSearchBar } from './ui/searchBar.js';
import { createModal3DController } from './ui/modal3d.js';
import { renderExploreView } from './ui/exploreView.js';
import { renderCityView } from './ui/cityView.js';
import { renderIdeasView } from './ui/ideasView.js';
import { renderJourneyView } from './ui/journeyView.js';
import { createTimelineController } from './ui/timelineController.js';
import { applyLanguage, getLang, getLocalizedAtlasData, t } from './data/i18n.js';
import {
  createPlaybackEngine,
  getJourneyRouteSegments
} from './journey/playbackEngine.js';

const state = {
  mode: 'explore', // 'explore' | 'city' | 'ideas' | 'journey'
  momentIndex: 0,
  yearFilter: 'all', // 'all' | '1789' | '1790' | '1791' | '1792'
  viewScale: 'paris', // 'paris' | 'national'
  selectedLocationId: null,
  selectedFigureId: null,
  selectedInstitutionId: null,
  selectedActYear: null,
  selectedIdeaId: atlasStore.ideas[0]?.id || null,
  cityTheme: 'all', // 'all' | 'press' | 'markets' | 'power'
  journeyId: JOURNEYS[0].id,
  journeyStopIndex: 0,
  cassiniVisible: false,
  quartiersVisible: false,
  isPlaying: false,
  playbackSpeed: 1,
  cameraFollow: true
};

const BASE_STORE = {
  MOMENTS_1789,
  LOCATIONS,
  FIGURES,
  INSTITUTIONS: atlasStore.institutions,
  IDEAS: atlasStore.ideas,
  JOURNEYS,
  CITY_CONTEXT_1789,
  ACTS,
  locById: new Map(LOCATIONS.map((l) => [l.id, l])),
  figById: new Map(FIGURES.map((f) => [f.id, f])),
  eventById: new Map(MOMENTS_1789.map((e) => [e.id, e])),
  journeyById: new Map(JOURNEYS.map((j) => [j.id, j])),
  instById: new Map(atlasStore.institutions.map((i) => [i.id, i])),
  ideaById: new Map(atlasStore.ideas.map((i) => [i.id, i]))
};
const locById = BASE_STORE.locById;
const figById = BASE_STORE.figById;
const eventById = BASE_STORE.eventById;
const journeyById = BASE_STORE.journeyById;

function getLocationZoom(loc, defaultZoom = 13.5) {
  return loc?.zoomHint || defaultZoom;
}

// DOM references
const tabButtons = [...document.querySelectorAll('.mode-tab')];
const panels = {
  explore: document.getElementById('panel-explore'),
  city: document.getElementById('panel-city'),
  ideas: document.getElementById('panel-ideas'),
  journey: document.getElementById('panel-journey')
};
const dossierPanelEl = document.querySelector('.dossier-panel');
const slider = document.getElementById('moment-slider');
const timelineDateEl = document.getElementById('timeline-date');
const timelineClimateEl = document.getElementById('timeline-climate');
const ticksEl = document.getElementById('timeline-ticks');
const cassiniBtn = document.getElementById('toggle-cassini');
const quartiersBtn = document.getElementById('toggle-quartiers');
const scaleBtn = document.getElementById('toggle-scale');
const yearPills = [...document.querySelectorAll('.year-pill')];
const yearWatermarkEl = document.getElementById('map-year-watermark');
const actSubtitleEl = document.getElementById('map-act-subtitle');
const atlasShellEl = document.querySelector('.atlas-shell');
const cinemaDateEl = document.getElementById('cinema-caption-date');
const cinemaTitleEl = document.getElementById('cinema-caption-title');
const cinemaHookEl = document.getElementById('cinema-caption-hook');
const toggleFolioBtn = document.getElementById('toggle-folio');
const atlasMainEl = document.querySelector('.atlas-main');

function setFolioOpen(isOpen) {
  if (!atlasMainEl || !toggleFolioBtn) return;
  atlasMainEl.classList.toggle('is-folio-collapsed', !isOpen);
  toggleFolioBtn.setAttribute('aria-expanded', String(isOpen));
  toggleFolioBtn.textContent = isOpen ? t('hideFolio') : t('openDossier');
  setTimeout(() => atlasMap.map.resize(), 260);
}
const sourcesDialog = document.getElementById('sources-dialog');
const openSourcesBtn = document.getElementById('open-sources-modal');
const landingOverlay = document.getElementById('landing-overlay');
const openIntroBtn = document.getElementById('open-intro-btn');

// Landing overlay lifecycle (dismissible in 1 click, remembered per session)
let lastFocusBeforeLanding = null;
let wasFolioOpenBeforeGuide = false;

function dismissLanding(targetMode = null) {
  if (landingOverlay) landingOverlay.hidden = true;
  try {
    sessionStorage.setItem('atlas_intro_seen', '1');
  } catch {
    // Ignore storage errors
  }
  if (targetMode) setMode(targetMode);
  if (lastFocusBeforeLanding && typeof lastFocusBeforeLanding.focus === 'function') {
    lastFocusBeforeLanding.focus();
    lastFocusBeforeLanding = null;
  }
}

try {
  if (sessionStorage.getItem('atlas_intro_seen') === '1' && landingOverlay) {
    landingOverlay.hidden = true;
  }
} catch {
  // Keep default visibility
}

document.getElementById('landing-enter-explore')?.addEventListener('click', () => {
  dismissLanding('explore');
  setFolioOpen(wasFolioOpenBeforeGuide);
  wasFolioOpenBeforeGuide = false;
});
document.getElementById('landing-enter-journey')?.addEventListener('click', () => {
  wasFolioOpenBeforeGuide = false;
  dismissLanding('journey');
  setFolioOpen(true);
});
document.getElementById('landing-enter-city')?.addEventListener('click', () => {
  wasFolioOpenBeforeGuide = false;
  dismissLanding('city');
  setFolioOpen(true);
});
document.querySelectorAll('.scroll-chapter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    wasFolioOpenBeforeGuide = false;
    const yr = btn.dataset.jumpYear;
    dismissLanding('explore');
    const pill = document.querySelector(`.year-pill[data-year="${yr}"]`);
    if (pill) pill.click();
    handleSelectAct(yr);
    setFolioOpen(true);
  });
});

toggleFolioBtn?.addEventListener('click', () => {
  const isCollapsed = atlasMainEl?.classList.contains('is-folio-collapsed');
  setFolioOpen(Boolean(isCollapsed));
});

document.getElementById('cinema-open-dossier')?.addEventListener('click', () => {
  setFolioOpen(true);
});
document.getElementById('cinema-prev')?.addEventListener('click', () => {
  document.getElementById('timeline-prev')?.click();
});
document.getElementById('cinema-next')?.addEventListener('click', () => {
  document.getElementById('timeline-next')?.click();
});

document.getElementById('timeline-prev')?.addEventListener('click', () => {
  const filtered = timeline.getFilteredMoments();
  const currentId = MOMENTS_1789[state.momentIndex]?.id;
  const idx = filtered.findIndex((m) => m.id === currentId);
  if (idx > 0) {
    const prevGlobal = MOMENTS_1789.findIndex((m) => m.id === filtered[idx - 1].id);
    if (prevGlobal >= 0) setMoment(prevGlobal);
  }
});
document.getElementById('timeline-next')?.addEventListener('click', () => {
  const filtered = timeline.getFilteredMoments();
  const currentId = MOMENTS_1789[state.momentIndex]?.id;
  const idx = filtered.findIndex((m) => m.id === currentId);
  if (idx >= 0 && idx < filtered.length - 1) {
    const nextGlobal = MOMENTS_1789.findIndex((m) => m.id === filtered[idx + 1].id);
    if (nextGlobal >= 0) setMoment(nextGlobal);
  }
});
openIntroBtn?.addEventListener('click', () => {
  if (!landingOverlay) return;
  lastFocusBeforeLanding = document.activeElement;
  wasFolioOpenBeforeGuide = !atlasMainEl?.classList.contains('is-folio-collapsed');
  landingOverlay.hidden = false;
  document.getElementById('landing-enter-explore')?.focus();
});
document.addEventListener('keydown', (e) => {
  if (!landingOverlay || landingOverlay.hidden) return;
  if (e.key === 'Escape') {
    dismissLanding();
    return;
  }
  if (e.key === 'Tab') {
    const focusables = [...landingOverlay.querySelectorAll('button:not([disabled])')];
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

attachLightDismissFallback(sourcesDialog);
openSourcesBtn.addEventListener('click', () => sourcesDialog.showModal());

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
  getData: () => {
    const d = getLocalizedAtlasData(BASE_STORE);
    return {
      figures: d.FIGURES,
      locations: d.LOCATIONS,
      moments: d.MOMENTS_1789,
      ideas: d.IDEAS,
      institutions: d.INSTITUTIONS,
      journeys: d.JOURNEYS
    };
  },
  onSelectFigure: (figId) => {
    pausePlayback();
    state.selectedFigureId = figId;
    state.selectedLocationId = null;
    setFolioOpen(true);
    setMode('explore');
  },
  onSelectLocation: (loc) => {
    pausePlayback();
    state.selectedLocationId = loc.id;
    state.selectedFigureId = null;
    setFolioOpen(true);
    setMode('explore');
    atlasMap.focusLocation(loc.coords, getLocationZoom(loc, 13.6));
  },
  onSelectMoment: (idx) => {
    setFolioOpen(true);
    setMode('explore');
    setMoment(idx);
  },
  onSelectIdea: (ideaId) => {
    state.selectedIdeaId = ideaId;
    setFolioOpen(true);
    setMode('ideas');
  },
  onSelectJourney: (journeyId) => {
    state.journeyId = journeyId;
    state.journeyStopIndex = 0;
    setFolioOpen(true);
    setMode('journey');
  }
});

const atlasMap = createAtlasMap({
  containerId: 'map',
  locations: LOCATIONS,
  onSelectLocation: (locId) => {
    pausePlayback();
    state.selectedLocationId = locId;
    state.selectedFigureId = null;
    setFolioOpen(true);
    if (state.mode !== 'explore') {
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

function updateProgressBar(legProgress = 0, remainingSec = null) {
  const fill = document.getElementById('journey-progress-fill');
  if (fill) {
    const journey = journeyById.get(state.journeyId);
    const totalLegs = Math.max(1, journey.stops.length - 1);
    const pct = ((state.journeyStopIndex + legProgress) / totalLegs) * 100;
    fill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }
  const statusEl = document.getElementById('journey-read-status');
  if (statusEl && state.isPlaying && remainingSec !== null) {
    statusEl.textContent =
      remainingSec > 0
        ? `${t('readingPause')} ~${remainingSec}${t('remainingSec')}`
        : t('movingAlongRoute');
  }
}

const playback = createPlaybackEngine({
  getJourney: () => journeyById.get(state.journeyId),
  getStopIndex: () => state.journeyStopIndex,
  setStopIndex: (idx) => {
    state.journeyStopIndex = idx;
  },
  getSpeed: () => state.playbackSpeed,
  locById,
  onProgress: ({ phase, legProgress, remainingSec, point, partialLine }) => {
    const journey = journeyById.get(state.journeyId);
    if (phase === 'traveling' && point) {
      atlasMap.setTravelerPosition(point);
      atlasMap.setJourneySegments(getJourneyRouteSegments(journey, state.journeyStopIndex, locById, partialLine));
      if (state.cameraFollow) {
        const nextLoc = locById.get(journey.stops[state.journeyStopIndex + 1].locationId);
        atlasMap.easeToPoint(point, getLocationZoom(nextLoc, 13.4));
      }
    }
    updateProgressBar(legProgress, phase === 'dwelling' ? remainingSec : 0);
  },
  onStopReached: () => {
    render();
  },
  onFinished: () => {
    state.isPlaying = false;
    render();
  },
  onPausedByUser: () => {
    state.isPlaying = false;
    if (state.mode === 'journey') render();
  }
});

function startPlayback() {
  state.isPlaying = true;
  state.cameraFollow = true;
  const journey = journeyById.get(state.journeyId);
  if (state.journeyStopIndex >= journey.stops.length - 1) {
    state.journeyStopIndex = 0;
  }
  const loc = locById.get(journey.stops[state.journeyStopIndex].locationId);
  if (loc) atlasMap.focusLocation(loc.coords, getLocationZoom(loc, 13.5));
  playback.start();
  render();
}

function pausePlayback() {
  if (!state.isPlaying) return;
  state.isPlaying = false;
  playback.pause(false);
  if (state.mode === 'journey') render();
}

if (dossierPanelEl) {
  dossierPanelEl.addEventListener(
    'wheel',
    () => {
      if (state.isPlaying && state.mode === 'journey') pausePlayback();
    },
    { passive: true }
  );
}

const timeline = createTimelineController({
  sliderEl: slider,
  dateEl: timelineDateEl,
  climateEl: timelineClimateEl,
  ticksEl,
  yearPillEls: yearPills,
  moments: MOMENTS_1789,
  getState: () => state,
  onSelectMoment: (idx) => setMoment(idx),
  onYearFilterChange: (year) => {
    state.yearFilter = year;
  }
});

function setMoment(idx) {
  pausePlayback();
  state.momentIndex = idx;
  state.selectedLocationId = null;
  state.selectedFigureId = null;
  state.selectedInstitutionId = null;
  state.selectedActYear = null;
  const moment = MOMENTS_1789[idx];
  const coordsList = moment.activeLocationIds.map((id) => locById.get(id)?.coords).filter(Boolean);
  atlasMap.fitLocations(coordsList);
  atlasMap.updateTemporalContext(moment.date);
  render();
}

function setMode(mode) {
  if (mode !== 'journey') pausePlayback();
  if (mode !== 'explore') setFolioOpen(true);
  state.mode = mode;
  for (const tab of tabButtons) {
    tab.setAttribute('aria-selected', String(tab.dataset.mode === mode));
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

tabButtons.forEach((btn) => btn.addEventListener('click', () => setMode(btn.dataset.mode)));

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

scaleBtn?.addEventListener('click', () => {
  state.viewScale = state.viewScale === 'paris' ? 'national' : 'paris';
  scaleBtn.setAttribute('aria-pressed', String(state.viewScale === 'national'));
  scaleBtn.textContent = state.viewScale === 'national' ? t('parisView') : t('franceView');
  atlasMap.setViewScale(state.viewScale);
});

document.querySelectorAll('.lang-pill').forEach((btn) => {
  btn.addEventListener('click', async () => {
    await applyLanguage(btn.dataset.lang);
    const data = getLocalizedAtlasData(BASE_STORE);
    timeline.setMoments(data.MOMENTS_1789);
    if (scaleBtn) {
      scaleBtn.textContent = state.viewScale === 'national' ? t('parisView') : t('franceView');
    }
    if (toggleFolioBtn) {
      const isOpen = !atlasMainEl?.classList.contains('is-folio-collapsed');
      toggleFolioBtn.textContent = isOpen ? t('hideFolio') : t('openDossier');
    }
    render();
  });
});

function syncUrlHash() {
  if (landingOverlay && !landingOverlay.hidden) return;
  try {
    let hash = '';
    if (state.mode === 'journey') {
      hash = `#journey=${encodeURIComponent(state.journeyId)}`;
    } else if (state.mode === 'ideas' && state.selectedIdeaId) {
      hash = `#idea=${encodeURIComponent(state.selectedIdeaId)}`;
    } else if (state.selectedActYear) {
      hash = `#act=${encodeURIComponent(state.selectedActYear)}`;
    } else if (state.selectedInstitutionId) {
      hash = `#institution=${encodeURIComponent(state.selectedInstitutionId)}`;
    } else if (state.selectedFigureId) {
      hash = `#figure=${encodeURIComponent(state.selectedFigureId)}`;
    } else if (state.selectedLocationId) {
      hash = `#location=${encodeURIComponent(state.selectedLocationId)}`;
    } else if (MOMENTS_1789[state.momentIndex]) {
      hash = `#event=${encodeURIComponent(MOMENTS_1789[state.momentIndex].id)}`;
    }
    if (hash && window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
  } catch {
    // ignore history errors
  }
}

function applyInitialHashRoute() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return false;
  const params = new URLSearchParams(raw);
  const act = params.get('act');
  const ev = params.get('event');
  const fig = params.get('figure');
  const loc = params.get('location');
  const inst = params.get('institution');
  const idea = params.get('idea');
  const journey = params.get('journey');

  if (act && ACTS.some((a) => a.year === act)) {
    dismissLanding();
    handleSelectAct(act);
    return true;
  }
  if (ev && eventById.has(ev)) {
    dismissLanding();
    handleSelectEventById(ev);
    return true;
  }
  if (fig && figById.has(fig)) {
    dismissLanding();
    handlePortraitSelect(fig);
    return true;
  }
  if (loc && locById.has(loc)) {
    dismissLanding();
    handleLocationSelect(locById.get(loc));
    return true;
  }
  if (inst && atlasStore.getInstitution(inst)) {
    dismissLanding();
    handleSelectInstitution(inst);
    return true;
  }
  if (idea && atlasStore.getIdea(idea)) {
    dismissLanding();
    state.selectedIdeaId = idea;
    setFolioOpen(true);
    setMode('ideas');
    return true;
  }
  if (journey && journeyById.has(journey)) {
    dismissLanding();
    state.journeyId = journey;
    state.journeyStopIndex = 0;
    setFolioOpen(true);
    setMode('journey');
    return true;
  }
  return false;
}

applyLanguage(getLang()).then(() => {
  const data = getLocalizedAtlasData(BASE_STORE);
  timeline.setMoments(data.MOMENTS_1789);
  if (toggleFolioBtn) {
    const isOpen = !atlasMainEl?.classList.contains('is-folio-collapsed');
    toggleFolioBtn.textContent = isOpen ? t('hideFolio') : t('openDossier');
  }
  if (!applyInitialHashRoute()) {
    render();
  }
});

function handlePortraitSelect(figId) {
  pausePlayback();
  state.selectedActYear = null;
  state.selectedInstitutionId = null;
  state.selectedLocationId = null;
  state.selectedFigureId = figId;
  setFolioOpen(true);
  setMode('explore');
}

function handleLocationSelect(loc) {
  pausePlayback();
  state.selectedActYear = null;
  state.selectedInstitutionId = null;
  state.selectedFigureId = null;
  state.selectedLocationId = loc.id;
  setFolioOpen(true);
  setMode('explore');
  atlasMap.focusLocation(loc.coords, getLocationZoom(loc, 13.6));
}

function handleSelectInstitution(instId) {
  pausePlayback();
  state.selectedActYear = null;
  state.selectedFigureId = null;
  state.selectedLocationId = null;
  state.selectedInstitutionId = instId;
  setFolioOpen(true);
  setMode('explore');
  const inst = atlasStore.getInstitution(instId);
  const hq = inst ? locById.get(inst.headquartersLocationId) : null;
  if (hq) atlasMap.focusLocation(hq.coords, getLocationZoom(hq, 13.6));
}

function handleSelectAct(year) {
  pausePlayback();
  state.selectedFigureId = null;
  state.selectedLocationId = null;
  state.selectedInstitutionId = null;
  state.selectedActYear = year;
  setFolioOpen(true);
  setMode('explore');
  const act = ACTS.find((a) => a.year === year);
  if (act?.recommendedScale && act.recommendedScale !== state.viewScale) {
    state.viewScale = act.recommendedScale;
    if (scaleBtn) {
      scaleBtn.setAttribute('aria-pressed', String(state.viewScale === 'national'));
      scaleBtn.textContent = state.viewScale === 'national' ? t('parisView') : t('franceView');
    }
    atlasMap.setViewScale(state.viewScale);
  }
}

function handleSelectEventById(eventId) {
  const idx = MOMENTS_1789.findIndex((m) => m.id === eventId);
  if (idx >= 0) {
    state.selectedActYear = null;
    state.selectedInstitutionId = null;
    state.selectedFigureId = null;
    state.selectedLocationId = null;
    setFolioOpen(true);
    setMode('explore');
    setMoment(idx);
  }
}

function render() {
  const data = getLocalizedAtlasData(BASE_STORE);
  const moment = data.MOMENTS_1789[state.momentIndex];
  timeline.sync();
  const yr = moment.year || '1789';
  const actIdx = { '1789': 1, '1790': 2, '1791': 3, '1792': 4 }[yr] || 1;
  if (yearWatermarkEl) yearWatermarkEl.textContent = yr;
  if (actSubtitleEl) actSubtitleEl.textContent = `${t(`act${actIdx}Num`)} — ${t(`act${actIdx}Title`)}`;
  if (atlasShellEl) atlasShellEl.dataset.year = yr;
  if (cinemaDateEl) cinemaDateEl.textContent = moment.label;
  if (cinemaTitleEl) cinemaTitleEl.textContent = moment.title;
  if (cinemaHookEl) cinemaHookEl.textContent = moment.summary || '';
  atlasMap.updateMarkerLabels(data.LOCATIONS);

  let activeLocationIds = moment.activeLocationIds;
  let selectedLocationId = state.selectedLocationId;
  const activeAct = data.ACTS.find((a) => a.year === (state.selectedActYear || yr));
  if (state.mode === 'journey') {
    atlasMap.setActGeography([]);
    const journey = data.journeyById.get(state.journeyId);
    const stop = journey.stops[state.journeyStopIndex];
    activeLocationIds = journey.stops.slice(0, state.journeyStopIndex + 1).map((s) => s.locationId);
    selectedLocationId = stop.locationId;
    atlasMap.setJourneySegments(getJourneyRouteSegments(journey, state.journeyStopIndex, data.locById));
    const stopLoc = data.locById.get(stop.locationId);
    if (stopLoc) atlasMap.setTravelerPosition(stopLoc.coords);
  } else if (state.mode === 'ideas') {
    atlasMap.setActGeography([]);
    const idea = data.IDEAS.find((i) => i.id === state.selectedIdeaId) || data.IDEAS[0];
    const linkedEvents = (idea.eventIds || []).map((id) => data.eventById.get(id)).filter(Boolean);
    activeLocationIds = [...new Set(linkedEvents.flatMap((ev) => ev.locationIds || []))];
  } else if (state.mode === 'city') {
    atlasMap.setActGeography([]);
    activeLocationIds =
      state.cityTheme === 'all'
        ? data.LOCATIONS.map((l) => l.id)
        : data.LOCATIONS.filter((l) => l.theme === state.cityTheme).map((l) => l.id);
  } else {
    atlasMap.setActGeography(activeAct?.axisCoords || []);
  }

  atlasMap.updateHighlights({ activeLocationIds, selectedLocationId });

  if (state.mode === 'explore') {
    renderExploreView({
      container: panels.explore,
      state,
      moments: data.MOMENTS_1789,
      acts: data.ACTS,
      locById: data.locById,
      figById: data.figById,
      eventById: data.eventById,
      instById: data.instById,
      ideaById: data.ideaById,
      hydrateSources: atlasStore.hydrateSources,
      getRelationshipsForFigure: atlasStore.getRelationshipsForFigure,
      onClearSelection: () => {
        state.selectedFigureId = null;
        state.selectedLocationId = null;
        state.selectedInstitutionId = null;
        state.selectedActYear = null;
        render();
      },
      onSelectAct: handleSelectAct,
      onSelectEvent: handleSelectEventById,
      onSelectLocation: handleLocationSelect,
      onSelectFigure: handlePortraitSelect,
      onSelectInstitution: handleSelectInstitution,
      onSelectIdea: (ideaId) => {
        state.selectedIdeaId = ideaId;
        setFolioOpen(true);
        setMode('ideas');
      },
      onOpen3D: (media3D) => modal3d.open(media3D)
    });
  }
  if (state.mode === 'city') {
    renderCityView({
      container: panels.city,
      cityTheme: state.cityTheme,
      cityContext: data.CITY_CONTEXT_1789,
      locations: data.LOCATIONS,
      institutions: data.INSTITUTIONS,
      onThemeChange: (theme) => {
        state.cityTheme = theme;
        render();
      },
      onSelectLocation: handleLocationSelect,
      onSelectInstitution: handleSelectInstitution
    });
  }
  if (state.mode === 'ideas') {
    renderIdeasView({
      container: panels.ideas,
      ideas: data.IDEAS,
      selectedIdeaId: state.selectedIdeaId,
      figById: data.figById,
      eventById: data.eventById,
      locById: data.locById,
      hydrateSources: atlasStore.hydrateSources,
      onSelectIdea: (ideaId) => {
        state.selectedIdeaId = ideaId;
        render();
      },
      onSelectFigure: handlePortraitSelect,
      onSelectEvent: (eventId) => {
        const idx = MOMENTS_1789.findIndex((m) => m.id === eventId);
        if (idx >= 0) {
          setMode('explore');
          setMoment(idx);
        }
      },
      onSelectLocation: handleLocationSelect
    });
  }
  if (state.mode === 'journey') {
    renderJourneyView({
      container: panels.journey,
      journeys: data.JOURNEYS,
      state,
      locById: data.locById,
      figById: data.figById,
      eventById: data.eventById,
      onSelectJourney: (id) => {
        pausePlayback();
        state.journeyId = id;
        state.journeyStopIndex = 0;
        const firstLoc = locById.get(journeyById.get(id).stops[0].locationId);
        if (firstLoc) atlasMap.focusLocation(firstLoc.coords, getLocationZoom(firstLoc, 13.4));
        render();
      },
      onTogglePlay: () => (state.isPlaying ? pausePlayback() : startPlayback()),
      onRecenter: () => {
        state.cameraFollow = true;
        const stop = journeyById.get(state.journeyId).stops[state.journeyStopIndex];
        const target = locById.get(stop.locationId);
        if (target) atlasMap.focusLocation(target.coords, getLocationZoom(target, 13.5));
        render();
      },
      onChangeSpeed: (spd) => {
        state.playbackSpeed = spd;
        render();
      },
      onSelectStop: (idx) => {
        pausePlayback();
        state.journeyStopIndex = idx;
        const stop = journeyById.get(state.journeyId).stops[idx];
        const target = locById.get(stop.locationId);
        if (target) atlasMap.focusLocation(target.coords, getLocationZoom(target, 13.5));
        render();
      },
      onPrevStop: () => {
        if (state.journeyStopIndex > 0) {
          pausePlayback();
          state.journeyStopIndex -= 1;
          const stop = journeyById.get(state.journeyId).stops[state.journeyStopIndex];
          const target = locById.get(stop.locationId);
          if (target) atlasMap.focusLocation(target.coords, getLocationZoom(target, 13.5));
          render();
        }
      },
      onNextStop: () => {
        const journey = journeyById.get(state.journeyId);
        if (state.journeyStopIndex < journey.stops.length - 1) {
          pausePlayback();
          state.journeyStopIndex += 1;
          const stop = journey.stops[state.journeyStopIndex];
          const target = locById.get(stop.locationId);
          if (target) atlasMap.focusLocation(target.coords, getLocationZoom(target, 13.5));
          render();
        }
      },
      onInspectLocation: handleLocationSelect,
      onInspectFigure: handlePortraitSelect,
      onOpen3D: (media3D) => modal3d.open(media3D),
      onReaderInteract: () => pausePlayback()
    });
    updateProgressBar(playback.getLegProgress());
  }
  if (dossierPanelEl) dossierPanelEl.scrollTop = 0;
  syncUrlHash();
}

render();
