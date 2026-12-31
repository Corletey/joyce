import type { Text } from '../i18n/en.ts';

export interface Hours {
  days: readonly number[];
  opens: number;
  closes: number;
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

/** Says whether the shop is open, using the shop's clock and not the visitor's. */
export function openStatus(now: Date, hours: Hours, timeZone: string, t: Text['hours']) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    weekday: 'long',
    hour: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? '';
  const today = WEEKDAYS.indexOf(part('weekday'));
  const hour = Number(part('hour'));
  const opensToday = hours.days.includes(today);
  const opening = t.clock(hours.opens);

  if (opensToday && hour >= hours.opens && hour < hours.closes) {
    return { open: true, text: t.open(t.clock(hours.closes)) };
  }
  if (opensToday && hour < hours.opens) return { open: false, text: t.opensToday(opening) };

  // Look ahead for the next working day.
  for (let ahead = 1; ahead <= WEEKDAYS.length; ahead++) {
    const day = (today + ahead) % WEEKDAYS.length;
    if (hours.days.includes(day)) {
      const text = ahead === 1 ? t.opensTomorrow(opening) : t.opensOn(opening, t.days[day] ?? '');
      return { open: false, text };
    }
  }
  return { open: false, text: t.closed };
}
