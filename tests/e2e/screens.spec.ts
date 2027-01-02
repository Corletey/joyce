import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { EVENT_KINDS, readInvitation } from '../../src/lib/invitation.ts';
import { enter, line, linkTo, saveList } from './helpers.ts';
import { ringContrast, wordContrast } from './pictures.ts';

async function expectAccessible(page: Page, where: string) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`),
    where,
  ).toEqual([]);
}

/** How many pixels of a page lie beside the screen. A scroll bar takes room away from the screen. */
const tooWide = () => {
  const { scrollWidth, clientWidth } = document.documentElement;
  return scrollWidth - clientWidth;
};

/** From this width on a screen belongs to a computer. */
const COMPUTER = 1000;

/** Phones and tablets draw the scroll bar over the page. Only on a computer it takes room away. */
async function setScreen(page: Page, width: number, height: number) {
  const browser = await page.context().newCDPSession(page);
  await browser.send('Emulation.setScrollbarsHidden', { hidden: width < COMPUTER });
  await page.setViewportSize({ width, height });
}

for (const path of [
  '/',
  '/shop/',
  '/shop/clothes/',
  '/prices/',
  '/products/johnnie-walker-red-label/',
  '/products/pink-balloon-kaftan/',
  '/blog/which-wine-is-sweet/',
  '/visit/',
  '/about/',
  '/how-to-order/',
  '/find-my-drink/',
  '/how-many-bottles/',
  '/invitation/',
  '/labels/',
  '/invited/',
  ...EVENT_KINDS.map((kind) => linkTo({ kind })),
  '/privacy/',
  '/offline/',
  '/error/',
  '/no-such-page/',
  '/fr/',
  '/fr/shop/',
  '/fr/prices/',
  '/fr/products/johnnie-walker-red-label/',
  '/fr/products/pink-balloon-kaftan/',
  '/fr/find-my-drink/',
  '/fr/how-many-bottles/',
  '/fr/invitation/',
  '/fr/labels/',
  linkTo({ kind: 'birthday' }, '/fr'),
]) {
  // What stands after the # sign changes with the day on which the tests run.
  const [folder, code] = path.split('#');
  const name = code ? `${folder} with an invitation (${readInvitation(code)?.kind})` : path;
  test(`${name} is accessible and fits the screen`, async ({ page }) => {
    await enter(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await expectAccessible(page, path);
    expect(await page.evaluate(tooWide)).toBe(0);
  });
}

for (const [language, folder] of [
  ['English', ''],
  ['French', '/fr'],
] as const) {
  test(`what appears on a page after a press is accessible in ${language}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${folder}/shop/`);
    await expect(page.locator('#age-gate')).toBeVisible();
    await expectAccessible(page, 'age question');

    await page.locator('[data-age-yes]').click();
    await saveList(page, [line('gordons-london-dry-gin')]);
    await page.reload();
    await page.locator('[data-basket-open]').click();
    await page.locator('[value=findRider]').check();
    await page.locator('[data-order] [value=whatsapp]').click();
    await expect(page.locator('.error:visible')).toHaveCount(2);
    await expectAccessible(page, 'order with mistakes');

    await page.goto(`${folder}/find-my-drink/`);
    await page.locator('[data-finder] [type=submit]').click();
    await expect(page.locator('[data-finder-result]')).toBeVisible();
    await expectAccessible(page, 'suggestions');

    await page.goto(`${folder}/invitation/`);
    await page.locator('[data-host] [value=send]').click();
    await expect(page.locator('.mistake:visible')).toHaveCount(3);
    await expectAccessible(page, 'invitation with mistakes');
  });
}

test('words painted on a picture are easy to read', async ({ page }) => {
  await enter(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [path, words] of [
    ['/', '.painted h1, .painted p, [data-party-teaser] :is(h2, p, label span)'],
    ['/shop/', '.head :is(h1, p)'],
    ['/fr/shop/wine/', '.head :is(h1, p)'],
    ['/prices/', '.head :is(h1, p):visible'],
    ['/blog/which-wine-is-sweet/', '.head :is(h1, p)'],
  ] as const) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const part of await page.locator(words).all()) {
      const text = (await part.textContent())!.trim().slice(0, 40);
      const { contrast, needed } = await wordContrast(page, part);
      expect.soft(contrast, `${path} "${text}"`).toBeGreaterThanOrEqual(needed);
    }
  }
});

test('words on an invitation are easy to read', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const kind of EVENT_KINDS) {
    await page.goto(linkTo({ kind, place: 'FIXTURE Hall, near the FIXTURE junction, Kumasi' }));
    await page.evaluate(() => document.fonts.ready);
    // The worn ink of a poster has as many holes in the letters as beside them.
    await page.addStyleTag({ content: '[data-event] .face { mask: none }' });
    const names = '.names:not(:has(i)), .names:has(i) span';
    const facts = '.above, .below, .when span, .when b, .starts, .place, .map';
    for (const part of await page.locator(`.face :is(${names}, ${facts})`).all()) {
      const text = (await part.textContent())!.trim().slice(0, 40);
      const { contrast, needed } = await wordContrast(page, part);
      expect.soft(contrast, `${kind} "${text}"`).toBeGreaterThanOrEqual(needed);
    }
  }
});

test('the keyboard position is always easy to see', async ({ page }) => {
  const reachable = 'main a, main button, main select, aside a, header a, footer a';
  await enter(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of [
    '/',
    '/shop/',
    '/prices/',
    '/visit/',
    '/find-my-drink/',
    '/how-many-bottles/',
    '/invitation/',
    '/labels/',
    ...EVENT_KINDS.map((kind) => linkTo({ kind })),
    '/fr/',
  ]) {
    await page.goto(path);
    // The ring only shows for keyboard users, so start with a key.
    await page.keyboard.press('Tab');
    const { problems, onPicture } = await page.evaluate((selector) => {
      const colour = (value: string) => (value.match(/[\d.]+/g) ?? []).map(Number);
      const light = (value: string) => {
        const [r = 0, g = 0, b = 0] = colour(value)
          .slice(0, 3)
          .map((part) => part / 255)
          .map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      // The picture behind the words of a film is not a background. It stands still beside them.
      const hasPicture = (item: Element) =>
        item.matches('[data-panel]') ||
        [undefined, '::before'].some((part) =>
          getComputedStyle(item, part).backgroundImage.includes('url('),
        );
      /** The ring is drawn just outside the item, so it shows against whatever is behind it. */
      const behind = (item: Element | null): string => {
        if (!item) return 'rgb(255, 255, 255)';
        if (hasPicture(item)) return 'picture';
        const { backgroundColor } = getComputedStyle(item);
        const [, , , alpha = 1] = colour(backgroundColor);
        return alpha > 0.5 ? backgroundColor : behind(item.parentElement);
      };
      // The page for guests has no header.
      const header = document.querySelector('header');
      const onPicture: number[] = [];
      const items = [...document.querySelectorAll<HTMLElement>(selector)];
      const problems = items.flatMap((item, index) => {
        if (item.offsetParent === null) return [];
        item.focus();
        // A switched-off button cannot be reached, so it needs no ring.
        if (document.activeElement !== item) return [];
        const { outlineColor, outlineStyle } = getComputedStyle(item);
        const ground = behind(item.parentElement);
        if (ground === 'picture') onPicture.push(index);
        const pair = [light(outlineColor), light(ground)].sort((a, b) => a - b);
        const contrast = ground === 'picture' ? 21 : (pair[1]! + 0.05) / (pair[0]! + 0.05);
        const name = `${item.tagName} "${item.textContent!.trim().slice(0, 30)}"`;
        const covered =
          header !== null &&
          !header.contains(item) &&
          getComputedStyle(header).position === 'sticky' &&
          item.getBoundingClientRect().bottom > header.getBoundingClientRect().top &&
          item.getBoundingClientRect().top < header.getBoundingClientRect().bottom;
        return [
          ...(outlineStyle === 'none' || contrast < 3
            ? [`${name}: ring ${contrast.toFixed(2)}`]
            : []),
          ...(covered ? [`${name}: under the header`] : []),
        ];
      });
      return { problems, onPicture };
    }, reachable);
    for (const index of onPicture) {
      const contrast = await ringContrast(page, page.locator(reachable).nth(index));
      if (contrast < 3) problems.push(`item ${index} on a picture: ring ${contrast.toFixed(2)}`);
    }
    expect(problems, path).toEqual([]);
  }
});

test('photos blend into the shelf without a white box', async ({ page }) => {
  await enter(page);
  for (const path of ['/', '/shop/whisky/', '/products/gordons-london-dry-gin/']) {
    await page.goto(path);
    // Blending stops at a parent that is moved, faded or layered, so none may come before the colour.
    const boxed = await page.locator('img.cutout').evaluateAll((images) =>
      images.flatMap((image) => {
        for (let box = image.parentElement!; box; box = box.parentElement!) {
          const style = getComputedStyle(box);
          const layered =
            style.position !== 'static' && style.zIndex !== 'auto' ? 'z-index' : undefined;
          const moved = (['transform', 'translate', 'scale', 'rotate', 'filter'] as const).find(
            (name) => style[name] !== 'none',
          );
          const cause = moved ?? layered ?? (style.opacity === '1' ? undefined : 'opacity');
          const animated = box.getAnimations().length > 0 ? 'animation' : undefined;
          const coloured = !/^rgba\(.*, 0\)$/.test(style.backgroundColor);
          if (coloured) return [];
          if (cause || animated)
            return [`${(image as HTMLImageElement).alt}: ${cause ?? animated}`];
        }
        return [];
      }),
    );
    expect(boxed, path).toEqual([]);
  }
});

test('the header never covers what the keyboard moves to', async ({ page }) => {
  await enter(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/shop/');
  const link = page.locator('[data-product] a').nth(12);
  const hidden = await link.evaluate(async (item) => {
    // Behind the header, where a browser thinks the link can already be seen.
    scrollBy(0, item.getBoundingClientRect().top - 10);
    item.focus();
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    const header = document.querySelector('header')!.getBoundingClientRect();
    return Math.max(0, header.bottom - item.getBoundingClientRect().top);
  });
  expect(hidden).toBe(0);
});

test.describe('screen sizes', () => {
  test.skip(({ isMobile }) => isMobile, 'Sizes are set here, so one browser is enough');
  // A small phone, a large phone, a phone on its side, a tablet and a small laptop.
  for (const [width, height] of [
    [320, 568],
    [430, 932],
    [740, 360],
    [820, 1180],
    [1024, 768],
  ] as const) {
    test(`every kind of page fits ${width} by ${height}`, async ({ page }) => {
      // It opens many pages. On a busy computer that takes longer than one test may last.
      test.slow();
      await enter(page);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await setScreen(page, width, height);
      for (const path of [
        '/',
        '/shop/',
        '/shop/wine/',
        '/products/lifebuoy-soap/',
        '/products/kente-cloth-patterned/',
        '/products/pink-balloon-kaftan/',
        '/find-my-drink/',
        '/how-many-bottles/',
        '/invitation/',
        '/labels/',
        linkTo({ names: 'FIXTURE Serwaa Boatemaa Prempeh, aged 84' }),
        '/visit/',
        '/about/',
        '/how-to-order/',
        '/blog/johnnie-walker-red-label-vs-black-label/',
        '/privacy/',
        '/error/',
        '/no-such-page/',
      ].flatMap((path) => [path, `/fr${path}`])) {
        await page.goto(path);
        const wide = await page.evaluate(tooWide);
        const problems = await page.evaluate(() => {
          // Main controls must be big enough for a finger (WCAG 2.2 asks for 24 pixels).
          const small = [...document.querySelectorAll('button, .button, main input, select')]
            .filter((item) => {
              const { width, height } = item.getBoundingClientRect();
              return width > 0 && (width < 24 || height < 24) && !item.matches('[type=radio]');
            })
            .map((item) => item.outerHTML.slice(0, 80));
          // The edge of the drawn map must not cut the name of the shop or of a street.
          const cut = [...document.querySelectorAll('[aria-labelledby=map-title] text')]
            .filter((name) => {
              const word = name.getBoundingClientRect();
              const map = name.closest('svg')!.getBoundingClientRect();
              return (
                word.left < map.left ||
                word.right > map.right ||
                word.top < map.top ||
                word.bottom > map.bottom
              );
            })
            .map((name) => name.textContent.trim());
          // The page for guests has no menu.
          const menu = document.querySelector('header nav ul');
          const menuHidden = menu ? Math.max(0, menu.scrollWidth - menu.clientWidth) : 0;
          return { small, cut, menuHidden };
        });
        expect({ wide, ...problems }, path).toEqual({
          wide: 0,
          small: [],
          cut: [],
          menuHidden: 0,
        });
      }
      await page.goto('/fr/');
      await page.getByRole('button', { name: /Ma liste/ }).click();
      await expect(page.getByRole('button', { name: 'Fermer' })).toBeInViewport();
    });
  }
});

test.describe('the opening of the home page', () => {
  test.skip(({ isMobile }) => isMobile, 'Sizes are set here, so one browser is enough');
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [390, 844],
    [820, 1180],
    [1280, 720],
    [1920, 1080],
  ] as const) {
    test(`fits the first screen at ${width} by ${height}`, async ({ page }) => {
      await enter(page);
      await setScreen(page, width, height);
      for (const path of ['/', '/fr/']) {
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        for (const part of ['h1', '.actions a:first-child', '.actions a:last-child']) {
          const box = (await page.locator(`[data-film] ${part}`).first().boundingBox())!;
          const header = (await page.locator('header').boundingBox())!;
          expect.soft(box.y, `${path} ${part}`).toBeGreaterThanOrEqual(header.y + header.height);
          expect.soft(box.y + box.height, `${path} ${part}`).toBeLessThanOrEqual(height);
        }
      }
    });
  }
});
