import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { INVITATION } from '../../src/constants/index.ts';
import { en } from '../../src/i18n/en.ts';
import { fr } from '../../src/i18n/fr.ts';
import { EVENT_KINDS, guestPath, writtenDay, type EventKind } from '../../src/lib/invitation.ts';
import {
  catchMessage,
  catchOrder,
  dayFromNow,
  enter,
  invitation,
  line,
  linkTo,
  saveList,
} from './helpers.ts';
import { startHost } from './host.ts';

/** The invitation of a host, the page of the guests, and the labels for the souvenirs. */
const title = (page: Page) => page.getByRole('heading', { level: 1 });
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });

/** The order form on every page also has a day and a name. */
const field = (page: Page, label: string) =>
  page.getByRole('main').getByLabel(label, { exact: true });

async function fillIn(page: Page) {
  const { names, place, date } = invitation;
  await field(page, en.invitation.names).fill(names);
  await field(page, en.invitation.date).fill(date);
  await field(page, en.invitation.place).fill(place);
}

test('a host invites, a guest answers, and our server learns only the kind of event', async ({
  page,
  browser,
}) => {
  const host = await startHost();
  await enter(page);
  await page.goto(`${host.address}/invitation/`);
  await page.getByRole('radio', { name: 'Engagement' }).check();
  // Every kind of event brings its own programme, and the host changes a line of it.
  const firstLine = page.getByLabel(en.invitation.what(1));
  await expect(firstLine).toHaveValue('Families arrive');
  await firstLine.fill('FIXTURE Prayers');
  await fillIn(page);
  await page.getByLabel(en.invitation.phone).fill('024 400 0111');
  const message = await catchMessage(page);
  await button(page, en.invitation.send).click();
  const { number, text } = await message();
  // The host chooses the guests in WhatsApp.
  expect(number).toBe('');
  expect(text).toContain(invitation.names);
  const link = text.split('\n').at(-1)!;
  expect(link).toMatch(new RegExp(`^${host.address}/invited/engagement/#[\\w.-]+$`));

  // The guest has never been on the site, and is not asked for an age.
  const guest = await (await browser.newContext()).newPage();
  await guest.goto(link);
  await expect(title(guest)).toHaveText(invitation.names);
  await expect(guest.getByRole('dialog')).toHaveCount(0);
  await expect(guest.getByText(invitation.place)).toBeVisible();
  const { day, month } = writtenDay(invitation.date, en.formatLocale);
  await expect(guest.locator('[data-day]')).toHaveText(day);
  await expect(guest.locator('[data-month]')).toHaveText(month);
  await expect(guest.getByText('From 9am')).toBeVisible();
  await expect(guest.getByRole('listitem').filter({ hasText: 'FIXTURE Prayers' })).toBeVisible();
  await button(guest, en.invited.more).click();
  await button(guest, en.invited.more).click();
  await expect(guest.locator('[data-chair]:visible')).toHaveCount(3);
  await guest.getByLabel(en.invited.name).fill('FIXTURE Guest');
  const answer = await catchMessage(guest);
  await button(guest, 'We are coming').click();
  const reply = await answer();
  expect(reply.number).toBe('233244000111');
  expect(reply.text).toContain('Chairs: 3');
  expect(reply.text).toContain('Name: FIXTURE Guest');

  // Everything stayed in the link and in the two browsers.
  const code = link.split('#')[1]!;
  expect(host.received.length).toBeGreaterThan(10);
  expect(host.received.filter((seen) => /FIXTURE|0244/.test(seen) || seen.includes(code))).toEqual(
    [],
  );
  await guest.context().close();
  host.stop();
});

test('a guest who cannot come says so, in the language of the guest', async ({ page }) => {
  await page.goto(linkTo({ phone: '' }));
  await expect(page.getByText(en.invited.chooseHost)).toBeVisible();
  await page.getByRole('link', { name: fr.languageName }).click();
  await expect(title(page)).toHaveText(invitation.names);
  await expect(page.getByText('À partir de 10\u00a0h')).toBeVisible();
  const answer = await catchMessage(page);
  await button(page, fr.invited.notComing(1)).click();
  const { number, text } = await answer();
  expect(number).toBe('');
  expect(text).toContain(fr.invited.notComing(1));
  expect(text).toContain(writtenDay(invitation.date, fr.formatLocale).whole);
});

