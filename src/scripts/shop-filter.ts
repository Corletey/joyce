import { pageText } from '../i18n/page-text';
import { matchesSearch } from '../lib/search';

/**
 * Search and sorting on the shop pages. The full list is already in the HTML, so the page works
 * without this script and search engines see every product; the script only hides and reorders.
 */
const form = document.querySelector<HTMLFormElement>('[data-shop-filter]');
const grid = document.querySelector<HTMLElement>('[data-product-grid]');

// On phones the sections are one sliding line. The current one may be far along it.
const section = document.querySelector<HTMLElement>('[data-sections] [aria-current]');
if (section) {
  const line = section.parentElement!;
  line.scrollLeft = section.offsetLeft - (line.clientWidth - section.offsetWidth) / 2;
}

if (form && grid) {
  const search = form.querySelector<HTMLInputElement>('[name=q]')!;
  const sort = form.querySelector<HTMLSelectElement>('[name=sort]')!;
  const result = form.querySelector<HTMLElement>('[data-result]')!;
  const empty = document.querySelector<HTMLElement>('[data-no-results]')!;
  const original = [...grid.querySelectorAll<HTMLElement>('[data-product]')];
  const sign = grid.querySelector('[data-shelf-sign]')!;

  // Products without a price go last in both directions.
  const priceOf = (card: HTMLElement) =>
    card.dataset.price ? Number(card.dataset.price) : undefined;
  const byPrice = (direction: 1 | -1) => (a: HTMLElement, b: HTMLElement) => {
    const [first, second] = [priceOf(a), priceOf(b)];
    if (first === undefined || second === undefined) {
      return Number(first === undefined) - Number(second === undefined);
    }
    return (first - second) * direction;
  };

  const apply = () => {
    let shown = 0;
    for (const card of original) {
      card.hidden = !matchesSearch(card.dataset.search!, search.value);
      if (!card.hidden) shown++;
    }
    const order = { low: 1, high: -1 }[sort.value] as 1 | -1 | undefined;
    // Sorts a copy. The newer toSorted() is missing from older phones. The sign stays at the end.
    sign.before(...(order ? [...original].sort(byPrice(order)) : original));
    result.textContent = pageText.shop.count(shown);
    empty.hidden = shown > 0;

    // Keep the search in the address so a result can be shared or reloaded.
    const url = new URL(location.href);
    if (search.value) url.searchParams.set('q', search.value);
    else url.searchParams.delete('q');
    history.replaceState(null, '', url);
  };

  // What somebody has typed before this script arrived stays.
  search.value ||= new URLSearchParams(location.search).get('q') ?? '';
  form.addEventListener('input', apply);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    apply();
  });
  // The page arrives complete and in order. Moving every bottle for nothing would keep a phone busy.
  if (search.value || sort.value) apply();
}
