/* ==========================================================================
   Aman Dubey - 3D Interactive Background Scene (Three.js)
   Renders floating geometric wireframes, particle matrix, ambient grid & lighting
   ========================================================================== */

(function () {
  'use strict';

  // Check if Three.js is loaded
  if (typeof THREE === 'undefined') {
    console.warn('Three.js is not loaded. Skipping 3D canvas initialization.');
    return;
  }

  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  // Scene Setup
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x07090e, 0.0018);

  // Camera Setup
  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 100;

  // Renderer Setup
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambientLight);

  const cyanPointLight = new THREE.PointLight(0x00f2fe, 3, 200);
  cyanPointLight.position.set(50, 50, 50);
  scene.add(cyanPointLight);

  const purplePointLight = new THREE.PointLight(0x7f00ff, 3, 200);
  purplePointLight.position.set(-50, -50, -50);
  scene.add(purplePointLight);

  // 1. Particle Matrix Constellation
  const isMobile = window.innerWidth <= 768;
  const particleCount = isMobile ? 350 : 900;
  const particlesGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const colorCyan = new THREE.Color(0x00f2fe);
  const colorPurple = new THREE.Color(0x7f00ff);

  for (let i = 0; i < particleCount; i++) {
    const x = (Math.random() - 0.5) * 300;
    const y = (Math.random() - 0.5) * 300;
    const z = (Math.random() - 0.5) * 300;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // Mixed color gradient for particles
    const mixedColor = colorCyan.clone().lerp(colorPurple, Math.random());
    colors[i * 3] = mixedColor.r;
    colors[i * 3 + 1] = mixedColor.g;
    colors[i * 3 + 2] = mixedColor.b;
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // Create subtle circular texture for particles
  const particleCanvas = document.createElement('canvas');
  particleCanvas.width = 16;
  particleCanvas.height = 16;
  const pCtx = particleCanvas.getContext('2d');
  const grad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  pCtx.fillStyle = grad;
  pCtx.fillRect(0, 0, 16, 16);

  const particleTexture = new THREE.CanvasTexture(particleCanvas);

  const particlesMaterial = new THREE.PointsMaterial({
    size: 2.2,
    vertexColors: true,
    map: particleTexture,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particleSystem);

  // 2. Floating Geometric Wireframes
  const floatersGroup = new THREE.Group();
  scene.add(floatersGroup);

  const wireframeMaterial = new THREE.MeshBasicMaterial({
    color: 0x00f2fe,
    wireframe: true,
    transparent: true,
    opacity: 0.15
  });

  const purpleWireframeMaterial = new THREE.MeshBasicMaterial({
    color: 0x7f00ff,
    wireframe: true,
    transparent: true,
    opacity: 0.2
  });

  // Icosahedron
  const icoGeo = new THREE.IcosahedronGeometry(14, 1);
  const icoMesh = new THREE.Mesh(icoGeo, wireframeMaterial);
  icoMesh.position.set(-65, 30, -20);
  floatersGroup.add(icoMesh);

  // Torus Knot
  const torusGeo = new THREE.TorusKnotGeometry(10, 2.5, 64, 8);
  const torusMesh = new THREE.Mesh(torusGeo, purpleWireframeMaterial);
  torusMesh.position.set(70, -20, -10);
  floatersGroup.add(torusMesh);

  // Octahedron
  const octaGeo = new THREE.OctahedronGeometry(12, 0);
  const octaMesh = new THREE.Mesh(octaGeo, wireframeMaterial);
  octaMesh.position.set(-45, -50, -30);
  floatersGroup.add(octaMesh);

  // Dodecahedron
  const dodecaGeo = new THREE.DodecahedronGeometry(11, 0);
  const dodecaMesh = new THREE.Mesh(dodecaGeo, purpleWireframeMaterial);
  dodecaMesh.position.set(50, 45, -40);
  floatersGroup.add(dodecaMesh);

  // 3. Mouse Move & Parallax Effect
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  const windowHalfX = window.innerWidth / 2;
  const windowHalfY = window.innerHeight / 2;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - windowHalfX) * 0.05;
    mouseY = (e.clientY - windowHalfY) * 0.05;
  }, { passive: true });

  // 4. Animation Loop
  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Rotate particles
    particleSystem.rotation.y = elapsedTime * 0.03;
    particleSystem.rotation.x = elapsedTime * 0.015;

    // Rotate floating shapes
    icoMesh.rotation.x = elapsedTime * 0.2;
    icoMesh.rotation.y = elapsedTime * 0.25;

    torusMesh.rotation.x = elapsedTime * 0.15;
    torusMesh.rotation.z = elapsedTime * 0.2;

    octaMesh.rotation.y = elapsedTime * 0.3;
    dodecaMesh.rotation.x = elapsedTime * 0.25;

    // Smooth Mouse Camera Parallax
    targetX += (mouseX - targetX) * 0.05;
    targetY += (-mouseY - targetY) * 0.05;

    camera.position.x = targetX;
    camera.position.y = targetY + (window.scrollY * 0.04);
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  animate();

  // 5. Window Resize Handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
