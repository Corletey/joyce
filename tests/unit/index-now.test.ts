import { describe, expect, it } from 'vitest';
import { INDEX_NOW } from '../../src/constants/index.ts';
import { changedPages, pageMark } from '../../src/lib/index-now.ts';
import { lastChange } from '../../src/lib/last-change.ts';

const page = ({
  title = 'FIXTURE',
  description = 'FIXTURE page',
  main = '<p>GH₵ 10</p>',
  rest = '',
}) =>
  `<html><head><title>${title}</title><meta name="description" content="${description}">${rest}</head>` +
  `<body><header>${rest}</header><main id="main">${main}</main><footer>${rest}</footer></body></html>`;

describe('the mark of a page', () => {
  it('changes with its words', () => {
    const mark = pageMark(page({}));
    expect(mark).toMatch(/^[\da-f]{12}$/);
    expect(pageMark(page({ main: '<p>GH₵ 11</p>' }))).not.toBe(mark);
    expect(pageMark(page({ title: 'FIXTURE 2' }))).not.toBe(mark);
    expect(pageMark(page({ description: 'FIXTURE 2' }))).not.toBe(mark);
  });

  it('stays when only the code around them changes', () => {
    const mark = pageMark(page({}));
    expect(pageMark(page({ rest: '<link href="/_astro/new.css">' }))).toBe(mark);
    expect(
      pageMark(page({ main: '<p class="new">GH₵  10</p><script src="/new.js"></script>' })),
    ).toBe(pageMark(page({ main: '<p>GH₵ 10</p>' })));
  });
});

describe('what search engines are told', () => {
  it('is what is new, different or gone', () => {
    const before = { '/': 'a', '/gone/': 'b', '/prices/': 'c' };
    const after = { '/': 'a', '/new/': 'd', '/prices/': 'e' };
    expect(changedPages(before, after)).toEqual(['/gone/', '/new/', '/prices/']);
    expect(changedPages(after, after)).toEqual([]);
    expect(changedPages({}, after)).toEqual(Object.keys(after).sort());
  });

  it('goes out with a key in the form that they ask for', () => {
    expect(INDEX_NOW.key).toMatch(/^[\da-f]{32}$/);
    expect(new URL(INDEX_NOW.service).protocol).toBe('https:');
  });
});

describe('the day of the last change', () => {
  it('is known for posts and prices, and for nothing else', () => {
    for (const path of ['/prices/', '/fr/prices/', '/blog/which-wine-is-sweet/'])
      expect(lastChange(path), path).toMatch(/^\d{4}-\d\d-\d\d$/);
    for (const path of ['/', '/blog/', '/shop/wine/', '/fr/products/baileys/'])
      expect(lastChange(path), path).toBeUndefined();
  });
});
