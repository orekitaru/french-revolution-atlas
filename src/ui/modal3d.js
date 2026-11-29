import { attachLightDismissFallback } from './components.js';

export function createModal3DController({
  dialogEl,
  stageEl,
  infoEl,
  toggleRotateBtn,
  resetViewBtn,
  onBeforeOpen
}) {
  let viewer = null;
  let autoRotate = true;

  attachLightDismissFallback(dialogEl);

  function renderHotspotInfo(hs) {
    if (!infoEl || !hs) return;
    infoEl.innerHTML = `
      <span class="dossier-kicker">Hotspot ${hs.num} of 5</span>
      <h2>${hs.title}</h2>
      <p>${hs.detail}</p>
      <hr class="divider">
      <p><strong>Tip:</strong> Click any numbered pin on the fortress to fly the camera directly to that site.</p>
    `;
  }

  async function open(media3D) {
    if (!media3D || media3D.component !== 'bastille3d') return;
    if (onBeforeOpen) onBeforeOpen();
    dialogEl.showModal();
    if (viewer) viewer.dispose();
    if (infoEl) {
      infoEl.innerHTML = '<p class="dossier-subtitle">Loading 3D fortress model…</p>';
    }
    try {
      const { mountBastille3D } = await import('../components/bastille3d.js');
      if (!dialogEl.open) return;
      viewer = mountBastille3D(stageEl, renderHotspotInfo);
      autoRotate = true;
      toggleRotateBtn.setAttribute('aria-pressed', 'true');
      viewer.setAutoRotate(true);
    } catch {
      if (infoEl) {
        infoEl.innerHTML =
          '<p class="dossier-subtitle">3D WebGL view could not be initialized in this browser.</p>';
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
