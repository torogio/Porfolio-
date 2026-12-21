import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DESCANSO_RESOURCES,
  DESCANSO_STRIPE_PALETTES,
  buildInitialDescansoPositions,
  resolveActiveStripePalette,
} from './descansoStripes';

const HEX_COLOR = /^#[0-9A-Fa-f]{6}$/;

test('DESCANSO_STRIPE_PALETTES exposes 4 distinct hand-painted stripe colorways', () => {
  const keys = Object.keys(DESCANSO_STRIPE_PALETTES);
  assert.equal(keys.length, 4);

  const wideColors = new Set<string>();
  for (const palette of Object.values(DESCANSO_STRIPE_PALETTES)) {
    assert.match(palette.canvasBg, HEX_COLOR);
    assert.match(palette.wideStripe, HEX_COLOR);
    assert.match(palette.thinStripe, HEX_COLOR);
    assert.match(palette.accentText, HEX_COLOR);
    wideColors.add(palette.wideStripe.toLowerCase());
  }
  assert.equal(wideColors.size, 4);
});

test('resolveActiveStripePalette follows active section and prioritizes live hover/drag mood', () => {
  assert.equal(resolveActiveStripePalette('hero', null).id, 'sky-terracotta');
  assert.equal(resolveActiveStripePalette('study', null).id, 'butter-blue');
  assert.equal(
    resolveActiveStripePalette('gallery-upper', null).id,
    'sage-rhythm'
  );
  assert.equal(
    resolveActiveStripePalette('gallery-lower', null).id,
    'blush-ticking'
  );

  // Interactive hover/drag overrides scroll section immediately
  assert.equal(
    resolveActiveStripePalette('hero', 'sage-rhythm').id,
    'sage-rhythm'
  );
  assert.equal(
    resolveActiveStripePalette('gallery-upper', 'blush-ticking').id,
    'blush-ticking'
  );
});

test('DESCANSO_RESOURCES exposes 4 concise unframed bedding resources with valid initial positions', () => {
  assert.equal(DESCANSO_RESOURCES.length, 4);
  const positions = buildInitialDescansoPositions();

  for (const item of DESCANSO_RESOURCES) {
    assert.ok(positions[item.id]);
    assert.ok(item.initialX >= 2 && item.initialX + item.widthPct <= 98);
    assert.ok(item.initialY >= 2 && item.initialY + item.heightPct <= 98);
    assert.ok(DESCANSO_STRIPE_PALETTES[item.stripeMoodId]);
  }
});
