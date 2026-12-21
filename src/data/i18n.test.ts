import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getCategoryLabel,
  getLocalizedProject,
  getLocalizedProjects,
  normalizeLanguage,
  SIGNATURE_QUOTES,
  UI_COPY,
} from './i18n';
import { PROJECTS } from './projects';

test('normalizeLanguage defaults safely to es and accepts en', () => {
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('es'), 'es');
  assert.equal(normalizeLanguage('fr'), 'es');
  assert.equal(normalizeLanguage(null), 'es');
});

test('SIGNATURE_QUOTES defines 3 bilingual signature phrases with concise static intro and main statement', () => {
  assert.equal(SIGNATURE_QUOTES.length, 3);
  assert.equal(SIGNATURE_QUOTES[0].intro.es, 'Para mí,');
  for (const quote of SIGNATURE_QUOTES) {
    assert.ok(quote.intro.es.length >= 4 && quote.intro.es.length <= 18);
    assert.ok(quote.intro.en.length >= 4 && quote.intro.en.length <= 18);
    assert.ok(quote.main.es.length > 15);
    assert.ok(quote.main.en.length > 15);
  }
});

test('getLocalizedProject returns translated English fields while preserving core media', () => {
  const esProject = getLocalizedProject(PROJECTS[0], 'es');
  const enProject = getLocalizedProject(PROJECTS[0], 'en');
  assert.equal(esProject.coverImage, enProject.coverImage);
  assert.notEqual(esProject.manifesto, enProject.manifesto);
  assert.equal(getLocalizedProjects('en').length, PROJECTS.length);
  assert.equal(getCategoryLabel('Indumentaria', 'en'), 'Fashion');
  assert.equal(getCategoryLabel('Experimentación', 'en'), 'Experimentation');
  assert.equal(getCategoryLabel('Objetos', 'en'), 'Objects');
  assert.equal(UI_COPY.en.nav.proyectos, 'Projects');
  assert.equal(UI_COPY.es.nav.proyectos, 'Proyectos');
});
