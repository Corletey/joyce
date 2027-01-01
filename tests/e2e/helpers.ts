import { expect, type Page } from '@playwright/test';
import { STORAGE } from '../../src/constants/index.ts';
import type { BasketLine } from '../../src/lib/basket.ts';

/**
 * Answers the age question and skips the picture at the start of a visit, so a test can start at the
 * page it is about.
 */
export const enter = (page: Page) =>
  page.addInitScript(({ adult, visit }) => {
    localStorage.setItem(adult, 'yes');
    localStorage.setItem(visit, String(Date.now()));
  }, STORAGE);

/** Holds files back, as a slow connection does, until the returned function is called. */
export async function holdBack(page: Page, address: string | RegExp): Promise<() => void> {
  let letGo = () => {};
  const held = new Promise<void>((resolve) => (letGo = resolve));
  await page.route(address, async (route) => {
    await held;
    await route.continue();
  });
  return letGo;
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

/** Catches the finished message instead of opening WhatsApp. */
export async function catchOrder(page: Page) {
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
    return url.searchParams.get('text')!;
  };
}
