import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join, sep } from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { INDEX_NOW, SHARE_PICTURE, site } from '../../src/constants/index.ts';
import { languageOf, LANGUAGES, localPath, plainPath, texts } from '../../src/i18n/index.ts';
import type { PageList } from '../../src/lib/index-now.ts';
import { EVENT_KINDS, guestPath } from '../../src/lib/invitation.ts';
import { formatPrice } from '../../src/lib/price.ts';

/** Checks every built page. Run `npm run build` first. */
const dist = 'dist';
if (!existsSync(dist)) throw new Error('No dist folder. Run "npm run build" first.');

const pages = readdirSync(dist, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.html'))
  .map((file) => ({
    path: `/${file
      .split(sep)
      .join('/')
      .replace(/index\.html$/, '')}`,
    html: readFileSync(join(dist, file), 'utf8'),
  }));
const first = (html: string, pattern: RegExp) => html.match(pattern)?.[1] ?? '';
const all = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((m) => m[1] ?? '');

const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const isHidden = (page: { html: string }) => page.html.includes('name="robots" content="noindex"');
/** The guests of a customer may be children. See docs/compliance.md. */
const isForGuests = (path: string) => plainPath(path).startsWith(guestPath());

/**
 * Megabytes for all films that everybody gets. The ones that run backwards come later and only to
 * visitors who stay. People who save data download none.
 */
const FILM_BUDGET = { tall: 3, wide: 5 };

describe('pictures', () => {
  const sources: Record<string, { source: string; rights: string }> =
    readJson('docs/image-sources.json');

  it('of products all have a recorded source, and nothing else does', () => {
    const files = readdirSync('src/assets/products').map((file) => file.replace('.webp', ''));
    expect(Object.keys(sources).sort()).toEqual(files.sort());
  });

  it('of clothes each belong to a product', () => {
    const used = readdirSync('src/content/products').flatMap((file) =>
      (readJson(`src/content/products/${file}`).gallery ?? []).map(({ src }: { src: string }) =>
        basename(src),
      ),
    );
    expect(readdirSync('src/assets/clothes').sort()).toEqual(used.sort());
  });

  it('that move are small enough for a phone on mobile data', () => {
    const MEGABYTE = 1024 * 1024;
    const total = (shape: string) =>
      readdirSync('src/assets/films')
        .filter((file) => file.endsWith(`-${shape}.mp4`) && !file.includes('-back-'))
        .reduce((sum, file) => sum + statSync(join('src/assets/films', file)).size, 0) / MEGABYTE;
    expect(total('tall')).toBeLessThan(FILM_BUDGET.tall);
    expect(total('wide')).toBeLessThan(FILM_BUDGET.wide);
  });

  it('are credited on the page when the licence asks for it', () => {
    for (const [id, { rights }] of Object.entries(sources)) {
      if (!rights.startsWith('CC BY')) continue;
      const { credit } = readJson(`src/content/products/${id}.json`).image;
      for (const lang of LANGUAGES) {
        const page = pages.find(({ path }) => path === localPath(lang, `/products/${id}/`))!;
        for (const part of [credit.name, credit.source, credit.licence, credit.licenceUrl]) {
          expect(page.html).toContain(part);
        }
      }
    }
  });
});

/**
 * Safari follows two hints more literally than Chrome, and our browser tests run in Chrome. With the
 * first, the pictures of a shelf start to load when the shelf is already on the screen. With the
 * second, a film may never get ready.
 */
it('no page keeps pictures or films from an iPhone', () => {
  const styles = readdirSync(join(dist, '_astro'))
    .filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(join(dist, '_astro', file), 'utf8'));
  const code = [...styles, ...pages.map(({ html }) => html)];
  expect(styles.length).toBeGreaterThan(0);
  expect(code.filter((text) => text.includes('content-visibility'))).toEqual([]);
  expect(code.filter((text) => text.includes('preload="none"'))).toEqual([]);
});

