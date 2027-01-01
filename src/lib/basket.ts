import { MAX_QUANTITY } from '../constants/index.ts';

/**
 * Basket rules with no browser code, so they can be tested on their own.
 * A basket stores only ids and quantities. Names and prices always come from the current
 * catalogue, so a basket saved last week can never show last week's price.
 */
export interface BasketLine {
  productId: string;
  optionId: string;
  quantity: number;
  /** How many of them the party calculator put there. The others are the customer's own choice. */
  planned?: number;
}

export interface CatalogueItem {
  id: string;
  /** `name` and `label` are what the customer reads. The other two say it in English, for the order. */
  name: string;
  shopName: string;
  options: { id: string; label: string; shopLabel: string; price: number | null }[];
}

export interface ResolvedLine extends BasketLine {
  name: string;
  shopName: string;
  /** Both are empty when there is only one size, because then there is nothing to tell apart. */
  optionLabel: string | null;
  shopLabel: string | null;
  price: number | null;
}

type LineId = Pick<BasketLine, 'productId' | 'optionId'>;

/** Two lines are the same when product and size match, whatever the quantity. */
export const isSame = (a: LineId, b: LineId) =>
  a.productId === b.productId && a.optionId === b.optionId;

/** Sets a line to an exact quantity. Zero or less removes it. */
export function setQuantity(
  lines: readonly BasketLine[],
  productId: string,
  optionId: string,
  quantity: number,
): BasketLine[] {
  const wanted = { productId, optionId, quantity: Math.min(MAX_QUANTITY, Math.floor(quantity)) };
  if (wanted.quantity <= 0) return lines.filter((line) => !isSame(line, wanted));
  if (!lines.some((line) => isSame(line, wanted))) return [...lines, wanted];
  return lines.map((line) => (isSame(line, wanted) ? { ...line, ...wanted } : line));
}

/**
 * Puts what a party needs on the list. It takes the place of the last party, so that asking twice does
 * not double anything, and what customers chose on their own stays.
 */
export function fillBasket(lines: readonly BasketLine[], party: readonly BasketLine[]) {
  const own = lines
    .map(({ planned = 0, ...line }) => ({ ...line, quantity: line.quantity - planned }))
    .filter(({ quantity }) => quantity > 0);
  return [
    ...own.filter((line) => !party.some((wanted) => isSame(wanted, line))),
    ...party.map(({ productId, optionId, quantity: planned }): BasketLine => {
      const extra = own.find((line) => isSame(line, { productId, optionId }))?.quantity ?? 0;
      return { productId, optionId, quantity: Math.min(MAX_QUANTITY, planned + extra), planned };
    }),
  ];
}

export function addToBasket(lines: readonly BasketLine[], productId: string, optionId: string) {
  const current = lines.find((line) => isSame(line, { productId, optionId }))?.quantity ?? 0;
  return setQuantity(lines, productId, optionId, current + 1);
}

/** Reads saved data defensively: anything damaged or edited by hand is dropped. */
export function parseBasket(saved: string | null): BasketLine[] {
  try {
    const data: unknown = JSON.parse(saved ?? '[]');
    if (!Array.isArray(data)) return [];
    return data.filter(
      (line): line is BasketLine =>
        typeof line?.productId === 'string' &&
        typeof line.optionId === 'string' &&
        Number.isInteger(line.quantity) &&
        line.quantity > 0 &&
        line.quantity <= MAX_QUANTITY &&
        (line.planned === undefined || (Number.isInteger(line.planned) && line.planned > 0)),
    );
  } catch {
    return [];
  }
}

/** Joins the basket to the catalogue. Products that are no longer sold are left out. */
export function resolveBasket(
  lines: readonly BasketLine[],
  catalogue: readonly CatalogueItem[],
): ResolvedLine[] {
  return lines.flatMap((line) => {
    const product = catalogue.find((item) => item.id === line.productId);
    const option = product?.options.find((item) => item.id === line.optionId);
    if (!product || !option) return [];
    const { label, shopLabel, price } = option;
    const labels =
      product.options.length > 1
        ? { optionLabel: label, shopLabel }
        : { optionLabel: null, shopLabel: null };
    const { name, shopName } = product;
    return [{ ...line, name, shopName, ...labels, price }];
  });
}

/** Adds up what is known and says whether any price is still missing. */
export function basketTotal(lines: readonly ResolvedLine[]) {
  const total = lines.reduce((sum, line) => sum + (line.price ?? 0) * line.quantity, 0);
  return { total, hasUnknownPrices: lines.some((line) => line.price === null) };
}
