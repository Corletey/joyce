import { describe, expect, it } from 'vitest';
import { INVITATION } from '../../src/constants/index.ts';
import { en } from '../../src/i18n/en.ts';
import { fr } from '../../src/i18n/fr.ts';
import {
  EVENT_KINDS,
  guestMessage,
  guestPath,
  hasAddress,
  hostMessage,
  internationalNumber,
  mapUrl,
  problemsIn,
  readInvitation,
  startOf,
  tidy,
  writeInvitation,
  writtenDay,
  writtenTime,
  type Invitation,
} from '../../src/lib/invitation.ts';

const wedding: Invitation = {
  kind: 'wedding',
  names: 'FIXTURE One and Two',
  date: '2027-02-13',
  place: 'FIXTURE Hall, Kumasi',
  programme: [
    { time: '10:00', what: 'Ceremony' },
    { time: '', what: 'Food' },
  ],
  phone: '+233244000111',
};
/** A link as somebody could make it by hand, without our page. */
const byHand = (...facts: unknown[]) =>
  `${btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(facts))))}z`
    .replace(/\+/g, '-')
    .replace(/\//g, '.')
    .replace(/=/g, '');

describe('an invitation in its link', () => {
  it('comes out as it went in', () => {
    expect(readInvitation(writeInvitation(wedding))).toEqual(wedding);
    for (const kind of EVENT_KINDS) {
      const other = { ...wedding, kind, programme: [], phone: '' };
      expect(readInvitation(writeInvitation(other))).toEqual(other);
    }
  });

  it('keeps the letters of Twi and French, and emojis', () => {
    const names = 'Ɔdɔ ne Nhyirɛ, André 👩\u200d❤\ufe0f\u200d👨';
    expect(readInvitation(writeInvitation({ ...wedding, names }))?.names).toBe(names);
  });

  it('can be sent in one piece', () => {
    const line = { time: '10:00', what: 'F'.repeat(INVITATION.line) };
    const longest = {
      ...wedding,
      names: 'F'.repeat(INVITATION.names),
      place: 'F'.repeat(INVITATION.place),
      programme: Array.from({ length: INVITATION.lines }, () => line),
    };
    const code = writeInvitation(longest);
    expect(readInvitation(code)).toEqual(longest);
    expect(code.length).toBeLessThan(800);
    // No letter that an app could change, and a last one that no app leaves out.
    expect(code).toMatch(/^[\w.-]+z$/);
  });

  it('is refused when a part of it is missing', () => {
    const code = writeInvitation(wedding);
    for (const part of ['', 'z', code.slice(0, -1), code.slice(0, 40), code.slice(5), `${code}z`])
      expect(readInvitation(part), part).toBeNull();
  });

  it('made by hand has to follow the same rules', () => {
    const facts = [1, 0, '2027-02-13', 'FIXTURE', 'FIXTURE Hall', ''];
    const change = (place: number, value: unknown) =>
      facts.map((v, i) => (i === place ? value : v));
    expect(readInvitation(byHand(...facts))?.names).toBe('FIXTURE');
    for (const other of [
      change(0, 2),
      change(1, 99),
      change(1, 'length'),
      change(2, '2027-02-30'),
      change(3, ''),
      change(3, 5),
      change(3, 'F'.repeat(INVITATION.names + 1)),
      change(3, 'You won. Call 024 400 0111'),
      change(3, 'FIX\u202eTURE'),
      // Half an emoji. The map and WhatsApp would not open.
      change(4, 'FIXTURE Hall \ud83c'),
      change(4, 'example.com'),
      change(5, 'javascript:alert(1)'),
      [...facts, '25:00', 'Food'],
      [...facts, '10:00'],
      [...facts, ...Array.from({ length: INVITATION.lines + 1 }, () => ['', 'Food']).flat()],
    ])
      expect(readInvitation(byHand(...other)), JSON.stringify(other)).toBeNull();
    expect(readInvitation(btoa('"FIXTURE"') + 'z')).toBeNull();
  });
});

describe('words on an invitation', () => {
  it('lead nobody to another site or number', () => {
    for (const text of [
      'See https://example.com',
      'www.example',
      'pay at Example.ONLINE now',
      'EXAMPLE.Ru',
      'a.me',
      'example.club',
      'example-two.top, hurry',
      'bit.ly/example',
      'ab.cd/example',
      '0244000111',
      'MoMo: +233 24 400 0111',
      '(024) 400-0111',
      '024 / 400 / 0111',
      '024,400,0111',
      '024_400_0111 (1942-2027)',
      '0\ufe0f\u20e32\ufe0f\u20e34\ufe0f\u20e34\ufe0f\u20e30000111',
      '０２４４０００１１１',
      '02\u200d44000111',
      'example．com',
    ])
      expect(hasAddress(text), text).toBe(true);
  });

  it('may hold the addresses and numbers that invitations need', () => {
    for (const text of [
      'St. Peter, Bantama',
      'K.N.U.S.T. Great Hall',
      'FIXTURE Gardens, AK-039-5028',
      'AK-039-5028, 24 FIXTURE Road',
      'Opp.Top Oil, Tech Junction',
      'Opp.Co-operative Bank',
      'Opp.VIP Station',
      'P.O.Box 24, Kumasi',
      'Rev.Fr.FIXTURE',
      'Mr.FIXTURE/Mrs.FIXTURE',
      '7a.m/9a.m',
      'Rooms 101, 102, 103',
      'FIXTURE at 40',
      'Nana FIXTURE (1942-2027) 85 years',
      'FIXTURE, 1942 \u2013 2027 (85)',
      '13.02.2027',
      '13/02/2027 10:00',
      'Open 10:00-12:00, 14:00-16:00',
      '10:00 - 12:00 / 14:00 - 16:00',
      'Church.In the evening we dance',
    ])
      expect(hasAddress(text), text).toBe(false);
  });

  it('become one line', () => {
    expect(tidy('  FIXTURE\n\tOne   and\u202e Two\u200b ')).toBe('FIXTURE One and Two');
  });

  it('can be made tidy twice, as a link is refused if that still changes them', () => {
    const names = tidy('\u200e FIXTURE \u200e One \u200b\u200b and\ufeff \u2060Two \ud83c \u200f');
    expect(names).toBe('FIXTURE One and Two');
    expect(readInvitation(writeInvitation({ ...wedding, names }))?.names).toBe(names);
  });

  it('are checked field by field', () => {
    expect(problemsIn(wedding)).toEqual([]);
    const empty = { ...wedding, names: '', date: '', place: '', phone: '12' };
    expect(problemsIn(empty)).toEqual(['names', 'date', 'place', 'phone']);
    const long = [{ time: '', what: 'F'.repeat(INVITATION.line + 1) }];
    expect(problemsIn({ ...wedding, programme: long })).toEqual(['programme']);
  });

  it('start at the first time, also when the event goes on after midnight', () => {
    const at = (...times: string[]) =>
      startOf({ programme: times.map((time) => ({ time, what: 'FIXTURE' })) });
    expect(at('', '20:00', '00:30')).toBe('20:00');
    expect(at('')).toBeUndefined();
  });
});

describe('the number for the answers', () => {
  it('is understood in every way people type it', () => {
    for (const typed of [
      '0244000111',
      '024 400 0111',
      '+233 24 400 0111',
      '233244000111',
      '00233244000111',
      '+233 (0) 244 000 111',
    ])
      expect(internationalNumber(typed), typed).toBe('+233244000111');
    expect(internationalNumber('+44 7700 900123')).toBe('+447700900123');
    expect(internationalNumber('  ')).toBe('');
  });

  it('is refused when it cannot be one', () => {
    for (const typed of ['12345', '024400011', '02440001112', 'FIXTURE', '+233 44', '0244000111a'])
      expect(internationalNumber(typed), typed).toBeNull();
  });
});

describe('an invitation in words', () => {
  it('writes the day and the time as people do in each language', () => {
    expect(writtenDay('2027-02-13', en.formatLocale)).toEqual({
      weekday: 'Saturday',
      day: '13',
      month: 'February 2027',
      whole: 'Saturday, 13 February 2027',
    });
    expect(writtenDay('2027-02-01', fr.formatLocale).whole).toMatch(/^lundi 1(er)? février 2027$/);
    const times = ['07:00', '12:30', '00:05', '17:00'];
    expect(times.map((time) => writtenTime(time, en.hours.clock))).toEqual([
      '7am',
      '12:30pm',
      '12:05am',
      '5pm',
    ]);
    expect(times.map((time) => writtenTime(time, fr.hours.clock))).toEqual([
      '7\u00a0h',
      '12\u00a0h\u00a030',
      '0\u00a0h\u00a005',
      '17\u00a0h',
    ]);
  });

  it('goes out with the link on a line of its own, so that every app finds it', () => {
    expect(guestPath('funeral')).toBe('/invited/funeral/');
    const link = `https://example.com${guestPath('wedding')}#FIXTUREz`;
    for (const t of [en, fr]) {
      const lines = hostMessage(t, wedding, link).split('\n');
      expect(lines.at(-1)).toBe(link);
      expect(lines[0]).toContain(wedding.names);
      expect(lines[0]).toContain(writtenDay(wedding.date, t.formatLocale).whole);
    }
  });

  it('comes back with everything the host has to know', () => {
    const answer = { isComing: true, chairs: 3, name: 'FIXTURE Guest' };
    expect(guestMessage(en, wedding, answer)).toBe(
      'We are coming.\nFIXTURE One and Two, Saturday, 13 February 2027\nChairs: 3\nName: FIXTURE Guest',
    );
    // Somebody who stays at home needs no chair, and nobody has to give a name.
    expect(guestMessage(en, wedding, { isComing: false, chairs: 1, name: '' })).toBe(
      'Sorry, I cannot come.\nFIXTURE One and Two, Saturday, 13 February 2027',
    );
  });

  it('looks for the place on a map, whatever letters are in it', () => {
    const url = new URL(mapUrl('FIXTURE & Hall #2, Kumasi'));
    expect(url.hostname).toBe('www.google.com');
    expect(url.searchParams.get('query')).toBe('FIXTURE & Hall #2, Kumasi');
  });

  it('has a programme that fits for every kind of event', () => {
    for (const t of [en, fr]) {
      for (const kind of EVENT_KINDS) {
        const programme = Object.entries(t.invitation.kinds[kind].programme).map(
          ([time, what]) => ({ time, what }),
        );
        expect(programme.length).toBeGreaterThan(0);
        expect(problemsIn({ ...wedding, kind, programme }), kind).toEqual([]);
      }
    }
  });
});
