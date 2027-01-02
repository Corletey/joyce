import { pageText as t } from '../i18n/page-text';
import { mapUrl, startOf, writtenDay, writtenTime, type Invitation } from '../lib/invitation';
import { keepLetters } from './lettering';

/**
 * Gets a card ready. What comes back writes an invitation on it, as often as it is called. Everything goes
 * in as plain text, because somebody else typed it. Used on the page of the guests, and for the preview of
 * the host.
 */
export function invitationCard(card: HTMLElement) {
  const part = <T extends HTMLElement>(name: string) => card.querySelector<T>(`[data-${name}]`)!;
  const write = (name: string, text: string) => {
    part(name).textContent = text;
    part(name).hidden = text === '';
  };
  const setLetters = keepLetters(card);

  return ({ kind, names, date, place, programme }: Invitation) => {
    const { above, below } = t.invitation.kinds[kind];
    const { weekday, day, month } = writtenDay(date, t.formatLocale);
    const start = startOf({ programme });

    card.dataset.event = kind;
    write('above', above);
    write('names', names);
    write('below', below);
    write('weekday', weekday);
    write('day', day);
    write('month', month);
    write('starts', start ? t.invited.starts(writtenTime(start, t.hours.clock)) : '');
    write('place', place);
    part<HTMLAnchorElement>('map').href = mapUrl(place);
    part('facts').hidden = false;
    setLetters();

    part('programme').hidden = programme.length === 0;
    for (const [index, row] of [...part('programme').querySelectorAll('li')].entries()) {
      const line = programme[index];
      row.hidden = !line;
      if (!line) continue;
      row.firstElementChild!.textContent = line.time && writtenTime(line.time, t.hours.clock);
      row.lastElementChild!.textContent = line.what;
    }
  };
}
