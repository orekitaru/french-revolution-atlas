import sources from './model/sources.json';
import locations from './model/locations.json';
import figures from './model/figures.json';
import events from './model/events.json';
import institutions from './model/institutions.json';
import ideas from './model/ideas.json';
import relationships from './model/relationships.json';
import journeys from './model/journeys.json';

const sourceById = new Map(sources.map((s) => [s.id, s]));
const locationById = new Map(locations.map((l) => [l.id, l]));
const figureById = new Map(figures.map((f) => [f.id, f]));
const eventById = new Map(events.map((e) => [e.id, e]));
const institutionById = new Map(institutions.map((i) => [i.id, i]));
const ideaById = new Map(ideas.map((i) => [i.id, i]));
const journeyById = new Map(journeys.map((j) => [j.id, j]));

export const atlasStore = {
  sources,
  locations,
  figures,
  events,
  institutions,
  ideas,
  relationships,
  journeys,

  getSource: (id) => sourceById.get(id) || null,
  getLocation: (id) => locationById.get(id) || null,
  getFigure: (id) => figureById.get(id) || null,
  getEvent: (id) => eventById.get(id) || null,
  getInstitution: (id) => institutionById.get(id) || null,
  getIdea: (id) => ideaById.get(id) || null,
  getJourney: (id) => journeyById.get(id) || null,

  hydrateSources(sourceIds = []) {
    return sourceIds.map((id) => sourceById.get(id)).filter(Boolean);
  },

  getEventsAtLocation(locationId) {
    return events.filter((ev) => ev.locationIds.includes(locationId));
  },

  getFiguresAtLocation(locationId) {
    return figures.filter((f) =>
      (f.presences || []).some((p) => p.locationId === locationId)
    );
  },

  getRelationshipsForFigure(figureId) {
    return relationships.filter((r) => r.fromId === figureId || r.toId === figureId);
  },

  getEventsForIdea(ideaId) {
    return events.filter((ev) => (ev.ideaIds || []).includes(ideaId));
  }
};
