// scripts/generate-sitemap.mjs
// Genera public/sitemap.xml antes de cada build incluyendo /blog y todos los
// artículos publicados en src/content/blog/{en,es}/*.md con enlaces hreflang.
import fs from 'fs/promises';
import path from 'path';
import { SITE_URL } from '../src/data/blog/schema.js';
import { PUBLIC_DIR, collectCanonicalBlogEntries } from './blog-utils.mjs';

const STATIC_SECTIONS = [
  {
    comment: 'HOME',
    routes: [{ path: '/', lastmod: '2026-11-30', changefreq: 'weekly', priority: '1.0' }],
  },
  {
    comment: 'INDICATORS (lista)',
    routes: [{ path: '/indicators', lastmod: '2026-09-19', changefreq: 'weekly', priority: '0.9' }],
  },
  {
    comment: 'INDICATORS (detalle por slug) — 9 indicators',
    routes: [
      '/indicators/logic-footprint',
      '/indicators/logic-footer',
      '/indicators/logic-profile',
      '/indicators/logic-composite',
      '/indicators/logic-bigtrades',
      '/indicators/logic-analytics',
      '/indicators/logic-algorithms',
      '/indicators/logic-depth-chart',
      '/indicators/logic-depth-live',
    ].map((p) => ({ path: p, lastmod: '2026-09-19', changefreq: 'monthly', priority: '0.8' })),
  },
  {
    comment: 'PRICING',
    routes: [{ path: '/pricing', lastmod: '2026-11-30', changefreq: 'weekly', priority: '0.9' }],
  },
  {
    comment: 'FREE INDICATORS',
    routes: [{ path: '/resources/free-indicators', lastmod: '2026-09-19', changefreq: 'monthly', priority: '0.7' }],
  },
  {
    comment: 'PRESETS',
    routes: [{ path: '/resources/presets', lastmod: '2026-09-19', changefreq: 'monthly', priority: '0.7' }],
  },
  {
    comment: 'CONTACT',
    routes: [{ path: '/contact', lastmod: '2026-09-19', changefreq: 'monthly', priority: '0.6' }],
  },
  {
    comment: 'LICENSE',
    routes: [{ path: '/license', lastmod: '2026-09-19', changefreq: 'monthly', priority: '0.7' }],
  },
  {
    comment: 'FAQ',
    routes: [{ path: '/faq', lastmod: '2026-09-19', changefreq: 'monthly', priority: '0.6' }],
  },
  {
    comment: 'DOCS PÚBLICA (7 guías técnicas)',
    routes: [
      '/docs/indicators/logic-footprint',
      '/docs/indicators/logic-footer',
      '/docs/indicators/logic-profile',
      '/docs/indicators/logic-composite',
      '/docs/indicators/logic-bigtrades',
      '/docs/indicators/logic-analytics',
      '/docs/indicators/logic-algorithms',
    ].map((p) => ({ path: p, lastmod: '2026-09-19', changefreq: 'monthly', priority: '0.7' })),
  },
  {
    comment: 'LEGAL',
    routes: [
      { path: '/privacy', lastmod: '2026-11-18', changefreq: 'yearly', priority: '0.3' },
      { path: '/terms', lastmod: '2026-11-18', changefreq: 'yearly', priority: '0.3' },
      { path: '/refund-policy', lastmod: '2026-11-18', changefreq: 'yearly', priority: '0.3' },
    ],
  },
];

function buildUrlEntry({ path: routePath, lastmod, changefreq, priority }) {
  const enHref = `${SITE_URL}${routePath}`;
  const esHref = `${SITE_URL}${routePath}?lang=es`;
  return `  <url>
    <loc>${enHref}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${esHref}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${enHref}"/>
  </url>`;
}

async function main() {
  const posts = await collectCanonicalBlogEntries();
  const latestBlogDate = posts[0]?.lastmod || new Date().toISOString().slice(0, 10);

  const blogSection = {
    comment: `BLOG (${posts.length} artículos bilingües)`,
    routes: [
      { path: '/blog', lastmod: latestBlogDate, changefreq: 'weekly', priority: '0.9' },
      ...posts.map((post) => ({
        path: `/blog/${post.slug}`,
        lastmod: post.lastmod,
        changefreq: 'monthly',
        priority: '0.8',
      })),
    ],
  };

  const sectionsXml = [...STATIC_SECTIONS, blogSection]
    .map(
      (section) =>
        `  <!-- ${section.comment} -->\n${section.routes.map(buildUrlEntry).join('\n')}`
    )
    .join('\n\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!--
  sitemap.xml — Logic Indicators (generado automáticamente por scripts/generate-sitemap.mjs)
  Soporta indexación bilingüe (en/es) con directrices oficiales de Google:
    - hreflang="en" y x-default: https://logicindicators.com/...
    - hreflang="es":             https://logicindicators.com/...?lang=es
-->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">

${sectionsXml}

</urlset>
`;

  const outPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  await fs.writeFile(outPath, xml, 'utf8');
  console.log(`[sitemap] Generated ${outPath} (${posts.length} blog posts included).`);
}

main().catch((err) => {
  console.error('[sitemap] Failed:', err);
  process.exit(1);
});
