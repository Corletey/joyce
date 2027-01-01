import { planParty } from '../lib/party';

const form = document.querySelector<HTMLFormElement>('[data-party]')!;
const guests = form.querySelector<HTMLInputElement>('[name=guests]')!;

// Links from the home page arrive with the number of guests. What somebody has typed by now stays.
const wanted = new URLSearchParams(location.search).get('guests');
if (wanted && guests.value === guests.defaultValue) guests.value = wanted;

function show() {
  const data = new FormData(form);
  const plan = planParty({
    guests: Number(data.get('guests')),
    drinkersPercent: Number(data.get('drinkers')),
    drinksEach: Number(data.get('each')),
    withSpirits: data.has('spirits'),
  });
  for (const output of form.querySelectorAll<HTMLElement>('[data-plan]')) {
    output.textContent = String(plan[output.dataset.plan as keyof typeof plan]);
  }
  form.querySelector<HTMLElement>('[data-percent]')!.textContent = `${data.get('drinkers')}%`;
  form.querySelector<HTMLElement>('[data-spirits-line]')!.hidden = !data.has('spirits');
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