test('chairs stop at one and at the most we can draw', async ({ page }) => {
  // No envelope, which would catch the presses that are not waited for.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(linkTo());
  const chairs = page.locator('[data-chair]:visible');
  // At both ends the button is switched off, but it can still be reached and pressed.
  await button(page, en.invited.fewer).click({ force: true });
  await expect(chairs).toHaveCount(1);
  for (let more = 0; more < INVITATION.chairs + 2; more++)
    await button(page, en.invited.more).click({ force: true });
  await expect(chairs).toHaveCount(INVITATION.chairs);
  await expect(page.locator('[data-chairs]')).toHaveText(String(INVITATION.chairs));
});

test('a damaged link and a day that has passed are explained', async ({ page }) => {
  const isComing = button(page, 'I am coming');
  await page.goto(guestPath(invitation.kind));
  await expect(title(page)).toHaveText(en.invited.broken);
  await expect(isComing).toBeHidden();
  // The whole link, opened in the same tab.
  await page.goto(linkTo());
  await expect(title(page)).toHaveText(invitation.names);
  await expect(isComing).toBeVisible();
  await page.goto(linkTo().slice(0, -9));
  await expect(title(page)).toHaveText(en.invited.broken);
  await expect(page.getByText(invitation.place)).toBeHidden();
  await expect(isComing).toBeHidden();

  await page.goto(linkTo({ date: dayFromNow(-1) }));
  await expect(title(page)).toHaveText(invitation.names);
  await expect(page.getByText(en.invited.past)).toBeVisible();
  await expect(isComing).toBeHidden();
  // The day itself has not passed.
  await page.goto(linkTo({ date: dayFromNow(0) }));
  await expect(isComing).toBeVisible();
});

test.describe('an envelope', () => {
  // As soon as our script has run. On a busy computer it would otherwise be open before we look.
  const waitUntil = 'domcontentloaded';
  const envelopeOn = (page: Page) => page.locator('[data-envelope]');
  /** Adds a rule to the styles before the page reads them. */
  const withStyle = (page: Page, rule: string) =>
    page.route('**/*.css', async (route) => {
      const response = await route.fetch();
      await route.fulfill({ response, body: (await response.text()) + rule });
    });

  test('opens by itself, and only once', async ({ page }) => {
    const envelope = envelopeOn(page);
    await page.goto(linkTo(), { waitUntil });
    await expect(envelope).toBeVisible();
    await expect(envelope).toBeHidden();
    await page.reload({ waitUntil });
    expect(await envelope.isVisible()).toBe(false);
  });

  test('opens at once for somebody who taps or presses a key', async ({ page }) => {
    const envelope = envelopeOn(page);
    // By itself it would need a minute, so only a hand can have opened it.
    await withStyle(page, '[data-event]{--opening:60s}');
    await page.goto(linkTo({ kind: 'party' }), { waitUntil });
    await envelope.click();
    await expect(envelope).toBeHidden();
    await page.goto(linkTo({ kind: 'funeral' }), { waitUntil });
    await expect(envelope).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(envelope).toBeHidden();
  });

  test('goes away even if its movement stops', async ({ page }) => {
    const envelope = envelopeOn(page);
    await withStyle(page, '[data-envelope]{animation-play-state:paused!important}');
    await page.goto(linkTo({ kind: 'engagement' }), { waitUntil });
    await expect(envelope).toBeVisible();
    await expect(envelope).toBeHidden();
  });

  test('is not there for people who want no movement', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(linkTo({ kind: 'birthday' }), { waitUntil });
    await expect(title(page)).toHaveText(invitation.names);
    expect(await envelopeOn(page).isVisible()).toBe(false);
  });
});

test('a link without a kind, or with another one, leads to the right card', async ({ page }) => {
  const right = linkTo({ kind: 'outdooring' }, '/fr');
  // The first links had no kind in their address, and some of them may still be in a chat.
  for (const address of ['/invited/', '/invited/funeral/']) {
    await page.goto(right.replace('/invited/outdooring/', address));
    await expect(page).toHaveURL(right);
    await expect(title(page)).toHaveText(invitation.names);
    await expect(page.locator('body')).toHaveAttribute('data-event', 'outdooring');
  }
});

