import { site } from '../constants/index.ts';

/** A day in words, such as "1 January 2027". */
export const longDate = (date: Date, locale: string): string =>
  date.toLocaleDateString(locale, { dateStyle: 'long', timeZone: site.timeZone });
