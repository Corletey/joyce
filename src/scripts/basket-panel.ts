import { DOUBLE_PRESS_MS, FILL_LIST, site, STORAGE } from '../constants';
import { localPath } from '../i18n/languages';
import { pageLanguage, pageText as t } from '../i18n/page-text';
import {
  basketTotal,
  fillBasket,
  isSame,
  parseBasket,
  quantityOf,
  resolveBasket,
  setQuantity,
  type BasketLine,
  type CatalogueItem,
  type PlannedGoods,
  type ResolvedLine,
} from '../lib/basket';
import { dayName, pickupDays, type PickupDay } from '../lib/pickup';
import { formatPrice } from '../lib/price';
import { orderMessage, smsUrl, whatsappUrl, type Handover } from '../lib/whatsapp';
import { goodsOf, showCounters } from './counters';
import { readStored, writeStored } from './storage';

/** Connects the basket rules in src/lib/basket.ts to the page. */
const KEY = STORAGE.basket;
const find = <T extends HTMLElement>(name: string) => document.querySelector<T>(name)!;

const panel = find<HTMLDialogElement>('#basket');
const list = find('[data-basket-lines]');
const template = find<HTMLTemplateElement>('#basket-line');
const status = find('[data-basket-status]');
/** Read aloud while the list is open, for people who cannot see what changed. */
const change = find('[data-basket-change]');
const gone = find('[data-basket-gone]');
const order = find<HTMLFormElement>('[data-order]');
// The list is on every page, and some of them have a form of their own that asks for a day.
const daySelect = order.querySelector<HTMLSelectElement>('[name=date]')!;
const hourSelect = order.querySelector<HTMLSelectElement>('[name=hour]')!;

let lines: BasketLine[] = parseBasket(readStored(KEY));
/** What the panel last showed, so the message always matches what the visitor saw. */
let shownLines: ResolvedLine[] = [];
let catalogue: Promise<CatalogueItem[]> | undefined;
/** Worked out when the list opens, because the page itself may have been built days ago. */
let days: PickupDay[] = [];
/** When a line last left the list, on the clock of the events. */
let lineGoneAt = -Infinity;

const cedis = (amount: number) => formatPrice(amount, t.formatLocale);

/** Names and prices are fetched once, the first time they are needed. */
function loadCatalogue(): Promise<CatalogueItem[]> {
  catalogue ??= fetch(localPath(pageLanguage, '/catalogue.json')).then((response) => {
    if (!response.ok) throw new Error(`Catalogue request failed: ${response.status}`);
    return response.json();
  });
  // Allow another try after a dropped connection.
  catalogue.catch(() => (catalogue = undefined));
  return catalogue;
}

function showCount() {
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  find('[data-basket-count]').textContent = String(count);
  showCounters(lines);
}

function update(next: BasketLine[]) {
  lines = next;
  writeStored(KEY, JSON.stringify(lines));
  showCount();
}

/** Shows one sentence above the list, or hides it. An empty list also gets an empty shelf. */
function say(text: string | null) {
  const message = find('[data-basket-empty]');
  message.textContent = text;
  message.hidden = text === null;
  find('[data-basket-start]').hidden = text !== t.basket.empty;
}

async function render() {
  showCount();
  // A slow connection must not look like an empty list.
  if (lines.length > 0 && shownLines.length === 0) say(t.basket.loading);
  let items: CatalogueItem[];
  try {
    items = await loadCatalogue();
  } catch {
    say(t.basket.failed);
    return;
  }

  shownLines = resolveBasket(lines, items);
  // Forget what is no longer sold, or the number on the button would never match the list.
  if (shownLines.length < lines.length) {
    update(lines.filter((line) => shownLines.some((kept) => isSame(kept, line))));
    gone.hidden = false;
    change.textContent = t.basket.gone;
  }
  list.replaceChildren(...shownLines.map(drawLine));

  const { total, hasUnknownPrices } = basketTotal(shownLines);
  say(shownLines.length > 0 ? null : t.basket.empty);
  find('[data-basket-summary]').hidden = shownLines.length === 0;
  find('[data-basket-note]').hidden = !hasUnknownPrices;
  find('[data-basket-total]').textContent = cedis(total) + (hasUnknownPrices ? ' +' : '');
}

function drawLine(line: ResolvedLine): DocumentFragment {
  const row = template.content.cloneNode(true) as DocumentFragment;
  const part = (name: string) => row.querySelector<HTMLElement>(`[data-line-${name}]`)!;
  const name = line.optionLabel ? `${line.name}, ${line.optionLabel}` : line.name;
  part('name').textContent = name;
  part('price').textContent = line.price === null ? t.price.ask : cedis(line.price * line.quantity);
  part('quantity').textContent = String(line.quantity);
  for (const [action, quantity, label] of [
    ['less', line.quantity - 1, t.basket.removeOne(name)],
    ['more', line.quantity + 1, t.basket.addOne(name)],
    ['remove', 0, t.basket.removeAll(name)],
  ] as const) {
    const button = part(action);
    button.setAttribute('aria-label', label);
    button.addEventListener('click', async ({ timeStamp }) => {
      // When a line goes, the next one moves up under the finger. A double press must not touch that one.
      if (timeStamp - lineGoneAt < DOUBLE_PRESS_MS) return;
      if (quantity === 0) lineGoneAt = timeStamp;
      const place = [...list.children].indexOf(button.closest('li')!);
      update(setQuantity(lines, line.productId, line.optionId, quantity));
      await render();
      // Redrawing removes the pressed button, so put keyboard focus back in the same place.
      const target = list.children[place]?.querySelector<HTMLElement>(`[data-line-${action}]`);
      (target ?? find('[data-basket-close]')).focus();
      const now = lines.find((kept) => isSame(kept, line))?.quantity;
      change.textContent = now
        ? t.basket.changed(name, now, find('[data-basket-total]').textContent!)
        : t.basket.removed(name);
    });
  }
  return row;
}

