/**
 * Pure deterministic 3D geometry & scroll-driven camera path logic for the
 * Dinámica Constructiva standing accordion (leporello) house-shaped artist book.
 *
 * Scroll choreography:
 * - scrollProgress = 0.00: Elevated bird's-eye sculptural overview of the unfolded
 *   accordion book deployed gracefully across the drafting surface.
 * - scrollProgress 0.00 -> 0.16: Smooth architectural dive-in descending from the
 *   overhead view right into tabletop eye-level in front of Spread 01.
 * - scrollProgress 0.16 -> 1.00: Continuous eye-level 3D walkthrough along all 27
 *   folded house spreads (01/27 Tapa -> 27/27 Contratapa).
 */

export type WalkthroughPhase = 'aerial' | 'entering' | 'walkthrough';

export interface Vec2 {
  x: number;
  z: number;
}

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface AccordionCreaseVertex {
  index: number;
  kind: 'eave' | 'peak';
  front: Vec2;
  back: Vec2;
  height: number;
  normal: Vec2;
}

export interface AccordionSpreadMeshData {
  spreadIndex: number;
  leftEave: AccordionCreaseVertex;
  peak: AccordionCreaseVertex;
  rightEave: AccordionCreaseVertex;
  center: Vec2;
  tangent: Vec2;
  normal: Vec2;
}

export interface WalkthroughLookOffset {
  yaw: number;
  pitch: number;
}

export interface ScrollWalkthroughCameraState {
  position: Vec3;
  target: Vec3;
  fov: number;
  phase: WalkthroughPhase;
  /** 0 = aerial top, 1 = fully entered eye-level walkthrough */
  entryBlend: number;
  /** Normalized progress within the 27-spread walkthrough [0, 1] */
  spreadProgress: number;
  nearestSpreadIndex: number;
}

// Exact physical proportions measured from dinamica_book_01..27.png (1120x820, eaveRatio = 0.555)
export const ACCORDION_PEAK_HEIGHT = 1.64;
export const ACCORDION_EAVE_HEIGHT = 0.91;
export const ACCORDION_BOARD_THICKNESS = 0.018;
export const ACCORDION_SPREAD_STEP_X = 1.96;
export const ACCORDION_FOLD_DEPTH = 0.96;
export const ACCORDION_WAVE_AMPLITUDE = 1.65;
export const ACCORDION_WAVE_FREQUENCY = 0.28;

