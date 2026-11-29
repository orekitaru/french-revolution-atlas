import { EVIDENCE_LEVELS } from '../data/atlasStore.js';
import {
  renderEvidenceBadge,
  renderSourcesList,
  renderArchivalPlate,
  createEntityPill,
  createPortraitGrid
} from './components.js';
import { estimateStopReadingSec } from '../journey/playbackEngine.js';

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
      <label for="journey-select" class="dossier-kicker" style="margin:0;">Documentary Route</label>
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
            ${state.isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
          <button type="button" class="atlas-btn atlas-btn-outline" id="journey-recenter" ${state.cameraFollow ? 'hidden' : ''}>
            Re-center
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
        <span id="journey-read-status">${state.isPlaying ? `Reading time: ~${readingSec}s (auto-pauses on scroll)` : `Manual pacing · ~${readingSec}s read`}</span>
      </div>
      <div class="playback-track"><div id="journey-progress-fill" class="playback-fill"></div></div>
      <div class="playback-stops" id="playback-stops"></div>
    </div>
    <p class="dossier-kicker">Stop ${stop.step} of ${journey.stops.length} · ${stop.date}</p>
    <h2 class="dossier-title">${stop.headline}</h2>
    <p class="dossier-subtitle">
      Location: <strong>${loc ? loc.name : ''}</strong>
      ${linkedEvent ? ` · Event: <span>${linkedEvent.title}</span>` : ''}
    </p>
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
    ${
      stop.quote
        ? `<figure class="source-figure">
      <blockquote>${stop.quote}</blockquote>
      <figcaption>Source: <cite>${stop.quoteSource || stop.sources?.[0]?.title || ''}</cite></figcaption>
    </figure>`
        : ''
    }
    <div class="pill-list" id="stop-actions"></div>
    <p class="section-label">Figures at This Stop (${stop.figureIds.length})</p>
    <div id="stop-figures-slot"></div>
    <div class="journey-controls">
      <button type="button" class="atlas-btn atlas-btn-outline" id="journey-prev" ${state.journeyStopIndex === 0 ? 'disabled' : ''}>← Previous</button>
      <span class="journey-progress">${state.journeyStopIndex + 1} / ${journey.stops.length}</span>
      <button type="button" class="atlas-btn atlas-btn-primary" id="journey-next" ${state.journeyStopIndex === journey.stops.length - 1 ? 'disabled' : ''}>Next Stop →</button>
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
    dot.textContent = `Stop ${s.step}`;
    if (idx === state.journeyStopIndex) dot.setAttribute('aria-current', 'step');
    dot.addEventListener('click', () => onSelectStop(idx));
    stopsContainer.appendChild(dot);
  });

  const actions = container.querySelector('#stop-actions');
  if (loc) {
    actions.appendChild(
      createEntityPill({
        label: `Pause & Inspect ${loc.name}`,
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
}
