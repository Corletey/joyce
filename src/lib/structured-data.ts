import { directionsUrl, site } from '../constants/index.ts';
import type { Text } from '../i18n/en.ts';
import type { Language } from '../i18n/languages.ts';
import { WEEKDAYS } from './hours.ts';
import { isValidGhanaPhone } from './phone.ts';

/**
 * Structured data: facts about the page in a form search engines read (schema.org, JSON-LD).
 * Only state what the page itself shows. Never add ratings or reviews that do not exist.
 */
const twoDigits = (hour: number) => `${String(hour).padStart(2, '0')}:00`;

export function shopData(baseUrl: URL, t: Text) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LiquorStore',
    '@id': new URL('/#shop', baseUrl).href,
    name: site.name,
    description: t.description,
    url: baseUrl.href,
    image: new URL('/og.jpg', baseUrl).href,
    logo: new URL('/icon-512.png', baseUrl).href,
    // A wrong number in search results is worse than none.
    ...(isValidGhanaPhone(site.phone) && { telephone: site.phone }),
    currenciesAccepted: site.currency,
    paymentAccepted: site.payment,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.address.area}. ${t.streets}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.digital,
      addressCountry: site.address.countryCode,
    },
    geo: { '@type': 'GeoCoordinates', ...site.geo },
    hasMap: directionsUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: site.hours.days.map((day) => WEEKDAYS[day]),
        opens: twoDigits(site.hours.opens),
        closes: twoDigits(site.hours.closes),
      },
      // Search engines read "from midnight to midnight" as closed all day.
      ...site.hours.closedOn.map((date) => ({
        '@type': 'OpeningHoursSpecification',
        validFrom: date,
        validThrough: date,
        opens: twoDigits(0),
        closes: twoDigits(0),
      })),
    ],
    ...(site.profiles.length > 0 && { sameAs: site.profiles }),
  };
}

/** The name that search engines show above the address of the site. */
export function siteData(baseUrl: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    alternateName: [...site.otherNames, baseUrl.hostname],
    url: baseUrl.href,
  };
}

export function breadcrumbData(baseUrl: URL, trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: new URL(path, baseUrl).href,
    })),
  };
}

export function postData(
  baseUrl: URL,
  path: string,
  lang: Language,
  post: { title: string; description: string; published: Date; updated?: Date },
  image: string,
) {
  const shop = { '@type': 'Organization', name: site.name, url: baseUrl.href };
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    inLanguage: lang,
    image: new URL(image, baseUrl).href,
    datePublished: post.published.toISOString(),
    dateModified: (post.updated ?? post.published).toISOString(),
    author: shop,
    publisher: shop,
    mainEntityOfPage: new URL(path, baseUrl).href,
  };
}

interface ProductInput {
  name: string;
  /** Missing for goods without a brand, such as cloth. */
  brand?: string | undefined;
  summary: string;
  inStock: boolean;
  options: { label: string; price: number | null }[];
}

/** Google needs a price for product results, so products without one return null. */
export function productData(
  baseUrl: URL,
  path: string,
  product: ProductInput,
  images: string[] = [],
) {
  const url = new URL(path, baseUrl).href;
  const offers = product.options.flatMap(({ label, price }) =>
    price === null
      ? []
      : [
          {
            '@type': 'Offer',
            name: label,
            price,
            priceCurrency: site.currency,
            availability: `https://schema.org/${product.inStock ? 'InStock' : 'OutOfStock'}`,
            url,
            seller: { '@type': 'Organization', name: site.name, url: baseUrl.href },
          },
        ],
  );
  if (offers.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.summary,
    ...(product.brand && { brand: { '@type': 'Brand', name: product.brand } }),
    ...(images.length > 0 && { image: images.map((image) => new URL(image, baseUrl).href) }),
    offers,
  };
}
