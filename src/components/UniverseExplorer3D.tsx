import { ChevronDown, ChevronUp, Compass, Info, RotateCcw } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SOLAR_SYSTEM_BODIES } from '../data/simulationsData';
import { UniverseScaleId } from '../types/cosmic';

interface UniverseExplorer3DProps {
  activeScale: UniverseScaleId;
  onChangeScale: (scale: UniverseScaleId) => void;
}

interface ScaleConfig {
  id: UniverseScaleId;
  label: string;
  spanLabel: string;
  scaleNote: string;
  description: string;
  objects: {
    id: string;
    name: string;
    type: string;
    fact: string;
    distance: string;
    pos: [number, number, number];
    color: string;
    radius: number;
  }[];
}

const SCALE_CONFIGS: ScaleConfig[] = [
  {
    id: 'solar-system',
    label: 'Solar System',
    spanLabel: '~60 AU (Neptune at 30.1 AU)',
    scaleNote: 'Illustrative planetary radii · Compressed orbital spacing',
    description: 'Orbit around our Sun and inspect the eight planets, Saturn’s ring system, and planetary trajectories in 3D space.',
    objects: SOLAR_SYSTEM_BODIES.map((b, i) => ({
      id: b.id,
      name: b.name,
      type: b.type,
      fact: b.description,
      distance: b.semiMajorAxisAU === 0 ? 'Center (0 AU)' : `${b.semiMajorAxisAU} AU`,
      pos: [i === 0 ? 0 : Math.cos(i * 0.9) * (6 + i * 3.2), 0, i === 0 ? 0 : Math.sin(i * 0.9) * (6 + i * 3.2)],
      color: b.color,
      radius: i === 0 ? 2.4 : Math.max(0.45, b.displayRadius * 0.085),
    })),
  },
  {
    id: 'stars',
    label: 'Nearby Stars',
    spanLabel: '~35 Light-Years Radius',
    scaleNote: 'True 3D relative positions · Illustrative stellar disc radii',
    description: 'Explore our Solar Neighborhood—from Proxima Centauri (4.24 ly) to Sirius, Vega, and Altair.',
    objects: [
      { id: 'sol', name: 'Sun (Sol)', type: 'G2V Yellow Dwarf', fact: 'Reference star of the Solar System.', distance: '0 ly', pos: [0, 0, 0], color: '#FDE047', radius: 1.1 },
      { id: 'alpha-cen', name: 'Alpha Centauri System', type: 'Triple Star (G2V+K1V+M5.5V)', fact: 'Closest stellar system; Proxima Centauri hosts exoplanet Proxima b.', distance: '4.24 ly', pos: [5, 1.2, -3], color: '#F59E0B', radius: 0.95 },
      { id: 'sirius', name: 'Sirius A & B', type: 'A1V + White Dwarf', fact: 'Brightest star in Earth’s night sky (~25.4 L☉).', distance: '8.60 ly', pos: [-9, -2.5, 4], color: '#E0F2FE', radius: 1.35 },
      { id: 'epsilon-eri', name: 'Epsilon Eridani', type: 'K2V Orange Dwarf', fact: 'Young Sun-like analog with a debris disk and exoplanet.', distance: '10.5 ly', pos: [8, -4, 7], color: '#FB923C', radius: 0.85 },
      { id: 'vega', name: 'Vega (Alpha Lyrae)', type: 'A0V Main Sequence', fact: 'Rapidly spinning blue-white star surrounded by a dusty disk.', distance: '25.0 ly', pos: [-14, 6, -9], color: '#93C5FD', radius: 1.45 },
    ],
  },
  {
    id: 'nebulae',
    label: 'Nebulae',
    spanLabel: '~24 Light-Years Across',
    scaleNote: 'Volumetric particle cloud visualization',
    description: 'Inside a stellar nursery like the Orion Nebula (M42), ultraviolet light from newborn O/B stars illuminates hydrogen gas.',
    objects: [
      { id: 'trapezium', name: 'Trapezium Cluster', type: 'Young O/B Star Cluster', fact: 'Four hot young stars ionizing the surrounding Orion Nebula gas.', distance: '1,344 ly from Earth', pos: [0, 0, 0], color: '#5DEBFF', radius: 1.3 },
      { id: 'proplyd', name: 'Protoplanetary Disks (Proplyds)', type: 'Star & Planet Nurseries', fact: 'Dusty disks around newborn stars where future solar systems form.', distance: 'Inside M42 Core', pos: [6, 2.2, 3], color: '#DB72D9', radius: 0.85 },
      { id: 'crab-pulsar', name: 'Supernova Remnant Knot', type: 'Ionized Shock Filament', fact: 'Heavy elements expelled by massive stars enrich future nebulae.', distance: 'Outer Nebula Shell', pos: [-7, -2.8, -4], color: '#F59E0B', radius: 0.9 },
    ],
  },
  {
    id: 'milky-way',
    label: 'Milky Way',
    spanLabel: '~100,000 Light-Years Diameter',
    scaleNote: '100–400 billion stars represented by 3D particle tracers',
    description: 'Inspect the barred spiral disk of the Milky Way, Sagittarius A* at the core, and our Solar System in the Orion Spur.',
    objects: [
      { id: 'sgr-a', name: 'Galactic Center / Sgr A*', type: 'Barred Core & 4.3M M☉ Black Hole', fact: 'Dense central bulge and supermassive black hole imaged by EHT.', distance: '26,670 ly from Sun', pos: [0, 0, 0], color: '#FDE047', radius: 1.8 },
      { id: 'orion-spur', name: 'Orion Spur (Solar System)', type: 'Minor Spiral Arm', fact: 'Our Sun orbits here at ~220–230 km/s, taking ~230 Myr per Galactic Year.', distance: '8.2 kpc from Core', pos: [7.5, 0.3, 6.2], color: '#5DEBFF', radius: 0.9 },
      { id: 'perseus-arm', name: 'Perseus Spiral Arm', type: 'Major Spiral Arm', fact: 'Rich in young massive OB stars and glowing star-forming nebulae.', distance: 'Outer Disk (~10 kpc)', pos: [-11, 0.2, 8], color: '#9A68FF', radius: 1.0 },
    ],
  },
  {
    id: 'galaxies',
    label: 'Galaxies',
    spanLabel: '~10 Million Light-Years (Local Group)',
    scaleNote: 'Galaxy radii enlarged for visibility at intergalactic scale',
    description: 'Survey the Local Group—Milky Way, Andromeda (M31), Triangulum (M33), and satellite dwarf galaxies.',
    objects: [
      { id: 'mw', name: 'Milky Way', type: 'Barred Spiral (SBbc)', fact: 'Second-most massive galaxy in the Local Group.', distance: 'Reference', pos: [-6, 0, 2], color: '#5DEBFF', radius: 1.5 },
      { id: 'm31', name: 'Andromeda Galaxy (M31)', type: 'Spiral Galaxy (SA(s)b)', fact: 'Contains ~1 trillion stars; approaching Milky Way at ~110 km/s.', distance: '2.54 Million ly', pos: [8, 2.5, -5], color: '#DB72D9', radius: 1.9 },
      { id: 'm33', name: 'Triangulum Galaxy (M33)', type: 'Spiral Galaxy', fact: 'Third-largest member of the Local Group with vigorous star formation.', distance: '2.73 Million ly', pos: [12, -2.5, 4], color: '#9A68FF', radius: 1.1 },
    ],
  },
  {
    id: 'clusters',
    label: 'Galaxy Clusters',
    spanLabel: '~520 Million Light-Years (Laniakea)',
    scaleNote: 'Each luminous node represents a whole galaxy cluster',
    description: 'Observe how dark matter filaments channel thousands of galaxies into rich gravitational clusters like Virgo and Coma.',
    objects: [
      { id: 'virgo', name: 'Virgo Cluster', type: '~1,500+ Galaxies', fact: 'Nearest rich galaxy cluster at the heart of the Virgo Supercluster, anchored by M87.', distance: '53.8 Million ly', pos: [0, 0, 0], color: '#F59E0B', radius: 1.7 },
      { id: 'coma', name: 'Coma Cluster (Abell 1656)', type: 'Rich Elliptical Cluster', fact: 'First place Fritz Zwicky inferred dark matter in 1933.', distance: '321 Million ly', pos: [11, 4, -7], color: '#5DEBFF', radius: 1.4 },
      { id: 'great-attractor', name: 'Great Attractor / Norma', type: 'Gravitational Basin', fact: 'Central gravitational valley within the Laniakea Supercluster.', distance: '~220 Million ly', pos: [-10, -3, 6], color: '#DB72D9', radius: 1.5 },
    ],
  },
  {
    id: 'observable-universe',
    label: 'Observable Universe',
    spanLabel: '~93 Billion Light-Years Diameter',
    scaleNote: 'Illustrative Cosmic Web filamentary structure',
    description: 'Zoom out to the particle horizon—vast cosmic web filaments of superclusters surrounding immense low-density cosmic voids.',
    objects: [
      { id: 'cosmic-web', name: 'The Cosmic Web', type: 'Large-Scale Structure', fact: 'Interconnected filaments of dark matter and galaxies spanning hundreds of megaparsecs.', distance: 'Up to 46.5 Gly radius', pos: [0, 0, 0], color: '#5DEBFF', radius: 1.6 },
      { id: 'cmb-horizon', name: 'Last Scattering Horizon (CMB)', type: 'Cosmic Horizon', fact: 'Farthest electromagnetic light observable (~380,000 years post-Big Bang).', distance: 'z ≈ 1100 (~45.7 Gly)', pos: [13, 3, -4], color: '#F59E0B', radius: 1.3 },
    ],
  },
];

