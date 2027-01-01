import type { Text } from '../i18n/en.ts';

export interface Hours {
  days: readonly number[];
  opens: number;
  closes: number;
  /** Single days on which the shop stays shut, such as 2027-03-06. */
  closedOn: readonly string[];
}

/** English on purpose: search engines expect these names. Visitors see the ones in src/i18n. */
export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const DAY = 24 * 60 * 60 * 1000;

/** The date, such as 2027-01-04, and the hour on the shop's clock, not the visitor's. */
export function shopClock(now: Date, timeZone: string) {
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

/** The date a number of days after another one. */
export const daysAfter = (date: string, days: number): string =>
  new Date(Date.parse(date) + days * DAY).toISOString().slice(0, 10);

const weekday = (date: string) => new Date(date).getUTCDay();

/** Whether the shop opens at all on a date. */
export const opensOn = (date: string, { days, closedOn }: Hours): boolean =>
  days.includes(weekday(date)) && !closedOn.includes(date);

/** Says whether the shop is open at this moment and, if it is not, when it opens again. */
export function openStatus(now: Date, hours: Hours, timeZone: string, t: Text['hours']) {
  const { date, hour } = shopClock(now, timeZone);
  const opening = t.clock(hours.opens);

  if (opensOn(date, hours)) {
    if (hour < hours.opens) return { open: false, text: t.opensToday(opening) };
    if (hour < hours.closes) return { open: true, text: t.open(t.clock(hours.closes)) };
  }
  // The name of a weekday is only clear within the next week. After a longer break we say "Closed".
  for (let ahead = 1; ahead <= WEEKDAYS.length; ahead++) {
    const next = daysAfter(date, ahead);
    if (!opensOn(next, hours)) continue;
    const text =
      ahead === 1 ? t.opensTomorrow(opening) : t.opensOn(opening, t.days[weekday(next)] ?? '');
    return { open: false, text };
  }
  return { open: false, text: t.closed };
}
