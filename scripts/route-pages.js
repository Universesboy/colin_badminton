// Copies build/index.html to build/<route>.html for each client route.
// GitHub Pages serves /highlights from highlights.html with HTTP 200,
// so inner pages no longer depend on the 404.html redirect.
const fs = require('fs');
const path = require('path');

const ORIGIN = 'https://colinbadminton.com';
const ROUTES = ['highlights', 'training', 'achievements', 'private-lessons', 'zh/private-lessons', 'contact'];
const build = path.join(__dirname, '..', 'build');
const index = fs.readFileSync(path.join(build, 'index.html'), 'utf8');

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Chat apps read the HTML without running scripts, so a shared lessons link needs its own title and text
function withLessonMeta(html, page, pages) {
  const title = escape(`${page.meta.title} | Colin Badminton`);
  const description = escape(page.meta.description);
  const alternates = pages.map((p) => `<link rel="alternate" hreflang="${p.lang}" href="${ORIGIN}${p.path}" />`).join('\n    ');
  const edits = [
    [/<html lang="en">/, `<html lang="${page.lang}">`],
    [/<title>[^<]*<\/title>/, `<title>${title}</title>`],
    [/(<meta\s+name="description"\s+content=")[^"]*/, `$1${description}`],
    [/(<meta\s+property="og:title"\s+content=")[^"]*/, `$1${title}`],
    [/(<meta\s+property="og:description"\s+content=")[^"]*/, `$1${description}`],
    [/<\/head>/, `  ${alternates}\n  </head>`],
  ];
  return edits.reduce((out, [pattern, text]) => {
    if (!pattern.test(out)) throw new Error(`route-pages: ${pattern} not found in index.html`);
    return out.replace(pattern, text);
  }, html);
}

async function main() {
  const { lessons } = await import('../src/data/lessons.mjs');
  const lessonPages = Object.values(lessons);

  for (const route of ROUTES) {
    // Point canonical and og:url at the route itself before any script runs
    let html = index
      .replace(`rel="canonical" href="${ORIGIN}/"`, `rel="canonical" href="${ORIGIN}/${route}"`)
      .replace(`property="og:url" content="${ORIGIN}/"`, `property="og:url" content="${ORIGIN}/${route}"`)
      // The hero athlete image is only on the home page
      .replace(/<link rel="preload" as="image" href="[^"]*athlete-cutout\.webp"[^>]*>/, '');
    const lesson = lessonPages.find((p) => p.path === `/${route}`);
    if (lesson) html = withLessonMeta(html, lesson, lessonPages);
    const file = path.join(build, `${route}.html`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  }
  console.log(`Wrote ${ROUTES.length} route pages`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
