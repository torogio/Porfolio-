export type CursorMode = 'default' | 'image' | 'interactive';

export const CURSOR_KNOCK_EVENT = 'tobias:letter-knock';

export interface CursorKnockDetail {
  vx: number;
  vy: number;
  count: number;
}

export interface CursorTargetFlags {
  isOverImage: boolean;
  isOverInteractive: boolean;
}

export interface TrailPoint {
  x: number;
  y: number;
}

/**
 * Resolves the dot cursor's color mode from target context.
 * Image hover takes visual precedence over interactive links (e.g. clickable project photos).
 */
export function resolveCursorMode(flags: CursorTargetFlags): CursorMode {
  if (flags.isOverImage) {
    return 'image';
  }
  if (flags.isOverInteractive) {
    return 'interactive';
  }
  return 'default';
}

/**
 * Advances a short chain of trailing points smoothly toward the cursor position.
 * Each point follows the preceding point so fast movement creates a small tapered wake
 * that collapses cleanly back into the dot at rest.
 */
export function stepTrailPoints(
  points: TrailPoint[],
  headX: number,
  headY: number,
  followFactor = 0.42
): boolean {
  let targetX = headX;
  let targetY = headY;
  let moved = false;

  for (let i = 0; i < points.length; i += 1) {
    const pt = points[i];
    const dx = targetX - pt.x;
    const dy = targetY - pt.y;

    if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
      pt.x += dx * followFactor;
      pt.y += dy * followFactor;
      moved = true;
    } else {
      pt.x = targetX;
      pt.y = targetY;
    }

    targetX = pt.x;
    targetY = pt.y;
  }

  return moved;
}

/**
 * Exponentially decays a knock pulse energy value toward 0.
 */
export function stepKnockEnergy(current: number, decay = 0.88): number {
  const next = current * decay;
  return next < 0.015 ? 0 : next;
}
