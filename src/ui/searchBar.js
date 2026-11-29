import { t } from '../data/i18n.js';

export function initSearchBar({
  inputEl,
  resultsEl,
  getData,
  onSelectFigure,
  onSelectLocation,
  onSelectMoment,
  onSelectIdea,
  onSelectJourney
}) {
  if (!inputEl || !resultsEl) return;

  function closeResults() {
    resultsEl.hidden = true;
    resultsEl.innerHTML = '';
    inputEl.setAttribute('aria-expanded', 'false');
  }

  function runSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      closeResults();
      return;
    }

    const { figures, locations, moments, ideas, institutions, journeys } = getData();
    const matches = [];
    figures.forEach((f) => {
      if (`${f.name} ${f.role} ${f.faction1789}`.toLowerCase().includes(q)) {
        matches.push({ kind: t('kindFigure'), label: f.name, action: () => onSelectFigure(f.id) });
      }
    });
    locations.forEach((l) => {
      if (`${l.name} ${l.category} ${l.district}`.toLowerCase().includes(q)) {
        matches.push({ kind: t('kindLocation'), label: l.name, action: () => onSelectLocation(l) });
      }
    });
    moments.forEach((m, idx) => {
      if (`${m.label} ${m.title} ${m.climate}`.toLowerCase().includes(q)) {
        matches.push({ kind: t('kindEvent'), label: `${m.label}: ${m.title}`, action: () => onSelectMoment(idx) });
      }
    });
    (ideas || []).forEach((idea) => {
      if (`${idea.name} ${idea.summary}`.toLowerCase().includes(q)) {
        matches.push({ kind: t('kindIdea'), label: idea.name, action: () => onSelectIdea(idea.id) });
      }
    });
    (institutions || []).forEach((inst) => {
      if (`${inst.name} ${inst.description}`.toLowerCase().includes(q)) {
        matches.push({
          kind: t('kindInstitution'),
          label: inst.name,
          action: () => onSelectLocation(locations.find((l) => l.id === inst.headquartersLocationId) || locations[0])
        });
      }
    });
    (journeys || []).forEach((j) => {
      if (`${j.title} ${j.subtitle}`.toLowerCase().includes(q)) {
        matches.push({ kind: t('kindJourney'), label: j.title, action: () => onSelectJourney(j.id) });
      }
    });

    resultsEl.innerHTML = '';
    if (matches.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'search-result-item';
      const span = document.createElement('span');
      span.textContent = t('noSearchMatches');
      empty.appendChild(span);
      resultsEl.appendChild(empty);
    } else {
      matches.slice(0, 9).forEach((m) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'option';
        btn.className = 'search-result-item';
        const labelSpan = document.createElement('span');
        labelSpan.textContent = m.label;
        const kindSpan = document.createElement('span');
        kindSpan.className = 'search-result-kind';
        kindSpan.textContent = m.kind;
        btn.append(labelSpan, kindSpan);
        btn.addEventListener('click', () => {
          inputEl.value = '';
          closeResults();
          m.action();
        });
        resultsEl.appendChild(btn);
      });
    }
    resultsEl.hidden = false;
    inputEl.setAttribute('aria-expanded', 'true');
  }

  inputEl.addEventListener('input', () => runSearch(inputEl.value));
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResults();
      return;
    }
    if (e.key === 'ArrowDown' && !resultsEl.hidden) {
      const first = resultsEl.querySelector('button.search-result-item');
      if (first) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  resultsEl.addEventListener('keydown', (e) => {
    const items = [...resultsEl.querySelectorAll('button.search-result-item')];
    const idx = items.indexOf(document.activeElement);
    if (e.key === 'Escape') {
      closeResults();
      inputEl.focus();
    } else if (e.key === 'ArrowDown' && idx >= 0 && idx < items.length - 1) {
      e.preventDefault();
      items[idx + 1].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (idx > 0) items[idx - 1].focus();
      else inputEl.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.atlas-search')) closeResults();
  });
}
