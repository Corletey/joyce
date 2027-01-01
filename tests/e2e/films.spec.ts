import { expect, test, type Locator, type Page, type Request } from '@playwright/test';
import { FILM } from '../../src/constants/index.ts';
import { enter } from './helpers.ts';

/** The films made in studio/: the shutter that opens the shop, and the two on the home page. */
const FILMS = '**/*.mp4';

/** Writes down the name of every film that the page asks for, such as "walk-in-back", or that it cancels. */
function filmsAskedFor(page: Page) {
  const asked: string[] = [];
  const cancelled: string[] = [];
  const write = (list: string[]) => (request: Request) => {
    if (!request.url().endsWith('.mp4')) return;
    const [, name] = /([a-z-]+)-(?:wide|tall)\.[^/]+$/.exec(request.url()) ?? [];
    list.push(name ?? request.url());
  };
  page.on('request', write(asked));
  page.on('requestfailed', write(cancelled));
  return { asked, cancelled };
}

test.describe('the shutter', () => {
  test('rolls up when the visitor is 18 or older', async ({ page }) => {
    const gate = page.locator('#age-gate');
    // Nothing on the page tells when the film is ready, so allow another try.
    await expect(async () => {
      await page.goto('/privacy/', { waitUntil: 'networkidle' });
      await page.evaluate(() => localStorage.clear());
      await page.reload({ waitUntil: 'networkidle' });
      await page.locator('[data-age-yes]').click();
      await expect(gate).toHaveClass(/is-opening/, { timeout: 1000 });
    }).toPass();
    await expect(gate).toBeHidden();
    // The page behind it can be scrolled again.
    await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
  });

  for (const film of ['with', 'without']) {
    test(`ends where the first picture of the home page is, ${film} the film`, async ({ page }) => {
      if (film === 'without') await page.route(FILMS, (route) => route.abort());
      await page.goto('/', { waitUntil: 'networkidle' });
      if (film === 'with') {
        const video = page.locator('#age-gate video');
        await expectLoaded(video);
        // As on a slow phone, where the film is over before the picture has reached its place.
        await video.evaluate((v: HTMLVideoElement) => (v.currentTime = v.duration - 0.1));
      }
      await expect(page.locator('[data-age-yes]')).toBeVisible();
      // The place of both pictures at the moment in which the gate starts to fade.
      const [gate, home] = await page.evaluate(
        () =>
          new Promise<string[]>((done) => {
            const dialog = document.querySelector('#age-gate')!;
            const placeOf = (img: Element) => {
              const { x, y, width, height } = img.getBoundingClientRect();
              const size = [x, y, width, height].map(Math.round).join(' ');
              return `${size}, ${getComputedStyle(img).objectPosition}`;
            };
            new MutationObserver((_, observer) => {
              if (!dialog.matches('.is-open')) return;
              observer.disconnect();
              done(
                ['#age-gate img', '[data-stage] img'].map((s) =>
                  placeOf(document.querySelector(s)!),
                ),
              );
            }).observe(dialog, { attributeFilter: ['class'] });
            document.querySelector<HTMLElement>('[data-age-yes]')!.click();
          }),
      );
      expect(gate).toBe(home);
    });
  }

  test('keeps the page where it is until the shop is open', async ({ page }) => {
    const place = () => page.evaluate(() => scrollY);
    await page.goto('/', { waitUntil: 'networkidle' });
    await expectLoaded(page.locator('#age-gate video'));
    await page.locator('[data-age-yes]').click();
    await expect(page.locator('#age-gate')).toHaveClass(/is-opening/);
    await page.mouse.wheel(0, 500);
    await expect(page.locator('#age-gate')).toBeHidden();
    expect(await place()).toBe(0);
    await page.mouse.wheel(0, 500);
    await expect.poll(place).toBeGreaterThan(0);
  });

  test('never makes a visitor wait', async ({ page }) => {
    await page.route(FILMS, () => {
      // No answer, as on a connection that has stopped.
    });
    await page.goto('/privacy/');
    await page.locator('[data-age-yes]').click();
    await expect(page.locator('#age-gate')).toBeHidden();
  });
});

