/**
 * Narrative-driven Journey Playback Engine.
 * Supports manual progression by default, opt-in autonomous playback,
 * reading-time-aware dwell, speed control, and auto-pause on reader interaction.
 */

export function getStopPathCoords(journey, toIndex, locById) {
  const stop = journey.stops[toIndex];
  if (!stop) return [];
  if (stop.waypoints && stop.waypoints.length >= 2) return stop.waypoints;
  const from = locById.get(journey.stops[toIndex - 1]?.locationId)?.coords;
  const to = locById.get(stop.locationId)?.coords;
  return from && to ? [from, to] : [];
}

export function interpolateAlongPolyline(coords, t) {
  if (!coords || coords.length === 0) return { point: null, partialLine: [] };
  if (coords.length === 1 || t <= 0) return { point: coords[0], partialLine: [coords[0]] };
  if (t >= 1) return { point: coords[coords.length - 1], partialLine: coords };

  const segLengths = [];
  let total = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const dx = coords[i + 1][0] - coords[i][0];
    const dy = coords[i + 1][1] - coords[i][1];
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }

  const targetDist = total * t;
  let acc = 0;
  const partialLine = [coords[0]];
  for (let i = 0; i < segLengths.length; i++) {
    const segLen = segLengths[i];
    if (acc + segLen >= targetDist) {
      const localT = segLen === 0 ? 0 : (targetDist - acc) / segLen;
      const pt = [
        coords[i][0] + (coords[i + 1][0] - coords[i][0]) * localT,
        coords[i][1] + (coords[i + 1][1] - coords[i][1]) * localT
      ];
      partialLine.push(pt);
      return { point: pt, partialLine };
    }
    acc += segLen;
    partialLine.push(coords[i + 1]);
  }
  return { point: coords[coords.length - 1], partialLine: coords };
}

export function getJourneyRouteSegments(journey, upToIndex, locById, partialCoords = null) {
  const segments = [];
  for (let i = 1; i <= upToIndex; i++) {
    const path = getStopPathCoords(journey, i, locById);
    if (path.length >= 2) {
      segments.push({
        coords: path,
        certaintyLevel: journey.stops[i].routeCertaintyLevel || 'estimate'
      });
    }
  }
  if (partialCoords && partialCoords.length >= 2 && upToIndex < journey.stops.length - 1) {
    segments.push({
      coords: partialCoords,
      certaintyLevel: journey.stops[upToIndex + 1].routeCertaintyLevel || 'estimate'
    });
  }
  return segments;
}

export function estimateStopReadingSec(stop) {
  if (typeof stop.readingTimeSec === 'number' && stop.readingTimeSec > 0) {
    return stop.readingTimeSec;
  }
  const text = `${stop.scene || ''} ${stop.narrative || ''} ${stop.whyItMattered || ''}`.trim();
  const words = text ? text.split(/\s+/).length : 30;
  return Math.max(8, Math.round(words / 3.2));
}

export function createPlaybackEngine({
  getJourney,
  getStopIndex,
  setStopIndex,
  getSpeed,
  locById,
  onProgress,
  onStopReached,
  onFinished,
  onPausedByUser
}) {
  let rafId = 0;
  let lastFrameTime = 0;
  let isPlaying = false;
  let phase = 'dwelling'; // 'dwelling' | 'traveling'
  let phaseElapsedMs = 0;
  let legProgress = 0;
  let dwellProgress = 0;

  const TRAVEL_MS = 2400;

  function tick(now) {
    if (!isPlaying) return;
    if (!lastFrameTime) lastFrameTime = now;
    const dt = (now - lastFrameTime) * getSpeed();
    lastFrameTime = now;

    const journey = getJourney();
    const stopIndex = getStopIndex();
    const stop = journey.stops[stopIndex];
    const dwellMs = estimateStopReadingSec(stop) * 1000;

    if (phase === 'dwelling') {
      phaseElapsedMs += dt;
      dwellProgress = Math.min(1, phaseElapsedMs / dwellMs);
      const remainingSec = Math.max(0, Math.ceil((dwellMs - phaseElapsedMs) / (1000 * getSpeed())));
      onProgress({
        phase: 'dwelling',
        legProgress: 0,
        dwellProgress,
        remainingSec,
        point: null,
        partialLine: null
      });

      if (phaseElapsedMs >= dwellMs) {
        if (stopIndex >= journey.stops.length - 1) {
          pause(false);
          if (onFinished) onFinished();
          return;
        }
        phase = 'traveling';
        phaseElapsedMs = 0;
        dwellProgress = 0;
      }
    } else if (phase === 'traveling') {
      phaseElapsedMs += dt;
      const t = Math.min(1, phaseElapsedMs / TRAVEL_MS);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      legProgress = eased;

      const path = getStopPathCoords(journey, stopIndex + 1, locById);
      const { point, partialLine } = interpolateAlongPolyline(path, eased);
      onProgress({
        phase: 'traveling',
        legProgress,
        dwellProgress: 0,
        remainingSec: 0,
        point,
        partialLine
      });

      if (t >= 1) {
        setStopIndex(stopIndex + 1);
        legProgress = 0;
        phase = 'dwelling';
        phaseElapsedMs = 0;
        if (onStopReached) onStopReached(stopIndex + 1);
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  function start() {
    const journey = getJourney();
    if (getStopIndex() >= journey.stops.length - 1) {
      setStopIndex(0);
    }
    isPlaying = true;
    phase = 'dwelling';
    phaseElapsedMs = 0;
    legProgress = 0;
    dwellProgress = 0;
    lastFrameTime = 0;
    rafId = requestAnimationFrame(tick);
  }

  function pause(notify = true) {
    if (!isPlaying) return;
    isPlaying = false;
    legProgress = 0;
    dwellProgress = 0;
    cancelAnimationFrame(rafId);
    if (notify && onPausedByUser) onPausedByUser();
  }

  return {
    start,
    pause,
    isActive: () => isPlaying,
    getLegProgress: () => legProgress,
    getDwellProgress: () => dwellProgress
  };
}
