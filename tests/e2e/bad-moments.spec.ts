import { expect, test, type Page } from '@playwright/test';
import { en } from '../../src/i18n/en.ts';
import { fr } from '../../src/i18n/fr.ts';
import { enter, holdBack, openFully } from './helpers.ts';
import { startHost } from './host.ts';

/** What visitors see before a page is ready, and when something fails. */
const title = (page: Page) => page.getByRole('heading', { level: 1 });
/** All our scripts but the small one that runs before anything is drawn. */
const SCRIPTS = /\/_astro\/(?!first)[^/]*\.js$/;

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
    await page.route(SCRIPTS, (route) => route.abort());
    await page.goto('/privacy/');
    await expect(page.locator('.arrival')).toBeHidden({ timeout: 15_000 });
    await expect(title(page)).toBeVisible();
  });
});

test.describe('what a visitor does before our scripts have arrived', () => {
  test.beforeEach(({ page }) => enter(page));

  test('goes on the list', async ({ page }) => {
    const letGo = await holdBack(page, SCRIPTS);
    await page.goto('/products/hunters-gold-cider/', { waitUntil: 'commit' });
    // Nothing seems to happen, so people press again. They still want only one.
    await page.getByRole('button', { name: /Pack of 6/ }).dblclick();
    await page.getByRole('button', { name: /My list/ }).click();
    await letGo();
    await expect(page.locator('[data-basket-lines] li')).toHaveCount(1);
    await expect(page.locator('[data-line-quantity]')).toHaveText('1');
  });

  test('gets an answer from the drink finder', async ({ page }) => {
    const letGo = await holdBack(page, SCRIPTS);
    await page.goto('/find-my-drink/?for=gift', { waitUntil: 'commit' });
    await page.getByRole('radio', { name: 'A party' }).check();
    await page.getByRole('button', { name: 'Show my drinks' }).click();
    await letGo();
    await expect(page.locator('[data-product]:visible')).toHaveCount(3);
    await expect(page.getByRole('radio', { name: 'A party' })).toBeChecked();
  });

  test('is searched for', async ({ page }) => {
    const letGo = await holdBack(page, SCRIPTS);
    await page.goto('/shop/', { waitUntil: 'commit' });
    await page.getByRole('searchbox').fill('gordon');
    await letGo();
    await expect(page).toHaveURL(/\?q=gordon$/);
    await expect(page.getByRole('searchbox')).toHaveValue('gordon');
  });

  test('counts for the party', async ({ page }) => {
    const letGo = await holdBack(page, SCRIPTS);
    await page.goto('/how-many-bottles/?guests=80', { waitUntil: 'commit' });
    await page.getByLabel('Guests', { exact: true }).fill('100');
    await letGo();
    await expect(page.locator('[data-plan=wine]')).toHaveText('20 bottles of wine');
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
    await openFully(page, `${host.address}${path}`);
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
