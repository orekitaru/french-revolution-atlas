import sources from './model/sources.json';
import locations from './model/locations.json';
import figures from './model/figures.json';
import events from './model/events.json';
import institutions from './model/institutions.json';
import ideas from './model/ideas.json';
import relationships from './model/relationships.json';
import journeys from './model/journeys.json';
import cityContext from './model/cityContext.json';
import acts from './model/acts.json';

export const EVIDENCE_LEVELS = {
  documented: {
    key: 'documented',
    label: 'Documented Fact',
    symbol: '◆',
    badgeClass: 'badge-documented',
    description: 'Directly attested in contemporary primary archival records.'
  },
  corroborated: {
    key: 'corroborated',
    label: 'Corroborated Claim',
    symbol: '◈',
    badgeClass: 'badge-corroborated',
    description: 'Supported by multiple independent eyewitnesses with minor variations.'
  },
  estimate: {
    key: 'estimate',
    label: 'Historical Estimate',
    symbol: '≈',
    badgeClass: 'badge-estimate',
    description: 'Approximate count, timing, or route reconstructed from surviving records.'
  },
  disputed: {
    key: 'disputed',
    label: 'Disputed / Attributed',
    symbol: '⚖',
    badgeClass: 'badge-disputed',
    description: 'Accounts, motives, quotes, or attributions where sources or historians disagree.'
  },
  unknown: {
    key: 'unknown',
    label: 'Unknown / Unrecorded',
    symbol: '?',
    badgeClass: 'badge-unknown',
    description: 'Explicit gap in the surviving historical record.'
  }
};

const sourceById = new Map(sources.map((s) => [s.id, s]));
const locationById = new Map(locations.map((l) => [l.id, l]));
const figureById = new Map(figures.map((f) => [f.id, f]));
const eventById = new Map(events.map((e) => [e.id, e]));
const institutionById = new Map(institutions.map((i) => [i.id, i]));
const ideaById = new Map(ideas.map((i) => [i.id, i]));
const journeyById = new Map(journeys.map((j) => [j.id, j]));

const SOURCE_CATEGORY_LABELS = {
  official_record: 'Official Record',
  contemporary_eyewitness: 'Eyewitness Account',
  contemporary_journalism: 'Contemporary Press',
  retrospective_memoir: 'Retrospective Memoir',
  later_scholarship: 'Later Scholarship',
  visual_object: 'Visual Object'
};

function hydrateSources(sourceIds = []) {
  return sourceIds
    .map((id) => sourceById.get(id))
    .filter(Boolean)
    .map((s) => ({
      title: s.title,
      type: SOURCE_CATEGORY_LABELS[s.sourceCategory] || (s.type === 'primary' ? 'Primary' : 'Secondary'),
      detail: `${s.authorOrRecord} (${s.date?.display || ''})`
    }));
}

// Derived view-models so the UI reads 100% from the normalized JSON graph
export const LOCATIONS = locations.map((loc) => {
  const figureRoles = {};
  const figureIds = [];
  for (const fig of figures) {
    const presence = (fig.presences || []).find((p) => p.locationId === loc.id);
    if (presence) {
      figureIds.push(fig.id);
      figureRoles[fig.id] = presence.roleAtLocation;
    }
  }
  const primaryClaim = loc.claims?.[0];
  return {
    ...loc,
    has3D: Boolean(loc.media3D),
    figureRoles,
    figureIds,
    certaintyLevel: primaryClaim?.certainty || 'documented',
    certaintyNote: primaryClaim?.uncertaintyNote || '',
    sources: hydrateSources(
      [...new Set((loc.claims || []).flatMap((c) => c.sourceIds || []))]
    )
  };
});

