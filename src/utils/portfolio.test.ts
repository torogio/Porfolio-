import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjectsByCategory,
  formatBuenosAiresTime,
  getActiveNavSection,
  getAdjacentProjects,
  getPortalPreviewSpec,
  getProjectBySlug,
  parseRoute,
  routeToPath,
} from './portfolio';
import { PROJECTS } from '../data/projects';

test('parseRoute resolves all top-level routes and valid project slugs', () => {
  assert.deepEqual(parseRoute('/'), { page: 'inicio' });
  assert.deepEqual(parseRoute('/proyectos'), { page: 'proyectos' });
  assert.deepEqual(parseRoute('/proyectos/umbral'), {
    page: 'proyecto-detalle',
    slug: 'umbral',
  });
  assert.deepEqual(parseRoute('/sobre-mi/'), { page: 'sobre-mi' });
  assert.deepEqual(parseRoute('/contacto'), { page: 'contacto' });
});

test('parseRoute falls back gracefully on unknown project slug and unknown paths', () => {
  assert.deepEqual(parseRoute('/proyectos/inexistente'), { page: 'proyectos' });
  assert.deepEqual(parseRoute('/ruta-desconocida'), { page: 'inicio' });
});

test('routeToPath serializes routes canonically', () => {
  assert.equal(routeToPath({ page: 'inicio' }), '/');
  assert.equal(routeToPath({ page: 'proyectos' }), '/proyectos');
  assert.equal(
    routeToPath({ page: 'proyecto-detalle', slug: 'movimiento' }),
    '/proyectos/movimiento'
  );
  assert.equal(routeToPath({ page: 'sobre-mi' }), '/sobre-mi');
  assert.equal(routeToPath({ page: 'contacto' }), '/contacto');
});

test('getAdjacentProjects wraps cyclically across first and last projects', () => {
  const firstAdj = getAdjacentProjects(PROJECTS[0].slug, PROJECTS);
  assert.ok(firstAdj);
  assert.equal(firstAdj.previous.slug, PROJECTS[PROJECTS.length - 1].slug);
  assert.equal(firstAdj.next.slug, PROJECTS[1].slug);

  const lastAdj = getAdjacentProjects(PROJECTS[PROJECTS.length - 1].slug, PROJECTS);
  assert.ok(lastAdj);
  assert.equal(lastAdj.previous.slug, PROJECTS[PROJECTS.length - 2].slug);
  assert.equal(lastAdj.next.slug, PROJECTS[0].slug);

  assert.equal(getAdjacentProjects('no-existe', PROJECTS), null);
});

test('filterProjectsByCategory returns expected project subsets, order, and years', () => {
  assert.equal(filterProjectsByCategory('Todo', PROJECTS).length, 7);
  assert.equal(filterProjectsByCategory('Indumentaria', PROJECTS).length, 4);
  assert.equal(filterProjectsByCategory('Experimentación', PROJECTS).length, 1);
  assert.equal(filterProjectsByCategory('Objetos', PROJECTS).length, 2);

  assert.deepEqual(
    PROJECTS.slice(0, 4).map((project) => project.slug),
    ['umbral', 'siempre-quise-una-espada', 'dinamica-constructiva', 'movimiento']
  );

  assert.equal(getProjectBySlug('umbral')?.year, '2026');
  assert.equal(getProjectBySlug('siempre-quise-una-espada')?.year, '2026');
  assert.equal(getProjectBySlug('dinamica-constructiva')?.year, '2024');
  assert.equal(getProjectBySlug('movimiento')?.year, '2024');
  assert.equal(getProjectBySlug('vestir-portar')?.year, '2025');
  assert.equal(getProjectBySlug('kimono')?.year, '2024');
  assert.equal(getProjectBySlug('poetica-constructiva')?.year, '2024');

  assert.equal(
    getProjectBySlug('poetica-constructiva')?.title,
    'POÉTICA CONSTRUCTIVA'
  );
  assert.equal(
    getProjectBySlug('vestir-portar')?.title,
    'VESTIR PORTAR'
  );
  assert.equal(
    getProjectBySlug('dinamica-constructiva')?.title,
    'DINÁMICA CONSTRUCTIVA'
  );
  assert.equal(
    getProjectBySlug('siempre-quise-una-espada')?.title,
    'SIEMPRE QUISE UNA ESPADA'
  );
});

test('formatBuenosAiresTime formats UTC-3 deterministically across day boundaries', () => {
  // 2026-06-15T15:05:09Z -> 12:05:09 in Buenos Aires (GMT-3)
  assert.equal(formatBuenosAiresTime(new Date('2026-06-15T15:05:09Z')), '12:05:09');
  // 2026-06-15T01:30:00Z -> 22:30:00 previous day in Buenos Aires (GMT-3)
  assert.equal(formatBuenosAiresTime(new Date('2026-06-15T01:30:00Z')), '22:30:00');
});

test('getActiveNavSection highlights proyectos for detail pages', () => {
  assert.equal(
    getActiveNavSection({ page: 'proyecto-detalle', slug: 'umbral' }),
    'proyectos'
  );
  assert.equal(getActiveNavSection({ page: 'sobre-mi' }), 'sobre-mi');
});

test('getPortalPreviewSpec resolves valid preview images and cutout handling for every project', () => {
  for (const project of PROJECTS) {
    const spec = getPortalPreviewSpec(project);
    assert.ok(spec.src.startsWith('/'), `Expected valid local image path for ${project.slug}`);
    assert.ok(spec.alt.length > 10, `Expected descriptive alt text for ${project.slug}`);
    if (project.slug === 'siempre-quise-una-espada') {
      assert.equal(spec.isCutout, true);
      assert.equal(spec.objectClass, 'object-contain');
    } else {
      assert.equal(spec.isCutout, false);
      assert.ok(spec.objectClass.includes('object-cover'));
    }
  }
});
