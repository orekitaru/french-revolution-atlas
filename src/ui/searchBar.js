export function initSearchBar({
  inputEl,
  resultsEl,
  figures,
  locations,
  moments,
  ideas,
  institutions,
  journeys,
  onSelectFigure,
  onSelectLocation,
  onSelectMoment,
  onSelectIdea,
  onSelectJourney
}) {
  if (!inputEl || !resultsEl) return;

  function runSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      resultsEl.hidden = true;
      resultsEl.innerHTML = '';
      return;
    }

    const matches = [];
    figures.forEach((f) => {
      if (`${f.name} ${f.role} ${f.faction1789}`.toLowerCase().includes(q)) {
        matches.push({ kind: 'Figure', label: f.name, action: () => onSelectFigure(f.id) });
      }
    });
    locations.forEach((l) => {
      if (`${l.name} ${l.category} ${l.district}`.toLowerCase().includes(q)) {
        matches.push({ kind: 'Location', label: l.name, action: () => onSelectLocation(l) });
      }
    });
    moments.forEach((m, idx) => {
      if (`${m.label} ${m.title} ${m.climate}`.toLowerCase().includes(q)) {
        matches.push({ kind: 'Historical Event', label: `${m.label}: ${m.title}`, action: () => onSelectMoment(idx) });
      }
    });
    (ideas || []).forEach((idea) => {
      if (`${idea.name} ${idea.summary}`.toLowerCase().includes(q)) {
        matches.push({ kind: 'Idea', label: idea.name, action: () => onSelectIdea(idea.id) });
      }
    });
    (institutions || []).forEach((inst) => {
      if (`${inst.name} ${inst.description}`.toLowerCase().includes(q)) {
        matches.push({
          kind: 'Institution',
          label: inst.name,
          action: () => onSelectLocation(locations.find((l) => l.id === inst.headquartersLocationId) || locations[0])
        });
      }
    });
    (journeys || []).forEach((j) => {
      if (`${j.title} ${j.subtitle}`.toLowerCase().includes(q)) {
        matches.push({ kind: 'Journey', label: j.title, action: () => onSelectJourney(j.id) });
      }
    });

    resultsEl.innerHTML = '';
    if (matches.length === 0) {
      resultsEl.innerHTML = '<div class="search-result-item"><span>No matching records (1789–1792)</span></div>';
    } else {
      matches.slice(0, 9).forEach((m) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'search-result-item';
        const labelSpan = document.createElement('span');
        labelSpan.textContent = m.label;
        const kindSpan = document.createElement('span');
        kindSpan.className = 'search-result-kind';
        kindSpan.textContent = m.kind;
        btn.append(labelSpan, kindSpan);
        btn.addEventListener('click', () => {
          inputEl.value = '';
          resultsEl.hidden = true;
          m.action();
        });
        resultsEl.appendChild(btn);
      });
    }
    resultsEl.hidden = false;
  }

  inputEl.addEventListener('input', () => runSearch(inputEl.value));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.atlas-search')) resultsEl.hidden = true;
  });
}
