import { createEntityPill } from './components.js';

const CITY_THEMES = [
  { key: 'all', label: 'All Sites' },
  { key: 'press', label: 'Press & Cafés' },
  { key: 'markets', label: 'Bread & Markets' },
  { key: 'power', label: 'Royal & Citizen Power' }
];

export function renderCityView({
  container,
  cityTheme,
  cityContext,
  locations,
  institutions,
  onThemeChange,
  onSelectLocation
}) {
  container.innerHTML = `
    <p class="dossier-kicker">Urban Snapshot · Paris, 1789</p>
    <h2 class="dossier-title">${cityContext.title}</h2>
    <p class="dossier-body">${cityContext.summary}</p>
    <div class="city-gazetteer">
      ${cityContext.pillars
        .map(
          (p, i) => `
          <div class="gazetteer-entry">
            <h3>${['I', 'II', 'III', 'IV'][i] || i + 1}. ${p.label}</h3>
            <p>${p.detail}</p>
          </div>
        `
        )
        .join('')}
    </div>
    <details class="archival-details">
      <summary>Revolutionary Institutions &amp; Bodies (${institutions.length})</summary>
      <ul class="perspectives-list">
        ${institutions
          .map(
            (inst) =>
              `<li><strong>${inst.name} (${inst.activeRange?.display || ''})</strong>${inst.description}</li>`
          )
          .join('')}
      </ul>
    </details>
    <p class="section-label" id="city-theme-heading" style="margin-top:0.9rem;"></p>
    <div class="city-filters" role="group" aria-label="Filter 1789 landmarks by theme">
      ${CITY_THEMES
        .map(
          (t) =>
            `<button type="button" class="filter-pill" data-theme="${t.key}" aria-pressed="${cityTheme === t.key}">${t.label}</button>`
        )
        .join('')}
    </div>
    <div class="pill-list" id="city-landmarks"></div>
  `;

  function updateFilteredLandmarks(activeTheme) {
    const filteredLocs =
      activeTheme === 'all' ? locations : locations.filter((l) => l.theme === activeTheme);
    const siteNoun = filteredLocs.length === 1 ? 'site' : 'sites';
    container.querySelector('#city-theme-heading').textContent = `Filter Locations by Category (${filteredLocs.length} ${siteNoun})`;

    container.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.theme === activeTheme));
    });

    const list = container.querySelector('#city-landmarks');
    list.innerHTML = '';
    filteredLocs.forEach((loc) => {
      list.appendChild(
        createEntityPill({
          label: loc.name,
          imageUrl: loc.image?.url,
          onClick: () => onSelectLocation(loc)
        })
      );
    });
  }

  container.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTheme = btn.dataset.theme;
      updateFilteredLandmarks(nextTheme);
      if (onThemeChange) onThemeChange(nextTheme);
    });
  });

  updateFilteredLandmarks(cityTheme);
}
