import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildVimeoEmbedUrl,
  extractVimeoId,
  normalizeVimeoColor,
} from './vimeo';

test('normalizeVimeoColor validates 6-digit hex colors cleanly', () => {
  assert.equal(normalizeVimeoColor('#1F4BD8'), '1f4bd8');
  assert.equal(normalizeVimeoColor('D62828'), 'd62828');
  assert.equal(normalizeVimeoColor('#fff'), null);
  assert.equal(normalizeVimeoColor(undefined), null);
});

test('extractVimeoId extracts numeric IDs from Vimeo links and raw IDs', () => {
  assert.equal(extractVimeoId('1254434103'), '1254434103');
  assert.equal(extractVimeoId('https://vimeo.com/1254434103'), '1254434103');
  assert.equal(
    extractVimeoId('https://player.vimeo.com/video/1254434103?badge=0'),
    '1254434103'
  );
  assert.equal(
    extractVimeoId('https://vimeo.com/share/740b7218-381c-476f-8eeb-dcebf0062807'),
    null
  );
});

test('buildVimeoEmbedUrl produces a clean tinted Vimeo player URL', () => {
  const url = buildVimeoEmbedUrl('1254434103', { accentHex: '#1F4BD8' });
  assert.equal(
    url,
    'https://player.vimeo.com/video/1254434103?badge=0&autopause=0&title=0&byline=0&portrait=0&dnt=1&color=1f4bd8'
  );

  const autoplayUrl = buildVimeoEmbedUrl('1254434103', {
    hash: 'abc123def',
    accentHex: '#D62828',
    autoplay: true,
  });
  assert.ok(autoplayUrl.includes('h=abc123def'));
  assert.ok(autoplayUrl.includes('color=d62828'));
  assert.ok(autoplayUrl.includes('autoplay=1'));
});
