import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { Volume2, VolumeX, RotateCcw, ChevronDown, ChevronUp, Layers } from 'lucide-react';
import { brandAudio } from '../utils/soundEffects';

export type StationId =
  | 'visualBrand'
  | 'dishStudio'
  | 'bookingPortal'
  | 'localDiscovery'
  | 'metaAds'
  | 'whatsappFlow'
  | 'reputationRetention'
  | 'executiveAnalytics';

interface KhansamaaStage3DProps {
  activeStationId: StationId;
  highlightedStations: string[];
  onSelectStation: (stationId: StationId) => void;
  explodedAmount: number;
  onChangeExploded: (next: number) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

type TierKey = 'Foundational' | 'Growth' | 'Retention';

interface StationSpec {
  id: StationId;
  code: string;
  titleWord: string;
  tierName: TierKey;
  label: string;
  short: string;
  insight: string;
  arcIndex: number;
  explodeLift: number;
}

const STATION_SPECS: StationSpec[] = [
  {
    id: 'visualBrand',
    code: '01',
    titleWord: 'BRAND',
    tierName: 'Foundational',
    label: 'Brand Alignment Crest',
    short: '01 Brand',
    insight: 'Recenters profile identity, clears AI graphics, and unifies highlights.',
    arcIndex: 0,
    explodeLift: 0.14,
  },
  {
    id: 'dishStudio',
    code: '02',
    titleWord: 'REELS',
    tierName: 'Foundational',
    label: 'Stabilized Cinema Rig',
    short: '02 Reels',
    insight: 'Publishes ~12 stabilized Reels every other day and 8 to 10 static posts.',
    arcIndex: 1,
    explodeLift: 0.34,
  },
  {
    id: 'bookingPortal',
    code: '03',
    titleWord: 'PORTAL',
    tierName: 'Foundational',
    label: 'Website Ordering Funnel',
    short: '03 Portal',
    insight: 'Links dedicated online platter ordering and table booking pages in bio.',
    arcIndex: 2,
    explodeLift: 0.22,
  },
  {
    id: 'localDiscovery',
    code: '04',
    titleWord: 'MAPS',
    tierName: 'Growth',
    label: 'Gulshan Maps Beacon',
    short: '04 Maps',
    insight: 'Guides nearby Gulshan e Iqbal diners straight to your 2nd floor room.',
    arcIndex: 3,
    explodeLift: 0.48,
  },
  {
    id: 'metaAds',
    code: '05',
    titleWord: 'ADS',
    tierName: 'Growth',
    label: '3 Second Hook Ad Frame',
    short: '05 Ads',
    insight: 'Stops scrolling diners in 3 seconds and routes clicks to order pages.',
    arcIndex: 4,
    explodeLift: 0.48,
  },
  {
    id: 'whatsappFlow',
    code: '06',
    titleWord: 'FLOW',
    tierName: 'Growth',
    label: 'Direct Courier Terminal',
    short: '06 Flow',
    insight: 'Routes commission free platter and decor orders into WhatsApp.',
    arcIndex: 5,
    explodeLift: 0.22,
  },
  {
    id: 'reputationRetention',
    code: '07',
    titleWord: 'REVIEWS',
    tierName: 'Retention',
    label: 'Micro Influencer Crest',
    short: '07 Reviews',
    insight: 'Keeps micro influencers active while spacing collabs evenly each month.',
    arcIndex: 6,
    explodeLift: 0.34,
  },
  {
    id: 'executiveAnalytics',
    code: '08',
    titleWord: 'BRIEF',
    tierName: 'Retention',
    label: 'Executive Growth Compass',
    short: '08 Brief',
    insight: 'Tracks real bookings, platter taps, and ROI in one monthly brief.',
    arcIndex: 7,
    explodeLift: 0.14,
  },
];

function getCrescentTransform(
  arcIndex: number,
  explodeProgress: number,
  isSelected: boolean,
  explodeLift: number
): {
  x: number;
  y: number;
  z: number;
  rotY: number;
  normalX: number;
  normalZ: number;
} {
  // Smooth open front-facing crescent arc (-54 deg to +54 deg)
  const norm = (arcIndex / 7) * 2 - 1; // -1 .. +1
  const theta = norm * 0.94;
  const baseRadius = 2.48;
  const radius = baseRadius + explodeProgress * 0.85 + (isSelected ? 0.26 : 0);

  // Center of crescent pushed slightly back so monoliths curve around the focal emblem
  const x = Math.sin(theta) * radius;
  const z = Math.cos(theta) * radius - 1.35;
  const y = 0.12 + explodeProgress * explodeLift + (isSelected ? 0.1 : 0);

  // Face slightly inward toward the front viewer without hiding edge cards
  const rotY = theta * 0.72;
  return {
    x,
    y,
    z,
    rotY,
    normalX: Math.sin(rotY),
    normalZ: Math.cos(rotY),
  };
}

function getCameraPreset(
  id: StationId | 'overview',
  aspect = 1.6,
  explodeProgress = 0
): {
  cam: [number, number, number];
  target: [number, number, number];
} {
  const isCompact = aspect < 1.15;
  if (id === 'overview') {
    const lift = explodeProgress * 0.25;
    return isCompact
      ? { cam: [0, 3.55 + lift, 7.55], target: [0, 0.56 + lift * 0.5, 0.12] }
      : { cam: [0, 2.75 + lift, 5.95], target: [0, 0.58 + lift * 0.5, 0.12] };
  }
  const spec = STATION_SPECS.find((s) => s.id === id) ?? STATION_SPECS[0];
  const tr = getCrescentTransform(spec.arcIndex, explodeProgress, true, spec.explodeLift);
  const dist = isCompact ? 2.65 : 2.15;
  return {
    cam: [
      tr.x + tr.normalX * dist,
      tr.y + (isCompact ? 1.35 : 1.05),
      tr.z + tr.normalZ * dist,
    ],
    target: [tr.x * 0.9, tr.y + 0.48, tr.z * 0.9],
  };
}

function drawMonolithEmblem(ctx: CanvasRenderingContext2D, id: StationId, cx: number, cy: number) {
  ctx.save();
  ctx.strokeStyle = '#DFB05C';
  ctx.fillStyle = '#DFB05C';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (id) {
    case 'visualBrand': {
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - 20);
      ctx.lineTo(cx + 16, cy);
      ctx.lineTo(cx, cy + 20);
      ctx.lineTo(cx - 16, cy);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'dishStudio': {
      ctx.strokeRect(cx - 32, cy - 22, 64, 44);
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy - 12);
      ctx.lineTo(cx + 14, cy);
      ctx.lineTo(cx - 8, cy + 12);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'bookingPortal': {
      ctx.strokeRect(cx - 28, cy - 24, 56, 48);
      ctx.fillRect(cx - 18, cy - 12, 36, 8);
      ctx.fillRect(cx - 18, cy + 4, 24, 8);
      break;
    }
    case 'localDiscovery': {
      ctx.beginPath();
      ctx.arc(cx, cy - 6, 20, Math.PI * 0.85, Math.PI * 0.15, false);
      ctx.lineTo(cx, cy + 30);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 6, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'metaAds': {
      ctx.beginPath();
      ctx.arc(cx, cy, 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'whatsappFlow': {
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy + 14);
      ctx.lineTo(cx + 28, cy - 14);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 10, cy - 16);
      ctx.lineTo(cx + 28, cy - 14);
      ctx.lineTo(cx + 22, cy + 4);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx - 24, cy + 12, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'reputationRetention': {
      const offsets = [-22, 0, 22];
      offsets.forEach((ox, idx) => {
        const y = idx === 1 ? cy - 8 : cy + 4;
        const r = idx === 1 ? 11 : 8;
        ctx.beginPath();
        ctx.moveTo(cx + ox, y - r);
        ctx.lineTo(cx + ox + r * 0.7, y);
        ctx.lineTo(cx + ox, y + r);
        ctx.lineTo(cx + ox - r * 0.7, y);
        ctx.closePath();
        ctx.fill();
      });
      break;
    }
    case 'executiveAnalytics': {
      ctx.fillRect(cx - 24, cy + 4, 10, 18);
      ctx.fillRect(cx - 5, cy - 8, 10, 30);
      ctx.fillRect(cx + 14, cy - 22, 10, 44);
      break;
    }
  }
  ctx.restore();
}

function createPlaqueTexture(spec: StationSpec, maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Deep emerald card face with subtle top brass hairline and clean centered layout
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 384);
    bgGrad.addColorStop(0, '#163D32');
    bgGrad.addColorStop(1, '#0E2720');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 256, 384);

    // Subtle brass inset border
    ctx.strokeStyle = 'rgba(223, 176, 92, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, 228, 356);

    // Index badge text
    ctx.fillStyle = '#DFB05C';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(spec.code, 128, 72);

    // Hairline divider
    ctx.strokeStyle = 'rgba(223, 176, 92, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, 112);
    ctx.lineTo(192, 112);
    ctx.stroke();

    // Custom geometric emblem
    drawMonolithEmblem(ctx, spec.id, 128, 198);

    // Bold module keyword
    ctx.fillStyle = '#FAF6EE';
    ctx.font = '700 28px sans-serif';
    ctx.fillText(spec.titleWord, 128, 294);

    // Tier caption
    ctx.fillStyle = '#B8CBBF';
    ctx.font = '600 16px sans-serif';
    ctx.fillText(spec.tierName.toUpperCase(), 128, 332);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createFloorStoneTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0F241E';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(212, 161, 70, 0.12)';
    ctx.lineWidth = 2;
    for (let r = 90; r <= 240; r += 50) {
      ctx.beginPath();
      ctx.arc(256, 256, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 20, 128, 128, 128);
    grad.addColorStop(0, 'rgba(3, 9, 7, 0.72)');
    grad.addColorStop(0.55, 'rgba(3, 9, 7, 0.28)');
    grad.addColorStop(1, 'rgba(3, 9, 7, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

function createArchSlabGeometry(width: number, height: number, depth: number): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const archR = hw * 0.42;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, 0);
  shape.lineTo(hw, 0);
  shape.lineTo(hw, height - archR);
  shape.quadraticCurveTo(hw, height, hw - archR, height);
  shape.lineTo(-hw + archR, height);
  shape.quadraticCurveTo(-hw, height, -hw, height - archR);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

const _rayMouse = new THREE.Vector2();

export const KhansamaaStage3D: React.FC<KhansamaaStage3DProps> = ({
  activeStationId,
  highlightedStations,
  onSelectStation,
  explodedAmount,
  onChangeExploded,
  soundEnabled,
  onToggleSound,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [hoveredStation, setHoveredStation] = useState<StationId | null>(null);

  const activeStationRef = useRef<StationId>(activeStationId);
  const highlightedRef = useRef<string[]>(highlightedStations);
  const onSelectRef = useRef(onSelectStation);
  const explodedRef = useRef(explodedAmount);
  const soundEnabledRef = useRef(soundEnabled);
  const triggerSceneUpdateRef = useRef<((camPreset?: StationId | 'overview') => void) | null>(null);

  useEffect(() => {
    activeStationRef.current = activeStationId;
    triggerSceneUpdateRef.current?.(activeStationId);
  }, [activeStationId]);

  useEffect(() => {
    highlightedRef.current = highlightedStations;
    triggerSceneUpdateRef.current?.();
  }, [highlightedStations]);

  useEffect(() => {
    onSelectRef.current = onSelectStation;
  }, [onSelectStation]);

  useEffect(() => {
    explodedRef.current = explodedAmount;
    triggerSceneUpdateRef.current?.();
  }, [explodedAmount]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 520;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = 0x0b1c17;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.036);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const aspect = width / Math.max(1, height);
    const camera = new THREE.PerspectiveCamera(aspect < 1.1 ? 45 : 38, aspect, 0.1, 60);
    const initialPreset = getCameraPreset('overview', aspect, explodedAmount);
    camera.position.set(...initialPreset.cam);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.1;
    controls.maxDistance = 11.0;
    controls.minPolarAngle = 0.28;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;

    const hemiLight = new THREE.HemisphereLight(0xd2e6e1, 0x24160e, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe7c2, 2.3);
    keyLight.position.set(4.5, 7.2, 5.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4.8;
      keyLight.shadow.camera.right = 4.8;
      keyLight.shadow.camera.top = 4.2;
      keyLight.shadow.camera.bottom = -4.2;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6fb8a4, 0.95);
    rimLight.position.set(-4.8, 4.0, -4.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xfff1d6, 2.1, 5.8, 2.4);
      softbox.position.set(0, 4.8, 3.2);
      softbox.lookAt(0, 0.6, 0);
      scene.add(softbox);
    }

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const floorTex = createFloorStoneTexture(maxAniso);
    const shadowTex = createContactShadowTexture();
    const plaqueTextures: THREE.CanvasTexture[] = [];

    const matFloor = new THREE.MeshStandardMaterial({ color: 0x091612, roughness: 0.92, metalness: 0.04 });
    const matGalleryStage = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: floorTex,
      roughness: 0.45,
      metalness: 0.12,
    });
    const matWalnut = new THREE.MeshStandardMaterial({ color: 0x261811, roughness: 0.76, metalness: 0.06 });
    const matMatteSlate = new THREE.MeshStandardMaterial({ color: 0x152721, roughness: 0.66, metalness: 0.12 });
    const matBrushedBrass = new THREE.MeshPhysicalMaterial({
      color: 0xd4a146,
      roughness: 0.22,
      metalness: 0.92,
      clearcoat: 0.22,
    });
    const matHammeredCopper = new THREE.MeshPhysicalMaterial({
      color: 0xb86434,
      roughness: 0.28,
      metalness: 0.88,
      clearcoat: 0.2,
    });

    // Studio floor + soft grounded contact shadow
    const floor = new THREE.Mesh(new THREE.CircleGeometry(15, 48), matFloor);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const contactShadow = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 40),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.7 })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0;
    scene.add(contactShadow);

    // Clean Crescent Gallery Plinth Platform
    const stageBase = new THREE.Mesh(new THREE.CylinderGeometry(3.65, 3.8, 0.1, 64), matWalnut);
    stageBase.position.set(0, 0.05, -0.35);
    stageBase.receiveShadow = true;
    scene.add(stageBase);

    const stageTop = new THREE.Mesh(new THREE.CylinderGeometry(3.52, 3.55, 0.03, 64), matGalleryStage);
    stageTop.position.set(0, 0.115, -0.35);
    stageTop.receiveShadow = true;
    scene.add(stageTop);

    const stageTrim = new THREE.Mesh(new THREE.TorusGeometry(3.56, 0.026, 12, 80), matBrushedBrass);
    stageTrim.rotation.x = Math.PI / 2;
    stageTrim.position.set(0, 0.125, -0.35);
    scene.add(stageTrim);

    // Subtle Center Khansamaa Architectural Crest Medallion on Stage Floor
    const centerPad = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.05, 32), matWalnut);
    centerPad.position.set(0, 0.14, 0.25);
    scene.add(centerPad);

    const centerRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.022, 12, 36), matBrushedBrass);
    centerRing.rotation.x = Math.PI / 2;
    centerRing.position.set(0, 0.17, 0.25);
    scene.add(centerRing);

    const centerSeal = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), matHammeredCopper);
    centerSeal.position.set(0, 0.29, 0.25);
    centerSeal.castShadow = true;
    scene.add(centerSeal);

    // Shared Monolith Geometries
    const slabGeo = createArchSlabGeometry(0.54, 0.88, 0.075);
    const frameGeo = createArchSlabGeometry(0.58, 0.91, 0.052);
    const faceGeo = new THREE.PlaneGeometry(0.48, 0.78);
    const spineGeo = new THREE.BoxGeometry(0.14, 0.74, 0.045);
    const beaconGeo = new THREE.BoxGeometry(0.32, 0.024, 0.035);
    const guidePinGeo = new THREE.CylinderGeometry(0.016, 0.016, 1, 10);
    const socketGeo = new THREE.CylinderGeometry(0.18, 0.21, 0.03, 20);

    const monolithGroups = new Map<StationId, THREE.Group>();
    const monolithBeacons = new Map<StationId, THREE.Mesh>();
    const monolithFrames = new Map<StationId, THREE.Mesh>();
    const guidePins = new Map<StationId, THREE.Mesh>();
    const floorSockets = new Map<StationId, THREE.Mesh>();
    const clickProxies: THREE.Mesh[] = [];

    STATION_SPECS.forEach((spec) => {
      const grp = new THREE.Group();

      // 1. Brass perimeter frame
      const frameMat = matBrushedBrass.clone();
      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      frameMesh.castShadow = true;
      frameMesh.receiveShadow = true;
      grp.add(frameMesh);
      monolithFrames.set(spec.id, frameMesh);

      // 2. Matte emerald core slab
      const slabMesh = new THREE.Mesh(slabGeo, matMatteSlate);
      slabMesh.castShadow = true;
      slabMesh.receiveShadow = true;
      grp.add(slabMesh);

      // 3. Crisp legible front plaque face
      const plaqueTex = createPlaqueTexture(spec, maxAniso);
      plaqueTextures.push(plaqueTex);
      const faceMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: plaqueTex,
        roughness: 0.48,
        metalness: 0.08,
      });
      const faceMesh = new THREE.Mesh(faceGeo, faceMat);
      faceMesh.position.set(0, 0.43, 0.056);
      grp.add(faceMesh);

      // 4. Hammered copper rear architectural spine
      const spineMesh = new THREE.Mesh(spineGeo, matHammeredCopper);
      spineMesh.position.set(0, 0.42, -0.052);
      grp.add(spineMesh);

      // 5. Top glowing status crown bar
      const beaconMat = new THREE.MeshStandardMaterial({
        color: 0x3f5e53,
        emissive: 0x000000,
        roughness: 0.3,
        metalness: 0.2,
      });
      const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
      beaconMesh.position.set(0, 0.92, 0);
      grp.add(beaconMesh);
      monolithBeacons.set(spec.id, beaconMesh);

      // 6. Click collider on layer 1
      const proxy = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.98, 0.24),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      proxy.position.set(0, 0.46, 0);
      proxy.layers.set(1);
      proxy.userData.stationId = spec.id;
      grp.add(proxy);
      clickProxies.push(proxy);

      scene.add(grp);
      monolithGroups.set(spec.id, grp);

      // Grounded brass floor socket + vertical guide pin when expanded
      const socket = new THREE.Mesh(socketGeo, matWalnut);
      socket.receiveShadow = true;
      scene.add(socket);
      floorSockets.set(spec.id, socket);

      const pin = new THREE.Mesh(guidePinGeo, matBrushedBrass);
      pin.visible = false;
      scene.add(pin);
      guidePins.set(spec.id, pin);
    });

    const targetCamPos = new THREE.Vector3(...initialPreset.cam);
    const targetLookAt = new THREE.Vector3(...initialPreset.target);
    let camAnimating = false;
    let explodedCurrent = explodedAmount;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function applyVisualHighlights() {
      const activeId = activeStationRef.current;
      const highlighted = new Set(highlightedRef.current);

      STATION_SPECS.forEach((spec) => {
        const isActive = spec.id === activeId;
        const isPriority = highlighted.has(spec.id);

        const beacon = monolithBeacons.get(spec.id);
        if (beacon) {
          const mat = beacon.material as THREE.MeshStandardMaterial;
          mat.color.setHex(isActive ? 0xffcf70 : isPriority ? 0xd4a146 : 0x3b584d);
          mat.emissive.setHex(isActive ? 0xf59e0b : isPriority ? 0x6b9e7e : 0x000000);
          mat.emissiveIntensity = isActive ? 1.55 : isPriority ? 0.55 : 0;
        }

        const frame = monolithFrames.get(spec.id);
        if (frame) {
          const mat = frame.material as THREE.MeshPhysicalMaterial;
          mat.emissive.setHex(isActive ? 0x8f5d14 : 0x000000);
          mat.emissiveIntensity = isActive ? 0.55 : 0;
        }
      });
    }

    function layoutCrescent(progress: number) {
      const activeId = activeStationRef.current;
      STATION_SPECS.forEach((spec) => {
        const grp = monolithGroups.get(spec.id);
        const socket = floorSockets.get(spec.id);
        const pin = guidePins.get(spec.id);
        if (!grp || !socket || !pin) return;

        const isActive = spec.id === activeId;
        const tr = getCrescentTransform(spec.arcIndex, progress, isActive, spec.explodeLift);

        grp.position.set(tr.x, tr.y, tr.z);
        grp.rotation.y = tr.rotY;

        socket.position.set(tr.x, 0.135, tr.z);

        const rise = tr.y - 0.135;
        if (rise > 0.02) {
          pin.visible = true;
          pin.scale.set(1, rise, 1);
          pin.position.set(tr.x, 0.135 + rise * 0.5, tr.z);
        } else {
          pin.visible = false;
        }
      });
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        let needsMore = false;

        if (camAnimating) {
          if (isSoftwareGl) {
            camera.position.copy(targetCamPos);
            controls.target.copy(targetLookAt);
            camAnimating = false;
          } else {
            const k = 1 - Math.exp(-5.5 * delta);
            camera.position.lerp(targetCamPos, k);
            controls.target.lerp(targetLookAt, k);
            if (
              camera.position.distanceTo(targetCamPos) < 0.025 &&
              controls.target.distanceTo(targetLookAt) < 0.025
            ) {
              camAnimating = false;
            } else {
              needsMore = true;
            }
          }
        }

        const desiredExplode = explodedRef.current;
        if (isSoftwareGl) {
          explodedCurrent = desiredExplode;
        } else {
          explodedCurrent = THREE.MathUtils.damp(explodedCurrent, desiredExplode, 6, delta);
          if (Math.abs(explodedCurrent - desiredExplode) > 0.005) needsMore = true;
        }

        layoutCrescent(explodedCurrent);
        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || needsMore)) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    triggerSceneUpdateRef.current = (camPreset) => {
      applyVisualHighlights();
      if (camPreset) {
        const aspectNow = (container.clientWidth || 960) / Math.max(1, container.clientHeight || 520);
        const preset = getCameraPreset(camPreset, aspectNow, explodedRef.current);
        targetCamPos.set(...preset.cam);
        targetLookAt.set(...preset.target);
        camAnimating = true;
      }
      requestRender();
    };

    const onControlStart = () => {
      camAnimating = false;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(clickProxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.stationId as StationId;
        if (soundEnabledRef.current) {
          brandAudio.playStationChord(hitId);
        }
        onSelectRef.current(hitId);
      }
    };

    let lastHoverTime = 0;
    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTime < 60) return;
      lastHoverTime = now;

      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(clickProxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.stationId as StationId;
        renderer.domElement.style.cursor = 'pointer';
        setHoveredStation(hitId);
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoveredStation(null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    let lastW = width;
    let lastH = height;
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 520;
      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
      const nextAspect = w / Math.max(1, h);
      camera.aspect = nextAspect;
      camera.fov = nextAspect < 1.1 ? 45 : 38;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      controls.update();
      requestRender();
    };
    window.addEventListener('resize', onResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => onResize()) : null;
    resizeObserver?.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    layoutCrescent(explodedCurrent);
    applyVisualHighlights();
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      envTex.dispose();
      floorTex.dispose();
      shadowTex.dispose();
      plaqueTextures.forEach((t) => t.dispose());
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const displayedSpec =
    STATION_SPECS.find((s) => s.id === (hoveredStation ?? activeStationId)) ?? STATION_SPECS[0];

  return (
    <div className="space-y-3">
      <div
        data-testid="khansamaa-3d-stage"
        data-active-station={activeStationId}
        className="relative w-full h-[380px] sm:h-[440px] lg:h-[520px] rounded-xl overflow-hidden bg-[#0B1C17] border border-[#24433A]"
      >
        <div ref={mountRef} className="w-full h-full" />

        {/* Top-Left Active Module Readout */}
        <div className="pointer-events-none absolute top-3 left-3 right-3 sm:right-auto sm:top-4 sm:left-4 sm:max-w-sm rounded-lg bg-[#0B1915]/92 border border-[#2D5045] px-3 py-2 sm:px-4 sm:py-3 text-[#FAF8F4]">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#D4A146]">
            <span>{hoveredStation ? 'Inspecting Module' : `${displayedSpec.tierName} Module`}</span>
            <span aria-hidden="true">·</span>
            <span>{displayedSpec.code} {displayedSpec.label}</span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#E8E4DB] leading-snug">{displayedSpec.insight}</p>
        </div>

        {/* Collapsible 8-Module Dock */}
        <div className="absolute bottom-2.5 sm:bottom-3 left-1/2 -translate-x-1/2 w-[min(920px,97%)] flex flex-col items-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            aria-expanded={!dockCollapsed}
            className="mb-1.5 inline-flex items-center gap-1.5 rounded-md bg-[#0B1915]/95 border border-[#2D5045] px-2.5 py-1 text-[11px] font-medium text-[#E5DFD3] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show 8 Growth Modules</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hide Controls</span>
              </>
            )}
          </button>

          {!dockCollapsed && (
            <div className="w-full rounded-xl bg-[#0B1915]/95 border border-[#2D5045] p-2 sm:px-2.5 sm:py-1.5 flex flex-col md:flex-row md:items-center justify-between gap-1.5">
              <div className="grid grid-cols-4 md:flex md:flex-nowrap items-center gap-1">
                {STATION_SPECS.map((spec) => {
                  const isActive = activeStationId === spec.id;
                  const isHighlighted = highlightedStations.includes(spec.id);
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) brandAudio.playStationChord(spec.id);
                        onSelectStation(spec.id);
                      }}
                      className={`px-1.5 py-1.5 md:py-1 rounded-md text-[10px] xl:text-[10.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center ${
                        isActive
                          ? 'bg-[#C9933B] text-[#0D1F1A]'
                          : isHighlighted
                            ? 'bg-[#173D32] text-[#F4E6CA] border border-[#C9933B]/50 hover:bg-[#1E4D3F]'
                            : 'bg-[#122B24] text-[#C8D0CC] hover:text-white hover:bg-[#193B31]'
                      }`}
                    >
                      {spec.short}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-end gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    brandAudio.playSoftClick();
                    triggerSceneUpdateRef.current?.('overview');
                  }}
                  aria-label="Reset 3D camera overview"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#15332B] text-[#E5DFD3] hover:bg-[#1D4439] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Overview</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    brandAudio.unlock();
                    onToggleSound();
                  }}
                  aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
                  className="inline-flex items-center justify-center p-1.5 rounded-md bg-[#15332B] text-[#E5DFD3] hover:bg-[#1D4439] shrink-0 cursor-pointer"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5 text-[#D4A146]" aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Expand Crescent Formation Slider */}
      <div className="rounded-xl bg-white border border-[#E4DDD0] px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-2 text-xs text-[#14362D]">
          <Layers className="w-4 h-4 text-[#8C621F] shrink-0" aria-hidden="true" />
          <span className="font-semibold">Expand 8 Module Crescent</span>
        </div>
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <input
            type="range"
            aria-label="Expand 3D crescent formation"
            data-testid="explode-slider"
            min={0}
            max={100}
            step={1}
            value={Math.round(explodedAmount * 100)}
            onChange={(e) => onChangeExploded(Number(e.target.value) / 100)}
            className="w-full accent-[#14362D] cursor-pointer"
          />
          <span className="font-mono text-xs text-[#14362D] tabular-nums w-10 text-right">
            {Math.round(explodedAmount * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
};
