import { PARTY } from '../constants/index.ts';
import type { BasketLine } from './basket.ts';

/** What a plan counts, and the sections of the shop that have the bottles for it. */
export const PARTY_KINDS = [
  { id: 'wine', categories: ['wine'] },
  { id: 'spirits', categories: ['whisky', 'spirits'] },
  { id: 'soft', categories: ['soft-drinks'] },
  { id: 'water', categories: ['water'] },
] as const;
export type PartyKind = (typeof PARTY_KINDS)[number]['id'];

export interface Party {
  guests: number;
  /** Percentage of guests who drink alcohol, 0 to 100. */
  drinkersPercent: number;
  /** Alcoholic drinks for each of those guests. */
  drinksEach: number;
  withSpirits: boolean;
}

/** How many crates to draw for a number of bottles. A crate that is not full still counts. */
export const crateCount = (kind: keyof typeof PARTY.crate, bottles: number) =>
  Math.ceil(bottles / PARTY.crate[kind]);

const clamp = (value: number, low: number, high: number) =>
  Number.isFinite(value) ? Math.min(high, Math.max(low, value)) : low;

/**
 * How many bottles a party needs. The defaults match the table in the blog post
 * "How many bottles of wine do I need for a party?", so the two never disagree.
 */
export function planParty(party: Party) {
  const guests = Math.round(clamp(party.guests, 1, PARTY.maxGuests));
  const drinkers = Math.round((guests * clamp(party.drinkersPercent, 0, 100)) / 100);
  const drinks = drinkers * Math.round(clamp(party.drinksEach, 1, PARTY.maxDrinksEach));
  const spiritDrinks = party.withSpirits ? Math.round(drinks * PARTY.spiritShare) : 0;
  return {
    guests,
    drinkers,
    wine: Math.ceil((drinks - spiritDrinks) / PARTY.glassesPerWineBottle),
    spirits: Math.ceil(spiritDrinks / PARTY.measuresPerSpiritBottle),
    // One for everybody, and a second for guests who are not drinking alcohol.
    soft: guests + (guests - drinkers),
    water: guests,
  };
}

/** A size as the file of the product describes it, with its name in the language of the page. */
interface Size {
  id: string;
  label: string;
  price: number | null;
  forParty: boolean;
  pack?: { of: string; count: number } | undefined;
}

/** A bottle that can be chosen for a party, and the pack in which it is also sold. */
export interface PartyChoice {
  productId: string;
  optionId: string;
  label: string;
  price: number;
  pack?: { optionId: string; label: string; price: number; count: number };
}

/** The sizes of a product that suit a party. A pack is no choice of its own: see linesFor. */
export function partyChoices(productId: string, sizes: readonly Size[]): PartyChoice[] {
  return sizes.flatMap(({ id, label, price, forParty, pack: isPack }) => {
    if (price === null || isPack || !forParty) return [];
    const choice = { productId, optionId: id, label, price };
    const box = sizes.find(({ pack }) => pack?.of === id);
    if (!box?.pack || box.price === null) return [choice];
    const { count } = box.pack;
    return [{ ...choice, pack: { optionId: box.id, label: box.label, price: box.price, count } }];
  });
}

/** A line for the list, with what the page needs to show it. */
export interface PartyLine extends BasketLine {
  label: string;
  price: number;
}

/**
 * What to buy for a number of bottles: full packs, then single bottles for the rest. If one more pack
 * costs no more than that rest, it takes its place.
 */
export function linesFor(bottles: number, { productId, pack, ...single }: PartyChoice) {
  const full = pack ? Math.floor(bottles / pack.count) : 0;
  const rest = pack ? bottles % pack.count : bottles;
  const oneMore = pack !== undefined && rest * single.price >= pack.price;
  const line = (size: typeof single, quantity: number): PartyLine => {
    const { optionId, label, price } = size;
    return { productId, optionId, label, price, quantity };
  };
  return [
    ...(pack ? [line(pack, full + Number(oneMore))] : []),
    line(single, oneMore ? 0 : rest),
  ].filter(({ quantity }) => quantity > 0);
}

export const costOf = (lines: readonly PartyLine[]) =>
  lines.reduce((sum, { price, quantity }) => sum + price * quantity, 0);

/** Such as "12 × Pack of 12 bottles + 6 × Bottle 330 ml". A number stays beside its goods. */
export const inWords = (lines: readonly PartyLine[]) =>
  lines.map(({ quantity, label }) => `${quantity}\u00a0×\u00a0${label}`).join(' + ');
