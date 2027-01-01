import { PICKUP } from '../constants/index.ts';
import { daysAfter, opensOn, shopClock, type Hours } from './hours.ts';

/** One day on which an order can be collected, and the hours that are left on it. */
export interface PickupDay {
  /** For example 2027-01-04. */
  date: string;
  /** Days from today: 0 is today and 1 is tomorrow. */
  ahead: number;
  /** Start of each hour, 9 for "9am to 10am". */
  hours: number[];
}

/** The next days and hours at which the shop is open. An hour that has started is left out. */
export function pickupDays(now: Date, hours: Hours, timeZone: string): PickupDay[] {
  const today = shopClock(now, timeZone);
  const days: PickupDay[] = [];
  for (let ahead = 0; days.length < PICKUP.days && ahead < PICKUP.within; ahead++) {
    const date = daysAfter(today.date, ahead);
    if (!opensOn(date, hours)) continue;
    const first = ahead === 0 ? Math.max(hours.opens, today.hour + 1) : hours.opens;
    const left = Array.from({ length: Math.max(0, hours.closes - first) }, (_, i) => first + i);
    if (left.length > 0) days.push({ date, ahead, hours: left });
  }
  return days;
}

/** Writes a date such as "Monday 4 January" in the wanted language. */
export const dayName = (date: string, locale: string): string =>
  new Date(date).toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
