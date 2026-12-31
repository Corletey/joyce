import { PICKUP } from '../constants/index.ts';
import { WEEKDAYS, type Hours } from './hours.ts';

/** One day on which an order can be collected, and the hours that are left on it. */
export interface PickupDay {
  /** For example 2027-01-04. */
  date: string;
  /** Days from today: 0 is today and 1 is tomorrow. */
  ahead: number;
  /** Start of each hour, 9 for "9am to 10am". */
  hours: number[];
}

const DAY = 24 * 60 * 60 * 1000;

/** The date and the hour on the shop's clock, not the visitor's. */
function shopClock(now: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? '';
  return { date: `${part('year')}-${part('month')}-${part('day')}`, hour: Number(part('hour')) };
}

/** The next days and hours at which the shop is open. An hour that has started is left out. */
export function pickupDays(now: Date, hours: Hours, timeZone: string): PickupDay[] {
  const today = shopClock(now, timeZone);
  const start = Date.parse(today.date);
  const days: PickupDay[] = [];
  // The shop opens at least once a week, or there is nothing to offer.
  for (let ahead = 0; days.length < PICKUP.days && ahead < PICKUP.days + WEEKDAYS.length; ahead++) {
    const day = new Date(start + ahead * DAY);
    if (!hours.days.includes(day.getUTCDay())) continue;
    const first = ahead === 0 ? Math.max(hours.opens, today.hour + 1) : hours.opens;
    const left = Array.from({ length: Math.max(0, hours.closes - first) }, (_, i) => first + i);
    if (left.length > 0) days.push({ date: day.toISOString().slice(0, 10), ahead, hours: left });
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
