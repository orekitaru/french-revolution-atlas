import {
  renderEvidenceBadge,
  renderSourcesList,
  renderArchivalPlate,
  bindImageFallbacks,
  createEntityPill,
  createPortraitGrid,
  escapeHtml
} from './components.js';
import { t } from '../data/i18n.js';

export function renderExploreView({
  container,
  state,
  moments,
  acts = [],
  locById,
  figById,
  eventById,
  instById,
  ideaById,
  hydrateSources,
  getRelationshipsForFigure,
  onClearSelection,
  onSelectAct,
  onSelectEvent,
  onSelectLocation,
  onSelectFigure,
  onSelectInstitution,
  onSelectIdea,
  onOpen3D
}) {
  const currentMoment = moments[state.momentIndex];

  if (state.selectedActYear) {
    const act = acts.find((a) => a.year === state.selectedActYear) || acts[0];
    if (act) {
      container.innerHTML = `
        <button type="button" class="atlas-btn atlas-btn-outline" id="back-to-moment">${t('backTo')} ${currentMoment.label}</button>
        <hr class="divider">
        <p class="dossier-kicker">${escapeHtml(t('actChapterKicker'))} · ${escapeHtml(act.actLabel)}</p>
        <h2 class="dossier-title">${escapeHtml(act.title)}</h2>
        <div class="scene-callout">
          <strong>${escapeHtml(t('centralQuestion'))}:</strong> ${escapeHtml(act.centralQuestion)}
        </div>
        <p class="dossier-body">${escapeHtml(act.context)}</p>
        <p class="section-label">${escapeHtml(t('coreContradiction'))}</p>
        <p class="dossier-body">${escapeHtml(act.contradiction)}</p>
        <p class="section-label">${escapeHtml(t('shiftingGeography'))}</p>
        <p class="dossier-body">${escapeHtml(act.geographySummary)}</p>
        <p class="section-label">${escapeHtml(t('keyEvents'))}</p>
        <div class="pill-list" id="act-events-slot"></div>
        <p class="section-label">${escapeHtml(t('directParticipants'))}</p>
        <div id="act-figures-slot"></div>
        <p class="section-label" style="margin-top:0.85rem;">${escapeHtml(t('institutionsInvolved'))}</p>
        <div class="pill-list" id="act-insts-slot"></div>
        <p class="section-label">${escapeHtml(t('ideasInDebate'))}</p>
        <div class="pill-list" id="act-ideas-slot"></div>
        <p class="section-label">${escapeHtml(t('transitionToNext'))}</p>
        <p class="dossier-body">${escapeHtml(act.transitionToNext)}</p>
        <details class="archival-details">
          <summary>${t('primaryHistoricalSources')}</summary>
          ${renderSourcesList(act.sources)}
        </details>
      `;
      container.querySelector('#back-to-moment').addEventListener('click', onClearSelection);
    bindImageFallbacks(container);

      const evSlot = container.querySelector('#act-events-slot');
      (act.keyEventIds || []).forEach((eid) => {
        const ev = eventById?.get(eid);
        if (!ev) return;
        evSlot.appendChild(
          createEntityPill({
            label: `${ev.label}: ${ev.title}`,
            onClick: () => onSelectEvent && onSelectEvent(ev.id)
          })
        );
      });

      container.querySelector('#act-figures-slot').appendChild(
        createPortraitGrid(act.keyFigureIds || [], figById, null, onSelectFigure)
      );

      const instSlot = container.querySelector('#act-insts-slot');
      (act.institutionIds || []).forEach((iid) => {
        const inst = instById?.get(iid);
        if (!inst) return;
        instSlot.appendChild(
          createEntityPill({
            label: inst.name,
            onClick: () => onSelectInstitution && onSelectInstitution(inst.id)
          })
        );
      });

      const ideaSlot = container.querySelector('#act-ideas-slot');
      (act.ideaIds || []).forEach((idId) => {
        const idea = ideaById?.get(idId);
        if (!idea) return;
        ideaSlot.appendChild(
          createEntityPill({
            label: idea.name,
            onClick: () => onSelectIdea && onSelectIdea(idea.id)
          })
        );
      });
      return;
    }
  }

  if (state.selectedInstitutionId && instById?.has(state.selectedInstitutionId)) {
    const inst = instById.get(state.selectedInstitutionId);
    const hq = locById.get(inst.headquartersLocationId);
    const linkedEvents = moments.filter((ev) => (ev.institutionIds || []).includes(inst.id));
    const instSources = hydrateSources
      ? hydrateSources([...new Set((inst.claims || []).flatMap((c) => c.sourceIds || []))])
      : [];
    const primaryClaim = inst.claims?.[0];

    container.innerHTML = `
      <button type="button" class="atlas-btn atlas-btn-outline" id="back-to-moment">${t('backTo')} ${currentMoment.label}</button>
      <hr class="divider">
      <p class="dossier-kicker">${escapeHtml(t('institutionFolio'))}</p>
      <h2 class="dossier-title">${escapeHtml(inst.name)}</h2>
      <div class="spec-strip">
        <div class="spec-cell"><strong>${escapeHtml(t('activePeriodLabel'))}</strong>${escapeHtml(inst.activeRange?.display || '')}</div>
        <div class="spec-cell"><strong>${escapeHtml(t('headquartersLabel'))}</strong>${escapeHtml(hq ? hq.name : '')}</div>
      </div>
      <div class="badge-row">
        ${renderEvidenceBadge(primaryClaim?.certainty || 'documented')}
      </div>
      <p class="dossier-body">${escapeHtml(inst.description)}</p>
      ${primaryClaim ? `<div class="scene-callout">${escapeHtml(primaryClaim.statement)}</div>` : ''}
      ${hq ? `<p class="section-label">${escapeHtml(t('headquartersLabel'))}</p><div class="pill-list" id="inst-hq-slot"></div>` : ''}
      <p class="section-label">${escapeHtml(t('relatedEventsLabel'))} (${linkedEvents.length})</p>
      <div class="pill-list" id="inst-events-slot"></div>
      <details class="archival-details">
        <summary>${t('primaryHistoricalSources')}</summary>
        ${renderSourcesList(instSources)}
      </details>
    `;
    container.querySelector('#back-to-moment').addEventListener('click', onClearSelection);
    bindImageFallbacks(container);
    const hqSlot = container.querySelector('#inst-hq-slot');
    if (hqSlot && hq) {
      hqSlot.appendChild(
        createEntityPill({
          label: hq.name,
          imageUrl: hq.image?.url,
          onClick: () => onSelectLocation(hq)
        })
      );
    }
    const evSlot = container.querySelector('#inst-events-slot');
    linkedEvents.forEach((ev) => {
      evSlot.appendChild(
        createEntityPill({
          label: `${ev.label}: ${ev.title}`,
          onClick: () => onSelectEvent && onSelectEvent(ev.id)
        })
      );
    });
    return;
  }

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
    bindImageFallbacks(container);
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
    bindImageFallbacks(container);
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

  const momentAct = acts.find((a) => a.year === currentMoment.year);
  const associatedIds = (currentMoment.associatedFigureIds || []).filter(
    (id) => !(currentMoment.activeFigureIds || []).includes(id)
  );
  const preEvents = (currentMoment.precedingEventIds || []).map((id) => eventById?.get(id)).filter(Boolean);
  const postEvents = (currentMoment.consequenceEventIds || []).map((id) => eventById?.get(id)).filter(Boolean);
  const linkedInsts = (currentMoment.institutionIds || []).map((id) => instById?.get(id)).filter(Boolean);
  const linkedIdeas = (currentMoment.ideaIds || []).map((id) => ideaById?.get(id)).filter(Boolean);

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
    ${
      momentAct
        ? `<div class="act-banner-row">
             <span class="dossier-kicker" style="margin:0;">${escapeHtml(momentAct.actLabel)} · ${escapeHtml(momentAct.title)}</span>
             <button type="button" class="atlas-btn atlas-btn-outline" id="open-act-chapter">${escapeHtml(t('viewActChapter'))}</button>
           </div>`
        : ''
    }
    <p class="dossier-kicker">${currentMoment.label} · ${t('turningPoint')}</p>
    <h2 class="dossier-title">${currentMoment.title}</h2>
    <p class="dossier-subtitle">${t('politicalClimate')} ${currentMoment.climate}</p>
    <div class="badge-row">
      ${renderEvidenceBadge(currentMoment.certaintyLevel)}
    </div>
    ${currentMoment.certaintyNote ? `<p class="certainty-note">${currentMoment.certaintyNote}</p>` : ''}
    <div class="scene-callout">${currentMoment.scene}</div>
    <p class="dossier-body">${currentMoment.summary}</p>
    ${preEvents.length ? `<p class="section-label">${escapeHtml(t('precedingEvents'))}</p><div class="pill-list" id="moment-preceding"></div>` : ''}
    ${postEvents.length ? `<p class="section-label">${escapeHtml(t('consequenceEvents'))}</p><div class="pill-list" id="moment-consequences"></div>` : ''}
    ${competingHtml}
    <details class="archival-details">
      <summary>${t('deepContextPrimary')}</summary>
      <p>${currentMoment.deepContext}</p>
      ${renderSourcesList(currentMoment.sources)}
    </details>
    <p class="section-label" style="margin-top:0.9rem;">${t('activeLocations')}</p>
    <div class="pill-list" id="moment-locations"></div>
    ${linkedInsts.length ? `<p class="section-label">${escapeHtml(t('institutionsInvolved'))}</p><div class="pill-list" id="moment-institutions"></div>` : ''}
    ${linkedIdeas.length ? `<p class="section-label">${escapeHtml(t('ideasInDebate'))}</p><div class="pill-list" id="moment-ideas"></div>` : ''}
    <p class="section-label">${t('directParticipants')} (${currentMoment.activeFigureIds.length})</p>
    <div id="moment-figures-slot"></div>
    ${associatedIds.length ? `<p class="section-label" style="margin-top:0.85rem;">${t('associatedFigures')} (${associatedIds.length})</p><div id="moment-associated-slot"></div>` : ''}
  `;

  container.querySelector('#open-act-chapter')?.addEventListener('click', () => {
    if (momentAct && onSelectAct) onSelectAct(momentAct.year);
  });

  const preSlot = container.querySelector('#moment-preceding');
  if (preSlot) {
    preEvents.forEach((ev) => {
      preSlot.appendChild(
        createEntityPill({
          label: `${ev.label}: ${ev.title}`,
          onClick: () => onSelectEvent && onSelectEvent(ev.id)
        })
      );
    });
  }

  const postSlot = container.querySelector('#moment-consequences');
  if (postSlot) {
    postEvents.forEach((ev) => {
      postSlot.appendChild(
        createEntityPill({
          label: `${ev.label}: ${ev.title}`,
          onClick: () => onSelectEvent && onSelectEvent(ev.id)
        })
      );
    });
  }

  const instSlot = container.querySelector('#moment-institutions');
  if (instSlot) {
    linkedInsts.forEach((inst) => {
      instSlot.appendChild(
        createEntityPill({
          label: inst.name,
          onClick: () => onSelectInstitution && onSelectInstitution(inst.id)
        })
      );
    });
  }

  const ideaSlot = container.querySelector('#moment-ideas');
  if (ideaSlot) {
    linkedIdeas.forEach((idea) => {
      ideaSlot.appendChild(
        createEntityPill({
          label: idea.name,
          onClick: () => onSelectIdea && onSelectIdea(idea.id)
        })
      );
    });
  }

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
