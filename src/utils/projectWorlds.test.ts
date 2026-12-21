import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/projects';
import {
  DESCANSO_HERO_IMAGE,
  DINAMICA_BRICK_BACKDROP,
  DINAMICA_HERO_VIDEO,
  ESPADA_HERO_IMAGE,
  getAllProjectWorldSlugs,
  getProjectWorldTheme,
  KIMONO_EXTERIOR_IMAGE,
  KIMONO_INTERIOR_IMAGE,
  MOVIMIENTO_HERO_VIDEO,
  POETICA_HERO_IMAGE,
  PROJECT_WORLDS,
  UNIVERSO_BACKDROP_IMAGE,
} from './projectWorlds';

const HEX_COLOR = /^#[0-9A-Fa-f]{6}$/;

test('every project in PROJECTS has a distinct luminous light world theme with no dark backgrounds', () => {
  const backgrounds = new Set<string>();
  const accents = new Set<string>();

  for (const project of PROJECTS) {
    const world = PROJECT_WORLDS[project.slug];
    assert.ok(world, `Missing world theme for slug "${project.slug}"`);
    assert.equal(world.slug, project.slug);
    assert.equal(world.isDark, false);
    assert.match(world.bg, HEX_COLOR);
    assert.match(world.accent, HEX_COLOR);
    assert.match(world.accentText, HEX_COLOR);
    assert.ok(world.ambientGradient.length > 0);
    assert.ok(world.heroBackdropImage.length > 0);
    if (
      !world.heroBackdropVideo &&
      !world.heroFlipBackImage &&
      !world.heroCutoutVertical &&
      world.slug !== 'vestir-portar'
    ) {
      assert.equal(world.heroBackdropImage, UNIVERSO_BACKDROP_IMAGE);
    }
    assert.ok(world.worldName.es.length > 0);
    assert.ok(world.worldName.en.length > 0);
    backgrounds.add(world.bg.toLowerCase());
    accents.add(world.accent.toLowerCase());
  }

  assert.equal(backgrounds.size, PROJECTS.length);
  assert.equal(accents.size, PROJECTS.length);
  assert.equal(getAllProjectWorldSlugs().length, PROJECTS.length);
});

