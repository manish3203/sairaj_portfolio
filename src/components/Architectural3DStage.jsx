import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Procedural 3D Architectural Stage synchronized with page scroll, pointer parallax,
 * and optional interactive Orbit Inspect mode.
 * Morphs across 5 architectural typologies from Ar. Sairaj Kamble's 2024-2026 portfolio.
 */
export default function Architectural3DStage({
  scrollProgress = 0,
  activeModelIndex = 0,
  wireframeMode = false,
  inspectMode = false,
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    scrollProgress,
    activeModelIndex,
    wireframeMode,
    inspectMode,
    pointerX: 0,
    pointerY: 0,
    orbitYaw: 0.45,
    orbitPitch: 0.25,
    isDragging: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    stateRef.current.scrollProgress = scrollProgress;
    stateRef.current.activeModelIndex = activeModelIndex;
    stateRef.current.wireframeMode = wireframeMode;
    stateRef.current.inspectMode = inspectMode;
  }, [scrollProgress, activeModelIndex, wireframeMode, inspectMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      120
    );
    camera.position.set(6.5, 4.2, 10.5);
    camera.lookAt(0, 1.2, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Architectural Studio Lighting
    const ambientLight = new THREE.AmbientLight('#f6f4ef', 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#fff2df', 1.45);
    keyLight.position.set(8, 14, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#9e5b40', 1.1);
    rimLight.position.set(-10, 6, -8);
    scene.add(rimLight);

    const warmCoreLight = new THREE.PointLight('#d49b63', 1.6, 18);
    warmCoreLight.position.set(0, 2.5, 0);
    scene.add(warmCoreLight);

    // Shared Materials (High-Contrast Dark Obsidian & Glowing Bronze)
    const clayMat = new THREE.MeshStandardMaterial({
      color: '#252932',
      roughness: 0.45,
      metalness: 0.28,
      transparent: true,
      opacity: 0.86,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: '#d48359',
      roughness: 0.32,
      metalness: 0.48,
      transparent: true,
      opacity: 0.9,
    });

    const glassMat = new THREE.MeshStandardMaterial({
      color: '#5fa8bd',
      roughness: 0.12,
      metalness: 0.78,
      transparent: true,
      opacity: 0.48,
    });

    const edgeLineMat = new THREE.LineBasicMaterial({
      color: '#e8dfd1',
      transparent: true,
      opacity: 0.55,
    });

    const accentLineMat = new THREE.LineBasicMaterial({
      color: '#f0b27a',
      transparent: true,
      opacity: 0.88,
    });

    const addBoxWithEdges = (parent, w, h, d, x, y, z, mat = clayMat, lineMat = edgeLineMat) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      const edges = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(edges, lineMat);
      mesh.add(line);
      parent.add(mesh);
      return mesh;
    };

    // Architectural Ground Datum Grid + Floating Survey Particles
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const gridHelper = new THREE.GridHelper(24, 24, '#d48359', '#2b3240');
    gridHelper.position.y = -0.02;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.45;
    worldGroup.add(gridHelper);

    const ringGeo = new THREE.RingGeometry(4.4, 4.46, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#9e5b40',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.26,
    });
    const datumRing = new THREE.Mesh(ringGeo, ringMat);
    datumRing.rotation.x = Math.PI / 2;
    datumRing.position.y = 0.01;
    worldGroup.add(datumRing);

    // Floating Architectural Coordinate Nodes
    const particleCount = 120;
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const angle = (i / particleCount) * Math.PI * 8;
      const radius = 3.5 + (i % 7) * 0.85;
      particlePos[i * 3] = Math.cos(angle) * radius;
      particlePos[i * 3 + 1] = ((i % 15) / 15) * 6.5;
      particlePos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: '#9e5b40',
      size: 0.075,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    worldGroup.add(particles);

    // =========================================================================
    // 5 PROCEDURAL ARCHITECTURAL MODELS (Matching Sairaj Kamble's Portfolio)
    // =========================================================================
    const models = [];

    // MODEL 0: Cover Ink-Line High-Rise Tower + Low-Rise Podium (Page 1)
    const towerGroup = new THREE.Group();
    addBoxWithEdges(towerGroup, 1.8, 4.6, 1.5, -0.4, 2.3, 0, clayMat, edgeLineMat);
    for (let i = 0; i < 12; i += 1) {
      addBoxWithEdges(towerGroup, 2.05, 0.06, 1.7, -0.4, 0.45 + i * 0.35, 0, accentMat, accentLineMat);
    }
    addBoxWithEdges(towerGroup, 1.1, 1.0, 1.0, -0.4, 5.1, 0, clayMat, edgeLineMat);
    addBoxWithEdges(towerGroup, 0.08, 1.6, 0.08, -0.4, 6.2, 0, accentMat, accentLineMat); // Spire
    addBoxWithEdges(towerGroup, 2.6, 1.1, 1.4, 1.5, 0.55, 0.2, glassMat, accentLineMat); // Side wing
    models.push(towerGroup);

    // MODEL 1: Shiva Vishnu Dravidian Gopuram & Nagara Shrine (Pages 3-8)
    const templeGroup = new THREE.Group();
    addBoxWithEdges(templeGroup, 5.2, 0.35, 3.6, 0, 0.18, 0, clayMat, edgeLineMat); // Plinth
    addBoxWithEdges(templeGroup, 4.4, 1.1, 2.9, 0, 0.9, 0, clayMat, edgeLineMat); // Mandapa base
    // Colonnade pillars
    for (let x = -1.9; x <= 1.9; x += 0.76) {
      addBoxWithEdges(templeGroup, 0.14, 1.1, 0.14, x, 0.9, 1.52, accentMat, accentLineMat);
      addBoxWithEdges(templeGroup, 0.14, 1.1, 0.14, x, 0.9, -1.52, accentMat, accentLineMat);
    }
    // Tiered Gopuram / Vimanam
    const tiers = [
      { w: 2.3, h: 0.65, d: 1.7, y: 1.78 },
      { w: 1.85, h: 0.6, d: 1.38, y: 2.4 },
      { w: 1.42, h: 0.55, d: 1.08, y: 2.98 },
      { w: 1.02, h: 0.48, d: 0.78, y: 3.5 },
      { w: 0.68, h: 0.42, d: 0.52, y: 3.95 },
    ];
    tiers.forEach((t, idx) => {
      addBoxWithEdges(
        templeGroup,
        t.w,
        t.h,
        t.d,
        0,
        t.y,
        0,
        idx % 2 === 0 ? clayMat : accentMat,
        idx % 2 === 0 ? edgeLineMat : accentLineMat
      );
    });
    addBoxWithEdges(templeGroup, 0.22, 0.45, 0.22, 0, 4.38, 0, accentMat, accentLineMat); // Kalasha
    addBoxWithEdges(templeGroup, 1.2, 1.0, 0.3, 0, 0.85, 1.65, glassMat, accentLineMat); // Glass Facade
    models.push(templeGroup);

    // MODEL 2: Satara Cantilevered Bungalow (Pages 9-10)
    const bungalowGroup = new THREE.Group();
    addBoxWithEdges(bungalowGroup, 4.2, 0.25, 3.2, 0, 0.12, 0, clayMat, edgeLineMat); // Plinth
    addBoxWithEdges(bungalowGroup, 3.2, 1.45, 2.4, -0.2, 0.98, -0.2, clayMat, edgeLineMat); // Ground floor
    addBoxWithEdges(bungalowGroup, 1.5, 1.3, 0.1, 0.3, 0.95, 1.02, glassMat, accentLineMat); // Porch glazing
    // Cantilevered First Floor Slab
    addBoxWithEdges(bungalowGroup, 4.1, 0.2, 3.3, 0, 1.82, 0.2, accentMat, accentLineMat);
    addBoxWithEdges(bungalowGroup, 3.5, 1.45, 2.2, 0, 2.65, -0.3, clayMat, edgeLineMat); // Upper bedrooms
    // Glass Balcony Railing
    addBoxWithEdges(bungalowGroup, 3.9, 0.55, 0.08, 0, 2.2, 1.78, glassMat, accentLineMat);
    addBoxWithEdges(bungalowGroup, 4.2, 0.18, 3.4, 0, 3.46, 0.15, clayMat, edgeLineMat); // Roof slab
    models.push(bungalowGroup);

    // MODEL 3: Hydroline Long-Span Industrial Facility (Pages 13-14)
    const industrialGroup = new THREE.Group();
    addBoxWithEdges(industrialGroup, 5.8, 0.22, 3.4, 0, 0.11, 0, clayMat, edgeLineMat); // Industrial Slab
    addBoxWithEdges(industrialGroup, 4.6, 1.9, 3.0, -0.4, 1.15, 0, clayMat, edgeLineMat); // Production Bay
    // Repeating Steel Portal Frames (9 bays)
    for (let i = -4; i <= 4; i += 1) {
      addBoxWithEdges(industrialGroup, 0.1, 2.15, 3.15, -0.4 + i * 0.55, 1.25, 0, accentMat, accentLineMat);
    }
    // Polycarbonate Daylighting Clerestory Band
    addBoxWithEdges(industrialGroup, 4.5, 0.45, 3.06, -0.4, 1.75, 0, glassMat, accentLineMat);
    // Curved/Stepped Admin Wing
    addBoxWithEdges(industrialGroup, 1.5, 1.25, 2.4, 2.3, 0.85, 0.2, accentMat, accentLineMat);
    models.push(industrialGroup);

    // MODEL 4: Panvel Twin Skybridge High-Rise Thesis (Pages 15-16)
    const skybridgeGroup = new THREE.Group();
    // Sweeping Commercial Podium
    addBoxWithEdges(skybridgeGroup, 5.6, 0.75, 3.2, 0, 0.38, 0, clayMat, edgeLineMat);
    addBoxWithEdges(skybridgeGroup, 5.8, 0.12, 3.35, 0, 0.78, 0, accentMat, accentLineMat);
    // Twin Towers
    addBoxWithEdges(skybridgeGroup, 1.35, 4.2, 1.35, -1.25, 2.9, 0, clayMat, edgeLineMat);
    addBoxWithEdges(skybridgeGroup, 1.35, 4.2, 1.35, 1.25, 2.9, 0, clayMat, edgeLineMat);
    // Diagrid / Terracotta Floor Bands
    for (let y = 1.3; y <= 4.7; y += 0.55) {
      addBoxWithEdges(skybridgeGroup, 1.44, 0.07, 1.44, -1.25, y, 0, accentMat, accentLineMat);
      addBoxWithEdges(skybridgeGroup, 1.44, 0.07, 1.44, 1.25, y, 0, accentMat, accentLineMat);
    }
    // Dual Mid-Air Skybridges
    addBoxWithEdges(skybridgeGroup, 1.2, 0.28, 0.75, 0, 2.95, 0, glassMat, accentLineMat);
    addBoxWithEdges(skybridgeGroup, 1.2, 0.28, 0.75, 0, 4.1, 0, glassMat, accentLineMat);
    models.push(skybridgeGroup);

    models.forEach((m, idx) => {
      m.visible = idx === 0;
      worldGroup.add(m);
    });

    // Pointer & Orbit Listeners
    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      stateRef.current.pointerX = nx;
      stateRef.current.pointerY = ny;

      if (stateRef.current.inspectMode && stateRef.current.isDragging) {
        const dx = e.clientX - stateRef.current.lastX;
        const dy = e.clientY - stateRef.current.lastY;
        stateRef.current.orbitYaw += dx * 0.008;
        stateRef.current.orbitPitch = Math.max(
          -0.25,
          Math.min(0.85, stateRef.current.orbitPitch + dy * 0.006)
        );
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
      }
    };

    const handlePointerDown = (e) => {
      if (!stateRef.current.inspectMode) return;
      stateRef.current.isDragging = true;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
    };

    const handlePointerUp = () => {
      stateRef.current.isDragging = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId = 0;
    let currentYaw = 0.45;
    let currentPitch = 0.25;
    const scales = models.map((_, i) => (i === 0 ? 1 : 0.001));

    const animate = (time) => {
      animId = requestAnimationFrame(animate);
      const t = time * 0.001;
      const {
        scrollProgress: sp,
        activeModelIndex: activeIdx,
        wireframeMode: wf,
        inspectMode: insp,
        pointerX,
        pointerY,
      } = stateRef.current;

      // Toggle wireframe vs architectural clay
      clayMat.wireframe = wf;
      accentMat.wireframe = wf;
      glassMat.wireframe = wf;
      clayMat.opacity = wf ? 0.16 : 0.82;
      accentMat.opacity = wf ? 0.3 : 0.88;

      // Smoothly scale active architectural model in and others out
      models.forEach((m, idx) => {
        const targetScale = idx === activeIdx ? 1 : 0.001;
        scales[idx] += (targetScale - scales[idx]) * 0.085;
        m.scale.setScalar(scales[idx]);
        m.visible = scales[idx] > 0.02;
        m.rotation.y = Math.sin(t * 0.35 + idx) * 0.08;
      });

      // Camera & World Rotation driven by Scroll Progress or Orbit Inspect
      const targetYaw = insp
        ? stateRef.current.orbitYaw
        : 0.45 + sp * Math.PI * 1.45 + pointerX * 0.22;
      const targetPitch = insp
        ? stateRef.current.orbitPitch
        : 0.22 + Math.sin(sp * Math.PI) * 0.18 - pointerY * 0.1;

      currentYaw += (targetYaw - currentYaw) * 0.07;
      currentPitch += (targetPitch - currentPitch) * 0.07;

      const camDist = insp ? 9.4 : 10.6 - Math.sin(sp * Math.PI) * 1.2;
      camera.position.x = Math.sin(currentYaw) * Math.cos(currentPitch) * camDist;
      camera.position.y = 2.0 + Math.sin(currentPitch) * camDist * 0.65;
      camera.position.z = Math.cos(currentYaw) * Math.cos(currentPitch) * camDist;

      // Shift focal point slightly right on wide screens so left editorial copy stays clear
      const offsetX = insp ? 0 : -1.35;
      camera.lookAt(offsetX, 1.85, 0);

      particles.rotation.y = t * 0.04 + sp * 0.8;
      datumRing.rotation.z = -t * 0.12;

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`three-stage-canvas ${inspectMode ? 'is-inspecting' : ''}`}
      aria-hidden={!inspectMode}
    />
  );
}
