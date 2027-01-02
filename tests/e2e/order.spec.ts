import { expect, test, type Page } from '@playwright/test';
import { DOUBLE_PRESS_MS } from '../../src/constants/index.ts';
import { catchOrder, enter, holdBack, line, saveList } from './helpers.ts';

/** The list itself. Buttons of the page behind it can have the same names. */
const listOn = (page: Page) => page.getByRole('dialog', { name: 'My list' });

test.beforeEach(({ page }) => enter(page));

test('a customer can search, build a list and get a WhatsApp order', async ({ page }) => {
  await page.goto('/shop/');
  await page.getByRole('searchbox').fill('gordons');
  await expect(page.locator('[data-product]:visible')).toHaveCount(1);
  await expect(page).toHaveURL(/q=gordons/);
  await page.getByRole('button', { name: /Add to list: Gordon/ }).click();

  await page.goto('/products/hunters-gold-cider/');
  await page.getByRole('button', { name: /Pack of 6/ }).click();
  await expect(page.locator('[data-basket-count]')).toHaveText('2');

  await page.getByRole('button', { name: /My list/ }).click();
  await listOn(page)
    .getByRole('button', { name: /Add one: Gordon/ })
    .click();
  await expect(page.locator('[data-basket-count]')).toHaveText('3');

  const order = await catchOrder(page);
  const send = page.getByRole('button', { name: 'Send order on WhatsApp' });
  await send.click();
  await expect(page.getByText('Please type your name.')).toBeVisible();
  await expect(page.getByLabel('Your name')).toBeFocused();
  await expect(page.locator('body')).not.toHaveAttribute('data-opened');

  await page.getByLabel('Your name').fill('FIXTURE Customer');
  await page.getByLabel('I will send a rider').check();
  await expect(page.getByText('Book and pay for your own rider')).toBeVisible();
  await page.getByRole('combobox', { name: 'Day' }).selectOption({ index: 1 });
  await page.getByRole('combobox', { name: 'Time' }).selectOption({ label: '4pm to 5pm' });
  await send.click();
  const text = await order();
  expect(text).toContain("- 2 x Gordon's London Dry Gin");
  expect(text).toContain('(Pack of 6 (330 ml))');
  expect(text).toContain('Name: FIXTURE Customer');
  expect(text).toContain('I will send my own rider');
  expect(text).toMatch(/When: \w+day \d+ \w+, between 4pm and 5pm/);

  await listOn(page)
    .getByRole('button', { name: /Remove one: Hunter/ })
    .click();
  await expect(page.locator('[data-basket-lines] li')).toHaveCount(1);
});

test('the price list fills the list', async ({ page }) => {
  await page.goto('/prices/');
  const wine = page.locator('#wine');
  await wine.getByRole('button', { name: 'Condor Peak' }).click();
  await wine.getByRole('button', { name: 'Strawberry' }).click();
  await page.locator('[data-basket-open]').click();
  await expect(page.locator('[data-line-name]')).toHaveText([/^Condor Peak/, /Strawberry$/]);
});

test('what is on the list stays marked, on every page and in every visit', async ({ page }) => {
  const add = page.getByRole('button', { name: /^Add to list: Gordon/ });
  const counter = page.getByRole('group', { name: /^Gordon/ });
  const count = page.locator('[data-basket-count]');
  await page.goto('/shop/spirits/');
  await add.click();
  await expect(add).toBeHidden();
  await expect(counter).toContainText('1');

  await page.goto('/products/gordons-london-dry-gin/');
  await expect(counter).toContainText('1');
  await counter.getByRole('button', { name: /^Add one/ }).click();
  await expect(count).toHaveText('2');

  await page.goto('/prices/');
  await expect(counter).toContainText('2');
  const less = counter.getByRole('button', { name: /^Remove one/ });
  await less.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expect(count).toHaveText('0');
  await expect(counter).toBeHidden();
  await expect(add).toBeFocused();
});

test('a card with several sizes says how many are on the list', async ({ page }) => {
  await page.goto('/shop/');
  await saveList(page, [
    line('hunters-gold-cider', 'pack-of-6-330-ml', 2),
    line('hunters-gold-cider', 'single-330-ml'),
  ]);
  await page.reload();
  await expect(page.locator('[data-choices=hunters-gold-cider]')).toHaveText('3 on your list');
  await expect(page.locator('[data-choices=casal-garcia-fruitzy]')).toHaveText(/choices/);
});

