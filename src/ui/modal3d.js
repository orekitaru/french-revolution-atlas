import { attachLightDismissFallback, escapeHtml } from './components.js';
import { t } from '../data/i18n.js';

export function createModal3DController({
  dialogEl,
  stageEl,
  infoEl,
  toggleRotateBtn,
  resetViewBtn,
  onBeforeOpen
}) {
  let viewer = null;
  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoRotate = !prefersReducedMotion();

  attachLightDismissFallback(dialogEl);

  function renderHotspotInfo(hs) {
    if (!infoEl || !hs) return;
    infoEl.innerHTML = `
      <span class="dossier-kicker">${escapeHtml(t('bastilleHotspotMeta'))} ${escapeHtml(hs.num)} / 5</span>
      <h2>${escapeHtml(hs.title)}</h2>
      <p>${escapeHtml(hs.detail)}</p>
      <hr class="divider">
      <p>${escapeHtml(t('bastilleHotspotTip'))}</p>
    `;
  }

  async function open(media3D) {
    if (!media3D || media3D.component !== 'bastille3d') return;
    if (onBeforeOpen) onBeforeOpen();
    dialogEl.showModal();
    if (viewer) viewer.dispose();
    if (infoEl) {
      infoEl.innerHTML = `<p class="dossier-subtitle">${escapeHtml(t('bastilleLoading'))}</p>`;
    }
    try {
      const { mountBastille3D } = await import('../components/bastille3d.js');
      if (!dialogEl.open) return;
      viewer = mountBastille3D(stageEl, renderHotspotInfo);
      autoRotate = !prefersReducedMotion();
      toggleRotateBtn.setAttribute('aria-pressed', String(autoRotate));
      viewer.setAutoRotate(autoRotate);
    } catch {
      if (infoEl) {
        infoEl.innerHTML = `<p class="dossier-subtitle">${escapeHtml(t('bastilleError'))}</p>`;
      }
    }
  }

  dialogEl.addEventListener('close', () => {
    if (viewer) {
      viewer.dispose();
      viewer = null;
    }
  });

  toggleRotateBtn.addEventListener('click', () => {
    autoRotate = !autoRotate;
    toggleRotateBtn.setAttribute('aria-pressed', String(autoRotate));
    if (viewer) viewer.setAutoRotate(autoRotate);
  });

  resetViewBtn.addEventListener('click', () => {
    if (viewer) viewer.resetView();
  });

  return { open };
}
