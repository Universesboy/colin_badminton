// Run by `npm run build` (and so by CI) before vite builds the site.
import test from 'node:test';
import assert from 'node:assert/strict';
import { isShort, SHORTS_MAX_SECONDS } from '../src/components/videoFormat.mjs';
import { readFileSync } from 'node:fs';

const stats = JSON.parse(readFileSync(new URL('../src/data/videoStats.json', import.meta.url), 'utf8'));

test('portrait videos up to 3 minutes are Shorts', () => {
  assert.equal(isShort('portrait', 38), true);
  assert.equal(isShort('portrait', SHORTS_MAX_SECONDS), true);
  assert.equal(isShort('portrait', undefined), true);
});

test('longer portrait videos and landscape videos are not Shorts', () => {
  assert.equal(isShort('portrait', SHORTS_MAX_SECONDS + 1), false);
  assert.equal(isShort('portrait', 600), false);
  assert.equal(isShort('landscape', 30), false);
});

test('the two 10-minute vertical footwork videos are not labelled Short', () => {
  for (const id of ['WdCB34lKKVk', 'dI1U_dgleu8']) {
    assert.ok(stats[id], `stats for ${id}`);
    assert.equal(isShort('portrait', stats[id].duration), false, id);
  }
});