describe('robots', () => {
  const groups = readFileSync(join(dist, 'robots.txt'), 'utf8')
    .toLowerCase()
    .split('\n\n')
    .map((group) => ({
      names: all(group, /^user-agent: (.+)$/gm),
      closed: /^disallow: \/$/m.test(group),
    }));
  const isKeptOut = (name: string) =>
    groups.some(({ names, closed }) => closed && names.includes(name.toLowerCase()));

  it('lets nobody train AI on the site', () => {
    for (const name of ['__usage_ai-training', 'Google-Extended', 'GPTBot', 'ClaudeBot', 'CCBot']) {
      expect(isKeptOut(name), name).toBe(true);
    }
  });

  it('lets in the robots that bring customers', () => {
    const searchEngines = ['*', 'Googlebot', 'Googlebot-Image', 'bingbot', 'Applebot'];
    const linkPreviews = ['facebookexternalhit', 'WhatsApp', 'Twitterbot'];
    // They look a shop up when somebody asks an assistant for one, and name it with a link.
    const assistants = [
      'OAI-SearchBot',
      'ChatGPT-User',
      'Claude-SearchBot',
      'Claude-User',
      'PerplexityBot',
      'meta-webindexer',
      'Amzn-SearchBot',
    ];
    for (const name of [...searchEngines, ...linkPreviews, ...assistants]) {
      expect(isKeptOut(name), name).toBe(false);
    }
  });

  it('may show the shop in search results, at its free address too', () => {
    // A rule for pages.dev would hide it. Cloudflare itself hides the test copies of branches.
    expect(readFileSync(join(dist, '_headers'), 'utf8')).not.toMatch(/noindex/i);
  });

  it('on other sites cannot read our files by script', () => {
    // Cloudflare Pages allows it for every file, unless this line takes the permission away.
    expect(readFileSync(join(dist, '_headers'), 'utf8')).toContain(
      '  ! Access-Control-Allow-Origin\n',
    );
  });

  it('of Google find the code that says who owns the site, once there is one', () => {
    const home = pages.find(({ path }) => path === '/')!;
    const code = first(home.html, /name="google-site-verification" content="([^"]*)"/);
    expect(code).toBe(site.googleCheck);
  });
});

describe('links that people share', () => {
  const fact = (html: string, name: string) =>
    first(html, new RegExp(`property="${name}" content="([^"]*)"`));
  const pictureOf = ({ html }: { html: string }) => new URL(fact(html, 'og:image')).pathname;

  it('come with a picture in the shape and size that WhatsApp accepts', async () => {
    const { width, height, most } = SHARE_PICTURE;
    const pictures = [...new Set(pages.map(pictureOf))];
    expect(pictures.length).toBeGreaterThan(90);
    const found = await Promise.all(
      pictures.map(async (path) => {
        const { size, ...shape } = await sharp(readFileSync(join(dist, path))).metadata();
        return { path, format: shape.format, width: shape.width, height: shape.height, size };
      }),
    );
    for (const { size, ...picture } of found) {
      expect(picture).toEqual({ path: picture.path, format: 'jpeg', width, height });
      expect(size! / 1000, picture.path).toBeLessThan(most);
    }
  });

  it('show the goods that they lead to', () => {
    for (const page of pages.filter(({ path }) => path.includes('/products/'))) {
      const id = plainPath(page.path).split('/')[2]!;
      const { image, category } = readJson(`src/content/products/${id}.json`);
      expect(pictureOf(page)).toBe(
        image ? `/share/products/${id}.jpg` : `/share/shop/${category}.jpg`,
      );
    }
  });

  it('are easy to send on, with the address of the page in the message', () => {
    const shown = pages.filter(({ path }) =>
      /^\/(products\/.|blog\/.|prices)/.test(plainPath(path)),
    );
    expect(shown.length).toBeGreaterThan(90);
    for (const { path, html } of shown) {
      const message = new URL(first(html, /href="(https:\/\/wa\.me\/\?text=[^"]*)"/)).searchParams;
      const address = first(html, /rel="canonical" href="([^"]*)"/);
      expect(message.get('text')!.endsWith(`: ${address}`), path).toBe(true);
    }
  });

  it('show the envelope and the name of the event that guests are invited to', () => {
    for (const lang of LANGUAGES) {
      for (const kind of EVENT_KINDS) {
        const page = pages.find(({ path }) => path === localPath(lang, guestPath(kind)))!;
        expect(pictureOf(page)).toBe(`/invited/${kind}.jpg`);
        expect(fact(page.html, 'og:title')).toContain(texts[lang].invitation.kinds[kind].page);
        expect(page.html).toContain(`<body data-event="${kind}"`);
      }
      const forHosts = pages.find(({ path }) => path === localPath(lang, '/invitation/'))!;
      expect(pictureOf(forHosts)).toBe(`/invited/cards-${lang}.jpg`);
    }
  });

  it('tell social sites the price of goods and the day of a post', () => {
    for (const { path, html } of pages) {
      const kind = /^\/products\//.test(plainPath(path)) ? 'product' : 'website';
      const isPost = /^\/blog\/./.test(plainPath(path));
      expect(fact(html, 'og:type'), path).toBe(isPost ? 'article' : kind);
      if (isPost) expect(new Date(fact(html, 'article:published_time')).getTime()).not.toBeNaN();
      if (fact(html, 'product:price:amount')) {
        expect(fact(html, 'product:price:currency'), path).toBe(site.currency);
      }
    }
  });
});

