import { FILL_LIST, MAX_QUANTITY } from '../constants';
import { pageText } from '../i18n/page-text';
import type { Plan, PlannedGoods } from '../lib/basket';
import { costOf, inWords, linesFor, type PartyChoice, type PartyLine } from '../lib/party';
import { formatPrice } from '../lib/price';

const cedis = (amount: number) => formatPrice(amount, pageText.formatLocale);

/** Stands the chosen goods in their place, with how many the event needs and what they cost. */
function stock(place: HTMLElement, count: number): PartyLine[] {
  const part = (name: string) => place.querySelector<HTMLElement>(name)!;
  const { value } = place.querySelector('select')!;
  const lines = value ? linesFor(count, JSON.parse(value) as PartyChoice) : [];
  const standing = lines[0]?.productId ?? '';
  for (const picture of place.querySelectorAll<HTMLElement>('[data-picture]')) {
    picture.hidden = picture.dataset.picture !== standing;
  }
  part('[data-cost]').hidden = lines.length === 0;
  part('[data-cost] > *').textContent = cedis(costOf(lines));
  part('[data-lines]').textContent = inWords(lines);
  return lines;
}

/**
 * Connects the shelf in PlanShelf.astro. Call the returned function whenever an answer changes, with the
 * number of things in every place. A place without a number is not part of the plan and disappears. The
 * function tells which places hold something.
 */
export function connectShelf(plan: Plan) {
  const shelf = document.querySelector<HTMLElement>('[data-plan-shelf]')!;
  const find = (name: string) => shelf.querySelector<HTMLElement>(name)!;
  /** What the button puts on the list. */
  let wanted: PartyLine[] = [];
  find('[data-fill]').addEventListener('click', () => {
    const detail: PlannedGoods = { plan, lines: wanted };
    document.dispatchEvent(new CustomEvent(FILL_LIST, { detail }));
  });

  return (counts: Partial<Record<string, number>>): string[] => {
    const filled: string[] = [];
    wanted = [...shelf.querySelectorAll<HTMLElement>('[data-kind]')].flatMap((place) => {
      const kind = place.dataset.kind!;
      const count = counts[kind];
      place.hidden = count === undefined;
      const lines = stock(place, count ?? 0);
      if (lines.length > 0) filled.push(kind);
      return lines;
    });
    find('[data-total]').textContent = cedis(costOf(wanted));
    // The list would quietly cut such numbers down, so the shop has to hear about this event.
    const isTooMany = wanted.some(({ quantity }) => quantity > MAX_QUANTITY);
    find('[data-fill]').hidden = isTooMany;
    find('[data-too-many]').hidden = !isTooMany;
    return filled;
  };
}