const stills = (film: Locator) => film.locator('[data-still]');
const moving = (film: Locator) => film.locator('video.is-on');

/** Scrolls until the words of one panel are in the middle of the screen. */
const read = (film: Locator, panel: number) =>
  film
    .locator('[data-panel]')
    .nth(panel)
    .evaluate((item) => item.scrollIntoView({ block: 'center', behavior: 'instant' }));

/** The camera stands still, on a picture that has really been loaded. */
async function expectAtRest(film: Locator, stop: number) {
  const still = stills(film).nth(stop);
  // A journey past all scenes takes a few seconds, and a busy computer plays films slowly.
  await expect(still).toHaveClass(/is-on/, { timeout: 15_000 });
  await expect(film.locator('[data-still].is-on')).toHaveCount(1);
  await expect(moving(film)).toHaveCount(0);
  await expect(still).toHaveCSS('opacity', '1');
  const width = await still.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth);
  expect(width).toBeGreaterThan(0);
}

/** Goes to the next picture of every scene and back. Each time the camera must come to rest. */
async function visitScenes(page: Page) {
  for (const film of await page.locator('[data-film]').all()) {
    for (const stop of [0, 1, 0]) {
      await read(film, stop);
      await expectAtRest(film, stop);
    }
  }
}

const expectLoaded = (video: Locator) =>
  expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState)).not.toBe(0);

test('the camera travels from stop to stop and back, and always ends on a sharp picture', async ({
  page,
}) => {
  await enter(page);
  await page.goto('/');
  for (const film of await page.locator('[data-film]').all()) {
    const [ahead, back] = [film.locator('video').first(), film.locator('video').last()];
    const last = (await stills(film).count()) - 1;
    await read(film, 0);
    await expectAtRest(film, 0);
    await expectLoaded(ahead);

    await read(film, 1);
    await expect(ahead).toHaveClass(/is-on/);
    await expectAtRest(film, 1);
    // Several scenes at once, as when somebody scrolls quickly.
    await read(film, last);
    await expectAtRest(film, last);

    await expectLoaded(back);
    await read(film, 0);
    await expect(back).toHaveClass(/is-on/);
    await expectAtRest(film, 0);
  }
});

/**
 * How much the colours of a film may differ from the still picture that takes its place, out of 255. The
 * same picture scores about 5. Black edges or another camera position score far more.
 */
const ALIKE = 8;

