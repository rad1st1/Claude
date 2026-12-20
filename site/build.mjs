// Сборка сайта: node build.mjs  ->  ../dist
import { mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import cfg from './src/config.mjs';
import { ARTICLES } from './src/articles.mjs';
import { homePage, servicePage, kbPage, articlePage, notFoundPage, pageSeg, absUrl } from './src/templates.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, '..', 'dist');

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

const urls = []; // для sitemap: { seg }
async function out(lang, seg, html) {
  const base = lang === cfg.defaultLang ? dist : join(dist, lang);
  const dir = join(base, seg);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), html);
}

for (const lang of cfg.langs) {
  await out(lang, pageSeg.home, homePage(lang));
  for (const s of cfg.services) await out(lang, pageSeg.service(s), servicePage(lang, s));
  await out(lang, pageSeg.kb, kbPage(lang));
  for (const a of ARTICLES) await out(lang, pageSeg.article(a.slug), articlePage(lang, a));
}
await writeFile(join(dist, '404.html'), notFoundPage());

// sitemap.xml с hreflang
const segs = [pageSeg.home, ...cfg.services.map(pageSeg.service), pageSeg.kb, ...ARTICLES.map((a) => pageSeg.article(a.slug))];
const today = new Date().toISOString().slice(0, 10);
const entries = [];
for (const seg of segs) {
  for (const lang of cfg.langs) {
    const alts = cfg.langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${cfg.htmlLang[l]}" href="${absUrl(l, seg)}"/>`).join('\n');
    entries.push(`  <url>\n    <loc>${absUrl(lang, seg)}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(cfg.defaultLang, seg)}"/>\n  </url>`);
  }
}
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`
);
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /send.php\n\nSitemap: ${cfg.siteUrl.replace(/\/$/, '')}/sitemap.xml\n`);

// статические файлы, ассеты, PHP
await cp(join(root, 'src', 'assets'), join(dist, 'assets'), { recursive: true });
await cp(join(root, 'src', 'static'), dist, { recursive: true });
await cp(join(root, 'src', 'php', 'send.php'), join(dist, 'send.php'));
await cp(join(root, 'src', 'php', 'config.php'), join(dist, 'config.php'));

console.log(`Built ${entries.length} pages -> ${dist}`);
