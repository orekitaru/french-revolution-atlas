import fs from 'node:fs';
import path from 'node:path';

const MODEL_DIR = path.resolve('src/data/model');
const VALID_SOURCE_CATEGORIES = new Set([
  'official_record',
  'contemporary_eyewitness',
  'contemporary_journalism',
  'retrospective_memoir',
  'later_scholarship',
  'visual_object'
]);
const VALID_CERTAINTIES = new Set(['documented', 'corroborated', 'estimate', 'disputed', 'unknown']);
const VALID_DATE_PRECISIONS = new Set([
  'day',
  'month',
  'year',
  'range',
  'approximate',
  'uncertain',
  'sequence_only'
]);

function readJson(filename) {
  const fullPath = path.join(MODEL_DIR, filename);
  return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

const sources = readJson('sources.json');
const locations = readJson('locations.json');
const figures = readJson('figures.json');
const events = readJson('events.json');
const institutions = readJson('institutions.json');
const ideas = readJson('ideas.json');
const relationships = readJson('relationships.json');
const journeys = readJson('journeys.json');
const acts = readJson('acts.json');

const sourceIds = new Set(sources.map((s) => s.id));
const locationIds = new Set(locations.map((l) => l.id));
const figureIds = new Set(figures.map((f) => f.id));
const eventIds = new Set(events.map((e) => e.id));
const institutionIds = new Set(institutions.map((i) => i.id));
const ideaIds = new Set(ideas.map((i) => i.id));

const errors = [];

function checkUniqueIds(items, label) {
  const seen = new Set();
  for (const item of items) {
    if (!item.id) {
      errors.push(`${label}: item missing id`);
    } else if (seen.has(item.id)) {
      errors.push(`${label}: duplicate id "${item.id}"`);
    }
    seen.add(item.id);
  }
}

checkUniqueIds(sources, 'sources');
checkUniqueIds(locations, 'locations');
checkUniqueIds(figures, 'figures');
checkUniqueIds(events, 'events');
checkUniqueIds(institutions, 'institutions');
checkUniqueIds(ideas, 'ideas');
checkUniqueIds(relationships, 'relationships');
checkUniqueIds(journeys, 'journeys');
checkUniqueIds(acts, 'acts');

function checkDate(date, ctx) {
  if (!date || typeof date !== 'object') {
    errors.push(`${ctx}: missing date object`);
    return;
  }
  if (!VALID_DATE_PRECISIONS.has(date.precision)) {
    errors.push(`${ctx}: invalid date precision "${date.precision}"`);
  }
  if (!date.display || typeof date.display !== 'string') {
    errors.push(`${ctx}: missing date.display string`);
  }
  if (date.start && date.end && String(date.start) > String(date.end)) {
    errors.push(`${ctx}: contradictory date range (${date.start} > ${date.end})`);
  }
}

function isValidCoordPair(pt) {
  return (
    Array.isArray(pt) &&
    pt.length === 2 &&
    typeof pt[0] === 'number' &&
    typeof pt[1] === 'number' &&
    Number.isFinite(pt[0]) &&
    Number.isFinite(pt[1]) &&
    pt[0] >= -10 &&
    pt[0] <= 15 &&
    pt[1] >= 40 &&
    pt[1] <= 53
  );
}

function checkSources(ids, certainty, ctx) {
  if (!Array.isArray(ids)) {
    errors.push(`${ctx}: sourceIds must be an array`);
    return;
  }
  if (certainty !== 'unknown' && ids.length === 0) {
    errors.push(`${ctx}: non-unknown claim must cite at least one sourceId`);
  }
  for (const sid of ids) {
    if (!sourceIds.has(sid)) {
      errors.push(`${ctx}: unknown sourceId "${sid}"`);
    }
  }
}

function checkClaim(claim, ctx) {
  if (!claim.statement || typeof claim.statement !== 'string') {
    errors.push(`${ctx}: missing claim statement`);
  }
  if (!VALID_CERTAINTIES.has(claim.certainty)) {
    errors.push(`${ctx}: invalid certainty "${claim.certainty}"`);
  }
  checkDate(claim.date, ctx);
  checkSources(claim.sourceIds, claim.certainty, ctx);
}

// 1. Sources
for (const s of sources) {
  checkDate(s.date, `source:${s.id}`);
  if (!VALID_SOURCE_CATEGORIES.has(s.sourceCategory)) {
    errors.push(`source:${s.id}: invalid sourceCategory "${s.sourceCategory}"`);
  }
}

// 2. Locations
for (const loc of locations) {
  if (!isValidCoordPair(loc.coords)) {
    errors.push(`location:${loc.id}: invalid or out-of-region coords ${JSON.stringify(loc.coords)}`);
  }
  if (loc.image?.url && !loc.image?.caption) {
    errors.push(`location:${loc.id}: image.url requires image.caption attribution`);
  }
  for (const c of loc.claims || []) {
    checkClaim(c, `location:${loc.id}:${c.id}`);
  }
}

// 3. Figures & presences
for (const fig of figures) {
  checkDate(fig.dates, `figure:${fig.id}:dates`);
  if (fig.image?.url && !fig.image?.caption) {
    errors.push(`figure:${fig.id}: image.url requires image.caption attribution`);
  }
  for (const p of fig.presences || []) {
    if (!locationIds.has(p.locationId)) {
      errors.push(`figure:${fig.id}: unknown presence locationId "${p.locationId}"`);
    }
    if (!VALID_CERTAINTIES.has(p.certainty)) {
      errors.push(`figure:${fig.id}: invalid presence certainty "${p.certainty}"`);
    }
    checkDate(p.date, `figure:${fig.id}:presence:${p.locationId}`);
    checkSources(p.sourceIds, p.certainty, `figure:${fig.id}:presence:${p.locationId}`);
  }
  for (const c of fig.claims || []) {
    checkClaim(c, `figure:${fig.id}:${c.id}`);
  }
}

// 4. Events
for (const ev of events) {
  checkDate(ev.date, `event:${ev.id}`);
  for (const lid of ev.locationIds || []) {
    if (!locationIds.has(lid)) errors.push(`event:${ev.id}: unknown locationId "${lid}"`);
  }
  for (const fid of ev.figureIds || []) {
    if (!figureIds.has(fid)) errors.push(`event:${ev.id}: unknown figureId "${fid}"`);
  }
  for (const fid of ev.associatedFigureIds || []) {
    if (!figureIds.has(fid)) errors.push(`event:${ev.id}: unknown associatedFigureId "${fid}"`);
  }
  for (const iid of ev.institutionIds || []) {
    if (!institutionIds.has(iid)) errors.push(`event:${ev.id}: unknown institutionId "${iid}"`);
  }
  for (const ideaId of ev.ideaIds || []) {
    if (!ideaIds.has(ideaId)) errors.push(`event:${ev.id}: unknown ideaId "${ideaId}"`);
  }
  for (const c of ev.claims || []) {
    checkClaim(c, `event:${ev.id}:${c.id}`);
  }
}

// 5. Institutions
for (const inst of institutions) {
  checkDate(inst.activeRange, `institution:${inst.id}:activeRange`);
  if (inst.headquartersLocationId && !locationIds.has(inst.headquartersLocationId)) {
    errors.push(`institution:${inst.id}: unknown headquartersLocationId "${inst.headquartersLocationId}"`);
  }
  for (const c of inst.claims || []) {
    checkClaim(c, `institution:${inst.id}:${c.id}`);
  }
}

// 6. Ideas
for (const idea of ideas) {
  for (const fid of idea.proponentIds || []) {
    if (!figureIds.has(fid)) errors.push(`idea:${idea.id}: unknown proponentId "${fid}"`);
  }
  for (const fid of idea.opponentIds || []) {
    if (!figureIds.has(fid)) errors.push(`idea:${idea.id}: unknown opponentId "${fid}"`);
  }
  for (const eid of idea.eventIds || []) {
    if (!eventIds.has(eid)) errors.push(`idea:${idea.id}: unknown eventId "${eid}"`);
  }
  checkSources(idea.sourceIds, 'documented', `idea:${idea.id}`);
}

// 7. Relationships
for (const rel of relationships) {
  if (rel.fromId === rel.toId) errors.push(`relationship:${rel.id}: self-referential relationship`);
  if (!figureIds.has(rel.fromId)) errors.push(`relationship:${rel.id}: unknown fromId "${rel.fromId}"`);
  if (!figureIds.has(rel.toId)) errors.push(`relationship:${rel.id}: unknown toId "${rel.toId}"`);
  checkClaim(rel, `relationship:${rel.id}`);
}

// 8. Journeys
for (const j of journeys) {
  let prevStart = '';
  for (let idx = 0; idx < (j.stops || []).length; idx++) {
    const stop = j.stops[idx];
    if (stop.step !== idx + 1) {
      errors.push(`journey:${j.id}:stop:${stop.step}: expected sequential step ${idx + 1}`);
    }
    if (stop.date?.start && prevStart && String(stop.date.start) < prevStart) {
      errors.push(`journey:${j.id}:stop:${stop.step}: out-of-order chronology (${stop.date.start} < ${prevStart})`);
    }
    if (stop.date?.start) prevStart = String(stop.date.start);
    if (!eventIds.has(stop.eventId)) errors.push(`journey:${j.id}:stop:${stop.step}: unknown eventId "${stop.eventId}"`);
    if (!locationIds.has(stop.locationId)) errors.push(`journey:${j.id}:stop:${stop.step}: unknown locationId "${stop.locationId}"`);
    for (const fid of stop.figureIds || []) {
      if (!figureIds.has(fid)) errors.push(`journey:${j.id}:stop:${stop.step}: unknown figureId "${fid}"`);
    }
    checkDate(stop.date, `journey:${j.id}:stop:${stop.step}`);
    if (!VALID_CERTAINTIES.has(stop.certainty)) {
      errors.push(`journey:${j.id}:stop:${stop.step}: invalid certainty "${stop.certainty}"`);
    }
    if (typeof stop.readingTimeSec !== 'number' || stop.readingTimeSec <= 0) {
      errors.push(`journey:${j.id}:stop:${stop.step}: missing positive readingTimeSec`);
    }
    if (
      !stop.route ||
      !Array.isArray(stop.route.waypoints) ||
      !stop.route.waypoints.every(isValidCoordPair) ||
      !VALID_CERTAINTIES.has(stop.route.certainty)
    ) {
      errors.push(`journey:${j.id}:stop:${stop.step}: invalid route object, waypoints, or route.certainty`);
    }
    checkSources(stop.sourceIds, stop.certainty, `journey:${j.id}:stop:${stop.step}`);
  }
}

// 9. Orphaned sources check
const referencedSources = new Set();
const collectSourceRefs = (node) => {
  if (!node) return;
  if (Array.isArray(node)) node.forEach(collectSourceRefs);
  else if (typeof node === 'object') {
    if (Array.isArray(node.sourceIds)) node.sourceIds.forEach((id) => referencedSources.add(id));
    Object.values(node).forEach(collectSourceRefs);
  }
};
[locations, figures, events, institutions, ideas, relationships, journeys].forEach(collectSourceRefs);
for (const s of sources) {
  if (!referencedSources.has(s.id)) {
    errors.push(`source:${s.id}: unused/orphaned source`);
  }
}

if (errors.length > 0) {
  console.error('Data integrity check FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log(
  `Data integrity check PASSED: ${sources.length} sources, ${locations.length} locations, ` +
    `${figures.length} figures, ${events.length} events, ${institutions.length} institutions, ` +
    `${ideas.length} ideas, ${relationships.length} relationships, ${journeys.length} journeys.`
);
