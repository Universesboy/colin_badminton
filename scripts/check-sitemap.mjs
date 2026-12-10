// Fails the build when public/sitemap.xml, the pages in src/App.jsx and the ROUTES list in
// scripts/route-pages.js disagree, so a new page can't ship without being listed for search
// engines or without its own HTML file (otherwise it is only reachable through the 404 redirect).
import { readFileSync } from 'node:fs';

const ORIGIN = 'https://colinbadminton.com';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

const pages = [...read('src/App.jsx').matchAll(/<Route\b(?:[^>{]|\{[^}]*\})*?\bpath=["'](\/[^"'*]*)["']/g)].map((m) => m[1]);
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
const routesList = /const ROUTES = \[([^\]]*)\]/.exec(read('scripts/route-pages.js'));
const routes = routesList ? [...routesList[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => `/${m[1]}`) : [];
const noHtml = pages.filter((p) => p !== '/' && !routes.includes(p));
if (!routesList || noHtml.length) {
  console.error(`check-sitemap: add to ROUTES in scripts/route-pages.js: ${noHtml.join(', ') || '(ROUTES list not found)'}`);
  process.exit(1);
}
console.log(`Sitemap lists all ${pages.length} pages`);
