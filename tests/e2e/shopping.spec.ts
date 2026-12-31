import { expect, test } from '@playwright/test';
import { PARTY } from '../../src/constants/index.ts';
import { names } from '../../src/i18n/names.fr.ts';
import { catchOrder, enter } from './helpers.ts';

test.describe('age check', () => {
  test('blocks until answered and remembers a yes', async ({ page }) => {
    await page.goto('/');
    const gate = page.getByRole('dialog', { name: 'Are you 18 or older?' });
    await expect(gate).toBeVisible();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await expect(gate).toBeVisible();
    await page.getByRole('button', { name: 'Yes, I am 18 or older' }).click();
    await expect(gate).toBeHidden();
    await page.reload();
    await expect(gate).toBeHidden();
  });

  test('refuses under-18s', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'No, I am under 18' }).click();
    await expect(page.getByText('only for people aged 18 and over')).toBeVisible();
    await page.reload();
    await expect(page.getByRole('button', { name: 'Yes, I am 18 or older' })).toBeVisible();
  });
});

test('the drink finder starts from the chosen occasion and suggests drinks', async ({ page }) => {
  await enter(page);
  await page.goto('/find-my-drink/?for=party');
  await expect(page.getByRole('radio', { name: 'A party' })).toBeChecked();
  await page.getByRole('radio', { name: /^Bitter/ }).check();
  await page.getByRole('button', { name: 'Show my drinks' }).click();
  await expect(page.locator('[data-product]:visible')).toHaveCount(3);
});

test('the party calculator follows the numbers', async ({ page }) => {
  await enter(page);
  await page.goto('/how-many-bottles/');
  const guests = page.getByLabel('Guests', { exact: true });
  await guests.fill('100');
  await expect(page.locator('[data-plan=wine]')).toHaveText('20');
  await page.getByLabel(/Serve spirits/).check();
  await expect(page.locator('[data-plan=spirits]')).toHaveText('2');

  // Too many guests: the field goes back to the number the answer is really for.
  await guests.fill('90000');
  await guests.blur();
  await expect(guests).toHaveValue(String(PARTY.maxGuests));
  await expect(page.locator('[data-plan=water]')).toHaveText(String(PARTY.maxGuests));
});

test('the shelf tabs and arrows move through the bottles', async ({ page }) => {
  await enter(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Whisky', exact: true }).click();
  const row = page.locator('[data-row=whisky] ul');
  await expect(row).toBeVisible();
  await expect(page.locator('[data-row=popular]')).toBeHidden();
  await page.getByRole('button', { name: 'Show more products' }).click();
  await expect.poll(() => row.evaluate((list) => list.scrollLeft)).toBeGreaterThan(50);
});

test('new goods have a shelf of their own', async ({ page }) => {
  await enter(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'New in', exact: true }).click();
  const row = page.locator('[data-row=fresh]');
  await expect(row).toBeVisible();
  expect(await row.locator('[data-product]').count()).toBeGreaterThan(0);
});

test('clothes show three pictures, and the shop gets their English name', async ({ page }) => {
  const id = 'pink-balloon-kaftan';
  await enter(page);
  // French customers may know the English name from the shop.
  await page.goto('/fr/shop/');
  await page.getByRole('searchbox').fill('pink balloon');
  await expect(page.locator('[data-product]:visible')).toHaveCount(1);
  await page.locator('[data-product]:visible a').click();
  await expect(page).toHaveURL(new RegExp(`/fr/products/${id}/$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(names[id]!);

  const pictures = page.locator('article img');
  await expect(pictures).toHaveCount(3);
  for (const picture of await pictures.all()) {
    await expect(picture).toHaveAttribute('alt', /./);
    await expect
      .poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }

  await page
    .getByRole('button', { name: /Ajouter à ma liste/ })
    .first()
    .click();
  await page.getByRole('button', { name: /Ma liste/ }).click();
  const order = await catchOrder(page);
  await page.getByLabel('Votre nom').fill('FIXTURE Client');
  await page.getByRole('button', { name: 'Envoyer la commande sur WhatsApp' }).click();
  const text = await order();
  expect(text).toContain('- 1 x Pink Balloon Kaftan');
  expect(text).not.toContain('Caftan');
});

test('more guests bring more crates, and the calculator starts from that number', async ({
  page,
}) => {
  await enter(page);
  await page.goto('/');
  const teaser = page.locator('[data-party-teaser]');
  const crates = teaser.locator('[data-pile=soft] .crate:visible');
  const before = await crates.count();
  const guests = String(PARTY.teaser.max);
  await teaser.getByRole('slider').fill(guests);
  expect(await crates.count()).toBeGreaterThan(before);
  await teaser.getByRole('link').click();
  await expect(page.getByLabel('Guests', { exact: true })).toHaveValue(guests);
});

test('sorting by price keeps unpriced products last', async ({ page }) => {
  await enter(page);
  await page.goto('/shop/');
  for (const [option, sign] of [
    ['low', 1],
    ['high', -1],
  ] as const) {
    await page.getByLabel('Sort by').selectOption(option);
    const prices = await page
      .locator('[data-product]')
      .evaluateAll((cards) => cards.map((card) => (card as HTMLElement).dataset.price ?? ''));
    const known = prices.filter(Boolean).map(Number);
    expect(prices.slice(0, known.length).every(Boolean)).toBe(true);
    expect(known).toEqual([...known].sort((a, b) => (a - b) * sign));
    // The sign that fills the last places of the last shelf stays there.
    await expect(page.locator('[data-product-grid] > li').last()).toHaveAttribute(
      'data-shelf-sign',
    );
  }
});

test('product photos stay inside their shelf', async ({ page }) => {
  await enter(page);
  await page.goto('/shop/whisky/');
  const overflowing = await page.locator('.shelf img').evaluateAll(
    (images) =>
      images.filter((image) => {
        const picture = image.getBoundingClientRect();
        const shelf = image.closest('.shelf')!.getBoundingClientRect();
        return picture.bottom > shelf.bottom + 1 || picture.right > shelf.right + 1;
      }).length,
  );
  expect(overflowing).toBe(0);
});
