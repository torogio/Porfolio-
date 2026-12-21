import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bringFloatingObjectToFront,
  clampFloatingObjectPosition,
  computeFlipbookProgress,
  DINAMICA_BODY_PHOTOS,
  DINAMICA_FLIPBOOK_PAGES,
  DINAMICA_FLOATING_LAYOUT,
  DINAMICA_OBJECT_VIDEO,
  DINAMICA_PLAN_PLATES,
  DINAMICA_SINGULAR_OBJECTS,
  getInitialFloatingPositions,
  stepFlipbookSpread,
} from './dinamicaData';

test('DINAMICA_SINGULAR_OBJECTS exposes 14 unique cutout/video sculptural objects with exactly one living video object', () => {
  assert.equal(DINAMICA_SINGULAR_OBJECTS.length, 14);
  const videoObjects = DINAMICA_SINGULAR_OBJECTS.filter(
    (obj) => obj.kind === 'video'
  );
  assert.equal(videoObjects.length, 1);
  assert.equal(videoObjects[0].src, DINAMICA_OBJECT_VIDEO);
  assert.ok(videoObjects[0].posterSrc);

  const ids = new Set(DINAMICA_SINGULAR_OBJECTS.map((o) => o.id));
  assert.equal(ids.size, DINAMICA_SINGULAR_OBJECTS.length);
  for (const obj of DINAMICA_SINGULAR_OBJECTS) {
    assert.ok(obj.title.es.length > 0);
    assert.ok(obj.title.en.length > 0);
    assert.ok(obj.src.startsWith('/assets/aistudio/'));
  }
});

test('plan plates, on-body photos, and 27 flipbook pages are complete and valid', () => {
  assert.equal(DINAMICA_PLAN_PLATES.length, 2);
  assert.equal(DINAMICA_BODY_PHOTOS.length, 7);
  assert.equal(DINAMICA_FLIPBOOK_PAGES.length, 27);
  assert.equal(DINAMICA_FLIPBOOK_PAGES[0].pageNumber, 1);
  assert.equal(DINAMICA_FLIPBOOK_PAGES[26].pageNumber, 27);
  assert.equal(
    DINAMICA_FLIPBOOK_PAGES[0].src,
    '/assets/aistudio/dinamica_book_01.png'
  );
  assert.equal(
    DINAMICA_FLIPBOOK_PAGES[26].src,
    '/assets/aistudio/dinamica_book_27.png'
  );
});

test('floating object stage layout covers all 14 objects within safe bounds and clamps drag coordinates', () => {
  assert.equal(DINAMICA_FLOATING_LAYOUT.length, DINAMICA_SINGULAR_OBJECTS.length);
  const initial = getInitialFloatingPositions();
  for (const obj of DINAMICA_SINGULAR_OBJECTS) {
    const pos = initial[obj.id];
    assert.ok(pos, `missing floating position for ${obj.id}`);
    assert.ok(pos.xPct >= 6 && pos.xPct <= 94);
    assert.ok(pos.yPct >= 10 && pos.yPct <= 90);
  }

  assert.deepEqual(clampFloatingObjectPosition({ xPct: -20, yPct: 120 }), {
    xPct: 6,
    yPct: 90,
  });
  assert.deepEqual(clampFloatingObjectPosition({ xPct: 112, yPct: 2 }), {
    xPct: 94,
    yPct: 10,
  });

  const reordered = bringFloatingObjectToFront(
    ['a', 'b', 'c'],
    'a'
  );
  assert.deepEqual(reordered, ['b', 'c', 'a']);
});

test('stepFlipbookSpread and computeFlipbookProgress clamp cleanly across all 27 pages', () => {
  assert.equal(stepFlipbookSpread(0, -1), 0);
  assert.equal(stepFlipbookSpread(0, 1), 1);
  assert.equal(stepFlipbookSpread(26, 1), 26);
  assert.equal(stepFlipbookSpread(26, -3), 23);

  assert.equal(computeFlipbookProgress(0, 27), 0);
  assert.equal(computeFlipbookProgress(13, 27), 0.5);
  assert.equal(computeFlipbookProgress(26, 27), 1);
});