describe('built pages', () => {
  it('found the whole site', () => expect(pages.length).toBeGreaterThan(120));

  it('have unique titles and descriptions', () => {
    // Search engines do not see the pages for guests, which all need the same words.
    const shown = pages.filter(({ path }) => !isForGuests(path));
    for (const pattern of [/<title>([^<]*)/, /name="description" content="([^"]*)"/]) {
      const values = shown.map(({ html }) => first(html, pattern));
      expect(values).not.toContain('');
      expect(new Set(values).size).toBe(values.length);
    }
  });

  it('never run two sentences together', () => {
    // Happens when two texts sit side by side in a component without a space between them.
    const joined = pages.flatMap(({ path, html }) => {
      const body = html.replace(/<(script|style)\b.*?<\/\1>/gs, '');
      return all(body, />([^<]+)</g)
        .flatMap((text) => text.match(/\S*\p{Ll}[.?!]\p{Lu}\p{Ll}\S*/gu) ?? [])
        .map((found) => `${path}: ${found}`);
    });
    expect(joined).toEqual([]);
  });

  it('give search engines the same price as the page, in the words that people type', () => {
    for (const { path, html } of pages.filter((page) => page.path.includes('/products/'))) {
      const label = first(html, /class="[^"]*sticker[^"]*large[^"]*"[^>]*>([^<]+)</);
      expect(label, path).not.toBe('');
      const { price, product } = texts[languageOf(path)];
      if (label === price.ask) continue;
      const inSentence = label.replace(price.from, price.from.toLowerCase());
      expect(first(html, /<title>([^<]*)/)).toContain(product.titleWithPrice('', inSentence));
      expect(first(html, /name="description" content="([^"]*)"/), path).toContain(label);
    }
  });

  it('have a price list with every size of everything we sell', () => {
    const sold = readdirSync('src/content/products').flatMap((file) => {
      const { options } = readJson(`src/content/products/${file}`);
      return options.map(({ id, price }: { id: string; price: number | null }) => ({
        id: `${file.replace('.json', '')}, ${id}`,
        price,
      }));
    });
    for (const lang of LANGUAGES) {
      const { html } = pages.find(({ path }) => path === localPath(lang, '/prices/'))!;
      const { price: words, formatLocale } = texts[lang];
      const lines = all(html, /<tr\b(.*?)<\/tr>/gs).filter((row) => row.includes('data-add'));
      expect(
        lines.map((row) => ({
          id: `${first(row, /data-add="([^"]*)"/)}, ${first(row, /data-option="([^"]*)"/)}`,
          price: first(row, /class="amount"[^>]*>\s*([^<]*?)\s*</),
        })),
      ).toEqual(
        expect.arrayContaining(
          sold.map(({ id, price }) => ({
            id,
            price: price === null ? words.ask : formatPrice(price, formatLocale),
          })),
        ),
      );
      expect(lines).toHaveLength(sold.length);
    }
  });

  it('exist in every language and point to each other', () => {
    const paths = pages.map(({ path }) => path);
    for (const { path, html } of pages.filter((page) => page.path !== '/404.html')) {
      for (const lang of LANGUAGES) {
        const twin = localPath(lang, plainPath(path));
        expect(paths).toContain(twin);
        // This is for search engines, so pages that they skip do not need it.
        const link = new RegExp(`hreflang="${lang}" href="[^"]*?//[^/"]*${twin}"`);
        expect(link.test(html), `${path} to ${lang}`).toBe(!isHidden({ html }));
      }
    }
  });

  it('are offered to search engines, except those for guests and for bad moments', () => {
    const pathsOf = (list: typeof pages) => list.map(({ path }) => path).sort();
    const forGuests = [undefined, ...EVENT_KINDS].map(guestPath);
    const twins = ['/error/', '/offline/', ...forGuests];
    const hidden = ['/404.html', ...twins, ...twins.map((path) => `/fr${path}`)].sort();
    expect(pathsOf(pages.filter(isHidden))).toEqual(hidden);
    const sitemap = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
    expect(all(sitemap, /<loc>[^<]*?\/\/[^/<]*([^<]*)/g).sort()).toEqual(
      pathsOf(pages.filter((page) => !isHidden(page))),
    );
  });

  it('have the day of their last change in the sitemap, if they show that day', () => {
    const entries = all(readFileSync(join(dist, 'sitemap-0.xml'), 'utf8'), /<url>(.*?)<\/url>/gs);
    const dated = entries.filter((entry) => entry.includes('<lastmod>'));
    expect(dated.length).toBeGreaterThan(10);
    for (const entry of dated) {
      const path = new URL(first(entry, /<loc>([^<]*)/)).pathname;
      const { html } = pages.find((page) => page.path === path)!;
      const days = all(html, /<time\b[^>]*datetime="([\d-]{10})/g);
      expect(days, path).toContain(first(entry, /<lastmod>([\d-]{10})/));
    }
  });

  it('are announced to search engines, except the hidden ones', () => {
    const { pages: marks } = readJson(join(dist, 'pages.json')) as PageList;
    const shown = pages.filter((page) => !isHidden(page)).map(({ path }) => path);
    expect(Object.keys(marks).sort()).toEqual(shown.sort());
    // A mark that is the same for many pages would mean that it does not look at their words.
    expect(new Set(Object.values(marks)).size).toBe(shown.length);
    expect(readFileSync(join(dist, `${INDEX_NOW.key}.txt`), 'utf8')).toBe(INDEX_NOW.key);
  });

  it('for guests show no drinks, and no way to them that skips the question about age', () => {
    const open = pages.filter(({ path }) => isForGuests(path));
    expect(open).toHaveLength(LANGUAGES.length * (EVENT_KINDS.length + 1));
    for (const { html } of open) {
      const body = html.slice(html.indexOf('<body'));
      expect(body).not.toMatch(/wine|whisky|beer|drink|\bvins?\b|bière|boisson|<img/i);
      // Every other page asks.
      for (const target of all(body, /<a\b[^>]*href="(\/[^"]+)"/g)) {
        const page = pages.find((other) => other.path === target)!;
        expect(isForGuests(target) || page.html.includes('id="age-gate"'), target).toBe(true);
      }
    }
  });

  it.each(pages)('$path is complete', ({ path, html }) => {
    expect(all(html, /<h1[\s>]()/g)).toHaveLength(1);
    // Some browsers share this address in the place of the one on the screen. A guest would pass on a
    // link without the invitation, so hidden pages have none.
    const addresses = all(html, /(?:rel="canonical" href|property="og:url" content)="([^"]*)"/g);
    expect(addresses).toHaveLength(isHidden({ html }) ? 0 : 2);
    for (const address of addresses) expect(new URL(address).pathname).toBe(path);
    for (const image of all(html, /(<img\b[^>]*>)/g)) {
      // An empty description may be written as a bare "alt". Both mean "decoration only".
      expect(image).toMatch(/\salt(=|\s|>)/);
    }

    const text = html.replace(/&#39;|&apos;/g, "'");
    const lang = languageOf(path);
    const note = first(text, /<noscript>(.*?)<\/noscript>/s);
    expect(first(html, /<html lang="([^"]*)/)).toBe(texts[lang].locale);
    if (isForGuests(path)) {
      expect(note).toContain(texts[lang].invited.noScript);
    } else {
      // The required alcohol warnings in English on every page, and in the language of the page.
      for (const warning of [...texts.en.healthWarnings, ...texts[lang].healthWarnings]) {
        expect(text).toContain(warning);
      }
      // Without JavaScript the list does nothing, so the page has to say how to order instead.
      expect(note).toContain(texts[lang].noScript);
      expect(note).toContain(`tel:${site.phone}`);
    }

    // The security policy blocks scripts written inside the page.
    const inline = all(html, /<script\b([^>]*)>/g).filter(
      (attributes) => !attributes.includes('src=') && !attributes.includes('ld+json'),
    );
    expect(inline).toEqual([]);

    // Structured data must be readable, or search engines ignore it.
    for (const json of all(html, /application\/ld\+json">(.*?)<\/script>/gs)) {
      expect(() => JSON.parse(json)).not.toThrow();
    }

    // Every link and file inside the site must exist.
    const targets = all(html, /(?:href|src)="(\/[^"#?]*)/g);
    const missing = targets.filter(
      (target) => !existsSync(join(dist, target.endsWith('/') ? `${target}index.html` : target)),
    );
    expect(missing, `broken links on ${path}`).toEqual([]);
  });
});