/** Fraction of scroll track dedicated to diving from overhead view into Spread 01 */
export const WALKTHROUGH_ENTRY_END = 0.16;

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function smoothstep01(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clampLookOffset(
  offset: WalkthroughLookOffset
): WalkthroughLookOffset {
  return {
    yaw: Math.max(
      -0.85,
      Math.min(0.85, Number.isFinite(offset.yaw) ? offset.yaw : 0)
    ),
    pitch: Math.max(
      -0.32,
      Math.min(0.36, Number.isFinite(offset.pitch) ? offset.pitch : 0)
    ),
  };
}

/**
 * Evaluates the smooth sculptural S-curving centerline along the drafting surface
 * for ribbon parameter u in [0, count].
 */
export function sampleRibbonCenterline(u: number): {
  point: Vec2;
  tangent: Vec2;
  normal: Vec2;
} {
  const x = u * ACCORDION_SPREAD_STEP_X;
  const z = Math.sin(u * ACCORDION_WAVE_FREQUENCY) * ACCORDION_WAVE_AMPLITUDE;

  const dx = ACCORDION_SPREAD_STEP_X;
  const dz =
    Math.cos(u * ACCORDION_WAVE_FREQUENCY) *
    ACCORDION_WAVE_FREQUENCY *
    ACCORDION_WAVE_AMPLITUDE;
  const len = Math.hypot(dx, dz) || 1;
  const tx = dx / len;
  const tz = dz / len;

  // Outward normal pointing toward +Z viewer side
  const nx = -tz;
  const nz = tx;

  return {
    point: { x, z },
    tangent: { x: tx, z: tz },
    normal: { x: nx, z: nz },
  };
}

/**
 * Computes exact shared mitered crease vertices (front & back) for all `count`
 * standing house-shaped spreads. Adjacent wings share the exact same front and
 * back crease vertices so there are zero seams, zero white bars, and zero poking
 * corners at any angle.
 */
export function computeMiteredAccordionRibbon(count: number = 27): {
  vertices: AccordionCreaseVertex[];
  spreads: AccordionSpreadMeshData[];
} {
  const safeCount = Math.max(1, Math.floor(count));
  const halfFold = ACCORDION_FOLD_DEPTH * 0.5;
  const totalVertices = safeCount * 2 + 1;

  // 1. Compute exact front-face vertices alternating eave (even) and peak (odd)
  const rawFront: Vec2[] = [];
  const rawNormals: Vec2[] = [];
  for (let k = 0; k < totalVertices; k++) {
    const u = k * 0.5;
    const isPeak = k % 2 === 1;
    const sample = sampleRibbonCenterline(u);
    const offset = isPeak ? halfFold : -halfFold;
    rawFront.push({
      x: sample.point.x + sample.normal.x * offset,
      z: sample.point.z + sample.normal.z * offset,
    });
    rawNormals.push(sample.normal);
  }

  // 2. Compute clean mitered back-face vertices strictly behind the front fold
  const vertices: AccordionCreaseVertex[] = [];
  for (let k = 0; k < totalVertices; k++) {
    const isPeak = k % 2 === 1;
    const f = rawFront[k];

    // Average outward normals of incident left & right wings for clean miter offset
    let nx = 0;
    let nz = 0;
    if (k > 0) {
      const prev = rawFront[k - 1];
      const dx = f.x - prev.x;
      const dz = f.z - prev.z;
      const l = Math.hypot(dx, dz) || 1;
      nx += -dz / l;
      nz += dx / l;
    }
    if (k < totalVertices - 1) {
      const next = rawFront[k + 1];
      const dx = next.x - f.x;
      const dz = next.z - f.z;
      const l = Math.hypot(dx, dz) || 1;
      nx += -dz / l;
      nz += dx / l;
    }
    const nLen = Math.hypot(nx, nz) || 1;
    nx /= nLen;
    nz /= nLen;

    // Miter scale keeps true perpendicular board thickness consistent across sharp V-folds
    let miterScale = 1;
    if (k > 0 && k < totalVertices - 1) {
      const next = rawFront[k + 1];
      const dx = next.x - f.x;
      const dz = next.z - f.z;
      const l = Math.hypot(dx, dz) || 1;
      const wingNx = -dz / l;
      const wingNz = dx / l;
      const dot = Math.max(0.55, nx * wingNx + nz * wingNz);
      miterScale = Math.min(1.55, 1 / dot);
    }

    const backOffset = ACCORDION_BOARD_THICKNESS * miterScale;
    vertices.push({
      index: k,
      kind: isPeak ? 'peak' : 'eave',
      front: f,
      back: {
        x: f.x - nx * backOffset,
        z: f.z - nz * backOffset,
      },
      height: isPeak ? ACCORDION_PEAK_HEIGHT : ACCORDION_EAVE_HEIGHT,
      normal: rawNormals[k],
    });
  }

  // 3. Assemble spread records referencing the shared crease vertices
  const spreads: AccordionSpreadMeshData[] = [];
  for (let i = 0; i < safeCount; i++) {
    const leftEave = vertices[i * 2];
    const peak = vertices[i * 2 + 1];
    const rightEave = vertices[i * 2 + 2];
    const sample = sampleRibbonCenterline(i + 0.5);
    spreads.push({
      spreadIndex: i,
      leftEave,
      peak,
      rightEave,
      center: sample.point,
      tangent: sample.tangent,
      normal: sample.normal,
    });
  }

  return { vertices, spreads };
}

/**
 * Maps a spread index [0, count - 1] to normalized scroll track progress in
 * [WALKTHROUGH_ENTRY_END, 1.0].
 */
export function spreadIndexToScrollProgress(
  index: number,
  count: number = 27
): number {
  if (count <= 1) return WALKTHROUGH_ENTRY_END;
  const clamped = Math.max(0, Math.min(count - 1, index));
  const walkRatio = clamped / (count - 1);
  return WALKTHROUGH_ENTRY_END + walkRatio * (1 - WALKTHROUGH_ENTRY_END);
}

/**
 * Resolves the nearest spread index [0, count - 1] from scroll track progress [0, 1].
 */
export function scrollProgressToNearestSpreadIndex(
  scrollProgress: number,
  count: number = 27
): number {
  if (count <= 1) return 0;
  const p = clamp01(scrollProgress);
  if (p <= WALKTHROUGH_ENTRY_END) return 0;
  const walkRatio = (p - WALKTHROUGH_ENTRY_END) / (1 - WALKTHROUGH_ENTRY_END);
  return Math.max(0, Math.min(count - 1, Math.round(walkRatio * (count - 1))));
}

/**
 * Computes the continuous scroll-driven 3D camera pose:
 * - At scrollProgress = 0: High sculptural overhead bird's-eye angle showcasing
 *   the unfolded zig-zag accordion book deployed diagonally across the drafting surface.
 * - As scrollProgress advances 0 -> WALKTHROUGH_ENTRY_END: Camera swoops smoothly
 *   downward and rotates into tabletop eye-level framing Spread 01.
 * - From WALKTHROUGH_ENTRY_END -> 1: Camera glides smoothly through all 27 folded
 *   house spreads while supporting live pointer drag look offsets.
 */
export function computeScrollWalkthroughCamera(
  scrollProgress: number,
  lookOffset: WalkthroughLookOffset,
  count: number = 27
): ScrollWalkthroughCameraState {
  const safeCount = Math.max(1, count);
  const p = clamp01(scrollProgress);
  const look = clampLookOffset(lookOffset);

  const entryRaw = clamp01(p / WALKTHROUGH_ENTRY_END);
  const entryBlend = smoothstep01(entryRaw);
  const spreadProgress =
    p <= WALKTHROUGH_ENTRY_END
      ? 0
      : clamp01((p - WALKTHROUGH_ENTRY_END) / (1 - WALKTHROUGH_ENTRY_END));
  const nearestSpreadIndex =
    safeCount <= 1
      ? 0
      : Math.max(
          0,
          Math.min(safeCount - 1, Math.round(spreadProgress * (safeCount - 1)))
        );

  const phase: WalkthroughPhase =
    entryRaw < 0.25 ? 'aerial' : entryRaw < 0.92 ? 'entering' : 'walkthrough';

  // --- Aerial bird's-eye opening composition (unfolded ribbon viewed from above) ---
  // Anchored over the opening third of the sinuous accordion street so spreads 01..10+
  // sweep dramatically from foreground left into the receding upper-right horizon.
  const aerialAnchor = sampleRibbonCenterline(3.2);
  const aerialTarget: Vec3 = {
    x: aerialAnchor.point.x + 1.4,
    y: 0.42,
    z: aerialAnchor.point.z - 0.15,
  };
  const aerialBasePos: Vec3 = {
    x: aerialAnchor.point.x - 4.2,
    y: 6.45,
    z: aerialAnchor.point.z + 7.6,
  };

  // --- Eye-level tabletop walkthrough pose along the 27-spread accordion street ---
  const u = spreadProgress * (safeCount - 1) + 0.5;
  const sample = sampleRibbonCenterline(u);
  const { point, tangent, normal } = sample;

  const walkFocus: Vec3 = {
    x: point.x + normal.x * (ACCORDION_FOLD_DEPTH * 0.18) + tangent.x * 0.42,
    y: 0.72,
    z: point.z + normal.z * (ACCORDION_FOLD_DEPTH * 0.18) + tangent.z * 0.42,
  };
  const walkBaseDist = 3.55;
  const walkLead = -0.64;
  const walkBasePos: Vec3 = {
    x: walkFocus.x + tangent.x * walkLead + normal.x * walkBaseDist,
    y: 1.06,
    z: walkFocus.z + tangent.z * walkLead + normal.z * walkBaseDist,
  };

  // Smooth cinematic blend from overhead deployed view down into the walkthrough
  const baseTarget: Vec3 = {
    x: lerp(aerialTarget.x, walkFocus.x, entryBlend),
    y: lerp(aerialTarget.y, walkFocus.y, entryBlend),
    z: lerp(aerialTarget.z, walkFocus.z, entryBlend),
  };

  // Add subtle gentle swoop arc on Y during dive-in so the descent feels sculptural
  const diveArcY = Math.sin(entryBlend * Math.PI) * 0.35;
  const basePos: Vec3 = {
    x: lerp(aerialBasePos.x, walkBasePos.x, entryBlend),
    y: lerp(aerialBasePos.y, walkBasePos.y, entryBlend) + diveArcY,
    z: lerp(aerialBasePos.z, walkBasePos.z, entryBlend),
  };

  // Apply interactive drag-to-look orbit around the blended focus target
  const relX = basePos.x - baseTarget.x;
  const relZ = basePos.z - baseTarget.z;
  const cosY = Math.cos(look.yaw);
  const sinY = Math.sin(look.yaw);
  const rotX = relX * cosY + relZ * sinY;
  const rotZ = -relX * sinY + relZ * cosY;

  const pitchScale = lerp(2.6, 1.1, entryBlend);
  const camPos: Vec3 = {
    x: baseTarget.x + rotX,
    y: Math.max(0.45, basePos.y + look.pitch * pitchScale),
    z: baseTarget.z + rotZ,
  };

  const finalTarget: Vec3 = {
    x: baseTarget.x,
    y: Math.max(0.2, baseTarget.y - look.pitch * 0.32),
    z: baseTarget.z,
  };

  return {
    position: camPos,
    target: finalTarget,
    fov: lerp(40, 42, entryBlend),
    phase,
    entryBlend,
    spreadProgress,
    nearestSpreadIndex,
  };
}
