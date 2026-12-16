import { STATES } from '@/data/atlas';
import type { StateCode } from '@/data/types';
import type { Content } from '@/i18n/types';

/** The wording for an id from the database. src/db/queries.ts has checked that none is missing. */
export const textOf = <T>(texts: Readonly<Record<string, T>>, id: string): T => texts[id] as T;

/** The state's name in the reader's language, or nothing when it is spelled as in English. */
export function localName(code: StateCode, texts: Content['states']): string | undefined {
  const { name } = texts[code];
  return name === STATES[code].name ? undefined : name;
}
