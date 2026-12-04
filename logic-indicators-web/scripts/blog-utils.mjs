// scripts/blog-utils.mjs
// Utilidades compartidas (Node ESM) para leer artículos Markdown del blog.
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseFrontmatter, extractHeadings } from '../src/data/blog/frontmatter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const ROOT_DIR = path.resolve(__dirname, '..');
export const BLOG_DIR = path.join(ROOT_DIR, 'src/content/blog');
export const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
export const DIST_DIR = path.join(ROOT_DIR, 'dist');

export async function readBlogPostsByLang(lang = 'en') {
  const dir = path.join(BLOG_DIR, lang);
  let entries = [];

  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }

  const posts = [];
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
    const filePath = path.join(dir, entry.name);
    const raw = await fs.readFile(filePath, 'utf8');
    const { data, content } = parseFrontmatter(raw);
    if (data.draft === true) continue;

    const fileSlug = entry.name.replace(/\.md$/, '');
    const slug = data.slug || fileSlug;
    posts.push({
      slug,
      language: lang,
      frontmatter: {
        ...data,
        slug,
        date: data.date || '2026-01-01',
        tags: Array.isArray(data.tags) ? data.tags : [],
      },
      content,
      headings: extractHeadings(content),
    });
  }

  posts.sort((a, b) => new Date(b.frontmatter.date) - new Date(a.frontmatter.date));
  return posts;
}

export async function collectCanonicalBlogEntries() {
  const [enPosts, esPosts] = await Promise.all([
    readBlogPostsByLang('en'),
    readBlogPostsByLang('es'),
  ]);

  const bySlug = new Map();
  for (const post of [...enPosts, ...esPosts]) {
    const lastmod = post.frontmatter.updatedAt || post.frontmatter.date;
    const prev = bySlug.get(post.slug);
    if (!prev || new Date(lastmod) > new Date(prev.lastmod)) {
      bySlug.set(post.slug, {
        slug: post.slug,
        lastmod,
        enPost: post.language === 'en' ? post : prev?.enPost || null,
        esPost: post.language === 'es' ? post : prev?.esPost || null,
      });
    } else if (post.language === 'en' && !prev.enPost) {
      prev.enPost = post;
    } else if (post.language === 'es' && !prev.esPost) {
      prev.esPost = post;
    }
  }

  return Array.from(bySlug.values()).sort(
    (a, b) => new Date(b.lastmod) - new Date(a.lastmod)
  );
}
