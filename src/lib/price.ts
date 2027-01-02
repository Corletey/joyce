import { site } from '../constants/index.ts';
import type { Text } from '../i18n/en.ts';

export interface Priced {
  price: number | null;
}
type PriceWords = Pick<Text, 'price' | 'formatLocale'>;

/**
 * Shows whole cedis without decimals: GH₵90, GH₵1,250, GH₵7.50. The locale matters: French uses the
 * comma for decimals, so a French reader could take "1,250" for one cedi and a quarter.
 */
export function formatPrice(amount: number, locale: string): string {
  const decimals = Number.isInteger(amount) ? 0 : 2;
  return `${site.currencySymbol}${amount.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
}

/** The lowest known price, or null when no option has a price yet. */
export function lowestPrice(options: readonly Priced[]): number | null {
  const known = options.flatMap((option) => (option.price === null ? [] : [option.price]));
  return known.length > 0 ? Math.min(...known) : null;
}

/** The cheapest and the dearest, or nothing when no price is known. */
export function priceRange<T extends Priced>(options: readonly T[]) {
  const known = options.flatMap((option) =>
    option.price === null ? [] : [{ ...option, price: option.price }],
  );
  const [cheapest, ...others] = known.sort((a, b) => a.price - b.price);
  return cheapest && { cheapest, dearest: others.at(-1) ?? cheapest };
}

/**
 * Puts the prices of the day into a sentence: {from} is the lowest and {to} the highest. Packs do not count,
 * because a box of ten is not a dearer kind of chocolate. Without a known price there is no sentence.
 */
export function withPrices(
  sentence: string,
  options: readonly (Priced & { pack?: object | undefined })[],
  locale: string,
): string {
  const range = priceRange(options.filter(({ pack }) => !pack));
  if (!range) return '';
  return sentence
    .replace('{from}', formatPrice(range.cheapest.price, locale))
    .replace('{to}', formatPrice(range.dearest.price, locale));
}

/** Text for a price sticker. "From" appears only when the known prices differ. */
export function priceLabel(options: readonly Priced[], t: PriceWords): string {
  const lowest = lowestPrice(options);
  if (lowest === null) return t.price.ask;
  const varies = options.some((option) => option.price !== null && option.price !== lowest);
  return `${varies ? `${t.price.from} ` : ''}${formatPrice(lowest, t.formatLocale)}`;
}

/** The same in the middle of a sentence: "from GH₵75". */
export function priceInSentence(options: readonly Priced[], t: PriceWords): string {
  return priceLabel(options, t).replace(t.price.from, t.price.from.toLowerCase());
}
