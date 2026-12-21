import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampDragOffset,
  computeParallaxOffset,
  FLOATING_PLACEMENTS,
  isDragGesture,
  normalizePointerInBounds,
} from './floatingStage';
import { PROJECTS } from '../data/projects';

test('FLOATING_PLACEMENTS covers every portfolio project uniquely', () => {
  const projectSlugs = new Set(PROJECTS.map((p) => p.slug));
  const placementSlugs = new Set(FLOATING_PLACEMENTS.map((p) => p.slug));
  assert.equal(placementSlugs.size, PROJECTS.length);
  for (const slug of projectSlugs) {
    assert.ok(placementSlugs.has(slug), `Missing placement for ${slug}`);
  }
});

test('normalizePointerInBounds maps center to (0,0) and clamps outside edges', () => {
  const rect = { left: 100, top: 50, width: 1000, height: 800 };
  assert.deepEqual(normalizePointerInBounds(600, 450, rect), { x: 0, y: 0 });
  assert.deepEqual(normalizePointerInBounds(1100, 850, rect), { x: 1, y: 1 });
  assert.deepEqual(normalizePointerInBounds(-50, -50, rect), { x: -1, y: -1 });
});

test('computeParallaxOffset scales cleanly with positive and negative depths', () => {
  assert.deepEqual(computeParallaxOffset({ x: 1, y: -1 }, 20), { x: 20, y: -15 });
  assert.deepEqual(computeParallaxOffset({ x: 0.5, y: 1 }, -24), { x: -12, y: -18 });
});

test('isDragGesture distinguishes click taps from drag moves', () => {
  assert.equal(isDragGesture(0, 0), false);
  assert.equal(isDragGesture(3, 4), false); // hypot = 5 < 6
  assert.equal(isDragGesture(6, 0), true);
  assert.equal(isDragGesture(-5, 5), true); // hypot ~ 7.07 >= 6
});

test('clampDragOffset constrains offsets within stage bounds', () => {
  assert.deepEqual(clampDragOffset({ x: 420, y: -380 }, 300, 250), {
    x: 300,
    y: -250,
  });
  assert.deepEqual(clampDragOffset({ x: 40, y: -25 }, 300, 250), {
    x: 40,
    y: -25,
  });
});
