import { EVIDENCE_LEVELS } from '../data/atlasStore.js';
import { getEvidenceLabel } from '../data/i18n.js';

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function attachLightDismissFallback(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
  const outside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = outside(e);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && outside(e)) dialog.close();
  });
}

export function renderEvidenceBadge(levelKey, customLabel = null) {
  const info = EVIDENCE_LEVELS[levelKey] || EVIDENCE_LEVELS.documented;
  return `<span class="badge ${info.badgeClass}" title="${info.description}">${info.symbol} ${customLabel || getEvidenceLabel(levelKey)}</span>`;
}

export function renderSourcesList(sources) {
  if (!sources || sources.length === 0) return '';
  return `
    <ul class="sources-list">
      ${sources.map((s) => `<li><strong>[${s.type}]</strong> <cite>${s.title}</cite> — ${s.detail}</li>`).join('')}
    </ul>
  `;
}

export function renderArchivalPlate(image, alt) {
  if (!image?.url) return '';
  return `
    <figure class="archival-plate">
      <img src="${image.url}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" onerror="const fig=this.closest('figure'); if(fig){fig.style.display='none'; fig.closest('.figure-folio-header')?.classList.remove('has-portrait');}">
      ${image.caption ? `<figcaption>${escapeHtml(image.caption)}</figcaption>` : ''}
    </figure>
  `;
}

export function createEntityPill({ label, imageUrl, alt, onClick }) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'entity-pill';
  if (imageUrl) {
    const img = document.createElement('img');
    img.className = 'pill-thumb';
    img.src = imageUrl;
    img.alt = alt || '';
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      img.style.display = 'none';
    });
    btn.appendChild(img);
  }
  const span = document.createElement('span');
  span.textContent = label;
  btn.appendChild(span);
  btn.addEventListener('click', onClick);
  return btn;
}

export function createPortraitGrid(figureIds, figById, roleOverrides = null, onSelectFigure) {
  const grid = document.createElement('div');
  grid.className = 'portrait-grid';

  figureIds.forEach((id) => {
    const fig = figById.get(id);
    if (!fig) return;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'portrait-card';
    const note = roleOverrides?.[id] || '';
    const initials = fig.name
      .split(/\s+/)
      .filter((w) => w.length > 2 || w[0] === w[0].toUpperCase())
      .slice(0, 3)
      .map((w) => w[0].toUpperCase())
      .join('');
    const mediaHtml = fig.image?.url
      ? `<img class="portrait-card-img" src="${fig.image.url}" alt="Portrait of ${fig.name}" loading="lazy" decoding="async" onerror="this.style.display='none'">`
      : `<div class="portrait-card-monogram" aria-hidden="true">${initials}</div>`;
    card.innerHTML = `
      ${mediaHtml}
      <div class="portrait-card-body">
        <span class="portrait-card-name">${fig.name}</span>
        <span class="portrait-card-role">${fig.role}</span>
        ${note ? `<span class="portrait-card-note">${note}</span>` : ''}
      </div>
    `;
    card.addEventListener('click', () => onSelectFigure(fig.id));
    grid.appendChild(card);
  });
  return grid;
}
