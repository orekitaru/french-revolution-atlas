import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const HOTSPOTS = [
  {
    id: 'forecourt',
    num: 1,
    title: 'Outer Forecourt & Drawbridge',
    detail: 'At 3:00 PM on July 14, insurgents cut the chains of the outer drawbridge and surged into the Cour du Gouvernement under heavy musket fire from the towers.',
    pos: [-11.5, 1.4, 0],
    cam: [-21, 10, 14]
  },
  {
    id: 'main-gate',
    num: 2,
    title: 'Grand Pont-Levis (Main Gate)',
    detail: 'Defected Gardes-Françaises hauled cannons up to this gate around 4:30 PM, forcing Governor de Launay to capitulate.',
    pos: [-8.2, 2.6, 0],
    cam: [-18, 9, 9]
  },
  {
    id: 'tour-liberte',
    num: 3,
    title: 'Tour de la Liberté',
    detail: 'One of the 8 cylindrical towers rising ~24 meters. Only 7 prisoners remained in the Bastille on July 14; the Marquis de Sade had been transferred from this tower ten days earlier.',
    pos: [-7.8, 6.8, 4.4],
    cam: [-15, 13, 15]
  },
  {
    id: 'courtyard',
    num: 4,
    title: 'Inner Courtyard & Powder Magazine',
    detail: 'Crowds marched from the Invalides seeking the 250 barrels of gunpowder stored inside. De Launay threatened to ignite the magazine before his garrison stopped him.',
    pos: [-3.0, 1.2, 0],
    cam: [6, 15, 16]
  },
  {
    id: 'battlements',
    num: 5,
    title: 'Battlements & Cannons',
    detail: 'Twelve-foot-thick limestone walls and mounted cannons dominated the surrounding Faubourg Saint-Antoine workshops. Demolition began stone by stone on July 15, 1789.',
    pos: [2.6, 7.2, -4.4],
    cam: [14, 15, -18]
  }
];

function createStoneTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d4c4a6';
  ctx.fillRect(0, 0, 256, 256);

  const rows = 16;
  const rowH = 256 / rows;
  for (let r = 0; r < rows; r++) {
    const cols = 6;
    const colW = 256 / cols;
    const offset = (r % 2) * (colW / 2);
    for (let col = -1; col <= cols; col++) {
      const shade = 200 + Math.floor(Math.random() * 24);
      ctx.fillStyle = `rgb(${shade}, ${shade - 14}, ${shade - 38})`;
      ctx.fillRect(col * colW + offset + 1, r * rowH + 1, colW - 2, rowH - 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createSlateTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4a5159';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 8) {
    ctx.fillStyle = y % 16 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
    ctx.fillRect(0, y, 128, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  return tex;
}

/**
 * Interactive, textured 3D reconstruction of the Bastille Saint-Antoine (1789)
 * with 8 crenellated towers, machicolations, cannons, drawbridge chains,
 * neighboring Faubourg Saint-Antoine houses, and clickable 3D hotspots.
 */
export function mountBastille3D(container, onSelectHotspot) {
  container.innerHTML = '';

  const width = container.clientWidth || 720;
  const height = container.clientHeight || 420;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#ece3cf');
  scene.fog = new THREE.Fog('#ece3cf', 42, 85);

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
  camera.position.set(-22, 15, 22);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 10;
  controls.maxDistance = 44;
  controls.maxPolarAngle = Math.PI / 2.08;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.target.set(-1, 2.2, 0);
  controls.autoRotate = !prefersReducedMotion;
  controls.autoRotateSpeed = 0.55;

  // Lighting
  scene.add(new THREE.AmbientLight('#fff7e8', 0.72));

  const sun = new THREE.DirectionalLight('#fff0d4', 1.45);
  sun.position.set(18, 28, 18);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 4;
  sun.shadow.camera.far = 75;
  sun.shadow.camera.left = -24;
  sun.shadow.camera.right = 24;
  sun.shadow.camera.top = 24;
  sun.shadow.camera.bottom = -24;
  scene.add(sun);

  const rim = new THREE.DirectionalLight('#adc2d6', 0.38);
  rim.position.set(-18, 10, -16);
  scene.add(rim);

  const stoneTex = createStoneTexture();
  const slateTex = createSlateTexture();

  const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.9 });
  const darkStoneMat = new THREE.MeshStandardMaterial({ color: '#b4a487', roughness: 0.92 });
  const roofMat = new THREE.MeshStandardMaterial({ map: slateTex, roughness: 0.75 });
  const woodMat = new THREE.MeshStandardMaterial({ color: '#6e472b', roughness: 0.85 });
  const ironMat = new THREE.MeshStandardMaterial({ color: '#2e3136', roughness: 0.5, metalness: 0.6 });
  const slitMat = new THREE.MeshStandardMaterial({ color: '#241e19', roughness: 0.95 });
  const waterMat = new THREE.MeshStandardMaterial({ color: '#5f7a8c', roughness: 0.22, metalness: 0.18 });
  const streetMat = new THREE.MeshStandardMaterial({ color: '#d5cab4', roughness: 0.95 });
  const houseMat = new THREE.MeshStandardMaterial({ color: '#e2d7c2', roughness: 0.88 });
  const edgeMat = new THREE.LineBasicMaterial({ color: '#4f3f2d', transparent: true, opacity: 0.25 });

  function addMesh(mesh, withEdges = true) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    if (withEdges) {
      const edges = new THREE.EdgesGeometry(mesh.geometry, 32);
      mesh.add(new THREE.LineSegments(edges, edgeMat));
    }
    return mesh;
  }

  // Ground & Moat
  const ground = new THREE.Mesh(new THREE.BoxGeometry(50, 0.8, 38), streetMat);
  ground.position.y = -0.4;
  ground.receiveShadow = true;
  scene.add(ground);

  const moat = new THREE.Mesh(new THREE.BoxGeometry(24, 0.22, 16.5), waterMat);
  moat.position.set(0, 0.02, 0);
  moat.receiveShadow = true;
  scene.add(moat);

  // Inner fortress island
  addMesh(new THREE.Mesh(new THREE.BoxGeometry(17.8, 0.65, 10.8), darkStoneMat)).position.y = 0.32;

  // 8 Bastille Towers with machicolation rings, crenellated merlons, and arrow slits
  const towerPositions = [
    [-7.8, -4.4], [-2.6, -4.4], [2.6, -4.4], [7.8, -4.4],
    [-7.8, 4.4], [-2.6, 4.4], [2.6, 4.4], [7.8, 4.4]
  ];
  const towerR = 1.48;
  const towerH = 6.6;

  for (const [x, z] of towerPositions) {
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(towerR, towerR * 1.07, towerH, 24), stoneMat);
    tower.position.set(x, towerH / 2 + 0.3, z);
    addMesh(tower);

    // Machicolation corbel ring
    const corbel = new THREE.Mesh(new THREE.CylinderGeometry(towerR * 1.12, towerR * 0.98, 0.45, 24), darkStoneMat);
    corbel.position.set(x, towerH + 0.35, z);
    addMesh(corbel);

    // 10 Crenellated merlons around tower top
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, 0.32), stoneMat);
      merlon.position.set(
        x + Math.cos(angle) * (towerR * 0.96),
        towerH + 0.82,
        z + Math.sin(angle) * (towerR * 0.96)
      );
      merlon.rotation.y = -angle;
      addMesh(merlon, false);
    }

    // Arrow slits / barred windows facing outward
    const outwardZ = z > 0 ? 1 : -1;
    for (const h of [2.4, 4.5]) {
      const slit = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.65, 0.14), slitMat);
      slit.position.set(x, h, z + outwardZ * (towerR + 0.01));
      scene.add(slit);
    }
  }

  // Curtain Walls + Battlement Parapets
  const wallH = 5.8;
  for (const z of [-4.4, 4.4]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(15.6, wallH, 1.35), stoneMat);
    wall.position.set(0, wallH / 2 + 0.3, z);
    addMesh(wall);

    for (let wx = -6.4; wx <= 6.4; wx += 1.1) {
      const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, 0.35), stoneMat);
      merlon.position.set(wx, wallH + 0.55, z + (z > 0 ? 0.5 : -0.5));
      addMesh(merlon, false);
    }
  }
  for (const x of [-7.8, 7.8]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(1.35, wallH, 8.8), stoneMat);
    wall.position.set(x, wallH / 2 + 0.3, 0);
    addMesh(wall);
  }

  // Central Dividing Wing & Pitched Slate Roof
  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.25, 4.6, 7.6), darkStoneMat);
  wing.position.set(1.2, 2.6, 0);
  addMesh(wing);

  const wingRoof = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.4, 4), roofMat);
  wingRoof.rotation.y = Math.PI / 4;
  wingRoof.scale.set(1, 1, 5.2);
  wingRoof.position.set(1.2, 5.6, 0);
  addMesh(wingRoof);

  // Western Gatehouse, Forecourt (Cour du Gouvernement), and Twin Drawbridges
  const forecourt = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.5, 6.2), darkStoneMat);
  forecourt.position.set(-13.8, 0.25, 0);
  addMesh(forecourt);

  // Governor's House in forecourt
  const govHouse = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.6, 2.2), houseMat);
  govHouse.position.set(-13.8, 1.6, -2.0);
  addMesh(govHouse);
  const govRoof = new THREE.Mesh(new THREE.ConeGeometry(2.0, 1.1, 4), roofMat);
  govRoof.rotation.y = Math.PI / 4;
  govRoof.position.set(-13.8, 3.4, -2.0);
  addMesh(govRoof);

  // Main Drawbridge + Iron Chains
  const mainBridge = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.22, 2.0), woodMat);
  mainBridge.position.set(-9.9, 0.45, 0);
  addMesh(mainBridge);

  const gateArch = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.5, 2.0), slitMat);
  gateArch.position.set(-8.45, 1.6, 0);
  scene.add(gateArch);

  for (const cz of [-0.85, 0.85]) {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.3, 6), ironMat);
    chain.position.set(-9.7, 1.9, cz);
    chain.rotation.z = 0.78;
    scene.add(chain);
  }

  // Cannons on Battlements & Forecourt
  const cannonSpots = [
    [-5.2, 6.3, 4.4, 0],
    [0.0, 6.3, 4.4, 0],
    [-5.2, 6.3, -4.4, Math.PI],
    [2.6, 6.3, -4.4, Math.PI],
    [-12.5, 0.75, 0.6, 0],
    [-12.5, 0.75, -0.4, 0]
  ];
  for (const [cx, cy, cz, rot] of cannonSpots) {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 1.15, 10), ironMat);
    barrel.rotation.z = Math.PI / 2;
    barrel.rotation.y = rot;
    barrel.position.set(cx, cy, cz);
    addMesh(barrel, false);
  }

  // Surrounding 1789 Faubourg Saint-Antoine Houses (scale context)
  const houseSpecs = [
    [-18.5, -8.5, 4.2, 3.4, 3.6],
    [-13.5, -9.2, 4.8, 3.8, 3.2],
    [-7.5, -9.8, 4.0, 3.2, 3.2],
    [-18.5, 8.5, 4.4, 3.6, 3.4],
    [-12.8, 9.4, 4.6, 3.4, 3.2]
  ];
  for (const [hx, hz, hw, hh, hd] of houseSpecs) {
    const h = new THREE.Mesh(new THREE.BoxGeometry(hw, hh, hd), houseMat);
    h.position.set(hx, hh / 2, hz);
    addMesh(h);
    const r = new THREE.Mesh(new THREE.ConeGeometry(Math.max(hw, hd) * 0.68, 1.4, 4), roofMat);
    r.rotation.y = Math.PI / 4;
    r.position.set(hx, hh + 0.7, hz);
    addMesh(r);
  }

  // Hotspot HTML Pin Overlay
  const overlay = document.createElement('div');
  overlay.className = 'hotspot-overlay';
  container.appendChild(overlay);

  const hotspotEls = HOTSPOTS.map((hs) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot-pin';
    btn.textContent = String(hs.num);
    btn.setAttribute('aria-label', `${hs.num}. ${hs.title}`);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectHotspot(hs);
    });
    overlay.appendChild(btn);
    return { hs, btn, vec: new THREE.Vector3(...hs.pos) };
  });

  let activeHotspotId = null;
  let cameraTargetAnim = null;

  function selectHotspot(hs) {
    activeHotspotId = hs.id;
    controls.autoRotate = false;
    cameraTargetAnim = {
      camEnd: new THREE.Vector3(...hs.cam),
      targetEnd: new THREE.Vector3(...hs.pos),
      progress: 0
    };
    for (const item of hotspotEls) {
      item.btn.classList.toggle('is-active', item.hs.id === hs.id);
    }
    if (onSelectHotspot) onSelectHotspot(hs);
  }

  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  resizeObserver.observe(container);

  let rafId = 0;
  function animate() {
    rafId = requestAnimationFrame(animate);

    if (cameraTargetAnim) {
      if (prefersReducedMotion) {
        camera.position.copy(cameraTargetAnim.camEnd);
        controls.target.copy(cameraTargetAnim.targetEnd);
        cameraTargetAnim = null;
      } else {
        cameraTargetAnim.progress += 0.06;
        camera.position.lerp(cameraTargetAnim.camEnd, 0.1);
        controls.target.lerp(cameraTargetAnim.targetEnd, 0.1);
        if (cameraTargetAnim.progress >= 1) cameraTargetAnim = null;
      }
    }

    controls.update();
    renderer.render(scene, camera);

    // Project 3D hotspots to 2D overlay
    const w = container.clientWidth;
    const h = container.clientHeight;
    for (const { btn, vec } of hotspotEls) {
      const p = vec.clone().project(camera);
      if (p.z > 1) {
        btn.style.display = 'none';
      } else {
        btn.style.display = 'flex';
        btn.style.left = `${(p.x * 0.5 + 0.5) * w}px`;
        btn.style.top = `${(-p.y * 0.5 + 0.5) * h}px`;
      }
    }
  }
  animate();

  // Select first hotspot initially so user sees guidance
  if (onSelectHotspot) onSelectHotspot(HOTSPOTS[0]);
  hotspotEls[0].btn.classList.add('is-active');

  return {
    hotspots: HOTSPOTS,
    setAutoRotate(enabled) {
      controls.autoRotate = enabled;
    },
    resetView() {
      activeHotspotId = null;
      cameraTargetAnim = null;
      camera.position.set(-22, 15, 22);
      controls.target.set(-1, 2.2, 0);
      controls.update();
    },
    dispose() {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      stoneTex.dispose();
      slateTex.dispose();
      renderer.dispose();
    }
  };
}