test('a double press on a card adds one thing, and takes one away', async ({ page }) => {
  await page.goto('/shop/spirits/');
  const card = page.locator('[data-product=gordons-london-dry-gin]');
  const count = page.locator('[data-basket-count]');
  await card.getByRole('button').dblclick({ position: { x: 12, y: 12 } });
  await expect(count).toHaveText('1');
  await page.waitForTimeout(DOUBLE_PRESS_MS);
  await card.getByRole('button', { name: /^Remove one/ }).dblclick();
  await expect(count).toHaveText('0');
  await expect(card.getByRole('button', { name: /^Add to list/ })).toBeVisible();
});

test('the chosen day and hour can be read in full', async ({ page }) => {
  for (const path of ['/shop/', '/fr/shop/']) {
    await page.goto(path);
    await saveList(page, [line('gordons-london-dry-gin')]);
    await page.reload();
    await page.locator('[data-basket-open]').click();
    await expect(page.locator('[data-order]')).toBeVisible();
    const cut = await page.locator('[data-order] select').evaluateAll((all) => {
      const width = (box: Element) => box.getBoundingClientRect().width;
      const selects = all as HTMLSelectElement[];
      const shown = selects.map(width);
      // Without a width of its own, a box becomes as wide as its longest choice.
      for (const select of selects) select.style.width = 'auto';
      return selects.filter((select, i) => width(select) > shown[i]! + 1).map(({ name }) => name);
    });
    expect(cut, path).toEqual([]);
  }
});

test('a customer can ask the shop to find a rider', async ({ page }) => {
  await page.goto('/shop/');
  await saveList(page, [line('gordons-london-dry-gin')]);
  await page.reload();
  await page.getByRole('button', { name: /My list/ }).click();
  const area = page.getByLabel(/Where should the rider go/);
  await expect(area).toBeHidden();

  const order = await catchOrder(page);
  const send = page.getByRole('button', { name: 'Send order on WhatsApp' });
  await page.getByLabel('Please find a rider for me').check();
  await expect(page.getByText('You pay the shop for your order first')).toBeVisible();
  await page.getByLabel('Your name').fill('FIXTURE Customer');
  await send.click();
  await expect(page.getByText('Please type the area and a landmark')).toBeVisible();
  await expect(area).toBeFocused();
  await area.fill('FIXTURE Street');
  await send.click();
  expect(await order()).toContain(
    'I pay for my order first, and I pay the rider when they arrive.\nBring it to: FIXTURE Street\n',
  );

  // An address typed for a rider is not sent once the customer decides to come.
  await page.getByLabel('I will collect it').check();
  await expect(area).toBeHidden();
  await send.click();
  await expect.poll(order).toContain('I will collect it myself');
  expect(await order()).not.toContain('FIXTURE Street');
});

test('a French customer reads French, and the shop gets the order in English', async ({ page }) => {
  await page.goto('/products/hunters-gold-cider/');
  await page.getByRole('link', { name: 'Français' }).click();
  await expect(page).toHaveURL(/\/fr\/products\/hunters-gold-cider\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await page.getByRole('button', { name: /Pack de 6/ }).click();
  await page.getByRole('button', { name: /Ma liste/ }).click();
  const order = await catchOrder(page);
  await page.getByLabel('Votre nom').fill('FIXTURE Client');
  await page.getByLabel('Merci de me trouver un livreur').check();
  await page.getByLabel(/Où doit aller le livreur/).fill('FIXTURE Rue');
  await expect(page.getByText('Votre message est écrit en anglais')).toBeVisible();
  await page.getByRole('button', { name: 'Envoyer la commande sur WhatsApp' }).click();
  const text = await order();
  expect(text).toContain('I would like to order');
  expect(text).toContain('(Pack of 6 (330 ml))');
  expect(text).toContain('Bring it to: FIXTURE Rue');
  // Nothing but what the customer typed may be in another language.
  expect(text.replace('FIXTURE Rue', '')).not.toMatch(/[à-ÿ]|\b(?:le|la|les|une?|entre)\b/i);
});

test('coming back to a page keeps what was added somewhere else', async ({ page }) => {
  await page.goto('/shop/spirits/');
  await saveList(page, [line('hunters-gold-cider', 'pack-of-6-330-ml')]);
  // What browsers do when "Back" returns a page exactly as it was left.
  await page.evaluate(() =>
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })),
  );
  await expect(page.locator('[data-basket-count]')).toHaveText('1');
  await page.getByRole('button', { name: /Add to list: Gordon/ }).click();
  await page.getByRole('button', { name: /My list/ }).click();
  await expect(page.locator('[data-basket-lines] li')).toHaveCount(2);
});

test('the list forgets what is no longer sold, and says so', async ({ page }) => {
  await page.goto('/shop/');
  await saveList(page, [line('fixture-gone', 'bottle', 4), line('gordons-london-dry-gin')]);
  await page.reload();
  await expect(page.locator('[data-basket-count]')).toHaveText('5');
  await page.getByRole('button', { name: /My list/ }).click();
  await expect(page.getByText('so we took it off').first()).toBeVisible();
  await expect(page.locator('[data-basket-count]')).toHaveText('1');
  await page.reload();
  await expect(page.locator('[data-basket-count]')).toHaveText('1');
});

