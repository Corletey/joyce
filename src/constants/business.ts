/** Facts about the business that may change. Words shown on screen live in src/i18n instead. */
export const site = {
  name: "Joyce's Choice",
  /** Other ways to write it, for search engines. */
  otherNames: ["Joyce's Choice Wine & Spirits", 'Joyces Choice'],
  currency: 'GHS',
  currencySymbol: 'GH₵',
  /** For search engines, in their language, which is English. */
  payment: 'Mobile money, cash',
  /**
   * International format: +233 followed by nine digits.
   * `npm run build:production` refuses to run if the number is not valid.
   */
  phone: '+233264655185',
  address: {
    area: 'Sissanso, Bomso',
    city: 'Kumasi',
    region: 'Ashanti Region',
    countryCode: 'GH',
    plusCode: 'MCP7+RP9 Kumasi',
    // GhanaPost GPS. The K is correct: the owner confirmed it on 30 December 2026.
    digital: 'AO-K193-9745',
  },
  geo: { latitude: 6.687031, longitude: -1.585639 },
  /**
   * Days use 0 for Sunday to 6 for Saturday, as JavaScript does. Hours are 24-hour. `closedOn` lists
   * single days on which the shop stays shut, such as '2027-03-06'. The year comes first.
   */
  hours: { days: [1, 2, 3, 4, 5, 6], opens: 9, closes: 20, closedOn: [] as string[] },
  timeZone: 'Africa/Accra',
  /** The day on which somebody last compared every price here with the shop. The price list shows it. */
  pricesChecked: '2027-01-01',
  /** Full profile links (Google Business Profile, Facebook, Instagram). Search engines use them. */
  profiles: [] as string[],
  /**
   * The code by which Google Search Console knows that the site is ours. It is not a secret.
   * docs/seo-and-google.md says where to find it.
   */
  googleCheck: '' as string,
} as const;

/** Opens turn-by-turn directions in Google Maps. */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.latitude},${site.geo.longitude}`;

/** The streets on the drawn map come from here. The licence asks for a link to this page. */
export const mapDataUrl = 'https://www.openstreetmap.org/copyright';
