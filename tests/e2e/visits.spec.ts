import { expect, test } from '@playwright/test';
import { startHost } from './host.ts';

/** Cloudflare writes the first line into every page once its counter is switched on. */
const COUNTER = 'https://static.cloudflareinsights.com/beacon.min.js';
const RECEIVER = 'https://cloudflareinsights.com/cdn-cgi/rum';
const STRANGER = 'https://stranger.example/script.js';

test('visits to the shop are counted, and the guests of an invitation never', async ({ page }) => {
  const host = await startHost();
  const counted: string[] = [];
  await page.route(`${host.address}/**/`, async (route) => {
    const response = await route.fetch();
    const scripts = [COUNTER, STRANGER].map((src) => `<script defer src="${src}"></script>`);
    const body = (await response.text()).replace('</body>', `${scripts.join('')}</body>`);
    await route.fulfill({ response, body });
  });
  const send = (page: string) =>
    `fetch('${RECEIVER}', { method: 'POST', body: ${page} + location.pathname })`;
  await page.route(COUNTER, (route) => route.fulfill({ body: send("''") }));
  await page.route(STRANGER, (route) => route.fulfill({ body: send("'stranger on '") }));
  await page.route(RECEIVER, async (route) => {
    counted.push(route.request().postData()!);
    await route.fulfill({ headers: { 'Access-Control-Allow-Origin': '*' } });
  });

  const shop = ['/', '/fr/prices/', '/invitation/'];
  for (const path of [...shop, '/invited/', '/invited/wedding/', '/fr/invited/funeral/'])
    await page.goto(host.address + path, { waitUntil: 'networkidle' });
  expect(counted).toEqual(shop);
  host.stop();
});
