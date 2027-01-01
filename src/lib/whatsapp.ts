import { ORDER_LIMITS } from '../constants/index.ts';
import { en } from '../i18n/en.ts';
import { shopMessages } from '../i18n/shop-messages.ts';
import { basketTotal, type ResolvedLine } from './basket.ts';
import { dayName } from './pickup.ts';
import { formatPrice } from './price.ts';

/**
 * Builds a link that opens WhatsApp with the message already typed. The customer presses send.
 * Without a number WhatsApp asks who should get the message.
 */
export function whatsappUrl(phone: string, message: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

/** The same message as an ordinary text. "?&body=" is the form both iPhone and Android accept. */
export function smsUrl(phone: string, message: string): string {
  return `sms:${phone}?&body=${encodeURIComponent(message)}`;
}

/**
 * How the order reaches the customer. The shop has no riders of its own, so people come themselves,
 * send their own rider, or ask the shop to try to find one.
 */
export type Handover = 'collect' | 'rider' | 'findRider';

export interface OrderDetails {
  name: string;
  handover: Handover;
  /** Where a rider found by the shop should go. Only part of the message for that choice. */
  where: string;
  /** The day, such as 2027-01-04, and the hour, such as 16 for "between 4pm and 5pm". */
  date: string;
  hour: number;
  note: string;
}

/** The limit can cut an emoji in two, and no address can hold half of one. */
const oneLine = (text: string, limit: number) =>
  text
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, limit)
    .replace(/\p{Cs}/gu, '');

/** Turns a basket into a message the shop can read at a glance. Always in English: see the words. */
export function orderMessage(lines: readonly ResolvedLine[], details: OrderDetails): string {
  const { order: t } = shopMessages;
  const { clock } = en.hours;
  const cedis = (amount: number) => formatPrice(amount, en.formatLocale);
  const { total, hasUnknownPrices } = basketTotal(lines);
  const items = lines.map((line) => {
    const option = line.shopLabel ? ` (${line.shopLabel})` : '';
    const price = line.price === null ? t.unknown : cedis(line.price * line.quantity);
    return t.item(line.quantity, `${line.shopName}${option}`, price);
  });
  const summary = hasUnknownPrices ? t.totalSoFar(cedis(total)) : t.total(cedis(total));
  const note = oneLine(details.note, ORDER_LIMITS.note);
  return [
    t.hello,
    ...items,
    '',
    summary,
    '',
    `${t.name} ${oneLine(details.name, ORDER_LIMITS.name)}`,
    t[details.handover],
    ...(details.handover === 'findRider'
      ? [`${t.where} ${oneLine(details.where, ORDER_LIMITS.where)}`]
      : []),
    t.when(dayName(details.date, en.formatLocale), clock(details.hour), clock(details.hour + 1)),
    ...(note ? [`${t.note} ${note}`] : []),
    '',
    t.confirm,
  ].join('\n');
}
