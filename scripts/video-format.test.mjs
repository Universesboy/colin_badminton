// Run by `npm run build` (and so by CI) before vite builds the site.
import test from 'node:test';
import assert from 'node:assert/strict';
import { isShort, SHORTS_MAX_SECONDS } from '../src/components/videoFormat.mjs';

test('portrait videos up to 3 minutes are Shorts', () => {
  assert.equal(isShort('portrait', 38), true);
  assert.equal(isShort('portrait', SHORTS_MAX_SECONDS), true);
  assert.equal(isShort('portrait', undefined), true);
});

test('longer portrait videos and landscape videos are not Shorts', () => {
  assert.equal(isShort('portrait', SHORTS_MAX_SECONDS + 1), false);
  // The two 10-minute vertical footwork drills (WdCB34lKKVk, dI1U_dgleu8).
  // Fixed numbers, not videoStats.json: the daily stats job rewrites that file,
  // and this test runs inside every deploy build.
  assert.equal(isShort('portrait', 600), false);
  assert.equal(isShort('landscape', 30), false);
});