test('at each stop a film shows the same picture as the still one', async ({ page }) => {
  await enter(page);
  await page.goto('/');
  const different = await page.evaluate(async (limit) => {
    const shape = matchMedia('(max-aspect-ratio: 1/1)').matches ? 'tall' : 'wide';
    const happens = (target: EventTarget, name: string) =>
      new Promise((done) => target.addEventListener(name, done, { once: true }));
    /** A picture reduced to a few dots, so that grain and small details do not count. */
    const dots = async (source: ImageBitmapSource) => {
      const size = 32;
      const small = await createImageBitmap(source, {
        resizeWidth: size,
        resizeHeight: size,
        resizeQuality: 'high',
      });
      const context = new OffscreenCanvas(size, size).getContext('2d')!;
      context.drawImage(small, 0, 0);
      return context.getImageData(0, 0, size, size).data;
    };
    /** On a busy computer a film says that it is ready a moment before its picture can be read. */
    const frame = async (film: HTMLVideoElement) => {
      const patience = performance.now() + 5000;
      for (;;) {
        try {
          return await dots(film);
        } catch (error) {
          if (performance.now() > patience) throw error;
          await new Promise(requestAnimationFrame);
        }
      }
    };
    const stillAt = async (place: Element) => {
      const img = place.querySelector('img')!;
      img.loading = 'eager';
      await img.decode();
      return dots(img);
    };
    const found: string[] = [];
    const compare = async (
      address: string,
      places: Element[],
      when: (stop: number, duration: number) => number,
    ) => {
      const film = Object.assign(document.createElement('video'), { muted: true, src: address });
      await happens(film, 'loadeddata');
      for (const [stop, place] of places.entries()) {
        film.currentTime = when(stop, film.duration);
        await happens(film, 'seeked');
        const [a, b] = [await frame(film), await stillAt(place)];
        // One value in four says how solid a dot is, and that is always the same.
        const sum = a.reduce((total, value, index) => total + Math.abs(value - b[index]!), 0);
        const difference = sum / (a.length * 0.75);
        if (difference > limit)
          found.push(`${address.split('/').pop()}, stop ${stop + 1}: ${difference.toFixed(1)}`);
      }
    };

    const films = [...document.querySelectorAll('[data-film]')];
    for (const film of films) {
      const places = [...film.querySelectorAll('[data-still]')];
      const stops: number[] = JSON.parse(
        film.querySelector<HTMLElement>('[data-stage]')!.dataset.stops!,
      );
      const [ahead, back] = [...film.querySelectorAll('video')].map(
        (video) => video.dataset[shape]!,
      );
      await compare(ahead!, places, (stop) => stops[stop]!);
      await compare(back!, places, (stop, duration) => duration - stops[stop]!);
    }
    // The shutter starts on the closed shop and ends on the first picture of the home page.
    const gate = document.querySelector('#age-gate')!;
    await compare(
      gate.querySelector('video')!.dataset[shape]!,
      [gate, films[0]!.querySelector('[data-still]')!],
      (stop, duration) => stop * duration,
    );
    return found;
  }, ALIKE);
  expect(different).toEqual([]);
});

test('nothing of the last scene shows through when a film leaves', async ({ page }) => {
  await enter(page);
  await page.goto('/');
  for (const film of await page.locator('[data-film]').all()) {
    await read(film, 0);
    await expectAtRest(film, 0);
    await expectLoaded(film.locator('video').first());
    // How solid the first two still pictures are at the very moment the film is taken away.
    const solid = await film.evaluate(
      (section) =>
        new Promise<string[]>((done) => {
          const stage = section.querySelector('[data-stage]')!;
          let filming = false;
          new MutationObserver((_, observer) => {
            if (stage.matches('.is-filming')) filming = true;
            else if (filming) {
              observer.disconnect();
              const stills = [...stage.querySelectorAll('[data-still]')].slice(0, 2);
              done(stills.map((still) => getComputedStyle(still).opacity));
            }
          }).observe(stage, { attributeFilter: ['class'] });
          section
            .querySelectorAll('[data-panel]')[1]!
            .scrollIntoView({ block: 'center', behavior: 'instant' });
        }),
    );
    expect(solid).toEqual(['0', '1']);
  }
});

test('the first picture of a scene is asked for while the scene is still on its way', async ({
  page,
}) => {
  await enter(page);
  await page.goto('/');
  const picture = page.locator('[data-film]').nth(1).locator('img').first();
  await expect(picture).toHaveAttribute('loading', 'lazy');
  await page.evaluate((ahead) => {
    const scene = document.querySelectorAll('[data-film]')[1]!;
    const below = scene.getBoundingClientRect().top - innerHeight;
    scrollBy({ top: below - innerHeight * (ahead - 0.1), behavior: 'instant' });
  }, FILM.ahead);
  await expect(picture).toHaveAttribute('loading', 'eager');
});

test('no film is downloaded before it is needed', async ({ page }) => {
  const { asked } = filmsAskedFor(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('#age-gate')).toBeVisible();
  await expect.poll(() => asked).toEqual(['shutter']);

  // The question is answered, so the visitor will see the shop.
  await page.locator('[data-age-yes]').click();
  await expect(page.locator('#age-gate')).toBeHidden();
  await expect.poll(() => asked).toEqual(['shutter', 'walk-in']);

  // The way back is only needed once the camera has left the street.
  await read(page.locator('[data-film]').first(), 1);
  await expect.poll(() => asked).toContain('walk-in-back');
});

