// Fails the build when public/sitemap.xml and the pages in src/App.jsx disagree,
// so a new page can't ship without being listed for search engines.
import { readFileSync } from 'node:fs';

const ORIGIN = 'https://colinbadminton.com';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

const pages = [...read('src/App.jsx').matchAll(/<Route\s+path="(\/[^"*]*)"/g)].map((m) => m[1]);
const listed = [...read('public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const expected = pages.map((p) => ORIGIN + p);

const missing = expected.filter((u) => !listed.includes(u));
const extra = listed.filter((u) => !expected.includes(u));
if (!pages.length || missing.length || extra.length) {
  if (!pages.length) console.error('check-sitemap: found no <Route path="/..."> in src/App.jsx');
  if (missing.length) console.error(`check-sitemap: add to public/sitemap.xml: ${missing.join(', ')}`);
  if (extra.length) console.error(`check-sitemap: not a page in src/App.jsx: ${extra.join(', ')}`);
  process.exit(1);
}
if (!read('public/robots.txt').includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) {
  console.error('check-sitemap: public/robots.txt must point to the sitemap');
  process.exit(1);
}
console.log(`Sitemap lists all ${pages.length} pages`);
