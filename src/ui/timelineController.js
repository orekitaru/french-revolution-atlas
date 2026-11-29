/**
 * Manages the multi-year chronology bar: year filter pills,
 * scrollable date ticks, range slider, and active date/climate readout.
 */
export function createTimelineController({
  sliderEl,
  dateEl,
  climateEl,
  ticksEl,
  yearPillEls,
  moments,
  getState,
  onSelectMoment,
  onYearFilterChange
}) {
  function getFilteredMoments() {
    const { yearFilter } = getState();
    if (!yearFilter || yearFilter === 'all') return moments;
    return moments.filter((m) => m.year === yearFilter);
  }

  function rebuildTicks() {
    const filtered = getFilteredMoments();
    ticksEl.innerHTML = '';
    filtered.forEach((m) => {
      const globalIdx = moments.indexOf(m);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tick-btn';
      btn.dataset.globalIdx = String(globalIdx);
      btn.textContent = m.label;
      btn.addEventListener('click', () => onSelectMoment(globalIdx));
      ticksEl.appendChild(btn);
    });
  }

  function sync() {
    const { momentIndex } = getState();
    const currentMoment = moments[momentIndex];
    const filtered = getFilteredMoments();
    const filteredIdx = Math.max(0, filtered.indexOf(currentMoment));

    dateEl.textContent = currentMoment.label;
    climateEl.textContent = currentMoment.climate;

    sliderEl.min = '0';
    sliderEl.max = String(Math.max(0, filtered.length - 1));
    sliderEl.value = String(filteredIdx);
    sliderEl.style.setProperty('--attr-min', sliderEl.min);
    sliderEl.style.setProperty('--attr-max', sliderEl.max);
    sliderEl.style.setProperty('--control-value', sliderEl.value);
    sliderEl.setAttribute('aria-valuetext', `${currentMoment.label}: ${currentMoment.title}`);

    [...ticksEl.children].forEach((btn) => {
      if (Number(btn.dataset.globalIdx) === momentIndex) {
        btn.setAttribute('aria-current', 'step');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  sliderEl.addEventListener('input', () => {
    const filtered = getFilteredMoments();
    const target = filtered[Number(sliderEl.value)];
    if (target) {
      onSelectMoment(moments.indexOf(target));
    }
  });

  yearPillEls.forEach((pill) => {
    pill.addEventListener('click', () => {
      const nextYear = pill.dataset.year || 'all';
      yearPillEls.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
      onYearFilterChange(nextYear);
      rebuildTicks();
      const filtered = getFilteredMoments();
      const currentMoment = moments[getState().momentIndex];
      if (filtered.length > 0 && !filtered.includes(currentMoment)) {
        onSelectMoment(moments.indexOf(filtered[0]));
      } else {
        sync();
      }
    });
  });

  rebuildTicks();

  return {
    sync,
    rebuildTicks,
    getFilteredMoments
  };
}
