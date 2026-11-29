import { getCollection, type CollectionEntry } from 'astro:content';
import taxonomy from '../data/taxonomy.json';
import type { Lang } from './i18n';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

type Names = Record<string, { es?: string; en?: string }>;
const cats = taxonomy.categories as Names;
const tags = taxonomy.tags as Names;

export function categoryName(slug: string, lang: Lang) {
  return cats[slug]?.[lang] ?? cats[slug]?.es ?? slug;
}
export function tagName(slug: string, lang: Lang) {
  return tags[slug]?.es ?? tags[slug]?.[lang] ?? slug;
}
export const allCategorySlugs = Object.keys(cats);
export const allTagSlugs = Object.keys(tags);

// Imágenes destacadas: src/assets/posts/<nombre>
const postImages = import.meta.glob<{ default: ImageMetadata }>('../assets/posts/*.{jpg,jpeg,png,webp}', { eager: true });
export function postImage(name?: string): ImageMetadata | undefined {
  if (!name) return undefined;
  const hit = Object.entries(postImages).find(([p]) => p.endsWith(`/${name}`));
  return hit?.[1].default;
}
