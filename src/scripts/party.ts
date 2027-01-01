import { FILL_LIST, MAX_QUANTITY } from '../constants';
import { pageText } from '../i18n/page-text';
import {
  costOf,
  inWords,
  linesFor,
  PARTY_KINDS,
  planParty,
  type PartyChoice,
  type PartyLine,
} from '../lib/party';
import { formatPrice } from '../lib/price';

const form = document.querySelector<HTMLFormElement>('[data-party]')!;
const find = <T extends HTMLElement>(name: string) => form.querySelector<T>(name)!;
const guests = find<HTMLInputElement>('[name=guests]');
const fill = find<HTMLButtonElement>('[data-fill]');

/** What the button puts on the list. */
let wanted: PartyLine[] = [];

// Links from the home page arrive with the number of guests. What somebody has typed by now stays.
const asked = new URLSearchParams(location.search).get('guests');
if (asked && guests.value === guests.defaultValue) guests.value = asked;

const cedis = (amount: number) => formatPrice(amount, pageText.formatLocale);

/** Stands the chosen bottle in its place, with how many the party needs and what they cost. */
function stock(place: HTMLElement, bottles: number): PartyLine[] {
  const part = (name: string) => place.querySelector<HTMLElement>(name)!;
  const { value } = place.querySelector('select')!;
  const lines = value ? linesFor(bottles, JSON.parse(value) as PartyChoice) : [];
  const standing = lines[0]?.productId ?? '';
  for (const picture of place.querySelectorAll<HTMLElement>('[data-picture]')) {
    picture.hidden = picture.dataset.picture !== standing;
  }
  part('[data-cost]').hidden = lines.length === 0;
  part('[data-cost] > *').textContent = cedis(costOf(lines));
  part('[data-lines]').textContent = inWords(lines);
  return lines;
}

function show() {
  const data = new FormData(form);
  const plan = planParty({
    guests: Number(data.get('guests')),
    drinkersPercent: Number(data.get('drinkers')),
    drinksEach: Number(data.get('each')),
    withSpirits: data.has('spirits'),
  });
  find('[data-percent]').textContent = `${data.get('drinkers')}%`;
  wanted = PARTY_KINDS.flatMap(({ id }) => {
    const [row, place] = [find(`[data-plan=${id}]`), find(`[data-kind=${id}]`)];
    row.hidden = place.hidden = id === 'spirits' && !data.has('spirits');
    row.firstElementChild!.textContent = String(plan[id]);
    row.lastElementChild!.textContent = pageText.party.lines[id](plan[id]);
    return stock(place, plan[id]);
  });
  find('[data-total]').textContent = cedis(costOf(wanted));
  // The list would quietly cut such numbers down, so the shop has to hear about this party.
  const isTooMany = wanted.some(({ quantity }) => quantity > MAX_QUANTITY);
  fill.hidden = isTooMany;
  find('[data-too-many]').hidden = !isTooMany;
  return plan;
}

form.addEventListener('input', show);
// Very large or empty numbers are brought back within limits. Show the number that was really used, or
// the answer would seem to belong to another party.
form.addEventListener('change', () => {
  guests.value = String(show().guests);
});
form.addEventListener('submit', (event) => event.preventDefault());
fill.addEventListener('click', () => {
  document.dispatchEvent(new CustomEvent(FILL_LIST, { detail: wanted }));
});
show();
