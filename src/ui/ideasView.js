import { renderSourcesList, createEntityPill, createPortraitGrid } from './components.js';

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
    <p class="dossier-kicker">Political Thought &amp; Debates · 1789–1792</p>
    <h2 class="dossier-title">Ideas &amp; Movements</h2>
    <p class="dossier-subtitle">Select an idea to trace its supporters, opponents, events, and geography across 1789–1792.</p>
    <div class="city-filters" role="group" aria-label="Revolutionary Ideas">
      ${ideas
        .map(
          (item) =>
            `<button type="button" class="filter-pill" data-idea="${item.id}" aria-pressed="${item.id === idea.id}">${item.name}</button>`
        )
        .join('')}
    </div>
    <hr class="divider">
    <h3 class="dossier-title">${idea.name}</h3>
    <p class="dossier-body">${idea.summary}</p>
    ${
      idea.opponentIds && idea.opponentIds.length > 0
        ? `<div class="ledger-grid">
            <div class="ledger-col">
              <p class="section-label">Proponents (${idea.proponentIds.length})</p>
              <div id="idea-proponents-slot"></div>
            </div>
            <div class="ledger-col">
              <p class="section-label">Opponents / Critics (${idea.opponentIds.length})</p>
              <div id="idea-opponents-slot"></div>
            </div>
          </div>`
        : `<p class="section-label">Key Proponents (${idea.proponentIds.length})</p>
           <div id="idea-proponents-slot"></div>`
    }
    <p class="section-label">Events Where This Idea Played Out</p>
    <div class="pill-list" id="idea-events"></div>
    <p class="section-label">Locations Linked to These Events</p>
    <div class="pill-list" id="idea-locations"></div>
    <details class="archival-details">
      <summary>Supporting Sources (${sources.length})</summary>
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
