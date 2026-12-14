import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { Volume2, VolumeX, RotateCcw, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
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

interface StationSpec {
  id: StationId;
  code: string;
  label: string;
  short: string;
  insight: string;
  angleRad: number;
  radius: number;
}

const STATION_SPECS: StationSpec[] = [
  {
    id: 'visualBrand',
    code: '01',
    label: 'Brass Cloche Studio',
    short: '01 Brand',
    insight: 'Aligns graphics and Story Highlights with your 100 seat fine dining interior.',
    angleRad: 0,
    radius: 2.05,
  },
  {
    id: 'dishStudio',
    code: '02',
    label: 'Flambéed Clay Handi',
    short: '02 Reels',
    insight: 'Replicates your 199K Cheese Handi culinary theater weekly.',
    angleRad: Math.PI * 0.25,
    radius: 2.05,
  },
  {
    id: 'bookingPortal',
    code: '03',
    label: 'Reservation Folio Ledger',
    short: '03 Portal',
    insight: 'Turns bio and search clicks into 60 second table and decor requests.',
    angleRad: Math.PI * 0.5,
    radius: 2.05,
  },
  {
    id: 'localDiscovery',
    code: '04',
    label: 'Gulshan Lantern Beacon',
    short: '04 Maps',
    insight: 'Guides nearby Gulshan diners straight to your 2nd floor entrance.',
    angleRad: Math.PI * 0.75,
    radius: 2.05,
  },
  {
    id: 'metaAds',
    code: '05',
    label: 'Celebration Archway',
    short: '05 Ads',
    insight: 'Targets local families for 10 to 100 guest celebrations and platters.',
    angleRad: Math.PI,
    radius: 2.05,
  },
  {
    id: 'whatsappFlow',
    code: '06',
    label: 'Direct Courier Desk',
    short: '06 Flow',
    insight: 'Routes commission free platter orders directly into WhatsApp.',
    angleRad: Math.PI * 1.25,
    radius: 2.05,
  },
  {
    id: 'reputationRetention',
    code: '07',
    label: 'Creator & Review Vault',
    short: '07 Reviews',
    insight: 'Vets creator storytelling and invites celebration hosts back.',
    angleRad: Math.PI * 1.5,
    radius: 2.05,
  },
  {
    id: 'executiveAnalytics',
    code: '08',
    label: 'Central Growth Compass',
    short: '08 Brief',
    insight: 'Unifies all seven digital levers into one monthly commercial brief.',
    angleRad: Math.PI * 1.75,
    radius: 2.05,
  },
];

function getCameraPreset(
  id: StationId | 'overview',
  aspect = 1.6
): {
  cam: [number, number, number];
  target: [number, number, number];
} {
  const isCompactViewport = aspect < 1.15;
  if (id === 'overview') {
    return isCompactViewport
      ? { cam: [0, 6.2, 8.1], target: [0, 0.1, 0.2] }
      : { cam: [0, 5.1, 6.5], target: [0, 0.15, 0.2] };
  }
  const spec = STATION_SPECS.find((s) => s.id === id) ?? STATION_SPECS[0];
  const sx = Math.cos(spec.angleRad) * spec.radius;
  const sz = Math.sin(spec.angleRad) * spec.radius;
  const extraRadius = isCompactViewport ? 3.25 : 2.55;
  const outX = Math.cos(spec.angleRad) * (spec.radius + extraRadius);
  const outZ = Math.sin(spec.angleRad) * (spec.radius + extraRadius);
  return {
    cam: [outX, isCompactViewport ? 3.25 : 2.75, outZ],
    target: [sx * 0.65, 0.35, sz * 0.65],
  };
}

function createMarbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#11251F';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 24; i++) {
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(212, 161, 70, 0.15)' : 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = (i % 3) + 0.8;
      ctx.beginPath();
      let x = (i * 47) % 512;
      ctx.moveTo(x, 0);
      for (let step = 1; step <= 8; step++) {
        x += Math.sin(step * 1.4 + i) * 34;
        ctx.lineTo(x, step * 64);
      }
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 128);
    grad.addColorStop(0, 'rgba(4, 10, 8, 0.72)');
    grad.addColorStop(0.55, 'rgba(4, 10, 8, 0.25)');
    grad.addColorStop(1, 'rgba(4, 10, 8, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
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
    renderer.toneMappingExposure = 1.14;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = 0x0d1f1a;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const aspect = width / Math.max(1, height);
    const camera = new THREE.PerspectiveCamera(aspect < 1.1 ? 45 : 40, aspect, 0.1, 60);
    const initialPreset = getCameraPreset('overview', aspect);
    camera.position.set(...initialPreset.cam);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 11.2;
    controls.minPolarAngle = 0.32;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;

    const hemiLight = new THREE.HemisphereLight(0xbcd4d8, 0x2a1c12, 0.78);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe7c2, 2.25);
    keyLight.position.set(4.5, 7.5, 4.0);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6fb8a4, 0.92);
    rimLight.position.set(-5.0, 4.0, -4.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xfff1d6, 2.2, 5.2, 2.6);
      softbox.position.set(0, 5.3, 1.5);
      softbox.lookAt(0, 0.2, 0);
      scene.add(softbox);
    }

    const marbleTex = createMarbleTexture();
    const shadowTex = createContactShadowTexture();

    const matDarkWalnut = new THREE.MeshStandardMaterial({ color: 0x261a14, roughness: 0.72, metalness: 0.08 });
    const matEmeraldMarble = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: marbleTex,
      roughness: 0.28,
      metalness: 0.12,
    });
    const matEmeraldVelvet = new THREE.MeshStandardMaterial({ color: 0x134234, roughness: 0.88, metalness: 0.02 });
    const matBrushedBrass = new THREE.MeshPhysicalMaterial({
      color: 0xd4a146,
      roughness: 0.22,
      metalness: 0.92,
      clearcoat: 0.25,
    });
    const matHammeredCopper = new THREE.MeshPhysicalMaterial({
      color: 0xb86434,
      roughness: 0.3,
      metalness: 0.88,
      clearcoat: 0.22,
    });
    const matAmberGlow = new THREE.MeshStandardMaterial({
      color: 0xffb347,
      emissive: 0xd97706,
      emissiveIntensity: 0.95,
      roughness: 0.3,
      metalness: 0.1,
    });
    const matCream = new THREE.MeshStandardMaterial({ color: 0xf7f1e3, roughness: 0.65, metalness: 0.02 });
    const matFloor = new THREE.MeshStandardMaterial({ color: 0x0b1a16, roughness: 0.88, metalness: 0.05 });

    const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 48), matFloor);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.25;
    floor.receiveShadow = true;
    scene.add(floor);

    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(8.2, 8.2),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.65 })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -0.23;
    scene.add(contactShadow);

    // Architectural Dastarkhwan Plinth
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.95, 0.24, 32), matDarkWalnut);
    pedestal.position.y = -0.13;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const tableDeck = new THREE.Mesh(new THREE.CylinderGeometry(3.05, 3.15, 0.16, 48), matEmeraldMarble);
    tableDeck.position.y = 0.04;
    tableDeck.receiveShadow = true;
    tableDeck.castShadow = true;
    scene.add(tableDeck);

    const outerBrassRim = new THREE.Mesh(new THREE.TorusGeometry(3.08, 0.045, 16, 64), matBrushedBrass);
    outerBrassRim.rotation.x = Math.PI / 2;
    outerBrassRim.position.y = 0.11;
    scene.add(outerBrassRim);

    const orbitalTrackRing = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.02, 12, 64), matBrushedBrass);
    orbitalTrackRing.rotation.x = Math.PI / 2;
    orbitalTrackRing.position.y = 0.13;
    scene.add(orbitalTrackRing);

    // Central Khansamaa Hammered Copper & Brass Handi Centerpiece
    const centerGroup = new THREE.Group();
    centerGroup.position.set(0, 0.12, 0);
    const centerProfile = [
      new THREE.Vector2(0.01, 0.02),
      new THREE.Vector2(0.32, 0.03),
      new THREE.Vector2(0.56, 0.2),
      new THREE.Vector2(0.6, 0.36),
      new THREE.Vector2(0.48, 0.5),
      new THREE.Vector2(0.52, 0.54),
      new THREE.Vector2(0.44, 0.55),
    ];
    const centerVessel = new THREE.Mesh(new THREE.LatheGeometry(centerProfile, 36), matHammeredCopper);
    centerVessel.castShadow = true;
    centerGroup.add(centerVessel);

    const centerSaffronCore = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.03, 24), matAmberGlow);
    centerSaffronCore.position.y = 0.44;
    centerGroup.add(centerSaffronCore);

    const centerLidGroup = new THREE.Group();
    centerLidGroup.position.y = 0.54;
    const centerDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.48, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.48),
      matBrushedBrass
    );
    centerDome.scale.set(1, 0.58, 1);
    centerLidGroup.add(centerDome);
    const centerFinial = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), matBrushedBrass);
    centerFinial.position.y = 0.32;
    centerLidGroup.add(centerFinial);
    centerGroup.add(centerLidGroup);
    scene.add(centerGroup);

    // 8 Orbital Service Nodes around the central handi
    const stationGroups = new Map<StationId, THREE.Group>();
    const stationBaseY = new Map<StationId, number>();
    const stationAngles = new Map<StationId, number>();
    const stationRadii = new Map<StationId, number>();
    const stationRings = new Map<StationId, THREE.Mesh>();
    const stationFilaments = new Map<StationId, THREE.Mesh>();
    const clickProxies: THREE.Mesh[] = [];

    function buildSculptForStation(spec: StationSpec): THREE.Group {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.08, 24), matEmeraldVelvet);
      base.position.y = 0.04;
      base.castShadow = true;
      g.add(base);

      switch (spec.id) {
        case 'visualBrand': {
          const dome = new THREE.Mesh(
            new THREE.SphereGeometry(0.24, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
            matBrushedBrass
          );
          dome.position.y = 0.08;
          g.add(dome);
          const finial = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), matBrushedBrass);
          finial.position.y = 0.34;
          g.add(finial);
          break;
        }
        case 'dishStudio': {
          const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.22, 18), matHammeredCopper);
          pot.position.y = 0.19;
          g.add(pot);
          const flame = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 10), matAmberGlow);
          flame.position.y = 0.4;
          g.add(flame);
          break;
        }
        case 'bookingPortal': {
          const folio = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 0.04), matCream);
          folio.position.set(0, 0.22, 0);
          folio.rotation.x = -0.35;
          g.add(folio);
          break;
        }
        case 'localDiscovery': {
          const core = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.28, 8), matAmberGlow);
          core.position.y = 0.22;
          g.add(core);
          const roof = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 8), matBrushedBrass);
          roof.position.y = 0.44;
          g.add(roof);
          break;
        }
        case 'metaAds': {
          const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.36, 0.07), matBrushedBrass);
          pillarL.position.set(-0.15, 0.24, 0);
          const pillarR = pillarL.clone();
          pillarR.position.x = 0.15;
          const beam = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.07, 0.09), matBrushedBrass);
          beam.position.set(0, 0.44, 0);
          g.add(pillarL, pillarR, beam);
          break;
        }
        case 'whatsappFlow': {
          const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.14, 16), matDarkWalnut);
          plinth.position.y = 0.14;
          const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), matBrushedBrass);
          node.position.y = 0.34;
          g.add(plinth, node);
          break;
        }
        case 'reputationRetention': {
          for (let i = 0; i < 3; i++) {
            const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), matAmberGlow);
            star.position.set((i - 1) * 0.14, 0.25 + (i === 1 ? 0.08 : 0), 0);
            g.add(star);
          }
          break;
        }
        case 'executiveAnalytics': {
          const compassRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 10, 28), matBrushedBrass);
          compassRing.rotation.x = Math.PI / 2;
          compassRing.position.y = 0.2;
          const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), matBrushedBrass);
          gem.position.y = 0.34;
          g.add(compassRing, gem);
          break;
        }
      }

      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xd4a146,
        emissive: 0x000000,
        roughness: 0.28,
        metalness: 0.85,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.022, 10, 32), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.015;
      g.add(ring);

      stationRings.set(spec.id, ring);
      return g;
    }

    STATION_SPECS.forEach((spec) => {
      const sx = Math.cos(spec.angleRad) * spec.radius;
      const sz = Math.sin(spec.angleRad) * spec.radius;

      const grp = buildSculptForStation(spec);
      grp.position.set(sx, 0.12, sz);
      scene.add(grp);

      stationGroups.set(spec.id, grp);
      stationBaseY.set(spec.id, 0.12);
      stationAngles.set(spec.id, spec.angleRad);
      stationRadii.set(spec.id, spec.radius);

      // Conduit filament from centerpiece handi to orbital node
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.16, 0),
        new THREE.Vector3(sx * 0.5, 0.18, sz * 0.5),
        new THREE.Vector3(sx, 0.15, sz),
      ]);
      const filamentMat = new THREE.MeshStandardMaterial({
        color: 0x8f6b2e,
        emissive: 0xd4a146,
        emissiveIntensity: 0.12,
        roughness: 0.3,
        metalness: 0.8,
      });
      const filament = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.014, 8, false), filamentMat);
      scene.add(filament);
      stationFilaments.set(spec.id, filament);

      // Invisible click collider
      const proxy = new THREE.Mesh(
        new THREE.SphereGeometry(0.5, 10, 10),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      proxy.position.set(sx, 0.42, sz);
      proxy.layers.set(1);
      proxy.userData.stationId = spec.id;
      scene.add(proxy);
      clickProxies.push(proxy);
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

      stationRings.forEach((ring, id) => {
        const mat = ring.material as THREE.MeshStandardMaterial;
        const isActive = id === activeId;
        const isPriorityMatch = highlighted.has(id);
        mat.emissive.setHex(isActive ? 0xf5b942 : isPriorityMatch ? 0x3b8a6b : 0x000000);
        mat.emissiveIntensity = isActive ? 1.15 : isPriorityMatch ? 0.55 : 0;
      });

      stationFilaments.forEach((filament, id) => {
        const mat = filament.material as THREE.MeshStandardMaterial;
        const isActive = id === activeId || highlighted.has(id);
        mat.emissiveIntensity = isActive ? 0.95 : 0.12;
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

        // Lift central handi lid & separate orbital nodes smoothly based on explode slider
        centerLidGroup.position.y = 0.54 + explodedCurrent * 0.58;
        centerGroup.position.y = 0.12 + explodedCurrent * 0.18;

        STATION_SPECS.forEach((spec, idx) => {
          const grp = stationGroups.get(spec.id);
          if (!grp) return;
          const r = spec.radius + explodedCurrent * 0.52;
          const yLift = 0.12 + explodedCurrent * (0.25 + (idx % 3) * 0.22);
          grp.position.set(Math.cos(spec.angleRad) * r, yLift, Math.sin(spec.angleRad) * r);
        });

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
        const preset = getCameraPreset(camPreset, aspectNow);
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

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 520;
      const nextAspect = w / Math.max(1, h);
      camera.aspect = nextAspect;
      camera.fov = nextAspect < 1.1 ? 45 : 40;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    applyVisualHighlights();
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      envTex.dispose();
      marbleTex.dispose();
      shadowTex.dispose();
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
        className="relative w-full h-[380px] sm:h-[440px] lg:h-[520px] rounded-xl overflow-hidden bg-[#0D1F1A] border border-[#24433A]"
      >
        <div ref={mountRef} className="w-full h-full" />

        {/* Top-Left Readout */}
        <div className="pointer-events-none absolute top-3 left-3 right-3 sm:right-auto sm:top-4 sm:left-4 sm:max-w-sm rounded-lg bg-[#0B1915]/92 border border-[#2D5045] px-3 py-2 sm:px-4 sm:py-3 text-[#FAF8F4]">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#D4A146]">
            <span>{hoveredStation ? 'Inspecting Station' : 'Active Orbital Service'}</span>
            <span aria-hidden="true">·</span>
            <span>{displayedSpec.code} {displayedSpec.label}</span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#E8E4DB] leading-snug">{displayedSpec.insight}</p>
        </div>

        {/* Collapsible 8-Node Dock */}
        <div className="absolute bottom-2.5 sm:bottom-3 left-1/2 -translate-x-1/2 w-[min(860px,96%)] flex flex-col items-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            aria-expanded={!dockCollapsed}
            className="mb-1.5 inline-flex items-center gap-1.5 rounded-md bg-[#0B1915]/95 border border-[#2D5045] px-2.5 py-1 text-[11px] font-medium text-[#E5DFD3] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show 8 Orbital Stations</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hide Controls</span>
              </>
            )}
          </button>

          {!dockCollapsed && (
            <div className="w-full rounded-xl bg-[#0B1915]/95 border border-[#2D5045] p-2 sm:px-2.5 sm:py-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-1.5">
              <div className="grid grid-cols-4 sm:flex sm:flex-wrap items-center gap-1">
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
                      className={`px-1.5 sm:px-2 py-1.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center ${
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

      {/* Exploded Layer Separation Control below 3D Canvas */}
      <div className="rounded-xl bg-white border border-[#E4DDD0] px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-2 text-xs text-[#14362D]">
          <Sparkles className="w-4 h-4 text-[#8C621F] shrink-0" aria-hidden="true" />
          <span className="font-semibold">Explode System Architecture Layers</span>
        </div>
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <input
            type="range"
            aria-label="Explode 3D architecture layers"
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
