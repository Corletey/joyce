import { getCollection } from 'astro:content';
import type { Language } from '@/i18n';

/** Newest first. Posts from the same day stay in alphabetical order. */
export async function getPosts(lang: Language) {
  return (await getCollection('posts', ({ id }) => id.startsWith(`${lang}/`)))
    .sort(
      (a, b) =>
        b.data.published.getTime() - a.data.published.getTime() ||
        a.data.title.localeCompare(b.data.title),
    )
    .map((entry) => ({ slug: entry.id.slice(lang.length + 1), data: entry.data, entry }));
}
export type Post = Awaited<ReturnType<typeof getPosts>>[number];

export const postPath = (slug: string): string => `/blog/${slug}/`;
