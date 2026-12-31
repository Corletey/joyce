/** Lower-cases and strips accents and punctuation, so "jack daniels" finds "Jack Daniel's". */
export function normalise(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** True when every word typed starts a word in the text. An empty search matches everything. */
export function matchesSearch(text: string, query: string): boolean {
  const words = normalise(text).split(' ');
  return normalise(query)
    .split(' ')
    .every((term) => words.some((word) => word.startsWith(term)));
}
