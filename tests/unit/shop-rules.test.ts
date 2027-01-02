import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  basketTotal,
  fillBasket,
  parseBasket,
  quantityOf,
  resolveBasket,
  setQuantity,
  type BasketLine,
} from '../../src/lib/basket.ts';
import {
  FILM,
  MAX_QUANTITY,
  ORDER_LIMITS,
  PARTY,
  PICKUP,
  site,
  THEME_COLOUR,
} from '../../src/constants/index.ts';
import { en } from '../../src/i18n/en.ts';
import { fr } from '../../src/i18n/fr.ts';
import { languageOf, localPath, plainPath } from '../../src/i18n/languages.ts';
import { panelAt, speedFor, standingFor, stopAt } from '../../src/lib/film.ts';
import { daysAfter, openStatus } from '../../src/lib/hours.ts';
import { formatPhone, isValidGhanaPhone } from '../../src/lib/phone.ts';
import { dayName, pickupDays } from '../../src/lib/pickup.ts';
import { pictureSizes } from '../../src/lib/pictures.ts';
import {
  formatPrice,
  priceInSentence,
  priceLabel,
  priceRange,
  withPrices,
} from '../../src/lib/price.ts';
import { matchesSearch } from '../../src/lib/search.ts';
import { siteAddress } from '../../src/lib/site-address.ts';
import { productData } from '../../src/lib/structured-data.ts';
import { findDrinks, type Candidate } from '../../src/lib/drink-finder.ts';
import {
  costOf,
  crateCount,
  inWords,
  linesFor,
  PARTY_KINDS,
  partyChoices,
  planParty,
} from '../../src/lib/party.ts';
import { findGaps, onlyInOne, plainFrenchSpaces } from '../../src/lib/translations.ts';
import { orderMessage, smsUrl, whatsappUrl } from '../../src/lib/whatsapp.ts';

// As a French visitor gets it: what they read is French, and what the shop reads is English.
const catalogue = [
  {
    id: 'gin',
    name: 'Gin FIXTURE',
    shopName: 'FIXTURE Gin',
    options: [{ id: 'bottle', label: 'Bouteille', shopLabel: 'Bottle', price: 250 }],
  },
  {
    id: 'cider',
    name: 'Cidre FIXTURE',
    shopName: 'FIXTURE Cider',
    options: [
      { id: 'single', label: "À l'unité", shopLabel: 'Single', price: 22 },
      { id: 'pack', label: 'Pack de 6', shopLabel: 'Pack of 6', price: null },
    ],
  },
];

const products = readdirSync('src/content/products').map((file) => ({
  ...(JSON.parse(readFileSync(join('src/content/products', file), 'utf8')) as {
    category: string;
    options: { id: string; price: number | null; pack?: { of: string; count: number } }[];
  }),
  id: file.replace('.json', ''),
}));

it('packs hold as many as their name says', () => {
  const packs = products.flatMap(({ id, options }) =>
    options.flatMap((option) => {
      const [, count] = /^(?:pack|box|bag)-of-(\d+)/.exec(option.id) ?? [];
      return count
        ? [{ name: `${id}, ${option.id}`, count: Number(count), pack: option.pack }]
        : [];
    }),
  );
  expect(packs.length).toBeGreaterThan(0);
  expect(packs.filter(({ count, pack }) => pack?.count !== count)).toEqual([]);
});

// It happens when only the price of one is changed.
it('packs never cost more than the same goods one by one', () => {
  const tooDear = products.flatMap(({ id, options }) =>
    options.flatMap(({ id: size, price, pack }) => {
      const single = options.find((option) => option.id === pack?.of)?.price;
      return pack && single && price && price > pack.count * single ? [`${id}, ${size}`] : [];
    }),
  );
  expect(tooDear).toEqual([]);
});

describe('phone', () => {
  it('accepts nine digits after +233 and nothing else', () => {
    expect(isValidGhanaPhone('+233244000111')).toBe(true);
    expect(isValidGhanaPhone('+23324400011')).toBe(false);
    expect(isValidGhanaPhone('+2332440001112')).toBe(false);
    expect(isValidGhanaPhone('0244000111')).toBe(false);
  });
  it('groups digits for reading', () => {
    expect(formatPhone('+233244000111')).toBe('+233 24 400 0111');
  });
});

