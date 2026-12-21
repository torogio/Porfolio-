import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ESPADA_COVER_CUTOUT,
  ESPADA_SYSTEM_CUTOUT,
  ESPADA_SYSTEM_ORIGINAL,
  ESPADA_OBJECTS,
  ESPADA_SYSTEM_NOTES,
  ESPADA_BODY_PHOTOS,
  ESPADA_EVOLUTION_CHAPTERS,
  ESPADA_BG_MOTIFS,
  ESPADA_BOOK_PDF_URL,
  ESPADA_BOOK_PAGE_COUNT,
  ESPADA_BOOK_SPREADS,
  computeEspadaEvolutionState,
  clampEspadaPosition,
  getInitialEspadaPositions,
  bringEspadaObjectToFront,
  hasEspadaObjectsMoved,
  getEspadaBookPageSrc,
  clampEspadaSpreadIndex,
  formatEspadaSpreadLabel,
} from './espadaData';

test('ESPADA_OBJECTS defines 9 unique transparent cutout objects with bounded positions and detailed material explanations', () => {
  assert.equal(ESPADA_OBJECTS.length, 9);
  const ids = new Set<string>();
  const images = new Set<string>();
  for (const item of ESPADA_OBJECTS) {
    assert.ok(!ids.has(item.id), `Duplicate id ${item.id}`);
    assert.ok(!images.has(item.image), `Duplicate image ${item.image}`);
    ids.add(item.id);
    images.add(item.image);
    assert.ok(item.image.endsWith('.png'));
    assert.ok(item.x >= 10 && item.x <= 90, `${item.id} x out of bounds: ${item.x}`);
    assert.ok(item.y >= 15 && item.y <= 85, `${item.id} y out of bounds: ${item.y}`);
    assert.ok(item.title.es.length > 0 && item.title.en.length > 0);
    assert.ok(item.role.es.length > 0 && item.role.en.length > 0);
    assert.ok(item.constructionNote.es.length > 20 && item.constructionNote.en.length > 20);
    assert.ok(item.materials.length >= 2, `${item.id} should describe at least 2 materials`);
    for (const mat of item.materials) {
      assert.ok(mat.name.es.length > 0 && mat.name.en.length > 0);
      assert.ok(mat.detail.es.length > 0 && mat.detail.en.length > 0);
      assert.ok(mat.swatch.startsWith('#'));
    }
  }
});

test('ESPADA cover, complete system, and extracted backdrop motif asset paths are defined', () => {
  assert.ok(ESPADA_COVER_CUTOUT.includes('espada_cover_cutout.png'));
  assert.ok(ESPADA_SYSTEM_CUTOUT.includes('espada_system_cutout.png'));
  assert.ok(ESPADA_SYSTEM_ORIGINAL.includes('ObjetosCatalogo_1'));
  assert.equal(ESPADA_SYSTEM_NOTES.length, 4);
  assert.equal(Object.keys(ESPADA_BG_MOTIFS).length, 9);
  for (const assetPath of Object.values(ESPADA_BG_MOTIFS)) {
    assert.ok(assetPath.startsWith('/assets/aistudio/espada_bg/'));
  }
});

test('ESPADA_BODY_PHOTOS defines all 7 unique on-body photographs led by the Winged Totem Mask portrait', () => {
  assert.equal(ESPADA_BODY_PHOTOS.length, 7);
  assert.equal(ESPADA_BODY_PHOTOS[0].id, 'espada-body-01-totem');
  assert.ok(ESPADA_BODY_PHOTOS[0].src.includes('Produccion_fotografica_1'));
  const ids = new Set<string>();
  const srcs = new Set<string>();
  for (const photo of ESPADA_BODY_PHOTOS) {
    assert.ok(!ids.has(photo.id), `Duplicate body photo id ${photo.id}`);
    assert.ok(!srcs.has(photo.src), `Duplicate body photo src ${photo.src}`);
    ids.add(photo.id);
    srcs.add(photo.src);
    assert.ok(photo.src.startsWith('/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_'));
    assert.ok(photo.title.es.length > 0 && photo.title.en.length > 0);
    assert.ok(photo.caption.es.length > 0 && photo.caption.en.length > 0);
  }
});

