import { readFileSync } from 'node:fs';
import { site } from '../constants/index.ts';
import { languageOf, plainPath } from '../i18n/languages.ts';

/**
 * The day on which a page changed last, for the sitemap. Search engines visit such a page sooner, but only
 * while these days are true. So a page has one only if it also shows that day to everybody: the price list
 * and the posts. A post with prices changes with them.
 */
export function lastChange(path: string): string | undefined {
  const plain = plainPath(path);
  if (plain === '/prices/') return site.pricesChecked;
  const post = plain.match(/^\/blog\/(.+)\/$/)?.[1];
  if (!post) return undefined;
  const text = readFileSync(`src/content/posts/${languageOf(path)}/${post}.md`, 'utf8');
  const day = (name: string) => text.match(new RegExp(`^${name}: ([\\d-]+)$`, 'm'))?.[1];
  const written = day('updated') ?? day('published');
  const priced = /^prices:/m.test(text);
  return priced && written && written < site.pricesChecked ? site.pricesChecked : written;
}