describe('price', () => {
  it('was compared with the shop on a day that has been', () => {
    expect(new Date(site.pricesChecked).toISOString().slice(0, 10)).toBe(site.pricesChecked);
    expect(new Date(site.pricesChecked).getTime()).toBeLessThanOrEqual(Date.now());
  });

  it('formats cedis', () => {
    expect(formatPrice(1250, en.formatLocale)).toBe('GH₵1,250');
    expect(formatPrice(7.5, en.formatLocale)).toBe('GH₵7.50');
  });
  it('writes amounts the French way for French readers', () => {
    expect(formatPrice(1250, fr.formatLocale)).toMatch(/^GH₵1\s250$/);
    expect(formatPrice(7.5, fr.formatLocale)).toBe('GH₵7,50');
  });
  it('says "From" only when prices differ, and never shows an unknown price as zero', () => {
    expect(priceLabel([{ price: 80 }, { price: 80 }], en)).toBe('GH₵80');
    expect(priceLabel([{ price: 125 }, { price: 22 }], en)).toBe('From GH₵22');
    expect(priceLabel([{ price: 35 }, { price: null }], en)).toBe('GH₵35');
    expect(priceLabel([{ price: null }], en)).toBe('Ask price');
  });

  it('has a cheapest and a dearest, which may be the same', () => {
    const range = priceRange([{ price: 90 }, { price: null }, { price: 7.5 }, { price: 480 }]);
    expect(range).toEqual({ cheapest: { price: 7.5 }, dearest: { price: 480 } });
    expect(priceRange([{ price: 65 }])).toEqual({
      cheapest: { price: 65 },
      dearest: { price: 65 },
    });
    expect(priceRange([{ price: null }])).toBeUndefined();
  });

  it('has a small letter inside a sentence', () => {
    expect(priceInSentence([{ price: 125 }, { price: 22 }], en)).toBe('from GH₵22');
    expect(priceInSentence([{ price: 125 }, { price: 22 }], fr)).toBe('dès GH₵22');
    expect(priceInSentence([{ price: 80 }], en)).toBe('GH₵80');
  });

  it('is put into the first sentence of a post, without the packs', () => {
    const bars = [{ price: 30 }, { price: 15 }, { price: null }];
    const box = { price: 300, pack: { of: 'bar', count: 10 } };
    const say = '{from} to {to} a bar.';
    expect(withPrices(say, [...bars, box], en.formatLocale)).toBe('GH₵15 to GH₵30 a bar.');
    expect(withPrices('From {from}.', bars, en.formatLocale)).toBe('From GH₵15.');
    expect(withPrices(say, [{ price: null }], en.formatLocale)).toBe('');
  });
});