/** Each way of getting the order has its own note, and a rider we find needs an address too. */
function showChoice() {
  const choice = new FormData(order).get('handover');
  for (const part of order.querySelectorAll<HTMLElement>('[data-for]')) {
    part.hidden = part.dataset.for !== choice;
  }
}

/** Fills a drop-down list. What was chosen before stays chosen if it is still possible. */
function fill(select: HTMLSelectElement, choices: { value: string; label: string }[]) {
  const before = select.value;
  select.replaceChildren(...choices.map(({ value, label }) => new Option(label, value)));
  if (choices.some(({ value }) => value === before)) select.value = before;
}

function showDays() {
  days = pickupDays(new Date(), site.hours, site.timeZone);
  const names = [t.basket.today, t.basket.tomorrow];
  fill(
    daySelect,
    days.map(({ date, ahead }) => ({
      value: date,
      label: names[ahead] ?? dayName(date, t.formatLocale),
    })),
  );
  showHours();
}

/** Today has fewer hours left than other days. */
function showHours() {
  const { hours = [] } = days.find(({ date }) => date === daySelect.value) ?? {};
  const { clock } = t.hours;
  fill(
    hourSelect,
    hours.map((hour) => ({
      value: String(hour),
      label: t.basket.between(clock(hour), clock(hour + 1)),
    })),
  );
}

function openPanel() {
  gone.hidden = true;
  change.textContent = '';
  showChoice();
  showDays();
  void render();
  panel.showModal();
}

/** The last button that a counter replaced, or the other way round, and when that was. */
let swapped = { add: null as HTMLElement | null, at: -Infinity };

/** A press on "Add to list", or on a counter that stands in its place. */
function changeOnPage(pressed: HTMLElement, at: number) {
  const counter = pressed.closest('[data-counter]');
  const add = (counter?.previousElementSibling ?? pressed) as HTMLElement;
  // The second half of a double press would hit what has just appeared under the finger.
  if (add === swapped.add && at - swapped.at < DOUBLE_PRESS_MS) return;
  const goods = goodsOf(add);
  const before = quantityOf(lines, goods);
  const hadFocus = document.activeElement === pressed;
  const wanted = before + Number(pressed.dataset.step ?? 1);
  update(setQuantity(lines, goods.productId, goods.optionId, wanted));
  const after = quantityOf(lines, goods);

  const name = add.dataset.name!;
  status.textContent = after > 0 ? `${name}: ${t.product.onList(after)}` : t.basket.removed(name);
  if (before > 0 && after > 0) return;
  swapped = { add, at };
  // What was pressed is gone, so the keyboard goes on with what stands there now.
  if (hadFocus)
    (after > 0 ? (add.nextElementSibling!.lastElementChild as HTMLElement) : add).focus();
}

/**
 * Only a press on the dark area closes the list. The panel's own empty space must not, and neither
 * must selecting text in a field and letting go outside.
 */
let pressedOutside = false;
panel.addEventListener('pointerdown', ({ clientX, clientY }) => {
  const { left, right, top, bottom } = panel.getBoundingClientRect();
  pressedOutside = clientX < left || clientX > right || clientY < top || clientY > bottom;
});

// One listener for the whole page, so cards need no script of their own.
document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  const pressed = target.closest<HTMLElement>('[data-add], [data-step]');
  if (pressed) {
    changeOnPage(pressed, event.timeStamp);
  } else if (target.closest('[data-basket-open]')) {
    openPanel();
  } else if (target.closest('[data-basket-close]') || (target === panel && pressedOutside)) {
    panel.close();
  }
});

document.addEventListener(FILL_LIST, (event) => {
  update(fillBasket(lines, (event as CustomEvent<PlannedGoods>).detail));
  openPanel();
});

order.addEventListener('change', showChoice);
daySelect.addEventListener('change', showHours);

order.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(order);
  const answer = (name: string) => String(data.get(name) ?? '').trim();
  const handover = answer('handover') as Handover;

  const needed = ['name', ...(handover === 'findRider' ? ['where'] : [])];
  const missing = needed.filter((name) => {
    const empty = !answer(name);
    order.querySelector(`[name=${name}]`)!.setAttribute('aria-invalid', String(empty));
    find(`[data-error-${name}]`).hidden = !empty;
    return empty;
  });
  if (missing.length > 0) {
    order.querySelector<HTMLElement>(`[name=${missing[0]}]`)!.focus();
    return;
  }

  const message = orderMessage(shownLines, {
    name: answer('name'),
    handover,
    where: answer('where'),
    date: answer('date'),
    hour: Number(answer('hour')),
    note: answer('note'),
  });
  // Pressing Enter in a field has no button of its own; that means WhatsApp, the first button.
  const button = event.submitter as HTMLButtonElement | null;
  if (button?.value === 'sms') location.href = smsUrl(site.phone, message);
  else window.open(whatsappUrl(site.phone, message), '_blank', 'noopener');
});

/** Reads the list again, because another tab or another page may have changed it. */
function refresh() {
  const saved = readStored(KEY);
  if (saved !== null) lines = parseBasket(saved);
  if (panel.open) void render();
  else showCount();
}
window.addEventListener('storage', (event) => {
  if (event.key === KEY) refresh();
});
// "Back" can return a page exactly as it was left, with an old list in memory. Chrome then reports the
// changes it missed. Do not count on that in every browser: with an old list, the next product added
// would overwrite everything added since.
window.addEventListener('pageshow', (event) => {
  if (event.persisted) refresh();
});

showCount();
