/**
 * Rules for invitations. The whole invitation is written inside its link, after the # sign. Browsers
 * never send that part to a server, so the shop neither sees nor keeps it. See
 * docs/decisions/0007-invitations-live-in-their-link.md.
 */
import { INVITATION } from '../constants/index.ts';
import type { Text } from '../i18n/en.ts';

/** A link stores the place in this list. Add new kinds at the end, or old links change their meaning. */
export const EVENT_KINDS = [
  'wedding',
  'engagement',
  'outdooring',
  'birthday',
  'funeral',
  'party',
] as const;
export type EventKind = (typeof EVENT_KINDS)[number];

/** The page that guests open. Every kind of event has one of its own. */
export const guestPath = (kind?: EventKind) => `/invited/${kind ? `${kind}/` : ''}`;

export interface Invitation {
  kind: EventKind;
  names: string;
  /** Such as 2027-02-13. */
  date: string;
  place: string;
  /** What happens when. The time is such as 10:00, or empty. */
  programme: { time: string; what: string }[];
  /** Where the answers go, such as +233244000111. Empty when guests choose the chat themselves. */
  phone: string;
}
export type Field = Exclude<keyof Invitation, 'kind'>;

/** Holds the parts of a joined emoji together, such as the one of a couple. */
const JOINER = '\u200d';
/**
 * One line, without the other invisible letters, which can turn words round, and without half an emoji,
 * which no address can hold. They go first, because two spaces may have stood on both sides of one.
 */
