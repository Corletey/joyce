import type { EventKind } from '../lib/invitation';
import { coupleIn, posterLines, type Shape } from '../lib/lettering';

/** Two names get a line each, with a sign for "and" between them. */
const COUPLES: EventKind[] = ['wedding', 'engagement'];
/** On these, every line is as wide as the card. The numbers belong to the typefaces Shrikhand and Anton. */
const POSTERS: Partial<Record<EventKind, Shape>> = {
  birthday: { letter: 1.75, highest: 0.31 },
  party: { letter: 2.45, highest: 0.85 },
};
/** Letters get smaller in steps of this, as part of their usual size. */
const STEP = 0.05;
/** Names stay large even if the card becomes higher than the screen. They must never leave the card. */
const SMALLEST = { onScreen: 0.6, onCard: 0.3 };

const make = (name: 'span' | 'i', text: string) => {
  const element = document.createElement(name);
  // As text, never as HTML: somebody else typed it.
  element.textContent = text;
  return element;
};

/** Breaks the names into lines and makes them as large as the card allows. */
function setLetters(card: HTMLElement) {
  const part = (name: string) => card.querySelector<HTMLElement>(name)!;
  const [names, art, head] = [part('.names'), part('.art'), part('.head')];
  const text = names.textContent;
  const kind = card.dataset.event as EventKind;
  const screen = parseFloat(getComputedStyle(art).minHeight);
  const couple = COUPLES.includes(kind) ? coupleIn(text) : null;
  const poster = POSTERS[kind];

  names.style.setProperty('--fit', '1');
  if (couple) {
    const [first, and, second] = couple;
    names.replaceChildren(make('span', first), ' ', make('i', and), ' ', make('span', second));
  } else if (poster) {
    // Without the names, and without filling the screen, the card is as high as all the rest.
    names.replaceChildren();
    art.style.minHeight = '0';
    const room = (screen - art.offsetHeight) / names.offsetWidth;
    art.style.minHeight = '';
    const lines = posterLines(text, room, poster).map((line) => make('span', line));
    names.replaceChildren(...lines.flatMap((line, index) => (index ? [' ', line] : [line])));
    for (const line of lines) {
      line.style.setProperty('--wide', '1');
      line.style.setProperty('--wide', String(names.clientWidth / line.offsetWidth));
    }
  } else {
    names.textContent = text;
  }

  // A word that is too long would be cut in two, and nobody could see that it was too long.
  names.style.overflowWrap = 'normal';
  const leavesCard = () =>
    names.scrollWidth > names.clientWidth + 1 || head.scrollHeight > head.clientHeight + 1;
  // In the sun of an outdooring the names have a box of their own. Smaller letters would not make that card
  // any lower.
  const isBoxed = getComputedStyle(head).display !== 'contents';
  const leavesScreen = () => !isBoxed && art.offsetHeight > screen + 1;
  let fit = 1;
  while ((fit > SMALLEST.onScreen && leavesScreen()) || (fit > SMALLEST.onCard && leavesCard())) {
    fit -= STEP;
    names.style.setProperty('--fit', fit.toFixed(2));
  }
  names.style.overflowWrap = '';
}

/** Keeps the letters right: now, when a typeface has arrived, and when the screen is turned. */
export function keepLetters(card: HTMLElement): () => void {
  const set = () => setLetters(card);
  let width = 0;
  new ResizeObserver(() => {
    if (card.offsetWidth === width) return;
    width = card.offsetWidth;
    set();
  }).observe(card);
  document.fonts.addEventListener('loadingdone', set);
  return set;
}
