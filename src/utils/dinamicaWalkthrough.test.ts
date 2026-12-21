import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACCORDION_EAVE_HEIGHT,
  ACCORDION_PEAK_HEIGHT,
  WALKTHROUGH_ENTRY_END,
  clampLookOffset,
  computeMiteredAccordionRibbon,
  computeScrollWalkthroughCamera,
  scrollProgressToNearestSpreadIndex,
  spreadIndexToScrollProgress,
} from './dinamicaWalkthrough';

test('computeMiteredAccordionRibbon builds 27 unbroken spreads sharing exact mitered crease vertices', () => {
  const { vertices, spreads } = computeMiteredAccordionRibbon(27);
  assert.equal(spreads.length, 27);
  assert.equal(vertices.length, 55);

  for (let i = 0; i < spreads.length; i++) {
    const spread = spreads[i];
    assert.equal(spread.leftEave.height, ACCORDION_EAVE_HEIGHT);
    assert.equal(spread.peak.height, ACCORDION_PEAK_HEIGHT);
    assert.equal(spread.rightEave.height, ACCORDION_EAVE_HEIGHT);

    // Back vertex sits strictly behind front vertex along viewer side (+Z)
    assert.ok(spread.peak.back.z < spread.peak.front.z);

    // Adjacent spreads share the exact same vertex object reference (zero seams)
    if (i < spreads.length - 1) {
      assert.strictEqual(spread.rightEave, spreads[i + 1].leftEave);
    }
  }
});

test('scroll choreography starts from overhead aerial view and dives smoothly into the 27-spread walkthrough', () => {
  const aerial = computeScrollWalkthroughCamera(0, { yaw: 0, pitch: 0 }, 27);
  const entering = computeScrollWalkthroughCamera(
    WALKTHROUGH_ENTRY_END * 0.5,
    { yaw: 0, pitch: 0 },
    27
  );
  const startWalk = computeScrollWalkthroughCamera(
    WALKTHROUGH_ENTRY_END,
    { yaw: 0, pitch: 0 },
    27
  );
  const midWalk = computeScrollWalkthroughCamera(0.58, { yaw: 0, pitch: 0 }, 27);
  const endWalk = computeScrollWalkthroughCamera(1, { yaw: 0, pitch: 0 }, 27);

  // Top starts elevated from above ('aerial'), descends during 'entering', enters eye-level 'walkthrough'
  assert.equal(aerial.phase, 'aerial');
  assert.equal(entering.phase, 'entering');
  assert.equal(startWalk.phase, 'walkthrough');
  assert.ok(aerial.position.y > 5.5);
  assert.ok(entering.position.y < aerial.position.y && entering.position.y > startWalk.position.y);
  assert.ok(startWalk.position.y > 0.7 && startWalk.position.y < ACCORDION_PEAK_HEIGHT);

  // Walkthrough advances strictly forward across all 27 spreads
  assert.equal(startWalk.nearestSpreadIndex, 0);
  assert.ok(midWalk.position.x > startWalk.position.x + 18);
  assert.equal(endWalk.nearestSpreadIndex, 26);
  assert.ok(endWalk.position.x > midWalk.position.x + 18);
});

test('spreadIndexToScrollProgress and scrollProgressToNearestSpreadIndex round-trip across all 27 spreads', () => {
  assert.equal(scrollProgressToNearestSpreadIndex(0, 27), 0);
  assert.equal(spreadIndexToScrollProgress(0, 27), WALKTHROUGH_ENTRY_END);
  assert.equal(spreadIndexToScrollProgress(26, 27), 1);

  for (let i = 0; i < 27; i++) {
    const p = spreadIndexToScrollProgress(i, 27);
    assert.equal(scrollProgressToNearestSpreadIndex(p, 27), i);
  }
});

test('clampLookOffset bounds drag-look angles safely', () => {
  const clamped = clampLookOffset({ yaw: 9, pitch: -9 });
  assert.equal(clamped.yaw, 0.85);
  assert.equal(clamped.pitch, -0.32);
});