test('getProjectWorldTheme returns umbral, movimiento, and kimono worlds and falls back safely for unknown slugs', () => {
  const umbral = getProjectWorldTheme('umbral');
  assert.equal(umbral.bg, '#EDF4F2');
  assert.equal(umbral.accent, '#1F4BD8');
  assert.equal(umbral.isDark, false);

  const umbralProject = PROJECTS.find((p) => p.slug === 'umbral');
  assert.ok(umbralProject);
  assert.equal(umbralProject.title, 'UMBRAL');
  assert.equal(
    umbralProject.logoImage,
    '/assets/aistudio/umbral_logo_transparent.png'
  );
  assert.equal(umbralProject.productionGallery?.length, 11);
  assert.equal(umbralProject.geometralesGallery?.length, 4);
  assert.equal(umbralProject.illustratedCollections?.length, 2);
  assert.equal(umbralProject.illustratedCollections?.[0].id, 'linea-fantasia');
  assert.equal(umbralProject.illustratedCollections?.[1].id, 'linea-zaguan');

  const movimiento = getProjectWorldTheme('movimiento');
  assert.equal(movimiento.bg, '#F0F6F1');
  assert.equal(movimiento.accent, '#0E8F7B');
  assert.equal(movimiento.heroBackdropVideo, MOVIMIENTO_HERO_VIDEO);
  assert.equal(movimiento.ambientMotifs, 'movimiento');

  const movimientoProject = PROJECTS.find((p) => p.slug === 'movimiento');
  assert.ok(movimientoProject);
  assert.equal(movimientoProject.title, 'MOVIMIENTO');
  assert.equal(movimientoProject.productionGallery?.length, 5);
  assert.equal(movimientoProject.productionLayout, 'movimiento');
  assert.equal(movimientoProject.hideSyntheticPlates, true);
  assert.equal(movimientoProject.editorialVideo?.vimeoId, '1254680588');

  const kimono = getProjectWorldTheme('kimono');
  assert.equal(kimono.bg, '#E4F1EC');
  assert.equal(kimono.accent, '#B92B27');
  assert.equal(kimono.secondaryAccent, '#23784A');
  assert.equal(kimono.heroBackdropImage, KIMONO_EXTERIOR_IMAGE);
  assert.equal(kimono.heroFlipBackImage, KIMONO_INTERIOR_IMAGE);

  const kimonoProject = PROJECTS.find((p) => p.slug === 'kimono');
  assert.ok(kimonoProject);
  assert.equal(kimonoProject.title, 'KIMONO');
  assert.equal(kimonoProject.productionLayout, 'kimono');
  assert.equal(kimonoProject.productionGallery?.length, 8);
  assert.equal(kimonoProject.illustratedCollections?.length, 1);
  assert.equal(kimonoProject.illustratedCollections?.[0].lookCount, 6);
  assert.equal(kimonoProject.illustratedCollections?.[0].minimalHeader, true);
  assert.equal(kimonoProject.illustratedCollections?.[0].layers.length, 3);

  const poetica = getProjectWorldTheme('poetica-constructiva');
  assert.equal(poetica.bg, '#F4F1F2');
  assert.equal(poetica.accent, '#F2AFC8');
  assert.equal(poetica.accentText, '#B8557E');
  assert.equal(poetica.accentInk, '#2E1621');
  assert.equal(poetica.secondaryAccent, '#E595B6');
  assert.equal(poetica.heroBackdropImage, POETICA_HERO_IMAGE);
  assert.equal(poetica.heroCutoutVertical, true);

  const poeticaProject = PROJECTS.find((p) => p.slug === 'poetica-constructiva');
  assert.ok(poeticaProject);
  assert.equal(poeticaProject.title, 'POÉTICA CONSTRUCTIVA');
  assert.equal(poeticaProject.productionLayout, 'poetica');
  assert.equal(poeticaProject.productionGallery?.length, 7);
  assert.equal(poeticaProject.illustratedCollections?.length, 1);
  assert.equal(poeticaProject.illustratedCollections?.[0].title.es, 'COLECCIÓN');
  assert.equal(poeticaProject.illustratedCollections?.[0].layers.length, 2);
  assert.ok(poeticaProject.illustratedCollections?.[0].layers[0].threeQuarterSrc);
  assert.ok(poeticaProject.illustratedCollections?.[0].layers[1].threeQuarterSrc);

  const descanso = getProjectWorldTheme('vestir-portar');
  assert.equal(descanso.bg, '#FAF7F1');
  assert.equal(descanso.accent, '#9ECDF6');
  assert.equal(descanso.dynamicStripes, true);
  assert.equal(descanso.heroBackdropImage, DESCANSO_HERO_IMAGE);

  const descansoProject = PROJECTS.find((p) => p.slug === 'vestir-portar');
  assert.ok(descansoProject);
  assert.equal(descansoProject.title, 'VESTIR PORTAR');
  assert.equal(
    descansoProject.coverImage,
    '/assets/aistudio/descanso_04_pockets.jpg'
  );
  assert.equal(descansoProject.coverAspect, 'landscape');
  assert.equal(descansoProject.productionLayout, 'descanso');
  assert.equal(descansoProject.productionGallery?.length, 6);

  const dinamica = getProjectWorldTheme('dinamica-constructiva');
  assert.equal(dinamica.bg, '#F7E9DE');
  assert.equal(dinamica.accent, '#D95A2B');
  assert.equal(dinamica.heroBackdropVideo, DINAMICA_HERO_VIDEO);
  assert.equal(dinamica.brickBackdropImage, DINAMICA_BRICK_BACKDROP);

  const dinamicaProject = PROJECTS.find((p) => p.slug === 'dinamica-constructiva');
  assert.ok(dinamicaProject);
  assert.equal(dinamicaProject.title, 'DINÁMICA CONSTRUCTIVA');
  assert.equal(dinamicaProject.productionLayout, 'dinamica');
  assert.equal(dinamicaProject.productionGallery?.length, 7);

  const espada = getProjectWorldTheme('siempre-quise-una-espada');
  assert.equal(espada.bg, '#F5EFE6');
  assert.equal(espada.accent, '#D12B2B');
  assert.equal(espada.secondaryAccent, '#2656B8');
  assert.equal(espada.heroBackdropImage, ESPADA_HERO_IMAGE);
  assert.equal(espada.heroCutoutVertical, true);

  const espadaProject = PROJECTS.find((p) => p.slug === 'siempre-quise-una-espada');
  assert.ok(espadaProject);
  assert.equal(espadaProject.title, 'SIEMPRE QUISE UNA ESPADA');
  assert.equal(espadaProject.coverCutout, true);
  assert.equal(espadaProject.productionLayout, 'espada');

  const fallback = getProjectWorldTheme('proyecto-inexistente');
  assert.equal(fallback.slug, 'umbral');
});

