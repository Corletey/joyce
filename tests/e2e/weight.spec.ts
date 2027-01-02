import { expect, test, type Page } from '@playwright/test';
import { EVENT_KINDS } from '../../src/lib/invitation.ts';
import { enter, invitation, linkTo, openFully } from './helpers.ts';

/**
 * What a page costs to download. Many visitors pay for every megabyte, and a heavy page is a slow one.
 * The limits are kilobytes of pictures before the visitor scrolls, somewhat above what the pages weigh
 * today. If a new picture breaks one, make the picture lighter before you raise the limit.
 */
const PICTURES = {
  '/': 450,
  '/shop/': 300,
  '/products/gordons-london-dry-gin/': 150,
  '/products/pink-balloon-kaftan/': 400,
} as const;
/** Two fonts with the letters of English and French. */
const LETTERS = 70;

const files = (page: Page) =>
  page.evaluate(() =>
    (performance.getEntriesByType('resource') as PerformanceResourceTiming[]).map((file) => ({
      name: file.name.split('/').pop()!,
      size: file.encodedBodySize / 1000,
    })),
  );
const weigh = (list: { name: string; size: number }[], kind: RegExp) =>
  list.filter(({ name }) => kind.test(name)).reduce((sum, { size }) => sum + size, 0);

/**
 * What somebody downloads who comes for the first time, until the question about age can be answered:
 * the shut shop, the open shop behind it, and the film of the shutter that rolls up.
 */
const FIRST_VISIT = { mobile: 850, desktop: 1000 };

test('the first visit stays light', async ({ page, isMobile }) => {
  await page.goto('/');
  // The film is the last to come. It gets this address when all of it is there.
  await expect(page.locator('#age-gate video')).toHaveAttribute('src', /^blob:/);
  const weight = weigh(await files(page), /\.(mp4|webp|avif|png|jpg|svg)$/);
  expect(weight).toBeLessThan(isMobile ? FIRST_VISIT.mobile : FIRST_VISIT.desktop);
});

for (const [path, limit] of Object.entries(PICTURES)) {
  test(`${path} stays light`, async ({ page }) => {
    await enter(page);
    await openFully(page, path);
    const list = await files(page);
    expect(weigh(list, /\.(webp|avif|png|jpg|svg)$/)).toBeLessThan(limit);
    expect(weigh(list, /\.woff2$/)).toBeLessThan(LETTERS);
    // The cedi sign has a small file of its own. Without it, prices bring in hundreds of rare letters.
    expect(list.filter(({ name }) => name.includes('latin-ext'))).toEqual([]);
  });
}

/** Everything that a guest downloads to read an invitation, in kilobytes: two typefaces, a cloth, the page. */
const INVITATION = 190;

for (const kind of EVENT_KINDS) {
  test(`an invitation (${kind}) costs a guest very little data`, async ({ page }) => {
    await page.goto(linkTo({ kind }), { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(invitation.names);
    expect(weigh(await files(page), /./)).toBeLessThan(INVITATION);
  });
}

test('every screen gets product pictures of the right size', async ({ page }) => {
  await enter(page);
  for (const path of ['/shop/', '/products/gordons-london-dry-gin/']) {
    await openFully(page, path);
    const pictures = await page.locator('.shelf img').evaluateAll((all) =>
      (all as HTMLImageElement[])
        .filter((img) => img.complete && img.currentSrc)
        .map((img) => {
          const choices = img.srcset.split(', ').map((entry) => entry.split(' '));
          const place = choices.findIndex(
            ([address]) => new URL(address!, location.href).href === img.currentSrc,
          );
          const shown = img.getBoundingClientRect().width * devicePixelRatio;
          return {
            name: img.alt,
            times: Number.parseInt(choices[place]![1]!) / shown,
            isLargest: place === choices.length - 1,
          };
        }),
    );
    expect(pictures.length).toBeGreaterThan(1);
    // The files come in steps, so some are larger than needed.
    expect(pictures.filter(({ times }) => times > 1.8)).toEqual([]);
    // Blurred while we have a sharper one. Of some goods there is only a small photo.
    expect(pictures.filter(({ times, isLargest }) => times < 0.9 && !isLargest)).toEqual([]);
  }
});
