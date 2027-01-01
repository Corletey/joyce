import { pageText } from '../i18n/page-text';
import { BUDGETS, findDrinks, type Candidate } from '../lib/drink-finder';

const form = document.querySelector<HTMLFormElement>('[data-finder]')!;
const result = document.querySelector<HTMLElement>('[data-finder-result]')!;
const message = document.querySelector<HTMLElement>('[data-finder-message]')!;
const sign = result.querySelector('[data-shelf-sign]')!;
const cards = [...result.querySelectorAll<HTMLElement>('[data-product]')];
const candidates: Candidate[] = cards.map(({ dataset }) => ({
  id: dataset.product!,
  category: dataset.category!,
  tastes: (dataset.tastes ?? '').split(' ') as Candidate['tastes'],
  price: dataset.price ? Number(dataset.price) : null,
}));

// Links such as /find-my-drink/?for=gift arrive with the first answer chosen. What somebody has chosen
// by now stays.
const wanted = new URLSearchParams(location.search).get('for');
const occasions = [...form.querySelectorAll<HTMLInputElement>('[name=occasion]')];
const isUntouched = occasions.every(({ checked, defaultChecked }) => checked === defaultChecked);
const first = occasions.find(({ value }) => value === wanted);
if (first && isUntouched) first.checked = true;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = new FormData(form);
  const budget = BUDGETS.find(({ id }) => id === answers.get('budget'));
  const { picks, overBudget } = findDrinks(candidates, {
    occasion: String(answers.get('occasion')),
    taste: String(answers.get('taste')),
    max: budget?.max ?? null,
  });
  for (const card of cards) card.hidden = !picks.includes(card.dataset.product!);
  // Put the cards in the order they were ranked, for eyes and screen readers alike.
  for (const id of picks) sign.before(cards.find((card) => card.dataset.product === id)!);
  message.textContent =
    picks.length === 0
      ? pageText.finder.none
      : overBudget
        ? pageText.finder.overBudget
        : pageText.finder.found;
  result.hidden = false;
  result.focus();
  result.scrollIntoView({ block: 'start' });
});
