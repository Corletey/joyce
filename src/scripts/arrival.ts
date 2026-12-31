import { ARRIVAL, STORAGE } from '../constants';
import { readStored } from './storage';

const page = document.documentElement;
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/**
 * Takes the arrival picture away as soon as the letters and the first picture are there. The bottle
 * always gets the time to fill up, and nobody waits longer than ARRIVAL.most.
 */
async function arrive() {
  const isKnown = readStored(STORAGE.adult) === 'yes';
  const picture = document.querySelector<HTMLImageElement>(
    isKnown ? 'main img[fetchpriority="high"]' : '#age-gate img',
  );
  if (picture) picture.loading = 'eager';
  const drawn = performance.getEntriesByType('paint')[0]?.startTime ?? performance.now();
  await Promise.race([
    Promise.all([
      wait(drawn + ARRIVAL.least - performance.now()),
      document.fonts.ready,
      picture?.decode().catch(() => undefined),
    ]),
    wait(ARRIVAL.most),
  ]);
  // The question about age fades in over the picture. Without a question the picture itself fades.
  if (isKnown) page.classList.add('has-arrived');
  void wait(ARRIVAL.fade).then(() => page.classList.remove('is-arriving', 'has-arrived'));
}

/** Resolves when the page can be shown: at once, or when the arrival picture has done its work. */
export const arrived = page.classList.contains('is-arriving') ? arrive() : Promise.resolve();
