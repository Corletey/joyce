import { PARTY } from '../constants';
import { crateCount, planParty } from '../lib/party';

/** The crates on the home page: more guests, more crates. */
const teaser = document.querySelector<HTMLElement>('[data-party-teaser]');

if (teaser) {
  const slider = teaser.querySelector('input')!;
  const button = teaser.querySelector<HTMLAnchorElement>('[data-party-link]')!;

  const show = () => {
    const plan = planParty({ ...PARTY.defaults, guests: Number(slider.value), withSpirits: false });
    teaser.querySelector('[data-guests]')!.textContent = String(plan.guests);
    for (const pile of teaser.querySelectorAll<HTMLElement>('[data-pile]')) {
      const kind = pile.dataset.pile as keyof typeof PARTY.crate;
      pile.querySelector('[data-count]')!.textContent = String(plan[kind]);
      const full = crateCount(kind, plan[kind]);
      for (const [index, crate] of pile.querySelectorAll<HTMLElement>('.crate').entries()) {
        crate.hidden = index >= full;
      }
    }
    // The page with the full calculation starts from the same number.
    button.search = String(new URLSearchParams({ guests: slider.value }));
  };
  slider.addEventListener('input', show);
  // A browser may put back an earlier position when the visitor returns to the page.
  show();
}
