import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * Interactive 3D scale reconstruction of the Bastille Saint-Antoine (1789).
 * Shows the 8 cylindrical towers, curtain walls, inner courtyard, moat, and western drawbridge.
 */
export function mountBastille3D(container) {
  container.innerHTML = '';

  const width = container.clientWidth || 680;
  const height = container.clientHeight || 420;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#efe7d6');

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
  camera.position.set(22, 16, 24);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 12;
  controls.maxDistance = 45;
  controls.maxPolarAngle = Math.PI / 2.12;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.65;

  // Lighting
  const ambient = new THREE.AmbientLight('#fff8eb', 0.72);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight('#fff2d9', 1.35);
  sun.position.set(18, 28, 16);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 5;
  sun.shadow.camera.far = 70;
  sun.shadow.camera.left = -20;
  sun.shadow.camera.right = 20;
  sun.shadow.camera.top = 20;
  sun.shadow.camera.bottom = -20;
  scene.add(sun);

  const fillLight = new THREE.DirectionalLight('#b9cde0', 0.35);
  fillLight.position.set(-16, 10, -14);
  scene.add(fillLight);

  // Materials (Lutetian limestone, slate roofs, moat water, parchment plinth)
  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#d8c9ae',
    roughness: 0.88,
    metalness: 0.04
  });
  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: '#bcae92',
    roughness: 0.92
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: '#525962',
    roughness: 0.75
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: '#7a5234',
    roughness: 0.85
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: '#6b8699',
    roughness: 0.25,
    metalness: 0.15
  });
  const edgeMat = new THREE.LineBasicMaterial({
    color: '#5c4b37',
    transparent: true,
    opacity: 0.32
  });

  function addWithEdges(mesh, parent = scene) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    const edges = new THREE.EdgesGeometry(mesh.geometry, 28);
    const line = new THREE.LineSegments(edges, edgeMat);
    mesh.add(line);
    return mesh;
  }

  // Parchment base & moat
  const groundGeo = new THREE.BoxGeometry(34, 0.8, 28);
  const ground = new THREE.Mesh(groundGeo, darkStoneMat);
  ground.position.y = -0.4;
  ground.receiveShadow = true;
  scene.add(ground);

  const moatGeo = new THREE.BoxGeometry(23, 0.25, 16);
  const moat = new THREE.Mesh(moatGeo, waterMat);
  moat.position.y = 0.02;
  moat.receiveShadow = true;
  scene.add(moat);

  // Inner fortress plinth
  const plinthGeo = new THREE.BoxGeometry(17.5, 0.6, 10.5);
  addWithEdges(new THREE.Mesh(plinthGeo, darkStoneMat)).position.y = 0.3;

  // 8 Bastille Towers (4 along North wall, 4 along South wall)
  const towerPositions = [
    [-7.8, -4.4], [-2.6, -4.4], [2.6, -4.4], [7.8, -4.4],
    [-7.8, 4.4], [-2.6, 4.4], [2.6, 4.4], [7.8, 4.4]
  ];

  const towerRadius = 1.45;
  const towerHeight = 6.2;

  for (const [x, z] of towerPositions) {
    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(towerRadius, towerRadius * 1.06, towerHeight, 20),
      stoneMat
    );
    tower.position.set(x, towerHeight / 2 + 0.3, z);
    addWithEdges(tower);

    // Battlement crown
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(towerRadius * 1.08, towerRadius * 1.04, 0.55, 20),
      darkStoneMat
    );
    crown.position.set(x, towerHeight + 0.5, z);
    addWithEdges(crown);

    // Subtle slate cap
    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(towerRadius * 0.92, 0.7, 20),
      roofMat
    );
    cap.position.set(x, towerHeight + 1.1, z);
    addWithEdges(cap);
  }

  // Curtain walls connecting the 8 towers
  const wallHeight = 5.4;
  const wallThickness = 1.3;

  // North & South long walls
  for (const z of [-4.4, 4.4]) {
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(15.6, wallHeight, wallThickness),
      stoneMat
    );
    wall.position.set(0, wallHeight / 2 + 0.3, z);
    addWithEdges(wall);
  }

  // East & West short walls
  for (const x of [-7.8, 7.8]) {
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(wallThickness, wallHeight, 8.8),
      stoneMat
    );
    wall.position.set(x, wallHeight / 2 + 0.3, 0);
    addWithEdges(wall);
  }

  // Central dividing wing (separating Cour intérieure & Cour du Puits)
  const wing = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 4.2, 7.6),
    darkStoneMat
  );
  wing.position.set(1.2, 2.4, 0);
  addWithEdges(wing);

  // Western Gatehouse & Drawbridge (toward Rue Saint-Antoine)
  const gateBridge = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.25, 2.2),
    woodMat
  );
  gateBridge.position.set(-10.1, 0.45, 0);
  addWithEdges(gateBridge);

  const gatePortal = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 2.4, 1.8),
    woodMat
  );
  gatePortal.position.set(-8.4, 1.5, 0);
  addWithEdges(gatePortal);

  // Resize handler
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
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  return {
    setAutoRotate(enabled) {
      controls.autoRotate = enabled;
    },
    resetView() {
      camera.position.set(22, 16, 24);
      controls.target.set(0, 2, 0);
      controls.update();
    },
    dispose() {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.dispose();
    }
  };
}
