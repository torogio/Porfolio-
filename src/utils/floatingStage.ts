export interface FloatingPlacement {
  slug: string;
  /** Left position as percentage of stage width (desktop) */
  xPct: number;
  /** Top position as percentage of stage height (desktop) */
  yPct: number;
  /** Width as percentage of stage width (desktop) */
  widthPct: number;
  /** Aspect ratio class matching the studio photograph */
  aspectClass: string;
  /** Cursor-reactive depth multiplier (positive or negative for organic parallax) */
  depth: number;
  /** Subtle organic tilt in degrees (very restrained, high-fashion editorial feel) */
  restRotateDeg: number;
  /** Initial stack order */
  baseZ: number;
}

export interface Point2D {
  x: number;
  y: number;
}

export const DRAG_THRESHOLD_PX = 6;

/**
 * Curated asymmetric floating placements across the desktop gallery canvas.
 * Carefully balanced so all 7 editorial works breathe cleanly with generous
 * negative space and zero awkward overlap or clipping on 1440x900 viewports.
 */
export const FLOATING_PLACEMENTS: FloatingPlacement[] = [
  {
    slug: 'umbral',
    xPct: 3,
    yPct: 4,
    widthPct: 16.5,
    aspectClass: 'aspect-[3/4]',
    depth: 22,
    restRotateDeg: -0.6,
    baseZ: 3,
  },
  {
    slug: 'movimiento',
    xPct: 24,
    yPct: 7,
    widthPct: 21.5,
    aspectClass: 'aspect-[4/3]',
    depth: -18,
    restRotateDeg: 0.4,
    baseZ: 2,
  },
  {
    slug: 'kimono',
    xPct: 50,
    yPct: 3,
    widthPct: 16,
    aspectClass: 'aspect-[3/4]',
    depth: 26,
    restRotateDeg: 0.6,
    baseZ: 4,
  },
  {
    slug: 'siempre-quise-una-espada',
    xPct: 72,
    yPct: 3,
    widthPct: 23,
    aspectClass: 'aspect-square',
    depth: -22,
    restRotateDeg: -0.8,
    baseZ: 6,
  },
  {
    slug: 'poetica-constructiva',
    xPct: 9,
    yPct: 54,
    widthPct: 21.5,
    aspectClass: 'aspect-[4/3]',
    depth: 20,
    restRotateDeg: -0.5,
    baseZ: 5,
  },
  {
    slug: 'vestir-portar',
    xPct: 37,
    yPct: 52,
    widthPct: 21.5,
    aspectClass: 'aspect-[4/3]',
    depth: -24,
    restRotateDeg: 0.4,
    baseZ: 3,
  },
  {
    slug: 'dinamica-constructiva',
    xPct: 66,
    yPct: 46,
    widthPct: 16.5,
    aspectClass: 'aspect-[3/4]',
    depth: 20,
    restRotateDeg: -0.6,
    baseZ: 4,
  },
];

/**
 * Computes normalized cursor coordinates in [-1, 1] relative to a container rect.
 */
export function normalizePointerInBounds(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number }
): Point2D {
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }
  const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
  const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
  return {
    x: Math.max(-1, Math.min(1, nx)),
    y: Math.max(-1, Math.min(1, ny)),
  };
}

/**
 * Computes smooth cursor-reactive floating offset in pixels for a given depth factor.
 */
export function computeParallaxOffset(
  normalizedPointer: Point2D,
  depth: number
): Point2D {
  return {
    x: Number((normalizedPointer.x * depth).toFixed(2)),
    y: Number((normalizedPointer.y * depth * 0.75).toFixed(2)),
  };
}

/**
 * Determines whether a pointer displacement counts as a drag gesture rather than a click.
 */
export function isDragGesture(
  dx: number,
  dy: number,
  thresholdPx: number = DRAG_THRESHOLD_PX
): boolean {
  return Math.hypot(dx, dy) >= thresholdPx;
}

/**
 * Clamps a dragged offset so a floating plate cannot be lost far outside the stage.
 */
export function clampDragOffset(
  offset: Point2D,
  maxAbsX: number,
  maxAbsY: number
): Point2D {
  return {
    x: Math.max(-maxAbsX, Math.min(maxAbsX, offset.x)),
    y: Math.max(-maxAbsY, Math.min(maxAbsY, offset.y)),
  };
}
