import type { PlaceCode } from '@/atlases/types';
import type { Content } from '@/i18n/types';

/** Lower case letters without accents, spaces and hyphens: "Vaşinqton" → "vasinqton". */
export const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[^\p{Letter}]/gu, '');

/** Finds a place by code, name, capital or largest city, in English or the page's language. */
export function findPlace(query: string, { atlas, places: texts }: Content): PlaceCode | undefined {
  const q = normalize(query);
  if (q.length < 2) return undefined;
  const { codes, places } = atlas;
  // The best match first: a name before a city.
  const fields: ((code: PlaceCode) => string[])[] = [
    (code) => [places[code].name],
    (code) => [texts[code].name],
    (code) => [...(texts[code].aliases ?? []), ...(places[code].country?.nativeName.split(' / ') ?? [])],
    (code) => [places[code].capital],
    (code) => [texts[code].capital],
    (code) => [places[code].largestCity],
    (code) => [texts[code].largestCity],
  ];
  const byCode = codes.find((code) => code.toLowerCase() === q);
  if (byCode) return byCode;
  for (const field of fields) {
    const exact = codes.find((code) => field(code).some((name) => normalize(name) === q));
    if (exact) return exact;
  }
  if (q.length < 3) return undefined;
  for (const field of fields) {
    const matches = codes.filter((code) => field(code).some((name) => normalize(name).startsWith(q)));
    if (matches.length === 1) return matches[0];
  }
  return undefined;
}

/** Full-name match only, for typing games. */
export const matchPlaceName = (query: string, { atlas, places: texts }: Content): PlaceCode | undefined => {
  const q = normalize(query);
  return atlas.codes.find((code) =>
    [atlas.places[code].name, texts[code].name, ...(texts[code].aliases ?? [])].some(
      (name) => normalize(name) === q,
    ),
  );
};
