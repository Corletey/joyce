import { expect, test, type Page } from '@playwright/test';
import { PARTY } from '../../src/constants/index.ts';
import { names } from '../../src/i18n/names.fr.ts';
import { catchOrder, enter } from './helpers.ts';

/** Chooses a bottle on the page of the calculator. The choices show prices, which change. */
async function choose(page: Page, kind: string, bottle: string) {
  const choices = page.getByRole('combobox', { name: kind, exact: true });
  const value = await choices.locator('option', { hasText: bottle }).getAttribute('value');
  await choices.selectOption(value);
}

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
  await expect(page.locator('[data-plan=wine]')).toHaveText('20 bottles of wine');
  await page.getByLabel(/Serve spirits/).check();
  await expect(page.locator('[data-plan=spirits]')).toHaveText('2 bottles of spirits');

  // Too many guests: the field goes back to the number the answer is really for.
  await guests.fill('90000');
  await guests.blur();
  await expect(guests).toHaveValue(String(PARTY.maxGuests));
  await expect(page.locator('[data-plan=water]')).toHaveText(`${PARTY.maxGuests} bottles of water`);
});

test('the calculator fills the list, and a new choice takes the place of the old one', async ({
  page,
}) => {
  await enter(page);
  await page.goto('/how-many-bottles/?guests=100');
  const lines = page.locator('[data-basket-lines] li');
  const quantity = (goods: string) =>
    lines.filter({ hasText: goods }).locator('[data-line-quantity]');
  const fill = page.getByRole('button', { name: 'Put it all on my list' });

  await choose(page, 'Malts and soft drinks', 'Fanta Orange');
  await expect(page.locator('[data-kind=soft] img:visible')).toHaveAttribute('alt', 'Fanta Orange');
  await choose(page, 'Water', 'Leave this out');
  await expect(page.locator('[data-kind=water] img:visible')).toHaveCount(0);
  const total = (await page.locator('[data-total]').textContent())!;
  await fill.click();
  await expect(lines).toHaveCount(3);
  // 150 soft drinks are 12 packs of 12, and 6 more.
  await expect(quantity('Fanta Orange, Pack of 12')).toHaveText('12');
  await expect(quantity('Fanta Orange, Bottle')).toHaveText('6');
  await expect(page.locator('[data-basket-total]')).toHaveText(total);

  // The list itself remembers what came from here, so this also works in a later visit.
  await page.reload();
  await choose(page, 'Malts and soft drinks', 'Sprite');
  await choose(page, 'Water', 'Leave this out');
  await fill.click();
  await expect(quantity('Sprite')).toHaveText('150');
  await expect(lines).toHaveCount(2);
});

test('a party that is too big for one list is sent to the phone', async ({ page }) => {
  await enter(page);
  await page.goto(`/how-many-bottles/?guests=${PARTY.maxGuests}`);
  const fill = page.getByRole('button', { name: 'Put it all on my list' });
  const note = page.locator('[data-too-many]');
  await choose(page, 'Malts and soft drinks', 'Sprite');
  await expect(fill).toBeHidden();
  await expect(note.getByRole('link')).toHaveAttribute('href', /^tel:\+233\d{9}$/);
  // In packs the same party does fit.
  await choose(page, 'Malts and soft drinks', 'Fanta Orange');
  await expect(fill).toBeVisible();
  await expect(note).toBeHidden();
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
  await teaser.getByRole('link', { name: 'Work it out properly' }).click();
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
