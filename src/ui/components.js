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

export function sanitizeUrl(url) {
  const raw = String(url ?? '').trim();
  if (!raw) return '';
  if (raw.startsWith('/') || raw.startsWith('./') || raw.startsWith('../')) return raw;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '';
  } catch {
    return '';
  }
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
  return `<span class="badge ${escapeHtml(info.badgeClass)}" title="${escapeHtml(info.description)}">${escapeHtml(info.symbol)} ${escapeHtml(customLabel || getEvidenceLabel(levelKey))}</span>`;
}

export function renderSourcesList(sources) {
  if (!sources || sources.length === 0) return '';
  return `
    <ul class="sources-list">
      ${sources.map((s) => `<li><strong>[${escapeHtml(s.type)}]</strong> <cite>${escapeHtml(s.title)}</cite> — ${escapeHtml(s.detail)}</li>`).join('')}
    </ul>
  `;
}

export function renderArchivalPlate(image, alt) {
  const safeUrl = sanitizeUrl(image?.url);
  if (!safeUrl) return '';
  return `
    <figure class="archival-plate">
      <img src="${escapeHtml(safeUrl)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">
      ${image.caption ? `<figcaption>${escapeHtml(image.caption)}</figcaption>` : ''}
    </figure>
  `;
}

export function bindImageFallbacks(root) {
  if (!root) return;
  root.querySelectorAll('.archival-plate img').forEach((img) => {
    img.addEventListener('error', () => {
      const fig = img.closest('figure');
      if (fig) {
        fig.style.display = 'none';
        fig.closest('.figure-folio-header')?.classList.remove('has-portrait');
      }
    });
  });
}

export function createEntityPill({ label, imageUrl, alt, onClick }) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'entity-pill';
  const safeUrl = sanitizeUrl(imageUrl);
  if (safeUrl) {
    const img = document.createElement('img');
    img.className = 'pill-thumb';
    img.src = safeUrl;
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
    const safeImg = sanitizeUrl(fig.image?.url);
    const mediaHtml = safeImg
      ? `<img class="portrait-card-img" src="${escapeHtml(safeImg)}" alt="Portrait of ${escapeHtml(fig.name)}" loading="lazy" decoding="async">`
      : `<div class="portrait-card-monogram" aria-hidden="true">${escapeHtml(initials)}</div>`;
    card.innerHTML = `
      ${mediaHtml}
      <div class="portrait-card-body">
        <span class="portrait-card-name">${escapeHtml(fig.name)}</span>
        <span class="portrait-card-role">${escapeHtml(fig.role)}</span>
        ${note ? `<span class="portrait-card-note">${escapeHtml(note)}</span>` : ''}
      </div>
    `;
    const imgEl = card.querySelector('img');
    if (imgEl) {
      imgEl.addEventListener('error', () => {
        imgEl.style.display = 'none';
      });
    }
    card.addEventListener('click', () => onSelectFigure(fig.id));
    grid.appendChild(card);
  });
  return grid;
}