test('ESPADA_BOOK_SPREADS maps all 46 PDF pages across 24 spreads without gaps or duplicates', () => {
  assert.equal(ESPADA_BOOK_PAGE_COUNT, 46);
  assert.ok(ESPADA_BOOK_PDF_URL.endsWith('.pdf'));
  assert.equal(ESPADA_BOOK_SPREADS.length, 24);

  // Cover: right page only = p01
  assert.equal(ESPADA_BOOK_SPREADS[0].left, null);
  assert.equal(ESPADA_BOOK_SPREADS[0].right?.pageNumber, 1);

  // Back cover: left page only = p46
  const last = ESPADA_BOOK_SPREADS[ESPADA_BOOK_SPREADS.length - 1];
  assert.equal(last.left?.pageNumber, 46);
  assert.equal(last.right, null);

  // Every page 1..46 appears exactly once in ascending order
  const seen: number[] = [];
  for (const spread of ESPADA_BOOK_SPREADS) {
    if (spread.left) seen.push(spread.left.pageNumber);
    if (spread.right) seen.push(spread.right.pageNumber);
    assert.ok(spread.title.es.length > 0 && spread.title.en.length > 0);
  }
  assert.equal(seen.length, 46);
  seen.forEach((num, idx) => assert.equal(num, idx + 1));

  // Page path formatting & clamping
  assert.equal(getEspadaBookPageSrc(1), '/assets/aistudio/espada_book/p01.jpg');
  assert.equal(getEspadaBookPageSrc(46), '/assets/aistudio/espada_book/p46.jpg');
  assert.equal(clampEspadaSpreadIndex(-5), 0);
  assert.equal(clampEspadaSpreadIndex(99), 23);
  assert.equal(clampEspadaSpreadIndex(Number.NaN), 0);

  // Labels
  assert.equal(formatEspadaSpreadLabel(0, 'es'), 'PORTADA · 01 / 46');
  assert.equal(formatEspadaSpreadLabel(3, 'es'), '06–07 / 46');
  assert.equal(formatEspadaSpreadLabel(23, 'en'), 'BACK COVER · 46 / 46');
});

test('computeEspadaEvolutionState transitions smoothly from childhood backyard to adult arsenal', () => {
  assert.equal(ESPADA_EVOLUTION_CHAPTERS.length, 4);

  const start = computeEspadaEvolutionState(0);
  assert.equal(start.phase, 0);
  assert.equal(start.childhoodOpacity, 1);
  assert.equal(start.patioWallOpacity, 0);
  assert.equal(start.arsenalOpacity, 0);

  const midCraft = computeEspadaEvolutionState(0.4);
  assert.equal(midCraft.phase, 1);
  assert.ok(midCraft.craftOpacity > 0.8);
  assert.ok(midCraft.childhoodOpacity < 0.5);

  const systemPhase = computeEspadaEvolutionState(0.68);
  assert.equal(systemPhase.phase, 2);
  assert.ok(systemPhase.patioWallOpacity > 0.4);
  assert.ok(systemPhase.arsenalOpacity > 0.2);

  const end = computeEspadaEvolutionState(1);
  assert.equal(end.phase, 3);
  assert.equal(end.childhoodOpacity, 0);
  assert.equal(end.patioWallOpacity, 1);
  assert.equal(end.arsenalOpacity, 1);

  // Clamping & NaN safety
  assert.deepEqual(computeEspadaEvolutionState(-0.4), start);
  assert.deepEqual(computeEspadaEvolutionState(2.2), end);
  assert.deepEqual(computeEspadaEvolutionState(Number.NaN), start);
});

test('clampEspadaPosition bounds coordinates safely inside the interactive stage', () => {
  assert.deepEqual(clampEspadaPosition(-50, 200), { x: 8, y: 88 });
  assert.deepEqual(clampEspadaPosition(120, -10), { x: 92, y: 12 });
  assert.deepEqual(clampEspadaPosition(45, 55), { x: 45, y: 55 });
  assert.deepEqual(clampEspadaPosition(Number.NaN, Number.POSITIVE_INFINITY), { x: 50, y: 50 });
});

test('getInitialEspadaPositions and hasEspadaObjectsMoved detect drag changes accurately', () => {
  const initial = getInitialEspadaPositions();
  assert.equal(Object.keys(initial).length, 9);
  assert.equal(hasEspadaObjectsMoved(initial), false);

  const moved = {
    ...initial,
    'esp-01-espada': { ...initial['esp-01-espada'], x: 42, y: 48 },
  };
  assert.equal(hasEspadaObjectsMoved(moved), true);
});

test('bringEspadaObjectToFront raises selected object z-index above all others', () => {
  const initial = getInitialEspadaPositions();
  const elevated = bringEspadaObjectToFront(initial, 'esp-01-espada');
  const maxOtherZ = Math.max(
    ...Object.entries(elevated)
      .filter(([id]) => id !== 'esp-01-espada')
      .map(([, pos]) => pos.z),
  );
  assert.ok(elevated['esp-01-espada'].z > maxOtherZ);
  // Unknown id leaves map unchanged
  assert.equal(bringEspadaObjectToFront(initial, 'missing-id'), initial);
});
