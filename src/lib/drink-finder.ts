import { FINDER } from '../constants/index.ts';
import type { Taste } from './tastes.ts';

/**
 * Rules for the "Find my drink" page. No page code here, so they can be tested on their own.
 * The words for each answer are in src/i18n under the same ids.
 */
export const OCCASIONS = [
  { id: 'gift', categories: ['whisky', 'wine', 'spirits', 'alcohol-free-wine'] },
  { id: 'wedding', categories: ['wine', 'alcohol-free-wine', 'soft-drinks', 'whisky'] },
  { id: 'dinner', categories: ['wine', 'alcohol-free-wine', 'soft-drinks'] },
  { id: 'party', categories: ['beer-cider', 'spirits', 'soft-drinks'] },
  { id: 'home', categories: ['wine', 'bitters', 'beer-cider'] },
] as const;

/** `max` is the most the visitor wants to pay for one item, in cedis. */
export const BUDGETS = [
  { id: 'low', max: FINDER.lowBudget },
  { id: 'middle', max: FINDER.middleBudget },
  { id: 'any', max: null },
] as const;

export interface Candidate {
  id: string;
  category: string;
  tastes: readonly Taste[];
  /** Lowest price, or null when it is not known yet. */
  price: number | null;
}

export interface Answers {
  occasion: string;
  taste: string;
  max: number | null;
}

/**
 * Picks up to three products. Taste must match. A budget is kept whenever anything fits it.
 * If nothing does, the closest prices are shown and `overBudget` lets the page say so.
 */
export function findDrinks(candidates: readonly Candidate[], { occasion, taste, max }: Answers) {
  const wanted: readonly string[] = OCCASIONS.find(({ id }) => id === occasion)?.categories ?? [];
  const rank = ({ category }: Candidate) => {
    const place = wanted.indexOf(category);
    return place === -1 ? wanted.length : place;
  };
  const matches = candidates.filter(({ tastes }) => tastes.some((t) => t === taste));
  const affordable =
    max === null ? matches : matches.filter(({ price }) => price !== null && price <= max);
  const overBudget = matches.length > 0 && affordable.length === 0;
  const pool = overBudget ? matches.filter(({ price }) => price !== null) : affordable;
  const byPrice = (a: Candidate, b: Candidate) => (a.price ?? Infinity) - (b.price ?? Infinity);
  const picks = [...pool]
    // Over budget: cheapest first. Otherwise: best fit for the occasion, then the nicer bottle.
    .sort((a, b) => (overBudget ? byPrice(a, b) : rank(a) - rank(b) || byPrice(b, a)))
    .slice(0, FINDER.picks)
    .map(({ id }) => id);
  return { picks, overBudget };
}
