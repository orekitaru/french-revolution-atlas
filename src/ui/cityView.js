import { createEntityPill } from './components.js';
import { t } from '../data/i18n.js';

const CITY_THEMES = [
  { key: 'all', labelKey: 'themeAll' },
  { key: 'press', labelKey: 'themePress' },
  { key: 'markets', labelKey: 'themeMarkets' },
  { key: 'power', labelKey: 'themePower' }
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
    <p class="dossier-kicker">${t('urbanSnapshot')}</p>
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
      <summary>${t('revolutionaryInstitutions')} (${institutions.length})</summary>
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
          (item) =>
            `<button type="button" class="filter-pill" data-theme="${item.key}" aria-pressed="${cityTheme === item.key}">${t(item.labelKey)}</button>`
        )
        .join('')}
    </div>
    <div class="pill-list" id="city-landmarks"></div>
  `;

  function updateFilteredLandmarks(activeTheme) {
    const filteredLocs =
      activeTheme === 'all' ? locations : locations.filter((l) => l.theme === activeTheme);
    const siteNoun = filteredLocs.length === 1 ? t('siteSingular') : t('sitePlural');
    container.querySelector('#city-theme-heading').textContent = `${t('filterByCategory')} (${filteredLocs.length} ${siteNoun})`;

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
