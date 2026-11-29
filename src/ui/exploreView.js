import {
  renderEvidenceBadge,
  renderSourcesList,
  renderArchivalPlate,
  createEntityPill,
  createPortraitGrid
} from './components.js';
import { t } from '../data/i18n.js';

export function renderExploreView({
  container,
  state,
  moments,
  locById,
  figById,
  getRelationshipsForFigure,
  onClearSelection,
  onSelectLocation,
  onSelectFigure,
  onOpen3D
}) {
  const currentMoment = moments[state.momentIndex];

  if (state.selectedFigureId) {
    const fig = figById.get(state.selectedFigureId);
    const rels = getRelationshipsForFigure ? getRelationshipsForFigure(fig.id) : [];
    const relHtml = rels.length
      ? `<ul class="perspectives-list" style="margin-top:0.5rem;">${rels
          .map((r) => {
            const otherId = r.fromId === fig.id ? r.toId : r.fromId;
            const other = figById.get(otherId);
            return `<li><strong>${other ? other.name : otherId} (${r.date?.display || ''})</strong>${r.statement}</li>`;
          })
          .join('')}</ul>`
      : '';
    const portraitBlock = fig.image?.url ? renderArchivalPlate(fig.image, `Historical portrait of ${fig.name}`) : '';
    container.innerHTML = `
      <button type="button" class="atlas-btn atlas-btn-outline" id="back-to-moment">${t('backTo')} ${currentMoment.label}</button>
      <hr class="divider">
      <div class="figure-folio-header${portraitBlock ? ' has-portrait' : ''}">
        ${portraitBlock}
        <div>
          <p class="dossier-kicker">${t('biographicalFolio')} · ${fig.dates}</p>
          <h2 class="dossier-title">${fig.name}</h2>
          <p class="dossier-subtitle">${fig.role} · ${fig.faction1789}</p>
          <div class="badge-row">
            ${renderEvidenceBadge(fig.certaintyLevel)}
          </div>
        </div>
      </div>
      ${fig.certaintyNote ? `<p class="certainty-note">${fig.certaintyNote}</p>` : ''}
      <p class="dossier-body">${fig.bio}</p>
      <div class="scene-callout">${fig.turningPoint1789}</div>
      <details class="archival-details" open>
        <summary>${t('ideasWritingsRels')}</summary>
        <p><strong>${t('ideasLabel')}</strong> ${fig.ideas}</p>
        <p><strong>${t('keyWritingsLabel')}</strong> ${fig.writings}</p>
        <p><strong>${t('contextLabel')}</strong> ${fig.relationships}</p>
        ${relHtml}
      </details>
      <p class="section-label" style="margin-top:0.85rem;">${t('documentedLocations')}</p>
      <div class="pill-list" id="fig-locations"></div>
      <details class="archival-details">
        <summary>${t('primaryHistoricalSources')}</summary>
        ${renderSourcesList(fig.sources)}
      </details>
    `;
    container.querySelector('#back-to-moment').addEventListener('click', onClearSelection);
    const locList = container.querySelector('#fig-locations');
    fig.keyLocationIds.forEach((id) => {
      const loc = locById.get(id);
      if (!loc) return;
      locList.appendChild(
        createEntityPill({
          label: loc.name,
          imageUrl: loc.image?.url,
          onClick: () => onSelectLocation(loc)
        })
      );
    });
    return;
  }

  if (state.selectedLocationId) {
    const loc = locById.get(state.selectedLocationId);
    const scaleLabel = loc.scale === 'national' ? t('scaleNational') : loc.scale === 'versailles' ? t('scaleVersailles') : t('scaleParis');
    const precisionLabel = loc.geoPrecision === 'city_center' ? t('precisionCityCenter') : t('precisionExact');
    container.innerHTML = `
      <button type="button" class="atlas-btn atlas-btn-outline" id="back-to-moment">${t('backTo')} ${currentMoment.label}</button>
      <hr class="divider">
      ${renderArchivalPlate(loc.image, `18th-century view of ${loc.name}`)}
      <p class="dossier-kicker">${t('cartographicPlate')} · ${loc.category}</p>
      <h2 class="dossier-title">${loc.name}</h2>
      <div class="spec-strip">
        <div class="spec-cell"><strong>${t('scaleLabel')}</strong>${scaleLabel}</div>
        <div class="spec-cell"><strong>${t('precisionLabel')}</strong>${precisionLabel}</div>
        <div class="spec-cell"><strong>${t('districtLabel')}</strong>${loc.district}</div>
      </div>
      <div class="badge-row">
        ${renderEvidenceBadge(loc.certaintyLevel)}
        ${loc.media3D ? `<button type="button" class="atlas-btn atlas-btn-primary" id="open-3d-btn">${loc.media3D.label}</button>` : ''}
      </div>
      ${loc.certaintyNote ? `<p class="certainty-note">${loc.certaintyNote}</p>` : ''}
      <div class="scene-callout">${loc.atmosphere}</div>
      <p class="dossier-body">${loc.significance}</p>
      <p class="section-label">${t('keyEvents')}</p>
      <ol class="folio-chronology">
        ${loc.events1789.map((ev) => `<li>${ev}</li>`).join('')}
      </ol>
      <details class="archival-details">
        <summary>${t('deepContextArchival')}</summary>
        <p>${loc.deepContext}</p>
        ${renderSourcesList(loc.sources)}
      </details>
      <p class="section-label" style="margin-top:0.9rem;">${t('peopleDocumentedHere')} (${loc.figureIds.length})</p>
      <div id="loc-figures-slot"></div>
    `;
    container.querySelector('#back-to-moment').addEventListener('click', onClearSelection);
    const open3dBtn = container.querySelector('#open-3d-btn');
    if (open3dBtn && loc.media3D) {
      open3dBtn.addEventListener('click', () => onOpen3D(loc.media3D));
    }

    const figSlot = container.querySelector('#loc-figures-slot');
    if (loc.figureIds.length === 0) {
      figSlot.innerHTML = `<span class="dossier-subtitle">${t('collectiveCrowd')}</span>`;
    } else {
      figSlot.appendChild(createPortraitGrid(loc.figureIds, figById, loc.figureRoles, onSelectFigure));
    }
    return;
  }

  const associatedIds = (currentMoment.associatedFigureIds || []).filter(
    (id) => !(currentMoment.activeFigureIds || []).includes(id)
  );
  const competingHtml = currentMoment.competingViews?.length
    ? `
      <details class="archival-details">
        <summary>${t('competingPerspectives')}</summary>
        <ul class="perspectives-list">
          ${currentMoment.competingViews.map((v) => `<li><strong>${v.actor}</strong>${v.stance}</li>`).join('')}
        </ul>
      </details>
    `
    : '';

  container.innerHTML = `
    <p class="dossier-kicker">${currentMoment.label} · ${t('turningPoint')}</p>
    <h2 class="dossier-title">${currentMoment.title}</h2>
    <p class="dossier-subtitle">${t('politicalClimate')} ${currentMoment.climate}</p>
    <div class="badge-row">
      ${renderEvidenceBadge(currentMoment.certaintyLevel)}
    </div>
    ${currentMoment.certaintyNote ? `<p class="certainty-note">${currentMoment.certaintyNote}</p>` : ''}
    <div class="scene-callout">${currentMoment.scene}</div>
    <p class="dossier-body">${currentMoment.summary}</p>
    ${competingHtml}
    <details class="archival-details">
      <summary>${t('deepContextPrimary')}</summary>
      <p>${currentMoment.deepContext}</p>
      ${renderSourcesList(currentMoment.sources)}
    </details>
    <p class="section-label" style="margin-top:0.9rem;">${t('activeLocations')}</p>
    <div class="pill-list" id="moment-locations"></div>
    <p class="section-label">${t('directParticipants')} (${currentMoment.activeFigureIds.length})</p>
    <div id="moment-figures-slot"></div>
    ${associatedIds.length ? `<p class="section-label" style="margin-top:0.85rem;">${t('associatedFigures')} (${associatedIds.length})</p><div id="moment-associated-slot"></div>` : ''}
  `;

  const locList = container.querySelector('#moment-locations');
  currentMoment.activeLocationIds.forEach((id) => {
    const loc = locById.get(id);
    if (!loc) return;
    locList.appendChild(
      createEntityPill({
        label: loc.name,
        imageUrl: loc.image?.url,
        onClick: () => onSelectLocation(loc)
      })
    );
  });

  const figSlot = container.querySelector('#moment-figures-slot');
  if (currentMoment.activeFigureIds.length === 0) {
    figSlot.innerHTML = `<span class="dossier-subtitle">${t('collectiveMobilization')}</span>`;
  } else {
    figSlot.appendChild(
      createPortraitGrid(currentMoment.activeFigureIds, figById, null, onSelectFigure)
    );
  }
  const assocSlot = container.querySelector('#moment-associated-slot');
  if (assocSlot && associatedIds.length) {
    assocSlot.appendChild(
      createPortraitGrid(associatedIds, figById, null, onSelectFigure)
    );
  }
}