describe('basket', () => {
  it('adds, caps and removes', () => {
    const gin = { productId: 'gin', optionId: 'bottle' };
    let lines = setQuantity([], 'gin', 'bottle', 2);
    expect(lines).toEqual([{ ...gin, quantity: 2 }]);
    expect(quantityOf(lines, gin)).toBe(2);
    expect(quantityOf(lines, { ...gin, optionId: 'pack' })).toBe(0);
    lines = setQuantity(lines, 'gin', 'bottle', 5000);
    expect(quantityOf(lines, gin)).toBe(MAX_QUANTITY);
    expect(setQuantity(lines, 'gin', 'bottle', 0)).toEqual([]);
  });
  describe('when a plan fills it', () => {
    const malt = { productId: 'malt', optionId: 'pack', quantity: 12 };
    const cola = { productId: 'cola', optionId: 'can', quantity: 150 };
    const party = (...lines: BasketLine[]) => ({ plan: 'party', lines }) as const;
    const souvenirs = (...lines: BasketLine[]) => ({ plan: 'souvenirs', lines }) as const;

    it('takes the new answer in the place of the old one, also in a later visit', () => {
      const once = fillBasket([], party(malt));
      expect(once).toEqual([{ ...malt, planned: { party: 12 } }]);
      const later = parseBasket(JSON.stringify(once));
      expect(fillBasket(later, party(malt))).toEqual(once);
      expect(fillBasket(later, party(cola))).toEqual([{ ...cola, planned: { party: 150 } }]);
    });
    it('keeps what customers put there on their own', () => {
      const gin = { productId: 'gin', optionId: 'bottle', quantity: 1 };
      const own = [gin, { ...malt, quantity: 30 }];
      const filled = fillBasket(own, party(malt));
      expect(filled).toEqual([gin, { ...malt, quantity: 42, planned: { party: 12 } }]);
      expect(fillBasket(filled, party(cola))).toEqual([
        ...own,
        { ...cola, planned: { party: 150 } },
      ]);
    });
    it('follows what customers change by hand afterwards', () => {
      const filled = fillBasket([], party(malt));
      const more = setQuantity(filled, 'malt', 'pack', 15);
      expect(fillBasket(more, party(malt))[0]?.quantity).toBe(15);
      expect(fillBasket(more, party(cola))[0]).toEqual({ ...malt, quantity: 3 });
      const fewer = setQuantity(filled, 'malt', 'pack', 5);
      expect(fillBasket(fewer, party(malt))).toEqual(filled);
    });
    it('lets the drinks and the souvenirs of one event stand side by side', () => {
      const water = { productId: 'water', optionId: 'bottle', quantity: 50 };
      const gifts = { ...water, quantity: 25 };
      const both = fillBasket(fillBasket([], party(malt, water)), souvenirs(gifts));
      const planned = { party: 50, souvenirs: 25 };
      expect(both).toEqual([
        { ...malt, planned: { party: 12 } },
        { ...water, quantity: 75, planned },
      ]);
      // Either plan can change its mind without touching the other, in this visit and in the next.
      const later = parseBasket(JSON.stringify(both));
      expect(fillBasket(later, souvenirs(gifts))).toEqual(both);
      expect(fillBasket(later, souvenirs())).toEqual(fillBasket([], party(malt, water)));
      expect(fillBasket(later, party())).toEqual(fillBasket([], souvenirs(gifts)));
    });
    it('never takes away what the other plan still needs', () => {
      const water = { productId: 'water', optionId: 'bottle', quantity: 50 };
      const gifts = { ...water, quantity: 25 };
      const both = fillBasket(fillBasket([], party(water)), souvenirs(gifts));
      // The customer has made the 75 smaller by hand, and the party needs all that is left.
      for (const quantity of [20, 35]) {
        const fewer = setQuantity(both, 'water', 'bottle', quantity);
        expect(fillBasket(fewer, souvenirs())).toEqual([
          { ...water, quantity, planned: { party: quantity } },
        ]);
      }
      // Nobody can order more than the list holds, even if two plans ask for it.
      const many = { ...water, quantity: MAX_QUANTITY };
      const full = fillBasket(fillBasket([], party(many)), souvenirs(many));
      expect(full[0]?.quantity).toBe(MAX_QUANTITY);
      expect(fillBasket(full, souvenirs())).toEqual(fillBasket([], party(many)));
    });
  });
  it('drops damaged saved data', () => {
    expect(parseBasket('not json')).toEqual([]);
    expect(parseBasket('{"a":1}')).toEqual([]);
    expect(parseBasket('[null,{"productId":"gin","optionId":"bottle","quantity":-1}]')).toEqual([]);
  });
  it('keeps the goods when only the note about the plans is damaged', () => {
    const gin = { productId: 'gin', optionId: 'bottle', quantity: 2 };
    for (const planned of [{ party: '2' }, { party: 0 }, { other: 1 }, null, 2, 'party'])
      expect(parseBasket(JSON.stringify([{ ...gin, planned }]))).toEqual([gin]);
    const planned = { party: 1, souvenirs: -1, other: 1 };
    const saved = JSON.stringify([{ ...gin, planned, price: 1 }]);
    expect(parseBasket(saved)).toEqual([{ ...gin, planned: { party: 1 } }]);
  });
  it('drops products no longer sold and totals only known prices', () => {
    const lines = resolveBasket(
      [
        { productId: 'gin', optionId: 'bottle', quantity: 2 },
        { productId: 'cider', optionId: 'pack', quantity: 1 },
        { productId: 'gone', optionId: 'bottle', quantity: 1 },
      ],
      catalogue,
    );
    expect(lines).toHaveLength(2);
    // A product that comes in one size only needs no label.
    expect(lines.map(({ optionLabel }) => optionLabel)).toEqual([null, 'Pack de 6']);
    expect(lines.map(({ name }) => name)).toEqual(['Gin FIXTURE', 'Cidre FIXTURE']);
    expect(basketTotal(lines)).toEqual({ total: 500, hasUnknownPrices: true });
  });
});

