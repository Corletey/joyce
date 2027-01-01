import { pageText as t } from '../i18n/page-text';
import { quantityOf, type BasketLine } from '../lib/basket';

/**
 * While goods are on the list, a counter stands in the place of their button "Add to list", on every page
 * and on every later visit. src/scripts/basket-panel.ts listens to both.
 */
const template = document.querySelector<HTMLTemplateElement>('#counter')!;

/** What a button "Add to list" puts on the list. */
export const goodsOf = ({ dataset }: HTMLElement) => ({
  productId: dataset.add!,
  optionId: dataset.option!,
});

/** Most goods never get on the list, so a counter is made the first time that it is needed. */
function counterBeside(add: HTMLElement): HTMLElement {
  const beside = add.nextElementSibling as HTMLElement | null;
  if (beside?.matches('[data-counter]')) return beside;
  const name = add.dataset.name!;
  const counter = template.content.firstElementChild!.cloneNode(true) as HTMLElement;
  counter.setAttribute('aria-label', name);
  counter.firstElementChild!.setAttribute('aria-label', t.basket.removeOne(name));
  counter.lastElementChild!.setAttribute('aria-label', t.basket.addOne(name));
  add.after(counter);
  return counter;
}

export function showCounters(lines: readonly BasketLine[]) {
  for (const add of document.querySelectorAll<HTMLElement>('[data-add]')) {
    const quantity = quantityOf(lines, goodsOf(add));
    // Nothing to do, and no counter to make, for what is not on the list.
    if (quantity === 0 && !add.hidden) continue;
    const counter = counterBeside(add);
    counter.querySelector('[data-counter-quantity]')!.textContent = String(quantity);
    counter.hidden = quantity === 0;
    add.hidden = quantity > 0;
  }
  // Cards of goods in several sizes have no button. Their line says how many are on the list.
  for (const note of document.querySelectorAll<HTMLElement>('[data-choices]')) {
    const count = lines
      .filter(({ productId }) => productId === note.dataset.choices)
      .reduce((sum, { quantity }) => sum + quantity, 0);
    note.dataset.text ??= note.textContent!;
    note.textContent = count > 0 ? t.product.onList(count) : note.dataset.text;
    note.toggleAttribute('data-on-list', count > 0);
  }
}
