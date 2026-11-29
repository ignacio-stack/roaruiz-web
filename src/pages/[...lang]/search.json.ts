import type { APIRoute } from 'astro';
import { categoryName, getPosts, tagName } from '../../lib/content';
import { langPaths, localePath, type Lang } from '../../lib/i18n';

export function getStaticPaths() {
  return langPaths();
}

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export const GET: APIRoute = async ({ props }) => {
  const lang = props.lang as Lang;
  const posts = await getPosts();
  const index = posts.map((p) => ({
    title: p.data.title,
    url: localePath(lang, `/${p.id}/`),
    excerpt: p.data.excerpt,
    text: fold([p.data.title, p.data.excerpt, p.body ?? '', ...p.data.categories.map((c) => categoryName(c, lang)), ...p.data.tags.map((t) => tagName(t, lang))].join(' ')),
  }));
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
};
