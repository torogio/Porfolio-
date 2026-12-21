export interface HeroBackdropFrame {
  /** Scale of the hero background image (1.04 full-bleed -> 0.58 loose floating print) */
  scale: number;
  /** Gentle downward drift in px as the image detaches into a loose print */
  translateY: number;
  /** Subtle organic tilt in degrees once detached */
  rotateDeg: number;
  /** Shadow intensity (0 when full-bleed, 1 when floating loose) */
  shadowOpacity: number;
  /** Title overlay opacity (fades out cleanly before image finishes shrinking) */
  titleOpacity: number;
  /** Title upward glide in px */
  titleTranslateY: number;
  /** Legibility scrim opacity behind title */
  scrimOpacity: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function easeOutCubic(t: number): number {
  const clamped = clamp01(t);
  return 1 - Math.pow(1 - clamped, 3);
}

/**
 * Computes compositor-friendly transform & opacity values for the project hero
 * backdrop as the user scrolls from 0 (full-bleed title over background)
 * to 1 (scaled-down loose floating image on the world canvas).
 */
export function computeHeroBackdropFrame(progress: number): HeroBackdropFrame {
  const p = clamp01(progress);
  const eased = easeOutCubic(p);

  const scale = 1.04 - eased * 0.46; // 1.04 -> 0.58
  const translateY = eased * 28; // settles slightly lower as a loose print
  const rotateDeg = eased === 0 ? 0 : -eased * 1.6; // subtle tactile tilt (-1.6deg)
  const shadowOpacity = clamp01((p - 0.12) / 0.55);

  const titleFadeProgress = clamp01(p / 0.48);
  const titleEased = easeOutCubic(titleFadeProgress);
  const titleOpacity = 1 - titleEased;
  const titleTranslateY = titleEased === 0 ? 0 : -titleEased * 48;
  const scrimOpacity = 1 - easeOutCubic(clamp01(p / 0.55));

  return {
    scale,
    translateY,
    rotateDeg,
    shadowOpacity,
    titleOpacity,
    titleTranslateY,
    scrimOpacity,
  };
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

/**
 * Computes the 3D Y-axis rotation (0deg -> 180deg) for dual-sided hero compositions
 * (e.g. Kimono's green Exterior universe flipping into the crimson Interior universe).
 * Holds cleanly at 0deg while the title is read, flips smoothly across mid-scroll,
 * and settles flat at 180deg.
 */
export function computeHeroFlipDegrees(progress: number): number {
  const p = clamp01(progress);
  const flipStart = 0.22;
  const flipEnd = 0.78;
  if (p <= flipStart) return 0;
  if (p >= flipEnd) return 180;
  const localT = (p - flipStart) / (flipEnd - flipStart);
  return easeInOutCubic(localT) * 180;
}

export interface KimonoDescentUnfoldFrame {
  /** Prairie backdrop opacity (1 at start -> 0 as landscape dissolves into sky-green world) */
  prairieOpacity: number;
  /** Prairie gentle scale drift (1 -> 1.05) */
  prairieScale: number;
  /** Floating kimono descent in px (0 -> 88px) */
  floatingTranslateY: number;
  /** Floating kimono opacity (1 -> 0 across mid-scroll handoff) */
  floatingOpacity: number;
  /** Floating kimono gentle scale (1 -> 0.88) */
  floatingScale: number;
  /** Real exterior textile opacity (0 -> 1 smoothly overlapping descent) */
  textileOpacity: number;
  /** Real exterior textile vertical glide (-54px -> 0px) */
  textileTranslateY: number;
  /** Real exterior textile scale (0.76 -> 1) */
  textileScale: number;
  /** Subtle perspective tilt flattening out as textile lands (14deg -> 0deg) */
  textileRotateX: number;
  /** Left/right cloth wing fold angle in degrees (64deg folded -> 0deg unfolded flat) */
  wingFoldDeg: number;
  /** Dynamic center crease shadow opacity (0.56 folded -> 0 flat) */
  creaseOpacity: number;
  /** Whisper-subtle click-to-rotate caption opacity (0 until unfolded -> 1 when settled) */
  cueOpacity: number;
}

/**
 * Pure scroll choreography curve transitioning from the floating kimono over
 * the prairie (progress = 0) smoothly descending and unfolding into the real
 * flat Exterior kimono textile ready for click-to-rotate (progress = 1).
 */
export function computeKimonoDescentUnfold(
  progress: number
): KimonoDescentUnfoldFrame {
  const p = clamp01(progress);

  const prairieFade = easeInOutCubic(clamp01((p - 0.1) / 0.36));
  const prairieOpacity = 1 - prairieFade;
  const prairieScale = 1 + prairieFade * 0.05;

  const floatDescent = easeInOutCubic(clamp01((p - 0.08) / 0.42));
  const floatingTranslateY = floatDescent * 88;
  const floatingScale = 1 - floatDescent * 0.12;
  const floatingOpacity = 1 - easeInOutCubic(clamp01((p - 0.2) / 0.28));

  const textileAppear = easeInOutCubic(clamp01((p - 0.22) / 0.26));
  const textileSettle = easeOutCubic(clamp01((p - 0.24) / 0.56));
  const textileOpacity = textileAppear;
  const textileTranslateY = textileSettle === 1 ? 0 : -(1 - textileSettle) * 54;
  const textileScale = 0.76 + textileSettle * 0.24;
  const textileRotateX = (1 - textileSettle) * 14;

  const unfoldProgress = easeInOutCubic(clamp01((p - 0.32) / 0.5));
  const wingFoldDeg = (1 - unfoldProgress) * 64;
  const creaseOpacity = (1 - unfoldProgress) * 0.56;

  const cueOpacity = easeOutCubic(clamp01((p - 0.76) / 0.16));

  return {
    prairieOpacity,
    prairieScale,
    floatingTranslateY,
    floatingOpacity,
    floatingScale,
    textileOpacity,
    textileTranslateY,
    textileScale,
    textileRotateX,
    wingFoldDeg,
    creaseOpacity,
    cueOpacity,
  };
}


