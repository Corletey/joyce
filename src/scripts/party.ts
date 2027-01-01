import { pageText } from '../i18n/page-text';
import { PARTY_KINDS, planParty } from '../lib/party';
import { connectShelf } from './plan-shelf';

/** The party calculator. The shelf below the questions follows every answer. */
const form = document.querySelector<HTMLFormElement>('[data-party]')!;
const find = <T extends HTMLElement>(name: string) => form.querySelector<T>(name)!;
const guests = find<HTMLInputElement>('[name=guests]');
const fillShelf = connectShelf('party');

// Links from the home page arrive with the number of guests. What somebody has typed by now stays.
const asked = new URLSearchParams(location.search).get('guests');
if (asked && guests.value === guests.defaultValue) guests.value = asked;

function show() {
  const data = new FormData(form);
  const withSpirits = data.has('spirits');
  const plan = planParty({
    guests: Number(data.get('guests')),
    drinkersPercent: Number(data.get('drinkers')),
    drinksEach: Number(data.get('each')),
    withSpirits,
  });
  find('[data-percent]').textContent = `${data.get('drinkers')}%`;
  for (const { id } of PARTY_KINDS) {
    const row = find(`[data-plan=${id}]`);
    row.hidden = id === 'spirits' && !withSpirits;
    row.firstElementChild!.textContent = String(plan[id]);
    row.lastElementChild!.textContent = pageText.party.lines[id](plan[id]);
  }
  const { wine, spirits, soft, water } = plan;
  fillShelf({ wine, soft, water, ...(withSpirits && { spirits }) });
  return plan;
}

form.addEventListener('input', show);
// Very large or empty numbers are brought back within limits. Show the number that was really used, or
// the answer would seem to belong to another party.
form.addEventListener('change', () => {
  guests.value = String(show().guests);
});
form.addEventListener('submit', (event) => event.preventDefault());
show();
