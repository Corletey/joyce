import { expect, test, type Page } from '@playwright/test';
import { en } from '../../src/i18n/en.ts';
import { fr } from '../../src/i18n/fr.ts';
import { enter } from './helpers.ts';
import { startHost } from './host.ts';

/** What visitors see before a page is ready, and when something fails. */
const title = (page: Page) => page.getByRole('heading', { level: 1 });

test.describe('the bottle that fills up', () => {
  test('is there at the start of a visit and not on the next page', async ({ page }) => {
    await page.goto('/privacy/', { waitUntil: 'commit' });
    await expect(page.locator('.arrival')).toBeVisible();
    // The question about age takes its place.
    await expect(page.locator('#age-gate')).toBeVisible();
    await expect(page.locator('.arrival')).toBeHidden();
    await page.locator('[data-age-yes]').click();

    await page.goto('/visit/');
    // The class is set before anything is drawn, so it would be there by now.
    await expect(page.locator('html')).not.toHaveClass(/is-arriving/);
  });

  test('goes away when our other scripts do not arrive', async ({ page }) => {
    await page.route(/\/_astro\/(?!first)[^/]*\.js$/, (route) => route.abort());
    await page.goto('/privacy/');
    await expect(page.locator('.arrival')).toBeHidden({ timeout: 15_000 });
    await expect(title(page)).toBeVisible();
  });
});

test.describe('the notice about a fault', () => {
  const notice = (page: Page) => page.locator('[data-trouble]');
  const fault = (page: Page, file: string) =>
    page.evaluate((filename) => {
      window.dispatchEvent(new ErrorEvent('error', { filename }));
    }, file);

  test('comes up when a script of ours does not arrive, and can be closed', async ({ page }) => {
    await enter(page);
    await page.route(/\/_astro\/BasketPanel[^/]*\.js$/, (route) => route.abort());
    await page.goto('/privacy/');
    await expect(notice(page)).toBeVisible();
    await expect(notice(page).getByRole('link')).toHaveAttribute('href', /^tel:\+233\d{9}$/);
    await notice(page).getByRole('button', { name: en.trouble.close }).click();
    await expect(notice(page)).toBeHidden();
  });

  test('comes up for faults in our own files only', async ({ page }) => {
    await enter(page);
    await page.goto('/fr/privacy/');
    // Browser extensions run their scripts in the page too.
    await fault(page, 'chrome-extension://fixture/script.js');
    await expect(notice(page)).toBeHidden();
    await fault(page, new URL('/_astro/fixture.js', page.url()).href);
    await expect(notice(page)).toContainText(fr.trouble.text);
  });
});

test('a wrong address leads to the search', async ({ page }) => {
  await enter(page);
  const response = await page.goto('/no-such-page/');
  expect(response!.status()).toBe(404);
  await expect(title(page)).toHaveText(en.missing.heading);
  await page.getByRole('searchbox').first().fill('gordons');
  await page.getByRole('button', { name: en.missing.searchButton }).click();
  await expect(page).toHaveURL(/\/shop\/\?q=gordons/);
  await expect(page.locator('[data-product]:visible')).toHaveCount(1);
});

test('the headers of the host block nothing that the site needs', async ({ page }) => {
  const host = await startHost();
  const complaints: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') complaints.push(message.text());
  });
  page.on('pageerror', (error) => complaints.push(error.message));
  await enter(page);
  for (const path of ['/', '/shop/', '/products/pink-balloon-kaftan/', '/find-my-drink/']) {
    await page.goto(`${host.address}${path}`, { waitUntil: 'networkidle' });
  }
  await page.goto(host.address);
  // Films are played from the memory of the browser, which the rules have to allow.
  const film = page.locator('[data-film] video').first();
  await expect.poll(() => film.evaluate((v: HTMLVideoElement) => v.readyState)).not.toBe(0);
  expect(complaints).toEqual([]);
  host.stop();
});

test.describe('the spare pages', () => {
  // Everywhere else they are switched off, because they would hide requests from the other tests.
  test.use({ serviceWorkers: 'allow' });

  /** Visits one page and waits until the browser has stored the spare ones. */
  async function visit(page: Page, address: string) {
    await enter(page);
    await page.goto(address);
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) {
        await new Promise((done) =>
          navigator.serviceWorker.addEventListener('controllerchange', done, { once: true }),
        );
      }
    });
  }

  test('give the phone number when there is no connection', async ({ page, context }) => {
    const host = await startHost();
    await visit(page, `${host.address}/fr/privacy/`);
    await context.setOffline(true);
    await page.goto(`${host.address}/fr/shop/`);
    await expect(title(page)).toHaveText(fr.offline.heading);
    await expect(page.locator('main').getByRole('link', { name: /\+233/ })).toBeVisible();
    // The styles and letters were stored too. The letter A is in one of the font files only.
    await expect(title(page)).toHaveCSS('font-family', /Protest Strike/);
    expect(await page.evaluate(() => document.fonts.check('1em "Protest Strike"', 'A'))).toBe(true);

    await context.setOffline(false);
    await page.getByRole('link', { name: fr.offline.retry }).click();
    await expect(title(page)).toHaveText(fr.shop.heading);
    host.stop();
  });

  test('say that the fault is ours when the server fails', async ({ page }) => {
    const host = await startHost();
    await visit(page, `${host.address}/privacy/`);
    host.fail();
    const response = await page.goto(`${host.address}/shop/`);
    // Search engines must not take this page for the shop.
    expect(response!.status()).toBe(500);
    await expect(title(page)).toHaveText(en.broken.heading);
    host.stop();
  });

  test('never stand in for an ordinary page', async ({ page }) => {
    const host = await startHost();
    await visit(page, `${host.address}/shop/`);
    const stored = await page.evaluate(async () => {
      const cupboards = await Promise.all((await caches.keys()).map((name) => caches.open(name)));
      const requests = (await Promise.all(cupboards.map((cupboard) => cupboard.keys()))).flat();
      return requests.map(({ url }) => new URL(url).pathname);
    });
    expect(stored.filter((path) => path.endsWith('/')).sort()).toEqual([
      '/error/',
      '/fr/error/',
      '/fr/offline/',
      '/offline/',
    ]);
    host.stop();
  });
});
