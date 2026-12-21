import test from 'node:test';
import assert from 'node:assert/strict';
import {
  POETICA_SPECIMENS,
  bringSpecimenToFront,
  buildInitialSpecimenPositions,
  clampSpecimenPosition,
  computeSpecimenCenter,
  isSpecimenClick,
} from './scientificStudy';

test('POETICA_SPECIMENS exposes 4 concise unframed specimens within valid initial bounds', () => {
  assert.equal(POETICA_SPECIMENS.length, 4);
  const initial = buildInitialSpecimenPositions();

  for (const s of POETICA_SPECIMENS) {
    assert.ok(initial[s.id]);
    assert.ok(s.initialX >= 0 && s.initialX + s.widthPct <= 100);
    assert.ok(s.initialY >= 0 && s.initialY + s.heightPct <= 100);
  }
});

test('clampSpecimenPosition keeps dragged specimens safely inside study bounds', () => {
  assert.deepEqual(clampSpecimenPosition(-20, -10, 24, 44), { x: 1.5, y: 1.5 });
  assert.deepEqual(clampSpecimenPosition(95, 92, 24, 44), { x: 74.5, y: 54.5 });
  assert.deepEqual(clampSpecimenPosition(34.256, 22.114, 24, 44), {
    x: 34.26,
    y: 22.11,
  });
});

test('bringSpecimenToFront moves target id to highest z-order without duplicates', () => {
  const stack = ['a', 'b', 'c', 'd'];
  assert.deepEqual(bringSpecimenToFront(stack, 'b'), ['a', 'c', 'd', 'b']);
  assert.deepEqual(bringSpecimenToFront(stack, 'd'), ['a', 'b', 'c', 'd']);
  assert.deepEqual(bringSpecimenToFront(stack, 'new'), ['a', 'b', 'c', 'd', 'new']);
});

test('isSpecimenClick distinguishes clicks from intentional drags', () => {
  assert.equal(isSpecimenClick(0, 0), true);
  assert.equal(isSpecimenClick(3, 4), true);
  assert.equal(isSpecimenClick(6, 0), false);
  assert.equal(isSpecimenClick(-5, 5), false);
});

test('computeSpecimenCenter calculates accurate SVG anchor coordinates', () => {
  assert.deepEqual(computeSpecimenCenter({ x: 10, y: 20 }, 30, 40), {
    x: 25,
    y: 40,
  });
});
