export interface LetterBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  fallen: boolean;
}

export interface GravityBounds {
  minX: number;
  maxX: number;
  floorY: number;
}

export interface GravityCollisionConfig {
  radius: number;
  repulsionStrength: number;
  velocityTransfer: number;
  torqueStrength: number;
  gravity: number;
  bounce: number;
  airDrag: number;
  floorFriction: number;
  wallBounce: number;
}

export const DEFAULT_GRAVITY_CONFIG: GravityCollisionConfig = {
  radius: 76,
  repulsionStrength: 3.8,
  velocityTransfer: 0.18,
  torqueStrength: 0.18,
  gravity: 0.28,
  bounce: 0.22,
  airDrag: 0.978,
  floorFriction: 0.86,
  wallBounce: 0.35,
};

export function createLetterBody(): LetterBody {
  return {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    rot: 0,
    vrot: 0,
    fallen: false,
  };
}

/**
 * Applies a cursor collision impulse. Once struck, the letter detaches (fallen = true)
 * and begins falling under gravity toward the floor. Already-fallen letters can also
 * be nudged/kicked again by the cursor.
 */
export function applyCursorCollision(
  body: LetterBody,
  letterCenterX: number,
  letterCenterY: number,
  cursorX: number,
  cursorY: number,
  cursorVx: number,
  cursorVy: number,
  config: GravityCollisionConfig = DEFAULT_GRAVITY_CONFIG
): boolean {
  const currentX = letterCenterX + body.x;
  const currentY = letterCenterY + body.y;
  const dx = currentX - cursorX;
  const dy = currentY - cursorY;
  const dist = Math.hypot(dx, dy);

  if (dist >= config.radius) {
    return false;
  }

  const falloff = 1 - dist / config.radius;
  const nx = dist > 0.001 ? dx / dist : cursorVx >= 0 ? 1 : -1;
  const ny = dist > 0.001 ? dy / dist : -1;

  const speed = Math.min(Math.hypot(cursorVx, cursorVy), 26);
  const impulse = falloff * (config.repulsionStrength + speed * 0.14);

  // Subtle upward release so letters detach softly before drifting downward
  const popLift = body.fallen ? -1.4 * falloff : -1.8 * falloff;

  body.fallen = true;
  body.vx += nx * impulse + cursorVx * config.velocityTransfer * falloff;
  body.vy += ny * impulse * 0.5 + cursorVy * config.velocityTransfer * falloff + popLift;

  const torque = (nx * cursorVy - ny * cursorVx) * config.torqueStrength * falloff;
  const fallbackSpin = (nx >= 0 ? 1 : -1) * falloff * 2.6;
  body.vrot += Math.abs(torque) > 0.15 ? torque : fallbackSpin;

  return true;
}

/**
 * Advances a fallen letter body under gravity with floor bounce and side wall containment.
 * Resting (non-fallen) letters remain pinned to their typographic origin.
 */
export function stepLetterBody(
  body: LetterBody,
  bounds: GravityBounds,
  config: GravityCollisionConfig = DEFAULT_GRAVITY_CONFIG
): void {
  if (!body.fallen) {
    return;
  }

  // Gentle gravity pulls letter downward
  body.vy += config.gravity;

  // Soft air resistance for floaty paper-like descent
  body.vx *= config.airDrag;
  body.vrot *= 0.965;

  body.x += body.vx;
  body.y += body.vy;
  body.rot += body.vrot;

  // Side wall containment
  if (body.x < bounds.minX) {
    body.x = bounds.minX;
    body.vx = Math.abs(body.vx) * config.wallBounce;
    body.vrot *= -0.7;
  } else if (body.x > bounds.maxX) {
    body.x = bounds.maxX;
    body.vx = -Math.abs(body.vx) * config.wallBounce;
    body.vrot *= -0.7;
  }

  // Floor collision & bounce
  if (body.y >= bounds.floorY) {
    body.y = bounds.floorY;

    if (Math.abs(body.vy) > 1.8) {
      body.vy = -Math.abs(body.vy) * config.bounce;
      body.vrot += body.vx * 0.35;
    } else {
      body.vy = 0;
    }

    body.vx *= config.floorFriction;
    body.vrot *= 0.76;

    if (Math.abs(body.vx) < 0.08) body.vx = 0;
    if (Math.abs(body.vrot) < 0.08) body.vrot = 0;
  }
}

/**
 * Returns true when a letter is completely motionless (either untouched at origin
 * or settled cleanly on the bottom floor).
 */
export function isLetterSettled(
  body: LetterBody,
  bounds: GravityBounds
): boolean {
  if (!body.fallen) {
    return true;
  }

  const onFloor = body.y >= bounds.floorY - 0.5;
  return (
    onFloor &&
    Math.abs(body.vx) < 0.08 &&
    Math.abs(body.vy) < 0.08 &&
    Math.abs(body.vrot) < 0.08
  );
}

/**
 * Formats a 0-based quote index and total count into "N/M" (e.g. index 1 of 3 -> "2/3").
 */
export function formatQuoteCounter(index: number, total: number): string {
  if (total <= 0) return '0/0';
  const safeIndex = ((index % total) + total) % total;
  return `${safeIndex + 1}/${total}`;
}

/**
 * Steps a 0-based quote index forward or backward cyclically.
 */
export function stepQuoteIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}
