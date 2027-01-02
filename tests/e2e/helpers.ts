import { expect, type Page } from '@playwright/test';
import { site, STORAGE } from '../../src/constants/index.ts';
import type { BasketLine } from '../../src/lib/basket.ts';
import { daysAfter, shopClock } from '../../src/lib/hours.ts';
import { guestPath, writeInvitation, type Invitation } from '../../src/lib/invitation.ts';

/**
 * Answers the age question and skips the picture at the start of a visit, so a test can start at the
 * page it is about.
 */
export const enter = (page: Page) =>
  page.addInitScript(({ adult, visit }) => {
    localStorage.setItem(adult, 'yes');
    localStorage.setItem(visit, String(Date.now()));
  }, STORAGE);

/**
 * Holds files back, as a slow connection does, until the returned function is called. That one waits
 * until our scripts have run, because a busy computer needs a moment for them.
 */
export async function holdBack(page: Page, address: string | RegExp) {
  let letGo = () => {};
  const held = new Promise<void>((resolve) => (letGo = resolve));
  await page.route(address, async (route) => {
    await held;
    await route.continue();
  });
  return async () => {
    letGo();
    await page.waitForLoadState('domcontentloaded');
  };
}

/**
 * Opens a page and waits for the letters and for every picture on the first screen. A quiet connection
 * says too little: a busy computer may not even have asked for the pictures yet.
 */
export async function openFully(page: Page, address: string) {
  await page.goto(address, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => {
    const near = [...document.images].filter((img) => {
      // The place for it, because a picture that is still on its way can be zero wide.
      const place = img.closest(':not(img, picture)')!;
      const { width, top, bottom } = place.getBoundingClientRect();
      return width > 0 && bottom > 0 && top < innerHeight;
    });
    const isReady = near.length > 0 && near.every((img) => img.complete);
    return isReady && document.fonts.status === 'loaded';
  });
}

export const line = (productId: string, optionId = 'bottle', quantity = 1): BasketLine => ({
  productId,
  optionId,
  quantity,
});

/** Saves a list the way another page or an earlier visit would. */
export const saveList = (page: Page, lines: BasketLine[]) =>
  page.evaluate(([key, value]) => localStorage.setItem(key, value), [
    STORAGE.basket,
    JSON.stringify(lines),
  ] as const);

/** Catches the finished message instead of opening WhatsApp, and the number it goes to. */
export async function catchMessage(page: Page) {
  await page.evaluate(() => {
    const open = (url?: string | URL) => {
      document.body.dataset.opened = String(url);
      return null;
    };
    window.open = open as typeof window.open;
  });
  return async () => {
    await expect(page.locator('body')).toHaveAttribute('data-opened', /./);
    const url = new URL((await page.locator('body').getAttribute('data-opened'))!);
    expect(url.hostname).toBe('wa.me');
    return { number: url.pathname.slice(1), text: url.searchParams.get('text')! };
  };
}

export async function catchOrder(page: Page) {
  const message = await catchMessage(page);
  return async () => (await message()).text;
}

/** A day that is this far away, on the clock of the shop. */
export const dayFromNow = (days: number) =>
  daysAfter(shopClock(new Date(), site.timeZone).date, days);

export const invitation: Invitation = {
  kind: 'wedding',
  names: 'FIXTURE One and Two',
  date: dayFromNow(30),
  place: 'FIXTURE Hall, Kumasi',
  programme: [
    { time: '10:00', what: 'FIXTURE Ceremony' },
    { time: '12:30', what: 'FIXTURE Food' },
  ],
  phone: '+233244000111',
};
/** The link to an invitation, without the address of the site. */
export function linkTo(changes: Partial<Invitation> = {}, folder = '') {
  const changed = { ...invitation, ...changes };
  return `${folder}${guestPath(changed.kind)}#${writeInvitation(changed)}`;
}