describe('WhatsApp order', () => {
  const details = {
    name: ' FIXTURE\nName ',
    handover: 'rider',
    where: '',
    date: '2027-01-04',
    hour: 16,
    note: '',
  } as const;

  it('lists items, options and missing prices, always in English', () => {
    const lines = resolveBasket(
      [
        { productId: 'gin', optionId: 'bottle', quantity: 2 },
        { productId: 'cider', optionId: 'pack', quantity: 1 },
      ],
      catalogue,
    );
    expect(orderMessage(lines, details)).toBe(
      [
        "Hello Joyce's Choice, I would like to order:",
        '- 2 x FIXTURE Gin: GH₵500',
        '- 1 x FIXTURE Cider (Pack of 6): price?',
        '',
        'Total so far: GH₵500. Please confirm the missing prices.',
        '',
        'Name: FIXTURE Name',
        'I will send my own rider',
        'When: Monday 4 January, between 4pm and 5pm',
        '',
        'Please confirm what is in stock before anybody sets off.',
      ].join('\n'),
    );
  });
  it('includes a note and says when the customer is collecting', () => {
    const text = orderMessage([], {
      ...details,
      handover: 'collect',
      where: 'FIXTURE Street',
      note: 'Cold please',
    });
    expect(text).toContain('I will collect it myself');
    expect(text).toContain('Note: Cold please');
    expect(text).not.toContain('FIXTURE Street');
  });
  it('sends the address only when the shop is asked to find a rider', () => {
    const text = orderMessage([], {
      ...details,
      handover: 'findRider',
      where: ` FIXTURE\nStreet ${'x'.repeat(500)}`,
    });
    const place = text.split('\n').find((part) => part.startsWith('Bring it to: FIXTURE Street x'));
    expect(place).toHaveLength('Bring it to: '.length + ORDER_LIMITS.where);
    // Who pays what, and when, must be clear to the shop and to the customer.
    expect(text).toContain('I pay for my order first, and I pay the rider when they arrive.');
  });
  it('makes the same message available as a text', () => {
    expect(smsUrl('+233244000111', 'Black & White')).toBe(
      'sms:+233244000111?&body=Black%20%26%20White',
    );
  });
  it('can be sent when the limit cuts an emoji in two', () => {
    const note = 'x'.repeat(ORDER_LIMITS.note - 1);
    const text = orderMessage([], { ...details, note: `${note}🍾` });
    expect(new URL(whatsappUrl('+233244000111', text)).searchParams.get('text')).toContain(note);
    expect(smsUrl('+233244000111', text)).toContain(note);
  });
  it('encodes the message safely', () => {
    const url = new URL(whatsappUrl('+233244000111', 'Black & White?\nYes'));
    expect(url.pathname).toBe('/233244000111');
    expect(url.searchParams.get('text')).toBe('Black & White?\nYes');
  });
});

describe('search', () => {
  it('ignores case, accents and apostrophes, and needs every word', () => {
    expect(matchesSearch("Jack Daniel's Old No. 7", 'JACK daniels')).toBe(true);
    expect(matchesSearch('Rosé wine', 'rose')).toBe(true);
    expect(matchesSearch("Jack Daniel's", 'jack walker')).toBe(false);
    expect(matchesSearch('anything', '  ')).toBe(true);
  });
});

describe('opening hours', () => {
  const hours = { days: [1, 2, 3, 4, 5, 6], opens: 9, closes: 20 };
  const at = (time: string, closedOn: string[] = []) =>
    openStatus(new Date(time), { ...hours, closedOn }, 'Africa/Accra', en.hours);
  it.each([
    ['2026-12-28T08:59:00Z', false, 'Closed now, opens 9am today'],
    ['2026-12-28T09:00:00Z', true, 'Open now, until 8pm'],
    ['2026-12-28T20:00:00Z', false, 'Closed now, opens 9am tomorrow'],
    ['2027-01-02T21:00:00Z', false, 'Closed now, opens 9am Monday'],
    ['2027-01-03T12:00:00Z', false, 'Closed now, opens 9am tomorrow'],
  ])('%s', (time, open, text) => {
    expect(at(time)).toEqual({ open, text });
  });
  it('leave out single days on which the shop is closed', () => {
    const holiday = ['2027-01-01'];
    const closed = (text: string) => ({ open: false, text });
    expect(at('2026-12-31T21:00:00Z', holiday)).toEqual(closed('Closed now, opens 9am Saturday'));
    expect(at('2027-01-01T12:00:00Z', holiday)).toEqual(closed('Closed now, opens 9am tomorrow'));
    expect(at('2027-01-02T12:00:00Z', holiday).open).toBe(true);
  });
  it('do not name a weekday when the shop is closed for longer than a week', () => {
    const longBreak = Array.from({ length: 10 }, (_, day) => daysAfter('2027-01-01', day));
    expect(at('2026-12-31T21:00:00Z', longBreak).text).toBe('Closed');
  });
  it('have closed days that exist and are written with the year first', () => {
    for (const date of site.hours.closedOn) expect(daysAfter(date, 0)).toBe(date);
  });
});