test('no name is cut in two, and nothing leaves the card', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const names: Record<EventKind, string[]> = {
    wedding: ['Wolfgang-Emmanuel and Gwendolyn-Nyamekyewaa', 'FIXTURE'],
    engagement: ['Wolfgang-Emmanuel and Gwendolyn-Nyamekyewaa', 'FIXTURE'],
    outdooring: ['Emmanuella Nhyira', 'Nyamekyewaa-Gwendolyn', 'Nyameky\u025b \u0186d\u0254'],
    birthday: ['Grandma Comfort turns seventy-five', 'Mawuli'],
    funeral: ['Nana Adwoa Serwaa Boatemaa Prempeh, aged 84', 'Nyamekyewaa-Gwendolyn'],
    party: ['FIXTURE School: fifteen years on', 'Party'],
  };
  for (const kind of EVENT_KINDS) {
    for (const name of names[kind]) {
      await page.goto(linkTo({ kind, names: name, date: '2037-09-30' }));
      await expect(title(page)).toHaveText(name);
      await page.evaluate(() => document.fonts.ready);
      const problems = await page.locator('.face').evaluate((face) => {
        const card = face.getBoundingClientRect();
        const found: string[] = [];
        const texts = document.createTreeWalker(face, NodeFilter.SHOW_TEXT);
        while (texts.nextNode()) {
          const text = texts.currentNode as Text;
          for (const { index, 0: word } of text.data.matchAll(/[^\s-]+/g)) {
            const range = document.createRange();
            range.setStart(text, index);
            range.setEnd(text, index + word.length);
            const parts = [...range.getClientRects()].filter(({ width }) => width > 0);
            if (new Set(parts.map(({ top }) => top)).size > 1) found.push(`${word} is cut`);
            if (parts.some(({ left, right }) => left < card.left || right > card.right))
              found.push(`${word} leaves the card`);
          }
        }
        return found;
      });
      expect(problems, `${kind}: ${name}`).toEqual([]);
    }
  }
});

test('words in a link that look like code stay words', async ({ page }) => {
  const names = '<img src=x onerror="document.body.remove()">';
  const place = '"><b id=FIXTURE>FIXTURE Hall</b>';
  const programme = [{ time: '', what: '<script>alert(1)</script>' }];
  await page.goto(linkTo({ names, place, programme }));
  await expect(title(page)).toHaveText(names);
  await expect(page.getByText(place)).toBeVisible();
  await expect(page.getByText(programme[0]!.what)).toBeVisible();
  await expect(page.locator('main :is(img, script, #FIXTURE)')).toHaveCount(0);
  const map = await page.getByRole('link', { name: en.invited.map }).getAttribute('href');
  expect(new URL(map!).searchParams.get('query')).toBe(place);
});

test('a host is told what is missing, and cannot lead guests to another site', async ({ page }) => {
  const { mistakes } = en.invitation;
  const send = button(page, en.invitation.send);
  const names = page.getByLabel(en.invitation.names);
  await enter(page);
  await page.goto('/invitation/');
  const message = await catchMessage(page);
  await send.click();
  for (const mistake of [mistakes.names, mistakes.date, mistakes.place])
    await expect(page.getByText(mistake)).toBeVisible();
  await expect(page.getByText(mistakes.programme)).toBeHidden();
  await expect(names).toBeFocused();

  await fillIn(page);
  await names.fill('FIXTURE, see example.com');
  await field(page, en.invitation.date).fill(dayFromNow(-1));
  await page.getByLabel(en.invitation.phone).fill('12345');
  await page.getByLabel(en.invitation.what(2)).fill('Send money to 024 400 0111');
  await send.click();
  for (const mistake of [mistakes.names, mistakes.date, mistakes.programme, mistakes.phone])
    await expect(page.getByText(mistake)).toBeVisible();
  await expect(page.getByText(mistakes.place)).toBeHidden();
  await expect(page.locator('body')).not.toHaveAttribute('data-opened');

  await fillIn(page);
  await page.getByLabel(en.invitation.phone).fill('');
  await page.getByLabel(en.invitation.what(2)).fill('');
  await page.getByLabel(en.invitation.time(2)).fill('');
  await send.click();
  expect((await message()).text).toContain(invitation.names);
});

