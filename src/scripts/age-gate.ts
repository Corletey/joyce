import { FILM, STORAGE } from '../constants';
import { arrived } from './arrival';
import { filmsAllowed, giveUpFilms, loadFilm, startFilm } from './film-player';
import { readStored, writeStored } from './storage';

const KEY = STORAGE.adult;
const gate = document.querySelector<HTMLDialogElement>('#age-gate');

/** Resolves when an element has stopped moving and fading. */
const stopped = (element: Element) =>
  Promise.allSettled(element.getAnimations().map(({ finished }) => finished));

let open!: () => void;
/** Resolves when the visitor may come in: at once for somebody who has said yes before. */
export const welcome = new Promise<void>((done) => (open = done));

if (gate && readStored(KEY) !== 'yes') {
  const page = document.documentElement;
  const view = gate.querySelector<HTMLElement>('[data-age-view]')!;
  const film = gate.querySelector('video')!;
  let ready = false;
  let answered = false;

  void arrived.then(() => {
    gate.showModal();
    page.style.overflow = 'hidden';
    // While the visitor reads the question, the shutter gets ready to open. A yes never waits for it.
    if (filmsAllowed()) {
      loadFilm(film)
        .then(() => (ready = true))
        .catch(() => undefined);
    }
  });

  /**
   * The home page starts with a picture of the same shop, a little lower because of the header. Our
   * picture moves to exactly that place, or the visitor would see the shop twice while the gate fades.
   */
  const settle = () => {
    const stage = document.querySelector('[data-stage]');
    const place = stage?.getBoundingClientRect();
    if (!stage || !place || place.top < 0 || place.top > innerHeight / 2) return;
    view.style.top = `${place.top}px`;
    view.style.height = `${place.height}px`;
    view.style.setProperty('--keep', getComputedStyle(stage).getPropertyValue('--keep'));
  };

  /** Rolls the shutter up. Gives up if the film has not ended in time, so that nobody is locked out. */
  const rollUp = async () => {
    await startFilm(film);
    gate.classList.add('is-opening');
    settle();
    await Promise.race([
      new Promise((done) => film.addEventListener('ended', done, { once: true })),
      new Promise((done) => setTimeout(done, FILM.shutter)),
    ]);
    // On a slow phone the film can end before the picture has arrived at its place.
    await stopped(view);
  };

  /** Lets the visitor in. */
  const enter = async () => {
    // The page makes room for its scroll bar now. At the end the bar would push everything aside.
    page.style.scrollbarGutter = 'stable';
    if (ready) await rollUp().catch(giveUpFilms);
    settle();
    gate.classList.add('is-open');
    await stopped(gate);
    gate.close();
    page.style.overflow = '';
    page.style.scrollbarGutter = '';
    // The shutter opens once, so its film need not stay in memory.
    film.removeAttribute('src');
    film.load();
  };

  // Escape must not skip the question.
  gate.addEventListener('cancel', (event) => event.preventDefault());
  gate.addEventListener('close', () => {
    if (!answered) gate.showModal();
  });

  gate.querySelector('[data-age-yes]')?.addEventListener('click', () => {
    if (answered) return;
    answered = true;
    writeStored(KEY, 'yes');
    open();
    void enter();
  });

  gate.querySelector('[data-age-no]')?.addEventListener('click', () => {
    gate.querySelector<HTMLElement>('[data-age-question]')!.hidden = true;
    const refused = gate.querySelector<HTMLElement>('[data-age-refused]')!;
    refused.hidden = false;
    refused.focus();
  });
} else {
  open();
}