describe('days and hours to collect an order', () => {
  const hours = { days: [1, 2, 3, 4, 5, 6], opens: 9, closes: 20, closedOn: ['2027-01-06'] };
  const at = (time: string, zone = 'Africa/Accra') => pickupDays(new Date(time), hours, zone);

  it('starts with the next full hour of today', () => {
    const [today, tomorrow] = at('2026-12-31T16:20:00Z');
    expect(today).toEqual({ date: '2026-12-31', ahead: 0, hours: [17, 18, 19] });
    expect(tomorrow).toMatchObject({ date: '2027-01-01', ahead: 1 });
    expect(tomorrow?.hours).toEqual([9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]);
  });
  it('offers the whole day before the shop opens', () => {
    expect(at('2026-12-31T06:00:00Z')[0]?.hours[0]).toBe(9);
  });
  it('leaves out Sundays, and today when there is no full hour left', () => {
    const days = at('2027-01-02T19:05:00Z');
    expect(days).toHaveLength(PICKUP.days);
    expect(days[0]).toMatchObject({ date: '2027-01-04', ahead: 2 });
    expect(days.map(({ date }) => new Date(date).getUTCDay())).not.toContain(0);
  });
  it('leaves out single days on which the shop is closed, and offers a later one instead', () => {
    const dates = at('2027-01-04T10:00:00Z').map(({ date }) => date);
    expect(dates).not.toContain('2027-01-06');
    expect(dates).toHaveLength(PICKUP.days);
  });
  it("uses the shop's clock, wherever the visitor is", () => {
    // Half past eleven at night in Accra on Thursday is already Friday in Paris.
    expect(at('2026-12-31T23:30:00Z')[0]?.date).toBe('2027-01-01');
    expect(at('2026-12-31T23:30:00Z', 'Europe/Paris')[0]?.ahead).toBe(0);
  });
  it('writes the day in the language of the reader', () => {
    expect(dayName('2027-01-04', en.formatLocale)).toBe('Monday 4 January');
    expect(dayName('2027-01-04', fr.formatLocale)).toBe('lundi 4 janvier');
  });
});

describe('films', () => {
  // Three panels, each 1,000 dots tall, with the line at 600 and a dead zone of 50 below it.
  const panelFor = (scrolled: number, now: number) =>
    panelAt(
      [0, 1000, 2000].map((top) => top - scrolled),
      600,
      now,
      50,
    );

  it('belong to the panel that has risen above the line', () => {
    expect(panelFor(0, 0)).toBe(0);
    expect(panelFor(399, 0)).toBe(0);
    expect(panelFor(401, 0)).toBe(1);
    expect(panelFor(5000, 0)).toBe(2);
    expect(panelFor(-200, 2)).toBe(0);
  });
  it('do not go back and forth when a finger trembles', () => {
    // 380 is just below the line. Going down nothing has happened yet, coming back up it still counts.
    expect(panelFor(380, 0)).toBe(0);
    expect(panelFor(380, 1)).toBe(1);
    expect(panelFor(340, 1)).toBe(0);
  });
  it('run at their own speed for the last stop and faster when there is more to catch up', () => {
    expect([1, 2, 9, -1, -2].map(speedFor)).toEqual([1, 2, FILM.fastest, 1, 2]);
  });
  it('that stand still are timed in the same way on slow and fast screens', () => {
    for (const perSecond of [30, 60, 120]) {
      let standing = 0;
      for (let picture = 0; picture < perSecond; picture += 1)
        standing = standingFor(standing, false, 1000 / perSecond);
      // One second has passed.
      expect(standing).toBeCloseTo(1000);
    }
  });
  it('are not given up because they move again or the page was out of sight', () => {
    const hour = 3_600_000;
    expect(standingFor(FILM.start - 1, true, FILM.gap)).toBe(0);
    expect(standingFor(0, false, hour)).toBeLessThan(FILM.start);
  });
  it('know the last stop that they have reached', () => {
    const stops = [0.1, 1.5, 2.9];
    expect([0, 0.1, 1.49, 1.5, 9].map((seconds) => stopAt(seconds, stops))).toEqual([
      0, 0, 0, 1, 2,
    ]);
  });
});

describe('pictures of products', () => {
  it('are as wide as the height of the shelf lets them be', () => {
    const { widths, sizes } = pictureSizes('card', { width: 300, height: 1000 });
    expect(sizes).toBe('(min-width: 119rem) 4.41vw, (min-width: 64rem) 5.25rem, 3.9rem');
    // 5.25rem is 84 pixels. The other two are for sharper screens.
    expect(widths).toEqual([84, 126, 189]);
  });
  it('that are wide and low are as wide as their column', () => {
    expect(pictureSizes('card', { width: 1000, height: 372 }).sizes).toMatch(/ 14rem, 10\.5rem$/);
  });
  it('are never made larger than the photo that we have', () => {
    expect(pictureSizes('page', { width: 100, height: 300 }).widths).toEqual([100]);
  });
});