test('the preview follows the host, and the words survive a reload', async ({ page }) => {
  await enter(page);
  await page.goto('/invitation/');
  const card = page.locator('[data-invitation]');
  await expect(card.locator('[data-names]')).toHaveText('Esi and Kwame');
  await page.getByRole('radio', { name: 'Funeral' }).check();
  await expect(card).toHaveAttribute('data-event', 'funeral');
  await expect(card.locator('[data-above]')).toHaveText('Celebration of life');
  await fillIn(page);
  await expect(card.locator('[data-names]')).toHaveText(invitation.names);
  await field(page, en.invitation.place).blur();
  await page.reload();
  await expect(page.getByLabel(en.invitation.names)).toHaveValue(invitation.names);
  await expect(page.getByRole('radio', { name: 'Funeral' })).toBeChecked();

  // The labels for the souvenirs get the same names and the same day.
  await page.getByRole('link', { name: en.planning.labels, exact: true }).click();
  await expect(title(page)).toHaveText(en.labels.heading);
  await expect(page.getByLabel(en.labels.names)).toHaveValue(invitation.names);
  await expect(page.getByLabel(en.labels.date)).toHaveValue(invitation.date);
});

test('the words stay in the address, whatever a host presses', async ({ page }) => {
  const code = new URL(linkTo(), 'https://example.com').hash;
  const other = new URL(linkTo({ names: 'FIXTURE Three' }), 'https://example.com').hash;
  await enter(page);
  for (const path of ['/invitation/', '/labels/']) {
    const names = field(page, path === '/labels/' ? en.labels.names : en.invitation.names);
    await page.goto(path + code);
    await page.getByRole('link', { name: en.footer.top }).click();
    await expect.poll(() => new URL(page.url()).hash, path).toBe(code);
    await page.reload();
    await expect(names).toHaveValue(invitation.names);
    // "Back" goes to the same page as it is now, not to an earlier state of it.
    await page.goBack();
    await expect.poll(() => new URL(page.url()).hash, path).toBe(code);
    await expect(names).toHaveValue(invitation.names);
    // Another invitation, opened in the same tab, is not one of our own addresses.
    await page.goto(path + other);
    await expect(names).toHaveValue('FIXTURE Three');
  }
});

test('the list asks for its own day on pages that ask for one too', async ({ page }) => {
  await enter(page);
  for (const path of ['/invitation/', '/labels/']) {
    await page.goto(path);
    await saveList(page, [line('gordons-london-dry-gin')]);
    await page.reload();
    await page.locator('[data-basket-open]').click();
    const order = page.getByRole('dialog');
    await order.getByLabel(en.basket.name).fill('FIXTURE Customer');
    const { day, time } = en.basket;
    const chosen = (label: string) =>
      order.getByRole('combobox', { name: label }).locator('option:checked').textContent();
    expect(await chosen(day), path).toBeTruthy();
    const [from, to] = (await chosen(time))!.split(' to ');
    const message = await catchOrder(page);
    await order.getByRole('button', { name: en.basket.sendWhatsapp }).click();
    expect(await message(), path).toMatch(new RegExp(`^When: .*, between ${from} and ${to}$`, 'm'));
  }
});

test('the link can be copied, also where a page may not do that by itself', async ({ page }) => {
  await enter(page);
  await page.goto('/invitation/');
  await fillIn(page);
  const link = new RegExp(`/invited/wedding/#[\\w.-]+$`);
  const copy = button(page, en.invitation.copy);
  const pretend = (isAllowed: boolean) =>
    page.evaluate((isAllowed) => {
      navigator.clipboard.writeText = async (text) => {
        if (!isAllowed) throw new Error('FIXTURE refusal');
        document.body.dataset.copied = text;
      };
    }, isAllowed);

  await pretend(true);
  await copy.click();
  await expect(page.locator('body')).toHaveAttribute('data-copied', link);
  await expect(button(page, en.invitation.copied)).toBeVisible();
  await expect(copy).toBeVisible();

  // Browsers inside other apps often refuse. Then a small window holds the link, ready to copy.
  await pretend(false);
  const shown = page.waitForEvent('dialog').then(async (dialog) => {
    const text = dialog.defaultValue();
    await dialog.dismiss();
    return text;
  });
  await copy.click();
  expect(await shown).toMatch(link);
});

