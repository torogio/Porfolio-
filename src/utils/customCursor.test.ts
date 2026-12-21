import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveCursorMode,
  stepKnockEnergy,
  stepTrailPoints,
} from './customCursor';

test('resolveCursorMode prioritizes image hover over interactive links and defaults cleanly', () => {
  assert.equal(
    resolveCursorMode({ isOverImage: true, isOverInteractive: true }),
    'image'
  );
  assert.equal(
    resolveCursorMode({ isOverImage: true, isOverInteractive: false }),
    'image'
  );
  assert.equal(
    resolveCursorMode({ isOverImage: false, isOverInteractive: true }),
    'interactive'
  );
  assert.equal(
    resolveCursorMode({ isOverImage: false, isOverInteractive: false }),
    'default'
  );
});

test('stepTrailPoints smoothly chases cursor head and collapses cleanly at rest', () => {
  const points = [
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 },
  ];

  const movedFirst = stepTrailPoints(points, 100, 50, 0.45);
  assert.equal(movedFirst, true);
  assert.ok(points[0].x > points[1].x && points[1].x > points[2].x);

  // Settle after sufficient frames
  for (let i = 0; i < 60; i += 1) {
    stepTrailPoints(points, 100, 50, 0.45);
  }
  const movedAtRest = stepTrailPoints(points, 100, 50, 0.45);
  assert.equal(movedAtRest, false);
  assert.equal(points[2].x, 100);
  assert.equal(points[2].y, 50);
});

test('stepKnockEnergy decays smoothly to zero below threshold', () => {
  const afterOne = stepKnockEnergy(1);
  assert.ok(afterOne > 0.8 && afterOne < 1);
  assert.equal(stepKnockEnergy(0.01), 0);
});