describe('words about opening hours', () => {
  it.each([
    ['English', en.hours],
    ['French', fr.hours],
  ])('in %s agree with the constants', (_, { label, closedDay, days, clock }) => {
    const { days: open, opens, closes } = site.hours;
    // "Monday to Saturday" is only true while the shop opens on days in a row.
    expect([...open]).toEqual(open.map((_, index) => open[0] + index));
    for (const word of [days[open[0]], days[open.at(-1)!], clock(opens), clock(closes)]) {
      expect(label).toContain(word);
    }
    const closed = days.filter((_, day) => !(open as readonly number[]).includes(day));
    for (const day of closed) expect(closedDay).toContain(day);
  });
});

describe('structured data', () => {
  it('leaves a product out when no price is known', () => {
    const base = { name: 'FIXTURE', brand: 'B', summary: 'S', inStock: true };
    const url = new URL('https://example.com');
    expect(productData(url, '/p/', { ...base, options: [{ label: 'x', price: null }] })).toBeNull();
    expect(
      productData(url, '/p/', { ...base, options: [{ label: 'x', price: 5 }] })?.offers,
    ).toMatchObject([{ price: 5, priceCurrency: 'GHS' }]);
  });
  it('lists every picture with its full address, and none when there is none', () => {
    const base = { name: 'FIXTURE', summary: 'S', inStock: true };
    const product = { ...base, options: [{ label: 'x', price: 5 }] };
    const url = new URL('https://example.com');
    expect(productData(url, '/p/', product, ['/a.jpg', '/b.jpg'])).toMatchObject({
      image: ['https://example.com/a.jpg', 'https://example.com/b.jpg'],
    });
    expect(productData(url, '/p/', product)).not.toHaveProperty('image');
  });
});

describe('address of the site', () => {
  const build = 'https://0a1b2c3d.fixture-shop.pages.dev';
  it('is the one for customers, not the one of a single build', () => {
    expect(siteAddress({ CF_PAGES_URL: build })).toBe('https://fixture-shop.pages.dev');
    // In case Cloudflare leaves out the part for the build one day.
    expect(siteAddress({ CF_PAGES_URL: 'https://fixture-shop.pages.dev' })).toBe(
      'https://fixture-shop.pages.dev',
    );
  });
  it("is the shop's own domain once there is one", () => {
    const own = 'https://fixture-shop.example';
    expect(siteAddress({ SITE_URL: own, CF_PAGES_URL: build })).toBe(own);
  });
  it('is unknown on a computer that nobody told', () => {
    expect(siteAddress({})).toBeUndefined();
  });
});

describe('drink finder', () => {
  const drink = (id: string, category: string, price: number | null): Candidate => ({
    id,
    category,
    price,
    tastes: ['sweet'],
  });
  const drinks = [
    drink('cheap-wine', 'wine', 80),
    drink('good-wine', 'wine', 120),
    drink('sweet-whisky', 'whisky', 350),
    drink('unpriced', 'wine', null),
    { ...drink('dry', 'wine', 90), tastes: ['dry'] } as Candidate,
  ];

  it('puts the best category for the occasion first', () => {
    const { picks } = findDrinks(drinks, { occasion: 'gift', taste: 'sweet', max: null });
    expect(picks[0]).toBe('sweet-whisky');
    expect(picks).not.toContain('dry');
  });
  it('keeps to the budget and leaves out unknown prices', () => {
    expect(findDrinks(drinks, { occasion: 'dinner', taste: 'sweet', max: 100 })).toEqual({
      picks: ['cheap-wine'],
      overBudget: false,
    });
  });
  it('says so when nothing fits the budget', () => {
    const result = findDrinks(drinks, { occasion: 'dinner', taste: 'sweet', max: 10 });
    expect(result).toEqual({
      picks: ['cheap-wine', 'good-wine', 'sweet-whisky'],
      overBudget: true,
    });
  });
  it('returns nothing when no drink has the taste', () => {
    const result = findDrinks(drinks, { occasion: 'gift', taste: 'bitter', max: null });
    expect(result).toEqual({ picks: [], overBudget: false });
  });
});