test('a slow connection never looks like an empty list', async ({ page }) => {
  const answer = await holdBack(page, '**/catalogue.json');
  await page.goto('/shop/');
  await saveList(page, [line('gordons-london-dry-gin')]);
  await page.reload();
  await page.getByRole('button', { name: /My list/ }).click();
  await expect(page.getByText('Loading your list.')).toBeVisible();
  await expect(page.getByText('Your list is empty.')).toBeHidden();
  await answer();
  await expect(page.locator('[data-basket-lines] li')).toHaveCount(1);
  await expect(page.getByText('Loading your list.')).toBeHidden();
});

test('an empty list shows the way to the shop', async ({ page }) => {
  await page.goto('/visit/');
  await page.getByRole('button', { name: /My list/ }).click();
  const wayOn = listOn(page).getByRole('link', { name: 'Browse the shop' });
  await wayOn.click();
  await expect(page).toHaveURL(/\/shop\/$/);
  await page.getByRole('button', { name: /^Add to list: Gordon/ }).click();
  await page.getByRole('button', { name: /My list/ }).click();
  await expect(page.locator('[data-basket-lines] li')).toHaveCount(1);
  await expect(wayOn).toBeHidden();
});

test('one press takes a whole line off the list', async ({ page }) => {
  await page.goto('/shop/');
  await saveList(page, [
    line('gordons-london-dry-gin', 'bottle', 40),
    line('hunters-gold-cider', 'pack-of-6-330-ml'),
  ]);
  await page.reload();
  await page.getByRole('button', { name: /My list/ }).click();
  const list = listOn(page);
  await list.getByRole('button', { name: /^Remove: Gordon/ }).click();
  await expect(page.locator('[data-basket-lines] li')).toHaveCount(1);
  await expect(page.locator('[data-basket-count]')).toHaveText('1');
  await expect(list.getByRole('status')).toHaveText(/^Removed: Gordon/);
  // The keyboard stays in the list, on the same button of the next line.
  await expect(list.getByRole('button', { name: /^Remove: Hunter/ })).toBeFocused();
});

test('a double press takes only one line off the list', async ({ page }) => {
  await page.goto('/shop/');
  // Short names and equal prices: the buttons of the next line arrive in exactly the same place.
  await saveList(page, [
    line('fanta-lemon', 'bottle-300-ml'),
    line('sprite', 'bottle-300-ml'),
    line('gordons-london-dry-gin'),
  ]);
  await page.reload();
  await page.getByRole('button', { name: /My list/ }).click();
  const lines = page.locator('[data-basket-lines] li');
  await page.getByRole('button', { name: /^Remove: Fanta/ }).dblclick();
  await expect(lines).toHaveCount(2);
  await page.waitForTimeout(DOUBLE_PRESS_MS);
  await listOn(page)
    .getByRole('button', { name: /^Remove one: Sprite/ })
    .dblclick();
  await expect(lines).toHaveCount(1);
  await expect(lines).toContainText('Gordon');
});

test('changes to the list are read aloud while it is open', async ({ page }) => {
  await page.goto('/shop/');
  await saveList(page, [line('gordons-london-dry-gin')]);
  await page.reload();
  await page.getByRole('button', { name: /My list/ }).click();
  // It has to be inside the dialog: browsers ignore everything outside an open one.
  const list = listOn(page);
  const spoken = list.getByRole('status');
  await list.getByRole('button', { name: /Add one: Gordon/ }).click();
  await expect(spoken).toHaveText(/Gordon.*: 2\. Total GH₵/);
  await list.getByRole('button', { name: /Remove one: Gordon/ }).click();
  await list.getByRole('button', { name: /Remove one: Gordon/ }).click();
  await expect(spoken).toHaveText(/^Removed: Gordon/);
});

test('only the dark area beside the list closes it', async ({ page, isMobile }) => {
  test.skip(isMobile, 'On a phone the list covers the whole screen');
  await page.goto('/shop/');
  await page.getByRole('button', { name: /My list/ }).click();
  const list = listOn(page);
  const box = (await list.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height - 40);
  await expect(list).toBeVisible();
  await page.mouse.click(box.x / 2, box.y + box.height / 2);
  await expect(list).toBeHidden();
});

test('a wrong French address shows one language, not a mixture', async ({ page }) => {
  await page.goto('/fr/no-such-page/');
  await page.getByRole('button', { name: /My list/ }).click();
  await expect(page.getByText('Your list is empty.')).toBeVisible();
});