export const tidy = (text: string) =>
  text
    .replace(/(?![\s\u200d])[\p{Cc}\p{Cf}\p{Cs}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Invitations stand at the address of the shop. So we refuse web addresses, and numbers that somebody
 * could send money to. This stops the usual tricks and not every one, such as a number in words.
 */
const WEB = [
  /:\/\/|www\./i,
  /\.(?:com|net|org|info|biz|xyz|icu|app|dev|io|ly|me|gh|ng|uk|eu|ru|cn|cc|tk|ws)(?![\p{L}\p{Nd}])/iu,
  // These endings are words too, and "Opp.Top Oil" is an honest place. So a longer name has to come first.
  /[\p{L}\p{Nd}-]{5}\.(?:co|top|shop|store|site|online|website|link|club|vip|click|page|blog|tech|win)(?![\p{L}\p{Nd}])/iu,
  // Short links such as bit.ly/example can end in any two or three letters.
  /\.\p{L}{2,3}\//u,
];
/** A day with its year, and the years of a life. Nobody can call them. */
const YEARS = /\b(?:\d{1,2}[./-](?:0?\d|1[0-2])|(?:19|20)\d\d)\s?[./\p{Pd}]\s?(?:19|20)\d\d\b/gu;
/**
 * Nine digits, whatever stands between them. But a colon belongs to a time, and something new starts
 * after a comma with a space. The digital address of a house has at most eight digits.
 */
const PHONE = /\p{Nd}(?:(?:,|[^\p{L}\p{Nd}:,]{0,3})\p{Nd}){8}/u;
export function hasAddress(text: string): boolean {
  // Wide letters look like ordinary ones, so they count as such.
  const plain = text.replaceAll(JOINER, '').normalize('NFKC');
  return WEB.some((pattern) => pattern.test(plain)) || PHONE.test(plain.replace(YEARS, ' '));
}

const isDate = (date: string) =>
  /^\d{4}-\d\d-\d\d$/.test(date) &&
  // The 31st of June would turn into the 1st of July.
  new Date(`${date}T00:00Z`).toJSON()?.startsWith(date) === true;
const isTime = (time: string) => time === '' || /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time);
const fits = (text: string, limit: number) => text.length > 0 && text.length <= limit;

/** The fields that cannot be used as they are. A link made by hand has to pass the same test. */
export function problemsIn({ names, date, place, programme, phone }: Invitation): Field[] {
  const isGood: Record<Field, boolean> = {
    names: fits(names, INVITATION.names) && !hasAddress(names),
    date: isDate(date),
    place: fits(place, INVITATION.place) && !hasAddress(place),
    programme:
      programme.length <= INVITATION.lines &&
      programme.every(
        ({ time, what }) => isTime(time) && fits(what, INVITATION.line) && !hasAddress(what),
      ),
    phone: phone === '' || /^\+[1-9]\d{7,14}$/.test(phone),
  };
  return (Object.keys(isGood) as Field[]).filter((field) => !isGood[field]);
}

/**
 * Turns a number as people type it into one that WhatsApp understands. Without a country it is a number
 * from Ghana. Returns null for something that cannot be a phone number.
 */
export function internationalNumber(typed: string): string | null {
  const number = typed
    .replace(/[\s().-]/g, '')
    .replace(/^00/, '+')
    .replace(/^(?=233[1-9]\d{8}$)/, '+')
    // People often keep the zero after the code of the country.
    .replace(/^\+2330/, '+233')
    .replace(/^0/, '+233');
  if (number === '') return '';
  return (number.startsWith('+233') ? /^\+233[1-9]\d{8}$/ : /^\+[1-9]\d{7,14}$/).test(number)
    ? number
    : null;
}

/** Links with another number come from a newer version of this page. */
const VERSION = 1;
/** The last letter of every link. Apps leave a full stop or a dash at the end out of a link. */
const END = 'z';

export function writeInvitation(invitation: Invitation): string {
  const { kind, names, date, place, programme, phone } = invitation;
  const facts = [VERSION, EVENT_KINDS.indexOf(kind), date, names, place, phone];
  const lines = programme.flatMap(({ time, what }) => [time, what]);
  const bytes = new TextEncoder().encode(JSON.stringify([...facts, ...lines]));
  const code = btoa(String.fromCharCode(...bytes));
  return code.replace(/\+/g, '-').replace(/\//g, '.').replace(/=+$/, '') + END;
}

/** Reads the part of a link after the # sign. Returns null if anything is missing or not allowed. */
export function readInvitation(code: string): Invitation | null {
  try {
    const letters = atob(code.slice(0, -END.length).replace(/-/g, '+').replace(/\./g, '/'));
    const bytes = Uint8Array.from(letters, (letter) => letter.charCodeAt(0));
    const facts: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    if (!Array.isArray(facts) || facts[0] !== VERSION) return null;
    const kind = EVENT_KINDS.find((_, index) => index === facts[1]);
    const words = facts.slice(2);
    if (!kind || !words.every((word) => typeof word === 'string' && word === tidy(word)))
      return null;
    const [date, names, place, phone, ...lines] = words as string[];
    const programme = lines.flatMap((time, index) =>
      index % 2 === 0 ? [{ time, what: lines[index + 1] ?? '' }] : [],
    );
    const invitation = { kind, date, names, place, phone, programme } as Invitation;
    return problemsIn(invitation).length === 0 ? invitation : null;
  } catch {
    return null;
  }
}

/** The day as people write it: the three parts on a leaf of a calendar, and all of it in one line. */
export function writtenDay(date: string, locale: string) {
  const write = (parts: Intl.DateTimeFormatOptions) =>
    new Date(date).toLocaleDateString(locale, { ...parts, timeZone: 'UTC' });
  return {
    weekday: write({ weekday: 'long' }),
    day: write({ day: 'numeric' }),
    month: write({ month: 'long', year: 'numeric' }),
    whole: write({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
  };
}

/** Turns 12:30 into the way in which the language of the page writes it. */
export function writtenTime(time: string, clock: Text['hours']['clock']): string {
  const [hour = 0, minutes = 0] = time.split(':').map(Number);
  return clock(hour, minutes);
}

/** Looks for the place on a map, as if somebody had typed it there. */
export const mapUrl = (place: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

/** What a host sends to the guests, with the link at the end. */
export function hostMessage(t: Text, { kind, names, date }: Invitation, link: string): string {
  const day = writtenDay(date, t.formatLocale).whole;
  return `${t.invitation.message(t.invitation.kinds[kind].above, names, day)}\n${link}`;
}

/** What a guest sends back to the host. */
export function guestMessage(
  t: Text,
  { names, date }: Invitation,
  { isComing, chairs, name }: { isComing: boolean; chairs: number; name: string },
): string {
  const { coming, notComing, message } = t.invited;
  return [
    `${isComing ? coming(chairs) : notComing(chairs)}.`,
    `${names}, ${writtenDay(date, t.formatLocale).whole}`,
    ...(isComing ? [message.chairs(chairs)] : []),
    ...(name ? [message.name(name)] : []),
  ].join('\n');
}

/** When it starts: the first time in the programme. A party can go on after midnight, so do not sort. */
export const startOf = ({ programme }: Pick<Invitation, 'programme'>) =>
  programme.find(({ time }) => time)?.time;