describe('party calculator', () => {
  const party = { ...PARTY.defaults, guests: 100, withSpirits: false };

  it.each([
    [20, 4],
    [50, 10],
    [100, 20],
  ])('agrees with the blog table for %i guests', (guests, wine) => {
    expect(planParty({ ...party, guests }).wine).toBe(wine);
  });
  it('splits wine and spirits', () => {
    // 100 drinks: 30 spirits (2 bottles of 25) and 70 glasses of wine (14 bottles of 5).
    expect(planParty({ ...party, withSpirits: true })).toMatchObject({ wine: 14, spirits: 2 });
  });
  it('gives everybody water and something soft', () => {
    expect(planParty(party)).toMatchObject({ soft: 150, water: 100 });
  });
  it('counts one bottle and several in words that fit', () => {
    expect([1, 2].map(en.party.lines.spirits)).toEqual(['bottle of spirits', 'bottles of spirits']);
    expect([0, 1, 2].map(fr.party.lines.wine)).toEqual([
      'bouteille de vin',
      'bouteille de vin',
      'bouteilles de vin',
    ]);
  });

  const sizes = (packPrice: number) => [
    { id: 'bottle', label: 'Bottle', price: 7, forParty: true },
    {
      id: 'pack',
      label: 'Pack',
      price: packPrice,
      forParty: true,
      pack: { of: 'bottle', count: 12 },
    },
    { id: 'litre', label: '1 litre', price: 35, forParty: false },
    { id: 'can', label: 'Can', price: null, forParty: true },
  ];
  const buy = (bottles: number, packPrice = 84) => {
    const [choice] = partyChoices('cola', sizes(packPrice));
    const lines = linesFor(bottles, choice!);
    return [inWords(lines).replaceAll('\u00a0', ' '), costOf(lines)];
  };
  it('offers the sizes for a party that have a price, each with its pack', () => {
    const choices = partyChoices('cola', sizes(84));
    expect(choices.map(({ optionId, pack }) => [optionId, pack?.optionId])).toEqual([
      ['bottle', 'pack'],
    ]);
  });
  it('buys full packs, and single bottles for the rest', () => {
    expect(buy(150)).toEqual(['12 × Pack + 6 × Bottle', 1050]);
    expect(buy(24)).toEqual(['2 × Pack', 168]);
    expect(buy(5)).toEqual(['5 × Bottle', 35]);
    expect(buy(0)).toEqual(['', 0]);
  });
  it('buys one more pack when that costs no more than the single bottles', () => {
    expect(buy(23, 60)).toEqual(['2 × Pack', 120]);
    expect(buy(20, 60)).toEqual(['1 × Pack + 8 × Bottle', 116]);
  });
  it('starts with bottles that the shop sells', () => {
    for (const { id, categories } of PARTY_KINDS) {
      const { category } = products.find((product) => product.id === PARTY.suggest[id])!;
      expect(categories).toContain(category);
    }
  });
  it('draws a crate for every full or started crate of bottles', () => {
    const { wine } = PARTY.crate;
    expect([0, 1, wine, wine + 1].map((bottles) => crateCount('wine', bottles))).toEqual([
      0, 1, 1, 2,
    ]);
  });
  it('copes with empty and silly numbers', () => {
    const plan = planParty({ ...party, guests: Number.NaN, drinkersPercent: 900, drinksEach: 99 });
    expect(plan).toMatchObject({ guests: 1, drinkers: 1, wine: 1 });
  });
});

describe('languages', () => {
  it('moves between English and French addresses', () => {
    expect(localPath('en', '/shop/')).toBe('/shop/');
    expect(localPath('fr', '/shop/')).toBe('/fr/shop/');
    expect(plainPath('/fr/shop/')).toBe('/shop/');
    expect(plainPath('/fr/')).toBe('/');
    expect(languageOf('/fr/shop/')).toBe('fr');
    // A page whose name only starts with "fr" is still English.
    expect(languageOf('/fresh/')).toBe('en');
  });
  it('notices words that are missing or empty', () => {
    expect(findGaps({ a: 'x', b: { c: 'y' } }, { a: 'z', b: { c: 'w' } })).toEqual([]);
    expect(findGaps({ a: 'x', b: { c: 'y' } }, { a: ' ', b: {} })).toEqual([
      'a: empty',
      'b.c: missing',
    ]);
    expect(findGaps({ a: (name: string) => `Add ${name}` }, { a: () => ' ' })).toEqual([
      'a: empty',
    ]);
    expect(onlyInOne(['a', 'b'], ['b', 'c'])).toEqual(['a', 'c']);
  });
  it('notices French punctuation that could land alone on a line', () => {
    expect(plainFrenchSpaces({ a: 'Pour quand ?', b: { c: 'Pour quand\u00a0?' } })).toEqual(['a']);
    expect(plainFrenchSpaces({ a: '« Prix\u00a0»' })).toEqual(['a']);
    expect(plainFrenchSpaces({ a: (name: string) => `Ajouter : ${name}` })).toEqual(['a']);
  });
});

