import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyCursorCollision,
  createLetterBody,
  formatQuoteCounter,
  isLetterSettled,
  stepLetterBody,
  stepQuoteIndex,
  type GravityBounds,
} from './letterPhysics';

const BOUNDS: GravityBounds = {
  minX: -300,
  maxX: 300,
  floorY: 260,
};

test('applyCursorCollision detaches letter inside radius and leaves distant letters resting', () => {
  const farBody = createLetterBody();
  assert.equal(applyCursorCollision(farBody, 200, 200, 420, 420, 12, 0), false);
  assert.equal(farBody.fallen, false);
  assert.equal(isLetterSettled(farBody, BOUNDS), true);

  const hitBody = createLetterBody();
  assert.equal(applyCursorCollision(hitBody, 200, 200, 175, 200, 16, 2), true);
  assert.equal(hitBody.fallen, true);
  assert.ok(hitBody.vx > 0, 'Struck letter should gain outward horizontal velocity');
  assert.notEqual(hitBody.vrot, 0, 'Collision should impart spin');
});

test('stepLetterBody drops fallen letters under gravity and settles them on the floor', () => {
  const body = createLetterBody();
  applyCursorCollision(body, 150, 100, 130, 95, 14, 0);

  for (let i = 0; i < 260; i += 1) {
    stepLetterBody(body, BOUNDS);
  }

  assert.equal(body.y, BOUNDS.floorY, 'Letter should settle at the exact floor height');
  assert.equal(isLetterSettled(body, BOUNDS), true);
  assert.ok(body.x >= BOUNDS.minX && body.x <= BOUNDS.maxX, 'Letter stays within side walls');
});

test('stepLetterBody keeps untouched letters pinned at typographic origin', () => {
  const resting = createLetterBody();
  stepLetterBody(resting, BOUNDS);
  assert.equal(resting.x, 0);
  assert.equal(resting.y, 0);
  assert.equal(resting.fallen, false);
});

test('formatQuoteCounter and stepQuoteIndex cycle cleanly', () => {
  assert.equal(formatQuoteCounter(0, 3), '1/3');
  assert.equal(formatQuoteCounter(1, 3), '2/3');
  assert.equal(formatQuoteCounter(2, 3), '3/3');

  assert.equal(stepQuoteIndex(0, -1, 3), 2);
  assert.equal(stepQuoteIndex(2, 1, 3), 0);
  assert.equal(stepQuoteIndex(0, 1, 3), 1);
});
