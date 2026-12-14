import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { RexUnfoldLogo } from './RexUnfoldLogo';
import { DIVE_DURATION_SEC, evaluateDivePose } from '../utils/diveTimeline';
import { brandAudio } from '../utils/soundEffects';

interface KhansamaaEntrance3DProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onEnterProposal: () => void;
}

function createHammeredBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 8; y < 256; y += 16) {
      for (let x = 8; x < 256; x += 16) {
        const offsetX = ((y / 16) % 2) * 8;
        const grad = ctx.createRadialGradient(x + offsetX, y, 1, x + offsetX, y, 7.5);
        grad.addColorStop(0, '#444444');
        grad.addColorStop(0.7, '#9e9e9e');
        grad.addColorStop(1, '#808080');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x + offsetX, y, 7.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  return tex;
}

function createFrontBandTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Burnished brass plate with emerald band border and crisp heritage typography
    ctx.fillStyle = '#15392F';
    ctx.fillRect(0, 0, 1024, 192);
    ctx.strokeStyle = '#DFB05C';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 12, 1004, 168);

    ctx.fillStyle = '#F7E7C2';
    ctx.font = 'bold 48px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KHANSAMAA · GROWTH PROPOSAL', 512, 78);

    ctx.fillStyle = '#DFB05C';
    ctx.font = '600 22px sans-serif';
    ctx.fillText('PREPARED BY REX MEDIA · GULSHAN E IQBAL, KARACHI', 512, 134);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSpiceVortexTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 250);
    grad.addColorStop(0, '#FFF1BD');
    grad.addColorStop(0.28, '#F2AE3D');
    grad.addColorStop(0.62, '#A75516');
    grad.addColorStop(1, '#2B1408');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = 'rgba(255, 224, 148, 0.7)';
    for (let r = 36; r <= 220; r += 34) {
      ctx.lineWidth = r % 68 === 0 ? 4 : 2;
      ctx.beginPath();
      ctx.arc(256, 256, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(a) * 30, 256 + Math.sin(a) * 30);
      ctx.lineTo(256 + Math.cos(a) * 230, 256 + Math.sin(a) * 230);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSteamSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
    grad.addColorStop(0, 'rgba(255, 227, 158, 0.68)');
    grad.addColorStop(0.45, 'rgba(243, 184, 82, 0.3)');
    grad.addColorStop(1, 'rgba(243, 184, 82, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

export const KhansamaaEntrance3D: React.FC<KhansamaaEntrance3DProps> = ({
  soundEnabled,
  onToggleSound,
  onEnterProposal,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isDiving, setIsDiving] = useState(false);
  const [veilOpacity, setVeilOpacity] = useState(0);
  const [hoveredVessel, setHoveredVessel] = useState(false);

  const divingRef = useRef(false);
  const diveStartTimeRef = useRef(0);
  const completedRef = useRef(false);
  const onEnterRef = useRef(onEnterProposal);
  const startDiveFnRef = useRef<(() => void) | null>(null);
  const diveStartCamPosRef = useRef<[number, number, number]>([0, 2.25, 4.95]);
  const diveStartTargetRef = useRef<[number, number, number]>([0, 0.56, 0.15]);
  const diveStartFovRef = useRef<number>(40);

  useEffect(() => {
    onEnterRef.current = onEnterProposal;
  }, [onEnterProposal]);

  const handleTriggerDive = () => {
    if (divingRef.current || completedRef.current) return;
    brandAudio.unlock();
    if (soundEnabled) {
      brandAudio.playEntranceDiveCue();
    }
    startDiveFnRef.current?.();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'A') return;
        e.preventDefault();
        handleTriggerDive();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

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

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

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
    scene.background = new THREE.Color(0x091813);
    scene.fog = new THREE.FogExp2(0x091813, 0.11);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const aspect = width / Math.max(1, height);
    const getResponsiveRestingFraming = (a: number) => {
      if (a < 0.72) {
        return { fov: 46, pos: [0, 2.58, 6.35] as [number, number, number], target: [0, 0.42, 0.1] as [number, number, number] };
      }
      if (a < 1.05) {
        return { fov: 42, pos: [0, 2.42, 5.55] as [number, number, number], target: [0, 0.48, 0.12] as [number, number, number] };
      }
      return { fov: 40, pos: [0, 2.25, 4.95] as [number, number, number], target: [0, 0.56, 0.15] as [number, number, number] };
    };

    const initialFraming = getResponsiveRestingFraming(aspect);
    const camera = new THREE.PerspectiveCamera(initialFraming.fov, aspect, 0.08, 45);
    camera.position.set(...initialFraming.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialFraming.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.8;
    controls.maxDistance = 7.4;
    controls.minPolarAngle = 0.4;
    controls.maxPolarAngle = Math.PI / 2 - 0.12;
    controls.autoRotate = false;
    controls.update();

    // 3-point atmospheric Mughlai hospitality lighting
    const hemiLight = new THREE.HemisphereLight(0xc2d8cf, 0x2a180d, 0.78);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe7c2, 2.35);
    keyLight.position.set(3.8, 6.2, 3.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x52a68d, 0.95);
    rimLight.position.set(-4.2, 3.4, -3.5);
    scene.add(rimLight);

    const interiorLight = new THREE.PointLight(0xffb84d, 0.0, 5.5, 1.5);
    interiorLight.position.set(0, 0.72, 0);
    scene.add(interiorLight);

    // Procedural Textures
    const bumpTex = createHammeredBumpTexture();
    const bandTex = createFrontBandTexture();
    const vortexTex = createSpiceVortexTexture();
    const steamTex = createSteamSpriteTexture();

    // Shared Materials
    const matDarkWalnut = new THREE.MeshStandardMaterial({
      color: 0x241610,
      roughness: 0.68,
      metalness: 0.08,
    });
    const matSlateFloor = new THREE.MeshStandardMaterial({
      color: 0x091813,
      roughness: 0.92,
      metalness: 0.02,
    });
    const matHammeredCopper = new THREE.MeshPhysicalMaterial({
      color: 0xb86434,
      roughness: 0.3,
      metalness: 0.88,
      bumpMap: bumpTex,
      bumpScale: 0.018,
      clearcoat: 0.25,
    });
    const matPolishedBrass = new THREE.MeshPhysicalMaterial({
      color: 0xd9a84c,
      roughness: 0.22,
      metalness: 0.94,
      clearcoat: 0.35,
    });
    const matBannerBand = new THREE.MeshStandardMaterial({
      map: bandTex,
      roughness: 0.35,
      metalness: 0.32,
    });
    const matVortex = new THREE.MeshStandardMaterial({
      map: vortexTex,
      emissive: 0xea9322,
      emissiveMap: vortexTex,
      emissiveIntensity: 0.15,
      roughness: 0.4,
      metalness: 0.2,
    });

    // Architectural plinth + walnut platter
    const floor = new THREE.Mesh(new THREE.CircleGeometry(12, 48), matSlateFloor);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const trayBase = new THREE.Mesh(new THREE.CylinderGeometry(1.78, 1.92, 0.14, 48), matDarkWalnut);
    trayBase.position.y = 0.07;
    trayBase.receiveShadow = true;
    trayBase.castShadow = true;
    scene.add(trayBase);

    const trayRim = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.04, 14, 64), matPolishedBrass);
    trayRim.rotation.x = Math.PI / 2;
    trayRim.position.y = 0.14;
    scene.add(trayRim);

    // Ornate Mughlai Copper & Brass Handi/Deg
    const vesselGroup = new THREE.Group();
    scene.add(vesselGroup);

    const handiProfile = [
      new THREE.Vector2(0.01, 0.15),
      new THREE.Vector2(0.56, 0.16),
      new THREE.Vector2(0.96, 0.42),
      new THREE.Vector2(1.04, 0.68),
      new THREE.Vector2(0.84, 0.92),
      new THREE.Vector2(0.89, 0.99),
      new THREE.Vector2(0.77, 1.01),
    ];
    const handiGeo = new THREE.LatheGeometry(handiProfile, 48);
    const handiBody = new THREE.Mesh(handiGeo, matHammeredCopper);
    handiBody.castShadow = true;
    handiBody.receiveShadow = true;
    vesselGroup.add(handiBody);

    // Brass rim ring & side handles
    const neckCollar = new THREE.Mesh(new THREE.TorusGeometry(0.83, 0.036, 14, 48), matPolishedBrass);
    neckCollar.rotation.x = Math.PI / 2;
    neckCollar.position.y = 0.98;
    vesselGroup.add(neckCollar);

    [-1, 1].forEach((side) => {
      const handle = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.026, 10, 24, Math.PI * 1.25),
        matPolishedBrass
      );
      handle.position.set(side * 1.03, 0.68, 0);
      handle.rotation.z = side * (Math.PI * 0.5);
      vesselGroup.add(handle);
    });

    // Curved front parchment/brass sash reading "KHANSAMAA · GROWTH PROPOSAL"
    const bandGeo = new THREE.CylinderGeometry(
      1.045,
      1.055,
      0.26,
      40,
      1,
      true,
      -Math.PI * 0.38,
      Math.PI * 0.76
    );
    const bandMesh = new THREE.Mesh(bandGeo, matBannerBand);
    bandMesh.position.y = 0.62;
    vesselGroup.add(bandMesh);

    // Concentric Spice Mandala Vortex Core inside vessel
    const vortexDisc = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), matVortex);
    vortexDisc.rotation.x = -Math.PI / 2;
    vortexDisc.position.y = 0.68;
    vesselGroup.add(vortexDisc);

    // Sculpted Front Brass Clasp (unlatches first in Stage A, positioned cleanly at rim seam)
    const claspPivot = new THREE.Group();
    claspPivot.position.set(0, 0.99, 0.86);
    const claspPlate = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.04), matPolishedBrass);
    claspPlate.position.set(0, -0.02, 0.03);
    claspPivot.add(claspPlate);
    vesselGroup.add(claspPivot);

    // Rear-Hinged Domed Brass & Copper Lid (swings open ~118 deg)
    const lidHingePivot = new THREE.Group();
    lidHingePivot.position.set(0, 1.01, -0.82);

    const lidOffsetGroup = new THREE.Group();
    lidOffsetGroup.position.set(0, 0, 0.82);

    const domeGeo = new THREE.SphereGeometry(0.84, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.48);
    const domeMesh = new THREE.Mesh(domeGeo, matPolishedBrass);
    domeMesh.scale.set(1, 0.62, 1);
    domeMesh.castShadow = true;
    lidOffsetGroup.add(domeMesh);

    // Embossed brass heritage medallion cleanly mounted on front dome slope
    const medallion = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.032, 24), matHammeredCopper);
    medallion.rotation.x = Math.PI / 2 - 0.38;
    medallion.position.set(0, 0.26, 0.77);
    lidOffsetGroup.add(medallion);

    const lidRim = new THREE.Mesh(new THREE.TorusGeometry(0.835, 0.03, 12, 48), matHammeredCopper);
    lidRim.rotation.x = Math.PI / 2;
    lidOffsetGroup.add(lidRim);

    const finialStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.14, 16), matPolishedBrass);
    finialStem.position.y = 0.54;
    lidOffsetGroup.add(finialStem);
    const finialCrown = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 1), matPolishedBrass);
    finialCrown.position.y = 0.67;
    lidOffsetGroup.add(finialCrown);

    lidHingePivot.add(lidOffsetGroup);
    vesselGroup.add(lidHingePivot);

    // Grounded InstancedMesh whole green cardamom & saffron strands along tray perimeter
    const spiceGeo = new THREE.CapsuleGeometry(0.017, 0.038, 6, 8);
    const matSpice = new THREE.MeshStandardMaterial({
      color: 0x455f2c,
      roughness: 0.76,
      metalness: 0.04,
    });
    const spiceCount = 20;
    const spiceInstances = new THREE.InstancedMesh(spiceGeo, matSpice, spiceCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < spiceCount; i++) {
      const angle = (i / spiceCount) * Math.PI * 2 + (i % 3) * 0.15;
      const radius = 1.28 + ((i * 37) % 8) * 0.04;
      dummy.position.set(Math.cos(angle) * radius, 0.155, Math.sin(angle) * radius);
      dummy.rotation.set(Math.PI / 2, angle + i * 0.7, 0.12);
      dummy.scale.setScalar(0.85 + (i % 3) * 0.12);
      dummy.updateMatrix();
      spiceInstances.setMatrixAt(i, dummy.matrix);
    }
    spiceInstances.instanceMatrix.needsUpdate = true;
    scene.add(spiceInstances);

    const emberGeo = new THREE.BoxGeometry(0.052, 0.009, 0.014);
    const matEmber = new THREE.MeshStandardMaterial({
      color: 0xe26c1c,
      emissive: 0xc24c0a,
      emissiveIntensity: 0.85,
      roughness: 0.4,
    });
    const emberCount = 16;
    const emberInstances = new THREE.InstancedMesh(emberGeo, matEmber, emberCount);
    for (let i = 0; i < emberCount; i++) {
      const angle = (i / emberCount) * Math.PI * 2 + 0.35;
      const radius = 1.18 + ((i * 19) % 7) * 0.048;
      dummy.position.set(Math.cos(angle) * radius, 0.146, Math.sin(angle) * radius);
      dummy.rotation.set(0, angle + i * 0.5, 0.08);
      dummy.scale.setScalar(1.0);
      dummy.updateMatrix();
      emberInstances.setMatrixAt(i, dummy.matrix);
    }
    emberInstances.instanceMatrix.needsUpdate = true;
    scene.add(emberInstances);

    // Rising Feathered Golden Steam Sprites
    const steamSprites: THREE.Sprite[] = [];
    for (let i = 0; i < 8; i++) {
      const spriteMat = new THREE.SpriteMaterial({
        map: steamTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sp = new THREE.Sprite(spriteMat);
      sp.position.set(
        Math.cos(i * 1.1) * 0.24,
        0.95 + (i % 4) * 0.18,
        Math.sin(i * 1.1) * 0.24
      );
      sp.scale.set(0.65, 0.65, 0.65);
      scene.add(sp);
      steamSprites.push(sp);
    }

    // Invisible click collider covering vessel + dome
    const clickProxy = new THREE.Mesh(
      new THREE.CylinderGeometry(1.08, 1.08, 1.55, 16),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    clickProxy.position.y = 0.92;
    clickProxy.layers.set(1);
    scene.add(clickProxy);

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const rayMouse = new THREE.Vector2();

    let pointerDownPos = { x: 0, y: 0 };
    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = (e: PointerEvent) => {
      if (divingRef.current) return;
      if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 7) return;
      const rect = renderer.domElement.getBoundingClientRect();
      rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(rayMouse, camera);
      if (raycaster.intersectObject(clickProxy, false).length > 0) {
        brandAudio.unlock();
        brandAudio.playEntranceDiveCue();
        startDiveFnRef.current?.();
      }
    };
    const onPointerMove = (e: PointerEvent) => {
      if (divingRef.current) {
        renderer.domElement.style.cursor = 'default';
        return;
      }
      const rect = renderer.domElement.getBoundingClientRect();
      rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(rayMouse, camera);
      const hit = raycaster.intersectObject(clickProxy, false).length > 0;
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
      setHoveredVessel(hit);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;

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
        let needsContinuousFrame = !isSoftwareGl;

        if (divingRef.current && !completedRef.current) {
          const elapsedSec = (performance.now() - diveStartTimeRef.current) / 1000;
          const pose = evaluateDivePose(elapsedSec, DIVE_DURATION_SEC, {
            startCamPos: diveStartCamPosRef.current,
            startTarget: diveStartTargetRef.current,
            startFovDeg: diveStartFovRef.current,
          });

          claspPivot.rotation.x = pose.claspAngleRad;
          // Negative X rotation swings rear-hinged lid backwards away from viewer (~118 deg)
          lidHingePivot.rotation.x = -pose.lidAngleRad;

          matVortex.emissiveIntensity = 0.15 + pose.vortexGlow * 2.2;
          interiorLight.intensity = pose.vortexGlow * 5.2;
          vortexDisc.rotation.z = pose.t * 1.45;

          steamSprites.forEach((sp, idx) => {
            const mat = sp.material as THREE.SpriteMaterial;
            mat.opacity = pose.steamIntensity * (0.48 - (idx % 3) * 0.08);
            sp.position.y = 0.92 + (idx % 4) * 0.22 + pose.t * 0.85;
            const s = 0.55 + pose.t * 0.55;
            sp.scale.set(s, s, s);
          });

          camera.position.set(...pose.cameraPos);
          controls.target.set(...pose.lookAt);
          camera.lookAt(pose.lookAt[0], pose.lookAt[1], pose.lookAt[2]);
          if (Math.abs(camera.fov - pose.fovDeg) > 0.05) {
            camera.fov = pose.fovDeg;
            camera.updateProjectionMatrix();
          }

          setVeilOpacity(pose.veilOpacity);
          needsContinuousFrame = true;

          if (pose.completed) {
            completedRef.current = true;
            window.setTimeout(() => {
              onEnterRef.current();
            }, 90);
          }
        } else {
          controls.update();
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || needsContinuousFrame)) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    startDiveFnRef.current = () => {
      if (divingRef.current) return;
      divingRef.current = true;
      controls.update();
      diveStartCamPosRef.current = [camera.position.x, camera.position.y, camera.position.z];
      diveStartTargetRef.current = [controls.target.x, controls.target.y, controls.target.z];
      diveStartFovRef.current = camera.fov;
      controls.enabled = false;
      controls.autoRotate = false;
      diveStartTimeRef.current = performance.now();
      setIsDiving(true);
      requestRender();
    };

    const onControlChange = () => {
      if (!divingRef.current) requestRender();
    };
    controls.addEventListener('change', onControlChange);

    let lastW = width;
    let lastH = height;
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
      const nextAspect = w / Math.max(1, h);
      camera.aspect = nextAspect;
      if (!divingRef.current) {
        const nextFraming = getResponsiveRestingFraming(nextAspect);
        camera.fov = nextFraming.fov;
        camera.position.set(...nextFraming.pos);
        controls.target.set(...nextFraming.target);
        controls.update();
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => onResize()) : null;
    resizeObserver?.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('change', onControlChange);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      envTex.dispose();
      bumpTex.dispose();
      bandTex.dispose();
      vortexTex.dispose();
      steamTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        } else if (obj instanceof THREE.Sprite) {
          obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      data-testid="khansamaa-3d-entrance"
      className="fixed inset-0 z-40 overflow-hidden bg-[#091813] text-[#FAF8F4]"
    >
      <div ref={mountRef} className="w-full h-full" />

      {/* Top Overlay Strip (solid rgba background, zero backdrop-filter) */}
      <div className="pointer-events-none absolute top-0 inset-x-0 px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-3">
        <div className="pointer-events-auto inline-flex items-center gap-2.5 rounded-lg bg-[#121312] border border-[#2C4E43] pr-3 sm:pr-3.5 p-0.5">
          <RexUnfoldLogo size="sm" className="border-0 shadow-none" />
          <span className="hidden sm:inline text-xs text-[#9AB0A7]" aria-hidden="true">·</span>
          <span className="hidden sm:inline text-xs text-[#E5C17A] whitespace-nowrap">
            Khansamaa Restaurant
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              brandAudio.unlock();
              onToggleSound();
            }}
            aria-label={soundEnabled ? 'Turn Sound Off' : 'Turn Sound On'}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg bg-[#0B1915]/95 border border-[#2C4E43] px-3 py-2 text-xs font-medium text-[#E5DFD3] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#D4A146]" aria-hidden="true" />
                <span className="hidden sm:inline">Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#9AA8A2]" aria-hidden="true" />
                <span className="hidden sm:inline">Sound Off</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              brandAudio.playSoftClick();
              onEnterProposal();
            }}
            className="min-h-[40px] inline-flex items-center gap-1 rounded-lg bg-[#0B1915]/95 border border-[#2C4E43] px-3.5 py-2 text-xs font-semibold text-[#E5C17A] hover:bg-[#132C24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Skip Intro
          </button>
        </div>
      </div>

      {/* Bottom Entrance Controls */}
      <div className="pointer-events-none absolute bottom-5 sm:bottom-6 inset-x-0 px-4 sm:px-6 flex flex-col items-center text-center">
        <p className="text-xs text-[#D6E0DC] mb-2.5 sm:mb-3 max-w-md">
          {isDiving
            ? 'Unlatching Khansamaa brass deg and entering your commercial growth proposal...'
            : hoveredVessel
              ? 'Click the brass deg to open the vessel and enter'
              : 'Interactive 3D Portal · Drag to inspect or open below'}
        </p>

        <button
          type="button"
          data-testid="open-enter-proposal-btn"
          onClick={handleTriggerDive}
          disabled={isDiving}
          className="pointer-events-auto min-h-[46px] inline-flex items-center gap-2.5 rounded-xl bg-[#D4A146] px-6 py-3 text-sm font-semibold text-[#0B1915] hover:bg-[#E2B25D] disabled:opacity-75 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{isDiving ? 'Entering Proposal...' : 'Open & Enter Proposal'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <p className="mt-2 text-[11px] text-[#9EB0A8]">
          Prepared by Rex Media for Khansamaa Restaurant · Press Enter or click vessel
        </p>
      </div>

      {/* Warm Golden Veil Crossfade at end of Dive */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[#FAF8F4]"
        style={{ opacity: veilOpacity }}
      />
    </div>
  );
};
