import { createHash } from 'node:crypto';

/**
 * IndexNow: telling search engines at once that a page has changed, instead of waiting for their next
 * visit. scripts/list-pages.ts writes a list of all pages after every build, and scripts/announce.ts
 * compares the list of the new version with the one before.
 */
export interface PageList {
  /** The commit from which Cloudflare has built the site. */
  version: string;
  /** Every page that search engines may show, with a mark that changes when its words change. */
  pages: Record<string, string>;
}

/** Scripts, styles and the menu change with most releases. They are nothing new to a reader. */
export function pageMark(html: string): string {
  const part = (pattern: RegExp) => html.match(pattern)?.[1] ?? '';
  const main = part(/<main\b[^>]*>(.*)<\/main>/s)
    .replace(/<(script|style)\b.*?<\/\1>/gs, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ');
  const title = part(/<title>([^<]*)/);
  const description = part(/name="description" content="([^"]*)"/);
  return createHash('sha256')
    .update([title, description, main].join('\n'))
    .digest('hex')
    .slice(0, 12);
}

/** Pages that are new, that say something else than before, and that are gone. */
export function changedPages(before: PageList['pages'], after: PageList['pages']): string[] {
  const all = new Set([...Object.keys(before), ...Object.keys(after)]);
  return [...all].filter((path) => before[path] !== after[path]).sort();
}
