/**
 * Tells search engines which pages have changed, as soon as Cloudflare has put a new version online. GitHub
 * runs it after every change on the main branch: .github/workflows/announce.yml.
 *
 *   SITE_URL=https://example.com GITHUB_SHA=<commit> node scripts/announce.ts
 *
 * Add --try to see the pages without telling anybody.
 */
import { setTimeout as pause } from 'node:timers/promises';
import { INDEX_NOW } from '../src/constants/index.ts';
import { changedPages, type PageList } from '../src/lib/index-now.ts';
import { siteAddress } from '../src/lib/site-address.ts';

const PAUSE_MS = 20_000;
/** Together half an hour. A build takes a few minutes, and several may stand in a queue. */
const TRIES = 90;

const address = siteAddress(process.env);
const version = process.env.GITHUB_SHA;
if (!address || !version)
  throw new Error('Set SITE_URL to the address and GITHUB_SHA to the commit.');

/** The list that is online now. Versions from before it existed have none. */
async function listOnline(): Promise<PageList | null> {
  // The time of day makes the address a new one, so that no old copy can answer.
  const answer = await fetch(new URL(`/pages.json?${Date.now()}`, address));
  if (answer.status === 404) return null;
  if (!answer.ok) throw new Error(`${address} answers with ${answer.status}.`);
  return (await answer.json()) as PageList;
}

const before = await listOnline();
let after = before;
for (let tries = 0; after?.version !== version; tries++) {
  if (tries === TRIES) throw new Error('The new version is still not online. Look at Cloudflare.');
  await pause(PAUSE_MS);
  // A short fault on the way is no reason to give up.
  after = await listOnline().catch(() => null);
}

// If the new version was faster than this script, nobody knows what stood there before.
const known = before && before.version !== version ? before.pages : {};
const paths = changedPages(known, after.pages);
console.log(`Changed pages: ${paths.length}\n${paths.join('\n')}`);

if (paths.length > 0 && !process.argv.includes('--try')) {
  const answer = await fetch(INDEX_NOW.service, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: new URL(address).host,
      key: INDEX_NOW.key,
      urlList: paths.map((path) => new URL(path, address).href),
    }),
  });
  // 200 and 202 both mean that the list has arrived. https://www.indexnow.org/documentation
  if (!answer.ok) throw new Error(`The search engines answer with ${answer.status}.`);
  console.log(`The search engines have the list (${answer.status}).`);
}