const connection = (page: Page, value: object) =>
  page.addInitScript((given) => {
    Object.defineProperty(navigator, 'connection', { value: given });
  }, value);

for (const [who, prepare] of [
  ['who prefer less motion', (page: Page) => page.emulateMedia({ reducedMotion: 'reduce' })],
  ['who save data', (page: Page) => connection(page, { saveData: true })],
  ['on a very slow connection', (page: Page) => connection(page, { effectiveType: '2g' })],
] as const) {
  test(`visitors ${who} get still pictures and download no film`, async ({ page }) => {
    const { asked } = filmsAskedFor(page);
    await prepare(page);
    await page.goto('/');
    await page.locator('[data-age-yes]').click();
    await expect(page.locator('#age-gate')).toBeHidden();
    await visitScenes(page);
    expect(asked).toEqual([]);
  });
}

test('a film that does not arrive leaves the still pictures', async ({ page }) => {
  await enter(page);
  await page.route(FILMS, (route) => route.abort());
  await page.goto('/');
  const film = page.locator('[data-film]').first();
  await read(film, 1);
  await expectAtRest(film, 1);
  await expect(page.locator('[data-trouble]')).toBeHidden();
});

test('a phone in low power mode downloads one film and no more', async ({ page }) => {
  const { asked, cancelled } = filmsAskedFor(page);
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('', 'NotAllowedError'));
  });
  await page.route(/(?:walk-in-back|counter).*\.mp4$/, () => {
    // Still on their way when the phone refuses the first one.
  });
  await enter(page);
  await page.goto('/');
  await expectLoaded(page.locator('[data-film] video').first());
  await visitScenes(page);
  await expect.poll(() => asked.filter((film) => !cancelled.includes(film))).toEqual(['walk-in']);
});

test.describe('a phone that says it can play a film and then does not', () => {
  test('still lets the visitor in, and asks for no other film', async ({ page }) => {
    const { asked } = filmsAskedFor(page);
    await page.addInitScript(() => {
      HTMLMediaElement.prototype.play = () => new Promise(() => undefined);
    });
    await page.goto('/');
    const gate = page.locator('#age-gate');
    await expectLoaded(gate.locator('video'));
    await page.locator('[data-age-yes]').click();
    await expect(gate).toBeHidden();
    await visitScenes(page);
    expect(asked).toEqual(['shutter', 'walk-in']);
  });

  test('goes on to the next scene when it stops a film half way', async ({ page }) => {
    await enter(page);
    await page.goto('/');
    const film = page.locator('[data-film]').first();
    await expectLoaded(film.locator('video').first());
    await read(film, 1);
    await moving(film).evaluate((video: HTMLVideoElement) => video.pause());
    await expectAtRest(film, 1);
  });

  test('gives a film that stutters a moment, also on a fast screen', async ({ page }) => {
    await page.addInitScript(() => {
      // About 250 pictures a second.
      window.requestAnimationFrame = (draw) => window.setTimeout(() => draw(performance.now()), 4);
    });
    await enter(page);
    await page.goto('/');
    const film = page.locator('[data-film]').first();
    await expectLoaded(film.locator('video').first());
    await read(film, 1);
    const isStillThere = await moving(film).evaluate(async (video: HTMLVideoElement) => {
      video.pause();
      await new Promise((done) => setTimeout(done, 700));
      const isOn = video.matches('.is-on');
      await video.play();
      return isOn;
    });
    expect(isStillThere).toBe(true);
    await expectAtRest(film, 1);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('every part of the film brings a picture of its own', async ({ page }) => {
    await page.goto('/');
    const pictures = await page
      .locator('[data-film] [data-panel]')
      .evaluateAll((panels) => panels.map((panel) => getComputedStyle(panel).backgroundImage));
    expect(pictures.length).toBeGreaterThan(2);
    expect(pictures.filter((picture) => !picture.includes('url('))).toEqual([]);
    // Neither the arrival picture nor the question about age may cover the page.
    await expect(page.locator('.arrival')).toBeHidden();
    await expect(page.locator('#age-gate')).toBeHidden();
  });
});
