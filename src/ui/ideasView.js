import { renderSourcesList, createEntityPill, createPortraitGrid, escapeHtml } from './components.js';
import { t } from '../data/i18n.js';

export function renderIdeasView({
  container,
  ideas,
  selectedIdeaId,
  figById,
  eventById,
  locById,
  hydrateSources,
  onSelectIdea,
  onSelectFigure,
  onSelectEvent,
  onSelectLocation
}) {
  const idea = ideas.find((i) => i.id === selectedIdeaId) || ideas[0];
  const linkedEvents = (idea.eventIds || []).map((id) => eventById.get(id)).filter(Boolean);
  const linkedLocIds = [...new Set(linkedEvents.flatMap((ev) => ev.locationIds || []))];
  const sources = hydrateSources(idea.sourceIds || []);

  container.innerHTML = `
    <p class="dossier-kicker">${escapeHtml(t('politicalThought'))}</p>
    <h2 class="dossier-title">${escapeHtml(t('ideasMovements'))}</h2>
    <p class="dossier-subtitle">${escapeHtml(t('ideasIntro'))}</p>
    <div class="city-filters" role="group" aria-label="Revolutionary Ideas">
      ${ideas
        .map(
          (item) =>
            `<button type="button" class="filter-pill" data-idea="${escapeHtml(item.id)}" aria-pressed="${item.id === idea.id}">${escapeHtml(item.name)}</button>`
        )
        .join('')}
    </div>
    <hr class="divider">
    <h3 class="dossier-title">${escapeHtml(idea.name)}</h3>
    <p class="dossier-body">${escapeHtml(idea.summary)}</p>
    ${
      idea.opponentIds && idea.opponentIds.length > 0
        ? `<div class="ledger-grid">
            <div class="ledger-col">
              <p class="section-label">${t('proponents')} (${idea.proponentIds.length})</p>
              <div id="idea-proponents-slot"></div>
            </div>
            <div class="ledger-col">
              <p class="section-label">${t('opponents')} (${idea.opponentIds.length})</p>
              <div id="idea-opponents-slot"></div>
            </div>
          </div>`
        : `<p class="section-label">${t('keyProponents')} (${idea.proponentIds.length})</p>
           <div id="idea-proponents-slot"></div>`
    }
    <p class="section-label">${t('eventsIdeaPlayedOut')}</p>
    <div class="pill-list" id="idea-events"></div>
    <p class="section-label">${t('locationsLinkedEvents')}</p>
    <div class="pill-list" id="idea-locations"></div>
    <details class="archival-details">
      <summary>${t('supportingSources')} (${sources.length})</summary>
      ${renderSourcesList(sources)}
    </details>
  `;

  container.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => onSelectIdea(btn.dataset.idea));
  });

  container.querySelector('#idea-proponents-slot').appendChild(
    createPortraitGrid(idea.proponentIds || [], figById, null, onSelectFigure)
  );

  const oppSlot = container.querySelector('#idea-opponents-slot');
  if (oppSlot) {
    oppSlot.appendChild(createPortraitGrid(idea.opponentIds, figById, null, onSelectFigure));
  }

  const evList = container.querySelector('#idea-events');
  linkedEvents.forEach((ev) => {
    evList.appendChild(
      createEntityPill({
        label: `${ev.label}: ${ev.title}`,
        onClick: () => onSelectEvent(ev.id)
      })
    );
  });

  const locList = container.querySelector('#idea-locations');
  linkedLocIds.forEach((lid) => {
    const loc = locById.get(lid);
    if (!loc) return;
    locList.appendChild(
      createEntityPill({
        label: loc.name,
        imageUrl: loc.image?.url,
        onClick: () => onSelectLocation(loc)
      })
    );
  });
}
