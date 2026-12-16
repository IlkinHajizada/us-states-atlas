import { CODES, STATES } from '@/data/atlas';
import type { StateCode } from '@/data/types';
import type { StateTexts } from '@/i18n/types';

/** Lower case letters without accents, spaces and hyphens: "Vaşinqton" → "vasinqton". */
export const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[^\p{Letter}]/gu, '');

/** Finds a state by code, name, capital or largest city, in English or the page's language. */
export function findState(query: string, texts: StateTexts): StateCode | undefined {
  const q = normalize(query);
  if (q.length < 2) return undefined;
  const fields: ((code: StateCode) => string)[] = [
    (code) => STATES[code].name,
    (code) => texts[code].name,
    (code) => STATES[code].capital,
    (code) => STATES[code].largestCity,
  ];
  const byCode = CODES.find((code) => code.toLowerCase() === q);
  if (byCode) return byCode;
  for (const field of fields) {
    const exact = CODES.find((code) => normalize(field(code)) === q);
    if (exact) return exact;
  }
  if (q.length < 3) return undefined;
  for (const field of fields) {
    const matches = CODES.filter((code) => normalize(field(code)).startsWith(q));
    if (matches.length === 1) return matches[0];
  }
  return undefined;
}

/** Full-name match only, for typing games. */
export const matchStateName = (query: string, texts: StateTexts): StateCode | undefined => {
  const q = normalize(query);
  return CODES.find((code) => normalize(STATES[code].name) === q || normalize(texts[code].name) === q);
};
