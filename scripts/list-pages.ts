/**
 * Writes dist/pages.json after a build: every page in the sitemap, with a mark for its words, and the
 * version of the site. scripts/announce.ts needs it to find out which pages have changed.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { pageMark, type PageList } from '../src/lib/index-now.ts';

const dist = new URL('../dist/', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, dist), 'utf8');
const paths = [...read('sitemap-0.xml').matchAll(/<loc>([^<]+)/g)].map(
  (match) => new URL(match[1]!).pathname,
);
const list: PageList = {
  // Cloudflare tells every build which commit it is made from.
  version: process.env.CF_PAGES_COMMIT_SHA ?? '',
  pages: Object.fromEntries(paths.map((path) => [path, pageMark(read(`.${path}index.html`))])),
};
writeFileSync(new URL('pages.json', dist), JSON.stringify(list));
console.log(`pages.json lists ${paths.length} pages.`);
