import { FILM, STORAGE } from '../constants';
import { arrived } from './arrival';
import { filmsAllowed, loadFilm, startFilm } from './film-player';
import { readStored, writeStored } from './storage';

const KEY = STORAGE.adult;
const gate = document.querySelector<HTMLDialogElement>('#age-gate');

let open!: () => void;
/** Resolves when the visitor may come in: at once for somebody who has said yes before. */
export const welcome = new Promise<void>((done) => (open = done));

if (gate && readStored(KEY) !== 'yes') {
  const page = document.documentElement;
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

  /** Rolls the shutter up. Gives up if the film has not ended in time, so that nobody is locked out. */
  const rollUp = async () => {
    await startFilm(film);
    gate.classList.add('is-opening');
    await Promise.race([
      new Promise((done) => film.addEventListener('ended', done, { once: true })),
      new Promise((done) => setTimeout(done, FILM.shutter)),
    ]);
  };

  /** Lets the visitor in. */
  const enter = async () => {
    if (ready) await rollUp().catch(() => undefined);
    gate.classList.add('is-open');
    await Promise.allSettled(gate.getAnimations().map(({ finished }) => finished));
    page.style.overflow = '';
    gate.close();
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