// Reusable module-scope math helpers (zero GC inside animation loop)
const _tmpVec = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3(0, 14, 28);
const _targetLookAt = new THREE.Vector3(0, 0, 0);

export const UniverseExplorer3D: React.FC<UniverseExplorer3DProps> = ({
  activeScale,
  onChangeScale,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedObjId, setSelectedObjId] = useState<string | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const scaleConfig = SCALE_CONFIGS.find((s) => s.id === activeScale) || SCALE_CONFIGS[0];
  const selectedObj =
    scaleConfig.objects.find((o) => o.id === selectedObjId) || scaleConfig.objects[0];

  const resetCameraFlagRef = useRef(0);
  const scaleConfigRef = useRef(scaleConfig);
  scaleConfigRef.current = scaleConfig;
  const onSelectCallbackRef = useRef<(id: string) => void>(() => {});
  onSelectCallbackRef.current = (id: string) => setSelectedObjId(id);

  // Reset selection when switching scale
  useEffect(() => {
    setSelectedObjId(scaleConfig.objects[0]?.id || null);
    resetCameraFlagRef.current += 1;
  }, [activeScale]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Software WebGL guard (matches Three.js Skill §2.1)
    let isSoftwareGl = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) {
        setWebglUnavailable(true);
        return;
      }
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = Math.max(320, container.clientWidth);
    const height = Math.max(420, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050814);
    scene.fog = new THREE.FogExp2(0x050814, 0.0085);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 400);
    camera.position.set(0, 14, 28);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 6;
    controls.maxDistance = 85;

    // Balanced 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x1e1b4b, 0.8);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(20, 26, 18);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x9a68ff, 1.1);
    rimLight.position.set(-22, -10, -18);
    scene.add(rimLight);

    // Background Starfield using Instanced/Points
    const starGeo = new THREE.BufferGeometry();
    const starCount = 1200;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 65 + ((i * 37) % 120);
      const theta = ((i * 137.5) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - 2 * ((i + 0.5) / starCount));
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.45, transparent: true, opacity: 0.7 });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // Dynamic Scale Group rebuilt cleanly when scale changes
    const scaleGroup = new THREE.Group();
    scene.add(scaleGroup);

    const clickableMeshes: THREE.Object3D[] = [];
    const disposableGeos: THREE.BufferGeometry[] = [starGeo];
    const disposableMats: THREE.Material[] = [starMat];
    const animatedPlanets: { mesh: THREE.Object3D; orbitR: number; speed: number; phase: number }[] = [];

    const buildScaleScene = (cfg: ScaleConfig) => {
      // Clear previous scale group
      while (scaleGroup.children.length > 0) {
        scaleGroup.remove(scaleGroup.children[0]);
      }
      clickableMeshes.length = 0;
      animatedPlanets.length = 0;

      // Subtle reference grid for spatial scale
      const ringRadii = [8, 16, 24, 32];
      ringRadii.forEach((r) => {
        const ringGeo = new THREE.RingGeometry(r - 0.04, r + 0.04, 72);
        ringGeo.rotateX(-Math.PI / 2);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x3b82f6,
          transparent: true,
          opacity: cfg.id === 'solar-system' ? 0.35 : 0.14,
          side: THREE.DoubleSide,
        });
        disposableGeos.push(ringGeo);
        disposableMats.push(ringMat);
        scaleGroup.add(new THREE.Mesh(ringGeo, ringMat));
      });

      // Add volumetric particle structure for Milky Way, Nebulae, or Cosmic Web
      if (cfg.id === 'milky-way' || cfg.id === 'nebulae' || cfg.id === 'observable-universe' || cfg.id === 'clusters') {
        const pGeo = new THREE.BufferGeometry();
        const count = 900;
        const pos = new Float32Array(count * 3);
        const col = new Float32Array(count * 3);
        const c1 = new THREE.Color('#5DEBFF');
        const c2 = new THREE.Color('#DB72D9');
        const c3 = new THREE.Color('#FDE047');

        for (let i = 0; i < count; i++) {
          if (cfg.id === 'milky-way') {
            const arm = i % 2;
            const r = 1.5 + Math.pow((i % 300) / 300, 0.8) * 18;
            const theta = arm * Math.PI + r * 0.48 + ((i * 19) % 100) * 0.008;
            pos[i * 3] = Math.cos(theta) * r;
            pos[i * 3 + 1] = (((i * 29) % 100) / 100 - 0.5) * (r < 4 ? 2.4 : 0.9);
            pos[i * 3 + 2] = Math.sin(theta) * r;
            const mix = r < 4 ? c3 : i % 5 === 0 ? c2 : c1;
            col[i * 3] = mix.r;
            col[i * 3 + 1] = mix.g;
            col[i * 3 + 2] = mix.b;
          } else {
            // Filamentary / Nebular distribution
            const t = (i / count) * Math.PI * 6;
            const rad = 4 + ((i * 41) % 100) * 0.16;
            pos[i * 3] = Math.cos(t) * rad + (((i * 13) % 20) - 10) * 0.25;
            pos[i * 3 + 1] = Math.sin(t * 0.7) * 6 + (((i * 17) % 20) - 10) * 0.25;
            pos[i * 3 + 2] = Math.sin(t) * rad + (((i * 23) % 20) - 10) * 0.25;
            const mix = i % 2 === 0 ? c1 : c2;
            col[i * 3] = mix.r;
            col[i * 3 + 1] = mix.g;
            col[i * 3 + 2] = mix.b;
          }
        }
        pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        const pMat = new THREE.PointsMaterial({
          size: 0.38,
          vertexColors: true,
          transparent: true,
          opacity: 0.85,
        });
        disposableGeos.push(pGeo);
        disposableMats.push(pMat);
        scaleGroup.add(new THREE.Points(pGeo, pMat));
      }

      // Composite Multi-Part 3D Cosmic Nodes (Group of Core + Halo Ring + Accent)
      cfg.objects.forEach((obj, idx) => {
        const nodeGroup = new THREE.Group();
        nodeGroup.position.set(obj.pos[0], obj.pos[1], obj.pos[2]);
        nodeGroup.userData = { id: obj.id };

        const sphereGeo = new THREE.SphereGeometry(obj.radius, 28, 28);
        const sphereMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(obj.color),
          emissive: new THREE.Color(obj.color),
          emissiveIntensity: idx === 0 && cfg.id === 'solar-system' ? 1.4 : 0.38,
          roughness: 0.42,
          metalness: 0.18,
        });
        const coreMesh = new THREE.Mesh(sphereGeo, sphereMat);
        coreMesh.userData = { id: obj.id };
        nodeGroup.add(coreMesh);
        clickableMeshes.push(coreMesh);
        disposableGeos.push(sphereGeo);
        disposableMats.push(sphereMat);

        // Secondary Halo / Saturn-style Ring / Selection Ring
        const haloGeo = new THREE.TorusGeometry(
          obj.name === 'Saturn' ? obj.radius * 1.85 : obj.radius * 1.45,
          obj.name === 'Saturn' ? 0.12 : 0.035,
          12,
          48,
        );
        haloGeo.rotateX(Math.PI / 2.3);
        const haloMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(obj.name === 'Saturn' ? '#E5CE9A' : obj.color),
          roughness: 0.72,
          metalness: 0.25,
          transparent: true,
          opacity: obj.name === 'Saturn' ? 0.85 : 0.45,
        });
        const haloMesh = new THREE.Mesh(haloGeo, haloMat);
        nodeGroup.add(haloMesh);
        disposableGeos.push(haloGeo);
        disposableMats.push(haloMat);

        // Orbiting Moon / Satellite accent for composite 3-part geometry
        if (idx > 0) {
          const satGeo = new THREE.SphereGeometry(Math.max(0.14, obj.radius * 0.22), 12, 12);
          const satMat = new THREE.MeshStandardMaterial({
            color: 0xe2e8f0,
            roughness: 0.8,
            metalness: 0.1,
          });
          const sat = new THREE.Mesh(satGeo, satMat);
          sat.position.set(obj.radius * 1.9, 0.2, 0);
          nodeGroup.add(sat);
          disposableGeos.push(satGeo);
          disposableMats.push(satMat);
        }

        if (cfg.id === 'solar-system' && idx > 0) {
          const orbitR = 4.5 + idx * 3.1;
          const orbGeo = new THREE.RingGeometry(orbitR - 0.03, orbitR + 0.03, 96);
          orbGeo.rotateX(-Math.PI / 2);
          const orbMat = new THREE.MeshBasicMaterial({
            color: 0x5debff,
            transparent: true,
            opacity: 0.24,
            side: THREE.DoubleSide,
          });
          scaleGroup.add(new THREE.Mesh(orbGeo, orbMat));
          disposableGeos.push(orbGeo);
          disposableMats.push(orbMat);
          animatedPlanets.push({
            mesh: nodeGroup,
            orbitR,
            speed: 0.65 / Math.pow(orbitR * 0.2, 1.2),
            phase: idx * 1.1,
          });
        }

        scaleGroup.add(nodeGroup);
      });
    };

    let builtScaleId = scaleConfigRef.current.id;
    buildScaleScene(scaleConfigRef.current);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycaster for 3D Object Selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onPointerDown = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0 && hits[0].object.userData?.id) {
        onSelectCallbackRef.current(hits[0].object.userData.id);
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(320, container.clientWidth);
      const h = Math.max(420, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Track user interaction so damped reset never fights OrbitControls
    let resettingCamera = false;
    let lastResetToken = resetCameraFlagRef.current;
    const onControlStart = () => {
      resettingCamera = false;
    };
    controls.addEventListener('start', onControlStart);

    // Paced software-WebGL loop vs rAF loop
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (sync && state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (scaleConfigRef.current.id !== builtScaleId) {
        builtScaleId = scaleConfigRef.current.id;
        buildScaleScene(scaleConfigRef.current);
      }

      if (resetCameraFlagRef.current !== lastResetToken) {
        lastResetToken = resetCameraFlagRef.current;
        resettingCamera = true;
      }

      if (resettingCamera) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 4, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 4, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 4, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookAt.x, 4, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookAt.y, 4, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookAt.z, 4, dt);
        if (_tmpVec.copy(camera.position).distanceTo(_targetCamPos) < 0.15) {
          resettingCamera = false;
        }
      }

      // Animate Solar System orbits or slow cosmic rotation
      if (animatedPlanets.length > 0) {
        for (const p of animatedPlanets) {
          const ang = elapsed * p.speed + p.phase;
          p.mesh.position.set(Math.cos(ang) * p.orbitR, 0, Math.sin(ang) * p.orbitR);
          p.mesh.rotation.y += dt * 0.8;
        }
      } else {
        scaleGroup.rotation.y += dt * 0.08;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="universe-3d"
      className="bg-[#050814] border-b border-slate-800/80 py-14"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-6">
          <div>
            <div className="font-mono text-xs text-[#9A68FF]">
              SECTION 06 · SPATIAL 3D EXPLORATION ENGINE
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F3F7FF] sm:text-3xl">
              3D Universe Explorer
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
              Drag to orbit, scroll to zoom, and click celestial bodies to inspect astronomical scales from our Solar System to the Cosmic Web.
            </p>
          </div>
          <div className="font-mono text-xs text-[#5DEBFF]">
            {scaleConfig.spanLabel} · {scaleConfig.scaleNote}
          </div>
        </div>

        {/* Full-Viewport Unobstructed 3D Stage with Collapsible Bottom Dock */}
        <div className="relative h-[560px] w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#050814]">
          {webglUnavailable ? (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <Compass className="h-10 w-10 text-[#5DEBFF] mb-3" />
              <div className="font-display text-lg font-semibold text-[#F3F7FF]">
                3D WebGL Viewport Ready
              </div>
              <p className="mt-2 max-w-md text-xs text-slate-300">
                Hardware or WebGL2 context is unavailable in this browser session. Use the scale selector below to inspect astronomical objects.
              </p>
            </div>
          ) : (
            <div ref={mountRef} className="h-full w-full" />
          )}

          {/* Top-Left Minimal Inspector Card (solid rgba, NO backdrop-filter over WebGL) */}
          {selectedObj && (
            <div className="pointer-events-auto absolute left-4 top-4 max-w-xs rounded-xl border border-slate-700/80 bg-[#0B1428]/92 p-3.5 shadow-xl">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[#5DEBFF]">{selectedObj.type}</span>
                <span className="font-mono text-[10px] text-slate-400">{selectedObj.distance}</span>
              </div>
              <h3 className="mt-0.5 font-display text-sm font-bold text-[#F3F7FF]">
                {selectedObj.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {selectedObj.fact}
              </p>
            </div>
          )}

          {/* Top-Right Reset Camera Action */}
          <button
            type="button"
            onClick={() => {
              resetCameraFlagRef.current += 1;
            }}
            className="absolute right-4 top-4 flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0B1428]/92 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#5DEBFF]/50"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#5DEBFF]" />
            <span>Reset View</span>
          </button>

          {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
          <div className="absolute inset-x-0 bottom-3 flex flex-col items-center px-3 pointer-events-none">
            <button
              type="button"
              onClick={() => setDockCollapsed((c) => !c)}
              className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-slate-700/80 bg-[#0B1428]/95 px-3 py-1 text-[11px] font-medium text-slate-300 hover:text-[#5DEBFF]"
            >
              {dockCollapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              <span>{dockCollapsed ? 'Show Scale Dock' : 'Hide Controls'}</span>
            </button>

            {!dockCollapsed && (
              <div className="pointer-events-auto w-full max-w-[940px] rounded-2xl border border-slate-700/80 bg-[#0B1428]/94 p-3 shadow-2xl space-y-2.5">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {SCALE_CONFIGS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => onChangeScale(sc.id)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        activeScale === sc.id
                          ? 'border-[#5DEBFF] bg-[#5DEBFF]/20 text-[#5DEBFF]'
                          : 'border-slate-800 bg-[#070B18] text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-2 text-[11px] text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5 text-[#5DEBFF] shrink-0" />
                    <span>{scaleConfig.description}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {scaleConfig.objects.slice(0, 5).map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => setSelectedObjId(o.id)}
                        className={`rounded px-2 py-0.5 font-mono text-[10px] ${
                          selectedObj?.id === o.id
                            ? 'bg-[#438DFF] text-white'
                            : 'bg-[#070B18] text-slate-400 hover:text-white'
                        }`}
                      >
                        {o.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
