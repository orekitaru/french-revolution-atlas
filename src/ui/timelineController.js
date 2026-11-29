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
  let activeMoments = moments;

  function getFilteredMoments() {
    const { yearFilter } = getState();
    if (!yearFilter || yearFilter === 'all') return activeMoments;
    return activeMoments.filter((m) => m.year === yearFilter);
  }

  function rebuildTicks() {
    const filtered = getFilteredMoments();
    ticksEl.innerHTML = '';
    filtered.forEach((m) => {
      const globalIdx = activeMoments.indexOf(m);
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
    const currentMoment = activeMoments[momentIndex];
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
      onSelectMoment(activeMoments.indexOf(target));
    }
  });

  yearPillEls.forEach((pill) => {
    pill.addEventListener('click', () => {
      const nextYear = pill.dataset.year || 'all';
      yearPillEls.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
      onYearFilterChange(nextYear);
      ticksEl.addEventListener('keydown', (e) => {
    const btns = [...ticksEl.querySelectorAll('.tick-btn')];
    const idx = btns.indexOf(document.activeElement);
    if (idx < 0) return;
    let next = -1;
    if (e.key === 'ArrowRight') next = Math.min(btns.length - 1, idx + 1);
    else if (e.key === 'ArrowLeft') next = Math.max(0, idx - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = btns.length - 1;
    if (next >= 0) {
      e.preventDefault();
      btns[next].focus();
      onSelectMoment(Number(btns[next].dataset.globalIdx));
    }
  });

  rebuildTicks();
      const filtered = getFilteredMoments();
      const currentMoment = activeMoments[getState().momentIndex];
      if (filtered.length > 0 && !filtered.includes(currentMoment)) {
        onSelectMoment(activeMoments.indexOf(filtered[0]));
      } else {
        sync();
      }
    });
  });

  function setMoments(nextMoments) {
    if (nextMoments && nextMoments.length) {
      activeMoments = nextMoments;
      ticksEl.addEventListener('keydown', (e) => {
    const btns = [...ticksEl.querySelectorAll('.tick-btn')];
    const idx = btns.indexOf(document.activeElement);
    if (idx < 0) return;
    let next = -1;
    if (e.key === 'ArrowRight') next = Math.min(btns.length - 1, idx + 1);
    else if (e.key === 'ArrowLeft') next = Math.max(0, idx - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = btns.length - 1;
    if (next >= 0) {
      e.preventDefault();
      btns[next].focus();
      onSelectMoment(Number(btns[next].dataset.globalIdx));
    }
  });

  rebuildTicks();
      sync();
    }
  }

  ticksEl.addEventListener('keydown', (e) => {
    const btns = [...ticksEl.querySelectorAll('.tick-btn')];
    const idx = btns.indexOf(document.activeElement);
    if (idx < 0) return;
    let next = -1;
    if (e.key === 'ArrowRight') next = Math.min(btns.length - 1, idx + 1);
    else if (e.key === 'ArrowLeft') next = Math.max(0, idx - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = btns.length - 1;
    if (next >= 0) {
      e.preventDefault();
      btns[next].focus();
      onSelectMoment(Number(btns[next].dataset.globalIdx));
    }
  });

  rebuildTicks();

  return {
    sync,
    rebuildTicks,
    getFilteredMoments,
    setMoments
  };
}
