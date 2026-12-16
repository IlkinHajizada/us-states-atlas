import { STATES } from '@/data/states';
import type { StateCode } from '@/data/types';
import type { Content } from '@/i18n';

/** The state's name in the reader's language, or nothing when it is spelled as in English. */
export function localName(code: StateCode, texts: Content['states']): string | undefined {
  const { name } = texts[code];
  return name === STATES[code].name ? undefined : name;
}
