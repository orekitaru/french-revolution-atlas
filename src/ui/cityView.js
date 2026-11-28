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
  const filteredLocs =
    cityTheme === 'all' ? locations : locations.filter((l) => l.theme === cityTheme);
  const siteNoun = filteredLocs.length === 1 ? 'site' : 'sites';

  container.innerHTML = `
    <p class="dossier-kicker">Urban Snapshot · Paris, 1789</p>
    <h2 class="dossier-title">${cityContext.title}</h2>
    <p class="dossier-body">${cityContext.summary}</p>
    <div class="city-grid">
      ${cityContext.pillars
        .map(
          (p) => `
          <div class="city-card">
            <h3>${p.label}</h3>
            <p>${p.detail}</p>
          </div>
        `
        )
        .join('')}
    </div>
    <details class="archival-details">
      <summary>1789 Institutions &amp; Bodies (${institutions.length})</summary>
      <ul class="perspectives-list">
        ${institutions
          .map(
            (inst) =>
              `<li><strong>${inst.name} (${inst.activeRange?.display || ''})</strong>${inst.description}</li>`
          )
          .join('')}
      </ul>
    </details>
    <p class="section-label" style="margin-top:0.9rem;">Explore Paris by Theme (${filteredLocs.length} ${siteNoun})</p>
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

  container.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => onThemeChange(btn.dataset.theme));
  });

  const list = container.querySelector('#city-landmarks');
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
