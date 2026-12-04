// src/data/blog/schema.js
// =============================================================================
// GENERADORES PUROS DE JSON-LD (Schema.org) PARA EL BLOG
// =============================================================================
// Módulo 100% Node-compatible (sin JSX ni import.meta.glob) compartido entre:
//   - Componentes React en runtime (ArticleJsonLd.jsx, Blog.jsx)
//   - Script de pre-renderizado estático en postbuild (scripts/prerender-blog-html.mjs)
// =============================================================================

export const SITE_URL = 'https://logicindicators.com';
export const PUBLISHER_LOGO_URL = `${SITE_URL}/logo-publisher.png`;
export const DEFAULT_COVER_URL = `${SITE_URL}/og-image.jpg`;

export function resolveCoverImageUrl(coverImage) {
  if (!coverImage) return DEFAULT_COVER_URL;
  if (coverImage.startsWith('http://') || coverImage.startsWith('https://')) {
    return coverImage;
  }
  const normalized = coverImage.startsWith('/') ? coverImage : `/${coverImage}`;
  return `${SITE_URL}${normalized}`;
}

export function buildArticleJsonLd(post, language = 'en') {
  if (!post || !post.frontmatter) return null;

  const {
    title,
    seoTitle,
    description,
    date,
    updatedAt,
    author,
    coverImage,
    slug,
    category,
    tags,
  } = post.frontmatter;

  const resolvedSlug = slug || post.slug;
  const canonicalUrl =
    language === 'es'
      ? `${SITE_URL}/blog/${resolvedSlug}?lang=es`
      : `${SITE_URL}/blog/${resolvedSlug}`;

  const wordCount = post.content
    ? post.content.trim().split(/\s+/).filter(Boolean).length
    : undefined;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonicalUrl}#article`,
    headline: seoTitle || title,
    description,
    image: resolveCoverImageUrl(coverImage),
    datePublished: date,
    dateModified: updatedAt || date,
    inLanguage: language === 'es' ? 'es-ES' : 'en-US',
    url: canonicalUrl,
    author: {
      '@type': 'Organization',
      name: author || 'Logic Indicators Team',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Logic Indicators',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: PUBLISHER_LOGO_URL,
      },
    },
    about: [
      { '@type': 'Thing', name: 'Futures Trading' },
      { '@type': 'Thing', name: 'Order Flow Analysis' },
      {
        '@type': 'SoftwareApplication',
        name: 'NinjaTrader 8',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Windows',
      },
    ],
    isPartOf: {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog`,
      name: 'Logic Indicators Blog',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  if (category) {
    schema.articleSection = category;
  }
  if (Array.isArray(tags) && tags.length > 0) {
    schema.keywords = tags.join(', ');
  }
  if (typeof wordCount === 'number' && wordCount > 0) {
    schema.wordCount = wordCount;
  }

  return schema;
}

export function buildBlogCollectionJsonLd({ posts = [], language = 'en', title, description }) {
  const canonicalUrl = language === 'es' ? `${SITE_URL}/blog?lang=es` : `${SITE_URL}/blog`;

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${canonicalUrl}#collection`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage: language === 'es' ? 'es-ES' : 'en-US',
    isPartOf: {
      '@type': 'WebSite',
      '@id': SITE_URL,
      name: 'Logic Indicators',
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: posts.slice(0, 20).map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}/blog/${post.slug}${language === 'es' ? '?lang=es' : ''}`,
        name: post.frontmatter?.title || post.slug,
      })),
    },
  };
}

export function buildBreadcrumbJsonLd(items = []) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}
