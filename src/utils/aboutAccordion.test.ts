import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_SECTION_IDS,
  countOpenAboutSections,
  createInitialAboutSections,
  toggleAboutSection,
} from './aboutAccordion';

test('createInitialAboutSections starts with all four Sobre mí sections collapsed', () => {
  const initial = createInitialAboutSections();
  assert.equal(ABOUT_SECTION_IDS.length, 4);
  assert.equal(countOpenAboutSections(initial), 0);
  for (const id of ABOUT_SECTION_IDS) {
    assert.equal(initial[id], false);
  }
});

test('toggleAboutSection opens and closes sections independently without mutating previous state', () => {
  const s0 = createInitialAboutSections();
  const s1 = toggleAboutSection(s0, 'experience');

  assert.equal(s0.experience, false);
  assert.equal(s1.experience, true);
  assert.equal(countOpenAboutSections(s1), 1);

  const s2 = toggleAboutSection(s1, 'skills');
  assert.equal(s2.experience, true);
  assert.equal(s2.skills, true);
  assert.equal(countOpenAboutSections(s2), 2);

  const s3 = toggleAboutSection(s2, 'experience');
  assert.equal(s3.experience, false);
  assert.equal(s3.skills, true);
  assert.equal(countOpenAboutSections(s3), 1);
});
