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
  /** How many of them each plan put there. The others are the customer's own choice. */
  planned?: Partial<Record<Plan, number>>;
}

/** The pages that fill a list for the customer: the party calculator, and the labels for souvenirs. */
const PLANS = ['party', 'souvenirs'] as const;
export type Plan = (typeof PLANS)[number];
/** What such a page asks the list to take in. */
export interface PlannedGoods {
  plan: Plan;
  lines: readonly BasketLine[];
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

const isCount = (value: unknown) => Number.isInteger(value) && (value as number) > 0;

/** Notes on a line how many of it each plan put there. A line without any plan gets no note at all. */
function notePlans(countFor: (plan: Plan) => unknown): Pick<BasketLine, 'planned'> {
  const counts = PLANS.map((plan) => [plan, countFor(plan)]).filter(([, count]) => isCount(count));
  return counts.length > 0 ? { planned: Object.fromEntries(counts) } : {};
}

/**
 * Puts what a plan needs on the list. It takes the place of the last answer of the same plan, so that
 * asking twice does not double anything. What customers chose on their own stays, and so does what the
 * other plan put there.
 */
export function fillBasket(
  lines: readonly BasketLine[],
  { plan, lines: wanted }: PlannedGoods,
): BasketLine[] {
  const others = lines.flatMap(({ planned = {}, ...line }): BasketLine[] => {
    const own = planned[plan] ?? 0;
    const forOthers = PLANS.reduce((sum, each) => sum + (planned[each] ?? 0), -own);
    // Customers may have made the number smaller by hand. Then the other plan still needs all that is left.
    const quantity = Math.max(line.quantity - own, Math.min(line.quantity, forOthers));
    if (quantity <= 0) return [];
    const kept = notePlans((each) => each !== plan && Math.min(quantity, planned[each] ?? 0));
    return [{ ...line, quantity, ...kept }];
  });
  return [
    ...others.filter((line) => !wanted.some((goods) => isSame(goods, line))),
    ...wanted.map(({ productId, optionId, quantity }): BasketLine => {
      const there = others.find((line) => isSame(line, { productId, optionId }));
      const all = Math.min(MAX_QUANTITY, quantity + (there?.quantity ?? 0));
      return {
        productId,
        optionId,
        quantity: all,
        planned: { ...there?.planned, [plan]: quantity },
      };
    }),
  ];
}

export function addToBasket(lines: readonly BasketLine[], productId: string, optionId: string) {
  const current = lines.find((line) => isSame(line, { productId, optionId }))?.quantity ?? 0;
  return setQuantity(lines, productId, optionId, current + 1);
}

/**
 * Reads saved data defensively: anything damaged or edited by hand is dropped. Where only the note about
 * the plans is damaged, the goods stay.
 */
export function parseBasket(saved: string | null): BasketLine[] {
  try {
    const data: unknown = JSON.parse(saved ?? '[]');
    if (!Array.isArray(data)) return [];
    return data
      .filter(
        (line): line is BasketLine =>
          typeof line?.productId === 'string' &&
          typeof line.optionId === 'string' &&
          isCount(line.quantity) &&
          line.quantity <= MAX_QUANTITY,
      )
      .map(({ productId, optionId, quantity, planned }) => ({
        productId,
        optionId,
        quantity,
        ...notePlans((plan) => planned?.[plan]),
      }));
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
