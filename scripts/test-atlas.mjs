import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  estimateStopReadingSec,
  interpolateAlongPolyline,
  getStopPathCoords,
  getJourneyRouteSegments
} from '../src/journey/playbackEngine.js';

const readModel = (name) =>
  JSON.parse(fs.readFileSync(path.resolve('src/data/model', name), 'utf8'));

test('interpolateAlongPolyline handles endpoints and midpoint', () => {
  const line = [
    [2.0, 48.0],
    [4.0, 50.0]
  ];
  const start = interpolateAlongPolyline(line, 0);
  assert.deepEqual(start.point, [2.0, 48.0]);
  const mid = interpolateAlongPolyline(line, 0.5);
  assert.equal(mid.point[0], 3.0);
  assert.equal(mid.point[1], 49.0);
  const end = interpolateAlongPolyline(line, 1);
  assert.deepEqual(end.point, [4.0, 50.0]);
});

test('estimateStopReadingSec respects explicit readingTimeSec and falls back to word count', () => {
  assert.equal(estimateStopReadingSec({ readingTimeSec: 22 }), 22);
  assert.equal(estimateStopReadingSec({ scene: 'Short scene.' }), 8);
});

test('getStopPathCoords and getJourneyRouteSegments preserve route certainty', () => {
  const locById = new Map([
    ['a', { coords: [2.1, 48.8] }],
    ['b', { coords: [2.3, 48.9] }]
  ]);
  const journey = {
    stops: [
      { locationId: 'a', waypoints: [[2.1, 48.8]], routeCertaintyLevel: 'documented' },
      { locationId: 'b', waypoints: [[2.1, 48.8], [2.2, 48.85], [2.3, 48.9]], routeCertaintyLevel: 'estimate' }
    ]
  };
  assert.equal(getStopPathCoords(journey, 1, locById).length, 3);
  const segs = getJourneyRouteSegments(journey, 1, locById);
  assert.equal(segs.length, 1);
  assert.equal(segs[0].certaintyLevel, 'estimate');
});

test('1789-1792 historical dataset covers all required periods and institutional distinctions', () => {
  const events = readModel('events.json');
  const institutions = readModel('institutions.json');
  const sources = readModel('sources.json');

  const years = new Set(events.map((e) => e.date.start.slice(0, 4)));
  assert.deepEqual([...years].sort(), ['1789', '1790', '1791', '1792']);

  const instMap = new Map(institutions.map((i) => [i.id, i]));
  assert.equal(instMap.get('jacobin-club')?.headquartersLocationId, 'jacobin-convent');
  assert.equal(instMap.get('legislative-assembly')?.headquartersLocationId, 'salle-du-manege');
  assert.equal(instMap.get('cordeliers-district')?.headquartersLocationId, 'cordeliers-convent');
  assert.ok(instMap.has('cordeliers-club'));
  assert.ok(instMap.has('insurrectionary-commune'));

  const aug26 = events.find((e) => e.id === 'aug-26');
  assert.ok(aug26);
  assert.ok(!aug26.sourceIds.includes('src-marat-ami-peuple'));
  assert.ok(sources.some((s) => s.id === 'src-gouges-declaration-1791'));

  const may05 = events.find((e) => e.id === 'may-05');
  assert.ok(may05 && !may05.figureIds.includes('maximilien-robespierre'));
  assert.ok(events.some((e) => e.id === 'jul-12-palais-royal'));
  assert.ok(events.some((e) => e.id === 'jul-12-tuileries'));
  assert.ok(events.some((e) => e.id === 'jul-14-invalides'));
  assert.ok(events.some((e) => e.id === 'jul-14-bastille'));
  assert.ok(events.some((e) => e.id === 'jul-14-hotel-de-ville'));
  const greatFear = events.find((e) => e.id === 'jul-20-great-fear');
  assert.ok(greatFear && !greatFear.locationIds.includes('bordeaux'));
});