export const FIGURES = figures.map((fig) => {
  const primaryClaim = fig.claims?.[0];
  const hasDisputed = (fig.claims || []).some((c) => c.certainty === 'disputed');
  const certaintyLevel = hasDisputed ? 'disputed' : primaryClaim?.certainty || 'documented';
  const noteSource = (fig.claims || []).find((c) => c.uncertaintyNote) || primaryClaim;
  return {
    ...fig,
    dates: fig.dates?.display || '',
    keyLocationIds: [...new Set((fig.presences || []).map((p) => p.locationId))],
    certaintyLevel,
    certaintyNote: noteSource?.uncertaintyNote || '',
    sources: hydrateSources(
      [
        ...new Set([
          ...(fig.claims || []).flatMap((c) => c.sourceIds || []),
          ...(fig.presences || []).flatMap((p) => p.sourceIds || [])
        ])
      ]
    )
  };
});

const YEAR_CLIMATE_FALLBACK = {
  '1789': 'Revolutionary Mobilization (1789)',
  '1790': 'Constitutional Reorganization (1790)',
  '1791': 'Crisis of Constitutional Monarchy (1791)',
  '1792': 'War & Birth of the Republic (1792)'
};

export const MOMENTS_1789 = events.map((ev) => {
  const primaryClaim = ev.claims?.[0];
  const isoStart = ev.date?.start || '';
  const year = isoStart.slice(0, 4);
  return {
    ...ev,
    date: isoStart,
    year,
    label: ev.label || ev.date?.display || isoStart,
    climate: ev.climate || YEAR_CLIMATE_FALLBACK[year] || 'French Revolution',
    scene: ev.scene || ev.summary,
    competingViews: ev.competingViews || [],
    deepContext: ev.deepContext || (ev.claims || []).map((c) => c.statement).join(' '),
    activeLocationIds: ev.locationIds || [],
    activeFigureIds: ev.figureIds || [],
    associatedFigureIds: ev.associatedFigureIds || [],
    certaintyLevel: ev.certainty || primaryClaim?.certainty || 'documented',
    certaintyNote: primaryClaim?.uncertaintyNote || '',
    sources: hydrateSources(
      [...new Set([
        ...(ev.sourceIds || []),
        ...(ev.claims || []).flatMap((c) => c.sourceIds || [])
      ])]
    )
  };
}).sort((a, b) => a.date.localeCompare(b.date));

export const JOURNEYS = journeys.map((j) => ({
  ...j,
  stops: (j.stops || []).map((s) => ({
    ...s,
    date: s.date?.display || '',
    waypoints: s.route?.waypoints || [],
    routeCertaintyLevel: s.route?.certainty || 'estimate',
    routeCertainty: s.route?.note || '',
    certaintyLevel: s.certainty || 'documented',
    certaintyNote: s.uncertaintyNote || '',
    sources: hydrateSources(s.sourceIds || [])
  }))
}));

export const CITY_CONTEXT_1789 = cityContext;
export const ACTS = acts.map((act) => ({
  ...act,
  sources: hydrateSources(act.sourceIds || [])
}));

export const atlasStore = {
  sources,
  locations,
  figures,
  events,
  institutions,
  ideas,
  relationships,
  journeys,
  cityContext,
  acts: ACTS,

  getSource: (id) => sourceById.get(id) || null,
  getLocation: (id) => locationById.get(id) || null,
  getFigure: (id) => figureById.get(id) || null,
  getEvent: (id) => eventById.get(id) || null,
  getInstitution: (id) => institutionById.get(id) || null,
  getIdea: (id) => ideaById.get(id) || null,
  getJourney: (id) => journeyById.get(id) || null,
  hydrateSources,

  getEventsAtLocation: (locationId) => events.filter((ev) => ev.locationIds.includes(locationId)),
  getFiguresAtLocation: (locationId) =>
    figures.filter((f) => (f.presences || []).some((p) => p.locationId === locationId)),
  getRelationshipsForFigure: (figureId) =>
    relationships.filter((r) => r.fromId === figureId || r.toId === figureId),
  getEventsForIdea: (ideaId) => events.filter((ev) => (ev.ideaIds || []).includes(ideaId))
};
