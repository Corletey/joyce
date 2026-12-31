/** Finds words that exist in one language and not in another. Used by scripts/check-translations.ts. */
type Words = { [key: string]: unknown };

const isGroup = (value: unknown): value is Words => typeof value === 'object' && value !== null;

/** Some words have a gap to fill in, such as "Add one: Gin". Fill it with a sample to read them. */
const read = (value: unknown): unknown =>
  typeof value === 'function' ? String(value('2', '2', '2')) : value;

/** Lists every place where `other` lacks something `base` has, or where either is blank. */
export function findGaps(base: unknown, other: unknown, path = ''): string[] {
  if (typeof base !== typeof other || isGroup(base) !== isGroup(other)) return [`${path}: missing`];
  const [first, second] = [read(base), read(other)];
  if (typeof first === 'string') {
    return first.trim() && String(second).trim() ? [] : [`${path}: empty`];
  }
  if (!isGroup(base) || !isGroup(other)) return [];
  return [...new Set([...Object.keys(base), ...Object.keys(other)])].flatMap((key) =>
    findGaps(base[key], other[key], path ? `${path}.${key}` : key),
  );
}

/**
 * French puts a space before ? ! : ; and inside quotation marks. It must be a non-breaking space, or
 * the mark can land alone at the start of the next line. Lists the words that use a plain space.
 */
export function plainFrenchSpaces(value: unknown, path = ''): string[] {
  const text = read(value);
  if (typeof text === 'string') return /\S [?!:;»]|« /.test(text) ? [path] : [];
  if (!isGroup(value)) return [];
  return Object.entries(value).flatMap(([key, inner]) =>
    plainFrenchSpaces(inner, path ? `${path}.${key}` : key),
  );
}

/** Ids that are in one list only. */
export const onlyInOne = (first: readonly string[], second: readonly string[]): string[] => [
  ...first.filter((id) => !second.includes(id)),
  ...second.filter((id) => !first.includes(id)),
];