describe('design tokens', () => {
  const read = (path: string) => readFileSync(path, 'utf8');
  const tokens = read('src/styles/tokens.css');
  /** Only pages with an invitation load these. */
  const looks = read('src/styles/looks/tokens.css');
  const token = (name: string) => tokens.match(new RegExp(`--${name}: (#\\w{6})`))![1]!;
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(astro|css|ts)$/.test(file) && !/tokens\.css|constants/.test(file))
    .map((file) => ({ file, code: read(join('src', file)) }));

  it('are the only place with colours', () => {
    const found = files.filter(({ code }) =>
      /#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})\b|\b(?:rgb|hsl)a?\(/i.test(code),
    );
    expect(found.map(({ file }) => file)).toEqual([]);
  });
  it('are the only place with sizes', () => {
    // CSS does not allow tokens in @media and @container rules, so those lines are left out.
    const sizes = files.flatMap(({ file, code }) => {
      const css = file.endsWith('.css') ? code : (code.split('<style>')[1] ?? '');
      return css
        .split('\n')
        .filter((line) => /\d(rem|px)\b/.test(line) && !/@(media|container)/.test(line))
        .map((line) => `${file}: ${line.trim()}`);
    });
    expect(
      sizes.filter((line) => !line.includes('width: 1px') && !line.includes('height: 1px')),
    ).toEqual([]);
  });
  it('are all defined', () => {
    // A misspelt name is not an error in CSS, it is silently ignored. A file may also use names of its
    // own, and those of the styles that whole pages share.
    const names = (code: string) => [...code.matchAll(/(--[\w-]+):/g)].map((match) => match[1]);
    const shared = ['global.css', 'looks/card.css'].map((file) => read(`src/styles/${file}`));
    const known = [tokens, looks, ...shared].flatMap(names);
    const unknown = files.flatMap(({ file, code }) => {
      const own = [...known, ...names(code)];
      return [...code.matchAll(/var\((--[\w-]+)\)/g)]
        .filter((match) => !own.includes(match[1]))
        .map((match) => `${file}: ${match[1]}`);
    });
    expect(unknown).toEqual([]);
  });
  it('match the colour given to the browser and the app icon file', () => {
    expect(THEME_COLOUR).toBe(token('awning'));
    const manifest = JSON.parse(read('public/site.webmanifest'));
    expect(manifest).toMatchObject({
      theme_color: token('awning'),
      background_color: token('shelf'),
    });
  });
  it.each([
    ['ink', 'shelf'],
    ['ink', 'shade'],
    ['ink', 'wall'],
    ['ink', 'wall-lit'],
    ['ink', 'wall-pale'],
    ['ink', 'sun'],
    ['ink', 'sun-pale'],
    ['ink-soft', 'shelf'],
    ['ink-soft', 'shade'],
    ['awning-deep', 'shelf'],
    ['awning-deep', 'sun-pale'],
    ['ink-soft', 'sun-pale'],
    ['wall-deep', 'shelf'],
    ['shelf', 'awning'],
    ['shelf', 'awning-deep'],
    ['shelf', 'leaf'],
    ['shelf', 'leaf-deep'],
    ['shelf', 'wall-deep'],
    ['shelf', 'ink'],
    ['shelf', 'night'],
    ['mist', 'night'],
    ['wall-pale', 'wall-deep'],
    ['sun', 'wall-deep'],
    ['sun', 'ink'],
  ])('%s is readable on %s', (text, background) => {
    expect(contrast(token(text), token(background))).toBeGreaterThanOrEqual(4.5);
  });
  it('keep large painted letters readable on the wall', () => {
    // WCAG asks for 3 instead of 4.5 once letters are 24 pixels tall. The outline is wall-pale.
    for (const paint of ['wall', 'wall-lit', 'wall-pale']) {
      expect(contrast(token('awning-deep'), token(paint))).toBeGreaterThanOrEqual(3);
    }
  });
});

/** Contrast ratio as WCAG 2.2 defines it. */
function contrast(first: string, second: string): number {
  const light = (hex: string) => {
    const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
      const value = parseInt(hex.slice(start, start + 2), 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [dark = 0, bright = 0] = [light(first), light(second)].sort((a, b) => a - b);
  return (bright + 0.05) / (dark + 0.05);
}
