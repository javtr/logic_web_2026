// scripts/prerender-blog-html.mjs
// Postbuild: genera HTML estático con metadatos SEO completos (canonical, hreflang,
// Open Graph, Twitter Card, Schema.org JSON-LD y <noscript> semántico) en dist/blog/
// para que bots rápidos, AI search y previews sociales lean cada artículo sin JS.
import fs from 'fs/promises';
import path from 'path';
import {
  SITE_URL,
  DEFAULT_COVER_URL,
  resolveCoverImageUrl,
  buildArticleJsonLd,
  buildBlogCollectionJsonLd,
  buildBreadcrumbJsonLd,
} from '../src/data/blog/schema.js';
import { DIST_DIR, readBlogPostsByLang } from './blog-utils.mjs';

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const safeJsonLd = (obj) =>
  JSON.stringify(obj).replace(/</g, '\\u003c');

function injectSeoIntoHtml(baseHtml, meta) {
  let html = baseHtml;

  // Reemplazar <title> y <meta name="description"> por los específicos de la ruta
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name=["']description["'][^>]*>/i,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );

  // Limpiar OG/Twitter por defecto de index.html para evitar duplicados
  html = html.replace(/\s*<!-- Open Graph[\s\S]*?<!-- Twitter Card[\s\S]*?<meta\s+name="twitter:image"[^>]*>\s*/i, '\n');

  const enUrl = `${SITE_URL}${meta.routePath}`;
  const esUrl = `${SITE_URL}${meta.routePath}?lang=es`;
  const tagLines = [
    `<link rel="canonical" href="${enUrl}" />`,
    `<link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `<link rel="alternate" hreflang="es" href="${esUrl}" />`,
    `<link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
    `<meta property="og:site_name" content="Logic Indicators" />`,
    `<meta property="og:type" content="${escapeHtml(meta.ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${enUrl}" />`,
    `<meta property="og:image" content="${escapeHtml(meta.imageUrl)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(meta.imageAlt || meta.title)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="es_ES" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(meta.imageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(meta.imageAlt || meta.title)}" />`,
  ];

  if (meta.ogType === 'article') {
    if (meta.publishedTime) {
      tagLines.push(`<meta property="article:published_time" content="${escapeHtml(meta.publishedTime)}" />`);
    }
    if (meta.modifiedTime) {
      tagLines.push(`<meta property="article:modified_time" content="${escapeHtml(meta.modifiedTime)}" />`);
    }
    if (meta.section) {
      tagLines.push(`<meta property="article:section" content="${escapeHtml(meta.section)}" />`);
    }
    for (const tag of meta.tags || []) {
      tagLines.push(`<meta property="article:tag" content="${escapeHtml(tag)}" />`);
    }
  }

  for (const ld of meta.jsonLd || []) {
    if (ld) {
      tagLines.push(`<script type="application/ld+json">${safeJsonLd(ld)}</script>`);
    }
  }

  html = html.replace('</head>', `    ${tagLines.join('\n    ')}\n  </head>`);

  if (meta.noscriptHtml) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    <noscript>${meta.noscriptHtml}</noscript>`
    );
  }

  return html;
}

async function writeRouteHtml(routeSegments, html) {
  const targetDir = path.join(DIST_DIR, ...routeSegments);
  await fs.mkdir(targetDir, { recursive: true });
  await fs.writeFile(path.join(targetDir, 'index.html'), html, 'utf8');
}

async function main() {
  const baseHtml = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');
  const enPosts = await readBlogPostsByLang('en');

  // 1. Pre-renderizar índice /blog
  const blogIndexTitle = 'Order Flow, Volume Profile & Futures Blog | Logic Indicators';
  const blogIndexDesc =
    'Articles, guides, and strategies on Order Flow, Market Depth, Footprint, and Volume Profile for NinjaTrader 8. Learn how to trade with institutional edge.';

  const blogIndexHtml = injectSeoIntoHtml(baseHtml, {
    routePath: '/blog',
    title: blogIndexTitle,
    description: blogIndexDesc,
    ogType: 'website',
    imageUrl: DEFAULT_COVER_URL,
    imageAlt: blogIndexTitle,
    jsonLd: [
      buildBlogCollectionJsonLd({
        posts: enPosts,
        language: 'en',
        title: blogIndexTitle,
        description: blogIndexDesc,
      }),
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
      ]),
    ],
    noscriptHtml: `<main><h1>${escapeHtml(blogIndexTitle)}</h1><p>${escapeHtml(blogIndexDesc)}</p><ul>${enPosts
      .map((p) => `<li><a href="/blog/${escapeHtml(p.slug)}">${escapeHtml(p.frontmatter.title)}</a></li>`)
      .join('')}</ul></main>`,
  });
  await writeRouteHtml(['blog'], blogIndexHtml);

  // 2. Pre-renderizar cada artículo /blog/<slug>
  for (const post of enPosts) {
    const fm = post.frontmatter;
    const headTitle = `${fm.seoTitle || fm.title} | Logic Indicators`;
    const articleHtml = injectSeoIntoHtml(baseHtml, {
      routePath: `/blog/${post.slug}`,
      title: headTitle,
      description: fm.description,
      ogType: 'article',
      imageUrl: resolveCoverImageUrl(fm.coverImage),
      imageAlt: fm.title,
      publishedTime: fm.date,
      modifiedTime: fm.updatedAt || fm.date,
      section: fm.category,
      tags: fm.tags,
      jsonLd: [
        buildArticleJsonLd(post, 'en'),
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: fm.title, path: `/blog/${post.slug}` },
        ]),
      ],
      noscriptHtml: `<article><h1>${escapeHtml(fm.title)}</h1><p>${escapeHtml(fm.description)}</p></article>`,
    });
    await writeRouteHtml(['blog', post.slug], articleHtml);
  }

  console.log(`[prerender-blog] Generated static HTML metadata for /blog and ${enPosts.length} posts.`);
}

main().catch((err) => {
  console.error('[prerender-blog] Failed:', err);
  process.exit(1);
});
