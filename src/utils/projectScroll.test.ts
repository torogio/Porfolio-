import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeHeroBackdropFrame,
  computeHeroFlipDegrees,
  computeKimonoDescentUnfold,
} from './projectScroll';

test('clamp01 constrains out-of-range and non-finite numbers cleanly', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(2.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('computeHeroBackdropFrame starts full-bleed with visible title and shrinks to loose tilted image on scroll', () => {
  const start = computeHeroBackdropFrame(0);
  assert.ok(start.scale > 1);
  assert.equal(start.rotateDeg, 0);
  assert.equal(start.titleOpacity, 1);
  assert.equal(start.shadowOpacity, 0);

  const mid = computeHeroBackdropFrame(0.5);
  assert.ok(mid.scale < start.scale && mid.scale > 0.58);
  assert.ok(mid.shadowOpacity > 0);
  assert.equal(mid.titleOpacity, 0);

  const end = computeHeroBackdropFrame(1);
  assert.ok(Math.abs(end.scale - 0.58) < 1e-6);
  assert.ok(end.rotateDeg < 0);
  assert.equal(end.shadowOpacity, 1);
  assert.equal(end.scrimOpacity, 0);
});

test('computeHeroFlipDegrees holds exterior at 0deg, flips smoothly through 90deg, and settles interior at 180deg', () => {
  assert.equal(computeHeroFlipDegrees(-0.2), 0);
  assert.equal(computeHeroFlipDegrees(0), 0);
  assert.equal(computeHeroFlipDegrees(0.22), 0);
  assert.ok(Math.abs(computeHeroFlipDegrees(0.5) - 90) < 1e-6);
  assert.ok(computeHeroFlipDegrees(0.36) > 0 && computeHeroFlipDegrees(0.36) < 90);
  assert.ok(computeHeroFlipDegrees(0.64) > 90 && computeHeroFlipDegrees(0.64) < 180);
  assert.equal(computeHeroFlipDegrees(0.78), 180);
  assert.equal(computeHeroFlipDegrees(1), 180);
  assert.equal(computeHeroFlipDegrees(1.5), 180);
});

test('computeKimonoDescentUnfold transitions smoothly from floating kimono at 0 to unfolded exterior textile at 1', () => {
  const start = computeKimonoDescentUnfold(0);
  assert.equal(start.prairieOpacity, 1);
  assert.equal(start.floatingOpacity, 1);
  assert.equal(start.floatingTranslateY, 0);
  assert.equal(start.textileOpacity, 0);
  assert.equal(start.wingFoldDeg, 64);
  assert.equal(start.cueOpacity, 0);

  // Mid-handoff: floating kimono is descending while real textile emerges and begins unfolding
  const handoff = computeKimonoDescentUnfold(0.36);
  assert.ok(handoff.floatingTranslateY > 0);
  assert.ok(handoff.floatingOpacity > 0 && handoff.floatingOpacity < 1);
  assert.ok(handoff.textileOpacity > 0 && handoff.textileOpacity < 1);
  assert.ok(handoff.wingFoldDeg < 64);

  // Mid-unfold: real textile is fully visible and wings are opening smoothly
  const unfolding = computeKimonoDescentUnfold(0.6);
  assert.equal(unfolding.floatingOpacity, 0);
  assert.equal(unfolding.textileOpacity, 1);
  assert.ok(unfolding.wingFoldDeg > 0 && unfolding.wingFoldDeg < 50);

  // End: real exterior kimono textile lies completely flat and subtle click cue is visible
  const end = computeKimonoDescentUnfold(1);
  assert.equal(end.prairieOpacity, 0);
  assert.equal(end.floatingOpacity, 0);
  assert.equal(end.textileOpacity, 1);
  assert.equal(end.textileTranslateY, 0);
  assert.equal(end.textileScale, 1);
  assert.equal(end.textileRotateX, 0);
  assert.equal(end.wingFoldDeg, 0);
  assert.equal(end.creaseOpacity, 0);
  assert.equal(end.cueOpacity, 1);
});


