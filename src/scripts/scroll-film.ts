import { FILM } from '../constants';
import { panelAt } from '../lib/film';
import { welcome } from './age-gate';
import { createCamera, filmsAllowed } from './film-player';

/** Resolves when everything that belongs to the page itself has arrived. */
const pageLoaded = new Promise<unknown>((done) => {
  if (document.readyState === 'complete') done(undefined);
  else addEventListener('load', done, { once: true });
});

/**
 * The films on the home page. The words scroll past as on any page, while the picture behind them stays
 * put. When the next words come up, the camera travels to the scene that belongs to them.
 */
function follow(film: HTMLElement) {
  const stage = film.querySelector<HTMLElement>('[data-stage]')!;
  const panels = [...film.querySelectorAll<HTMLElement>('[data-panel]')];
  const camera = createCamera(stage);
  let panel = 0;
  let frame = 0;

  const look = () => {
    frame = 0;
    const { top, height } = stage.getBoundingClientRect();
    const tops = panels.map((item) => item.getBoundingClientRect().top);
    panel = panelAt(tops, top + height * FILM.line, panel, height * FILM.slack);
    camera.go(panel);
  };
  addEventListener('scroll', () => (frame ||= requestAnimationFrame(look)), { passive: true });
  look();

  new IntersectionObserver(
    (entries, observer) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
      observer.disconnect();
      // Left alone, Safari would only ask for this large picture when it is almost on the screen.
      stage.querySelector('img')!.loading = 'eager';
      if (!filmsAllowed()) return;
      // A film never holds up the page, and somebody who is not let in never pays for one. Without
      // the film the still pictures go on fading into each other.
      Promise.all([welcome, pageLoaded])
        .then(camera.load)
        .catch(() => undefined);
    },
    { rootMargin: `${FILM.ahead * 100}% 0px` },
  ).observe(stage);
}

for (const film of document.querySelectorAll<HTMLElement>('[data-film]')) follow(film);
