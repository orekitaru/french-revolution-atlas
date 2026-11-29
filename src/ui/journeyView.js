import {
  renderEvidenceBadge,
  renderSourcesList,
  renderArchivalPlate,
  bindImageFallbacks,
  createEntityPill,
  createPortraitGrid
} from './components.js';
import { estimateStopReadingSec } from '../journey/playbackEngine.js';
import { getEvidenceLabel, t } from '../data/i18n.js';

export function renderJourneyView({
  container,
  journeys,
  state,
  locById,
  figById,
  eventById,
  onSelectJourney,
  onTogglePlay,
  onRecenter,
  onChangeSpeed,
  onSelectStop,
  onPrevStop,
  onNextStop,
  onInspectLocation,
  onInspectFigure,
  onOpen3D,
  onReaderInteract
}) {
  const journey = journeys.find((j) => j.id === state.journeyId) || journeys[0];
  const stop = journey.stops[state.journeyStopIndex];
  const loc = locById.get(stop.locationId);
  const linkedEvent = stop.eventId ? eventById.get(stop.eventId) : null;
  const readingSec = estimateStopReadingSec(stop);

  container.innerHTML = `
    <div class="journey-header-bar">
      <label for="journey-select" class="dossier-kicker" style="margin:0;">${t('documentaryRoute')}</label>
      <select id="journey-select" class="journey-select" aria-label="Select documentary journey">
        ${journeys
          .map(
            (j) =>
              `<option value="${j.id}" ${j.id === state.journeyId ? 'selected' : ''}>${j.title} (${j.durationLabel})</option>`
          )
          .join('')}
      </select>
    </div>
    <div class="journey-playback-bar">
      <div class="playback-row">
        <div class="header-actions">
          <button type="button" class="atlas-btn atlas-btn-primary" id="journey-play-toggle">
            ${state.isPlaying ? t('pause') : t('play')}
          </button>
          <button type="button" class="atlas-btn atlas-btn-outline" id="journey-recenter" ${state.cameraFollow ? 'hidden' : ''}>
            ${t('recenter')}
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
      <div class="playback-meta">
        <span id="journey-read-status">${state.isPlaying ? `${t('readingTime')} ~${readingSec}s ${t('autoPausesScroll')}` : `${t('manualPacing')} · ~${readingSec}s ${t('readWord')}`}</span>
      </div>
      <div class="playback-track"><div id="journey-progress-fill" class="playback-fill"></div></div>
      <div class="playback-stops" id="playback-stops"></div>
    </div>
    <p class="dossier-kicker">${t('stopLabel')} ${stop.step} ${t('ofWord')} ${journey.stops.length} · ${stop.date}</p>
    <h2 class="dossier-title">${stop.headline}</h2>
    <p class="dossier-subtitle">
      ${t('locationPrefix')} <strong>${loc ? loc.name : ''}</strong>
      ${linkedEvent ? ` · ${t('eventPrefix')} <span>${linkedEvent.title}</span>` : ''}
    </p>
    ${loc ? renderArchivalPlate(loc.image, `Historical view of ${loc.name}`) : ''}
    <div class="badge-row">
      ${renderEvidenceBadge(stop.certaintyLevel)}
      ${renderEvidenceBadge(stop.routeCertaintyLevel, `${t('routePrefix')} ${getEvidenceLabel(stop.routeCertaintyLevel)}`)}
    </div>
    <p class="certainty-note">${stop.certaintyNote} · ${stop.routeCertainty}</p>
    <div class="scene-callout">${stop.scene}</div>
    <p class="dossier-body">${stop.narrative}</p>
    <p class="section-label">${t('whyItMattered')}</p>
    <p class="dossier-body">${stop.whyItMattered}</p>
    <details class="archival-details">
      <summary>${t('competingContext')}</summary>
      <p><strong>${t('competingViewsLabel')}</strong> ${stop.competingViews}</p>
      <p><strong>${t('contextLabel')}</strong> ${stop.deepContext}</p>
      ${renderSourcesList(stop.sources)}
    </details>
    ${
      stop.quote
        ? `<figure class="source-figure">
      <blockquote>${stop.quote}</blockquote>
      <figcaption>${t('sourcePrefix')} <cite>${stop.quoteSource || stop.sources?.[0]?.title || ''}</cite></figcaption>
    </figure>`
        : ''
    }
    <div class="pill-list" id="stop-actions"></div>
    <p class="section-label">${t('figuresAtStop')} (${stop.figureIds.length})</p>
    <div id="stop-figures-slot"></div>
    <div class="journey-controls">
      <button type="button" class="atlas-btn atlas-btn-outline" id="journey-prev" ${state.journeyStopIndex === 0 ? 'disabled' : ''}>${t('prevStop')}</button>
      <span class="journey-progress">${state.journeyStopIndex + 1} / ${journey.stops.length}</span>
      <button type="button" class="atlas-btn atlas-btn-primary" id="journey-next" ${state.journeyStopIndex === journey.stops.length - 1 ? 'disabled' : ''}>${t('nextStop')}</button>
    </div>
  `;

  // Pause autonomous playback if the user opens any <details> source/context panel
  container.querySelectorAll('details').forEach((det) => {
    det.addEventListener('toggle', () => {
      if (det.open && state.isPlaying && onReaderInteract) {
        onReaderInteract();
      }
    });
  });

  const journeySelect = container.querySelector('#journey-select');
  if (journeySelect) {
    journeySelect.addEventListener('change', () => onSelectJourney(journeySelect.value));
  }

  container.querySelector('#journey-play-toggle').addEventListener('click', onTogglePlay);
  container.querySelector('#journey-recenter').addEventListener('click', onRecenter);
  container.querySelectorAll('.speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => onChangeSpeed(Number(btn.dataset.speed)));
  });

  const stopsContainer = container.querySelector('#playback-stops');
  journey.stops.forEach((s, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'stop-dot';
    dot.textContent = `${t('stopLabel')} ${s.step}`;
    if (idx === state.journeyStopIndex) dot.setAttribute('aria-current', 'step');
    dot.addEventListener('click', () => onSelectStop(idx));
    stopsContainer.appendChild(dot);
  });

  const actions = container.querySelector('#stop-actions');
  if (loc) {
    actions.appendChild(
      createEntityPill({
        label: `${t('pauseInspect')} ${loc.name}`,
        imageUrl: loc.image?.url,
        onClick: () => onInspectLocation(loc)
      })
    );
    if (loc.media3D) {
      const btn3d = document.createElement('button');
      btn3d.type = 'button';
      btn3d.className = 'atlas-btn atlas-btn-primary';
      btn3d.textContent = loc.media3D.label;
      btn3d.addEventListener('click', () => onOpen3D(loc.media3D));
      actions.appendChild(btn3d);
    }
  }

  container.querySelector('#stop-figures-slot').appendChild(
    createPortraitGrid(stop.figureIds, figById, loc?.figureRoles, onInspectFigure)
  );

  container.querySelector('#journey-prev').addEventListener('click', onPrevStop);
  container.querySelector('#journey-next').addEventListener('click', onNextStop);
  bindImageFallbacks(container);
}
