import { PARTY } from '../constants/index.ts';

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