test('labels become a PDF on the device of the host', async ({ page }) => {
  const host = await startHost();
  await enter(page);
  await page.goto(`${host.address}/labels/`);
  const names = page.getByLabel(en.labels.names);
  const make = button(page, en.labels.make);
  const save = page.getByRole('link', { name: en.labels.save });
  await make.click();
  await expect(page.getByText(en.labels.namesMissing)).toBeVisible();
  await expect(names).toBeFocused();

  await names.fill(invitation.names);
  await expect(page.getByRole('img', { name: invitation.names })).toBeVisible();
  await make.click();
  await expect(save).toBeFocused();
  await expect(page.getByText(en.labels.namesMissing)).toBeHidden();
  const [download] = await Promise.all([page.waitForEvent('download'), save.click()]);
  expect(download.suggestedFilename()).toBe('labels-fixture-one-and-two.pdf');
  const file = await readFile(await download.path());
  expect(file.subarray(0, 8).toString()).toBe('%PDF-1.4');
  // An empty sheet of paper would be a tenth of this.
  expect(file.length).toBeGreaterThan(300_000);

  // The finished sheet has the old names on it.
  await names.fill('FIXTURE Three');
  await expect(save).toBeHidden();
  await expect(make).toBeVisible();

  // So has a sheet that is still being drawn while the host types.
  await page.evaluate(() => {
    const draw = HTMLCanvasElement.prototype.toBlob;
    HTMLCanvasElement.prototype.toBlob = function (done, ...rest) {
      const names = document.querySelector<HTMLInputElement>('[name=names]')!;
      names.value = 'FIXTURE Four';
      names.dispatchEvent(new Event('input', { bubbles: true }));
      const finish: BlobCallback = (blob) => {
        done(blob);
        // Long enough for the button to appear, if nothing held it back.
        setTimeout(() => (document.body.dataset.drawn = 'yes'), 500);
      };
      draw.call(this, finish, ...rest);
    };
  });
  await make.click();
  await expect(page.locator('body')).toHaveAttribute('data-drawn', 'yes');
  await expect(save).toBeHidden();
  await expect(make).toBeVisible();
  await expect(page.getByText(en.labels.making)).toBeHidden();
  expect(host.received.filter((seen) => seen.includes('FIXTURE'))).toEqual([]);
  host.stop();
});

test('the sheet is counted, and the souvenirs join the drinks on the list', async ({ page }) => {
  await enter(page);
  await page.goto('/how-many-bottles/?guests=100');
  const fill = button(page, en.party.fill);
  const lines = page.locator('[data-basket-lines] li');
  await fill.click();
  await expect(lines).not.toHaveCount(0);
  const drinks = await lines.count();
  expect(drinks).toBeGreaterThan(2);

  await page.goto('/labels/');
  await page.getByLabel(en.labels.guests, { exact: true }).fill('100');
  await expect(page.getByText(en.labels.need(50, 10, 5))).toBeVisible();
  await page.getByRole('radio', { name: en.labels.shapes.band.name }).check();
  await expect(page.getByText(en.labels.need(50, 6, 9))).toBeVisible();
  await page.getByLabel(en.labels.each).selectOption(en.labels.whole);
  await expect(page.getByText(en.labels.need(100, 6, 17))).toBeVisible();

  // Only soap stands on the shelf until the host chooses more.
  await expect(page.locator('[data-plan-shelf] img:visible')).toHaveCount(1);
  // Soap and chocolate need a label each, and water needs one of another shape.
  await page.getByRole('radio', { name: en.labels.shapes.sticker.name }).check();
  await expect(page.getByText(en.labels.need(100, 10, 10))).toBeVisible();
  for (const more of [en.labels.places.sweets, en.labels.places.water])
    await page.getByRole('combobox', { name: more }).selectOption({ index: 1 });
  await expect(page.getByText(en.labels.need(200, 10, 20))).toBeVisible();
  for (const again of ['first', 'second']) {
    await page.reload();
    await page.getByLabel(en.labels.guests, { exact: true }).fill('100');
    await fill.click();
    await expect(lines, again).toHaveCount(drinks + 1);
    await expect(lines.last().locator('[data-line-quantity]'), again).toHaveText('50');
  }
});
