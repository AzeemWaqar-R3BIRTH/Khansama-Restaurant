export interface DivePose {
  /** Normalized progress clamped strictly to [0, 1] */
  t: number;
  /** Brass front clasp flip angle in radians (0 = latched, ~1.45 = unlatched) */
  claspAngleRad: number;
  /** Rear hinged brass dome lid opening angle in radians (0 = closed, ~2.06 = 118 deg open) */
  lidAngleRad: number;
  /** Steam / saffron aroma particle visibility [0, 1] */
  steamIntensity: number;
  /** Concentric spice mandala vortex glow inside vessel [0, 1] */
  vortexGlow: number;
  /** Camera world position along quadratic Bezier overhead dive path */
  cameraPos: [number, number, number];
  /** Camera lookAt world target */
  lookAt: [number, number, number];
  /** Camera vertical field of view (base 40 deg widening by +34 deg during plunge) */
  fovDeg: number;
  /** Warm veil crossfade opacity at the end of dive [0, 1] */
  veilOpacity: number;
  /** True once dive reaches completion (t >= 1) */
  completed: boolean;
}

export const DIVE_DURATION_SEC = 2.45;

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  if (v <= 0) return 0;
  if (v >= 1) return 1;
  return v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const u = clamp01((x - edge0) / (edge1 - edge0));
  return u * u * (3 - 2 * u);
}

function quadBezier(p0: number, p1: number, p2: number, u: number): number {
  const inv = 1 - u;
  return inv * inv * p0 + 2 * inv * u * p1 + u * u * p2;
}

export interface DivePoseOptions {
  startCamPos?: [number, number, number];
  startTarget?: [number, number, number];
  startFovDeg?: number;
}

/**
 * Pure deterministic 2.45s entrance dive choreography driven by wall clock elapsed seconds.
 * Safe for low FPS and software WebGL because progress maps directly from elapsed wall time.
 */
export function evaluateDivePose(
  elapsedSec: number,
  durationSec: number = DIVE_DURATION_SEC,
  options?: DivePoseOptions
): DivePose {
  const safeDuration = durationSec > 0 && Number.isFinite(durationSec) ? durationSec : DIVE_DURATION_SEC;
  const t = clamp01(elapsedSec / safeDuration);

  // Stage A (0.00 -> 0.18): Front brass clasp unlatches
  const claspU = smoothstep(0.0, 0.18, t);
  const claspAngleRad = claspU * 1.48;

  // Stage B (0.12 -> 0.50): Hinged dome lid swings open ~118 degrees (2.06 rad)
  const lidU = smoothstep(0.12, 0.5, t);
  const lidAngleRad = lidU * 2.06;

  // Stage C (0.20 -> 0.85): Golden saffron steam rises and spice mandala vortex illuminates
  const steamIn = smoothstep(0.2, 0.45, t);
  const steamOut = 1 - smoothstep(0.82, 1.0, t);
  const steamIntensity = clamp01(steamIn * steamOut);

  const vortexGlow = smoothstep(0.24, 0.62, t);

  // Stage D (0.36 -> 1.00): Camera arcs overhead on a quadratic Bezier curve and plunges safely above the mandala disc
  const startCam = options?.startCamPos ?? [0, 2.25, 4.95];
  const startLook = options?.startTarget ?? [0, 0.56, 0.15];
  const baseFov = options?.startFovDeg ?? 40;

  const camU = smoothstep(0.36, 1.0, t);
  const camX = quadBezier(startCam[0], startCam[0] * 0.35, 0, camU);
  const camY = quadBezier(startCam[1], Math.max(startCam[1] + 1.4, 4.15), 0.92, camU);
  const camZ = quadBezier(startCam[2], startCam[2] * 0.42, 0.08, camU);

  const lookX = quadBezier(startLook[0], startLook[0] * 0.3, 0, camU);
  const lookY = quadBezier(startLook[1], 0.72, 0.64, camU);
  const lookZ = quadBezier(startLook[2], startLook[2] * 0.45, 0, camU);

  // FOV widens smoothly by +34 degrees during final plunge
  const plungeU = smoothstep(0.54, 1.0, t);
  const fovDeg = baseFov + plungeU * 34;

  // Warm golden veil crossfade to Chapter 01
  const veilOpacity = smoothstep(0.8, 1.0, t);

  return {
    t,
    claspAngleRad,
    lidAngleRad,
    steamIntensity,
    vortexGlow,
    cameraPos: [camX, camY, camZ],
    lookAt: [lookX, lookY, lookZ],
    fovDeg,
    veilOpacity,
    completed: t >= 1,
  };
}
