/**
 * Two spare pages for bad moments. The browser keeps this script and its pages on the visitor's
 * device. It steps in only when a page cannot be fetched or the server fails. It never shows an old
 * copy of an ordinary page, because prices on it could be wrong.
 *
 * src/pages/sw.js.ts adds two lines at the top: BUILD, a new number for every build, and SPARE, the
 * addresses of the spare pages for each language.
 */
/* global BUILD, SPARE */
const CUPBOARD = `spare-pages-${BUILD}`;

/** Stores the pages with the styles, scripts and letters that they need. */
async function fill() {
  const cupboard = await caches.open(CUPBOARD);
  const files = new Set();
  for (const address of SPARE.flatMap(({ offline, broken }) => [offline, broken])) {
    const response = await fetch(address, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`${address} answered ${response.status}`);
    const html = await response.clone().text();
    for (const [, file] of html.matchAll(/"(\/_astro\/[^"]+\.(?:css|js|woff2))"/g)) files.add(file);
    await cupboard.put(address, response);
  }
  await cupboard.addAll([...files]);
}

/** Throws away the pages of earlier builds, and asks for pages while this script is still waking up. */
async function tidy() {
  const names = await caches.keys();
  await Promise.all(names.filter((name) => name !== CUPBOARD).map((name) => caches.delete(name)));
  await self.registration.navigationPreload?.enable();
  await self.clients.claim();
}

async function open({ request, preloadResponse }) {
  const { pathname } = new URL(request.url);
  // The first language lives at the root, so the last folder that fits is the right one.
  const { offline, broken } = SPARE.filter(({ folder }) => pathname.startsWith(folder)).at(-1);
  try {
    const response = (await preloadResponse) ?? (await fetch(request));
    const spare = response.status >= 500 && (await caches.match(broken));
    return spare
      ? new Response(spare.body, { status: response.status, headers: spare.headers })
      : response;
  } catch (error) {
    const spare = await caches.match(offline);
    if (!spare) throw error;
    return spare;
  }
}

/** Without a connection the spare pages take their styles and letters from the cupboard too. */
const fetchOrFind = async (request) => {
  try {
    return await fetch(request);
  } catch (error) {
    const file = await caches.match(request);
    if (!file) throw error;
    return file;
  }
};

self.addEventListener('install', (event) => event.waitUntil(fill().then(() => self.skipWaiting())));
self.addEventListener('activate', (event) => event.waitUntil(tidy()));
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.mode === 'navigate') event.respondWith(open(event));
  else if (!navigator.onLine && new URL(request.url).pathname.startsWith('/_astro/'))
    event.respondWith(fetchOrFind(request));
});
