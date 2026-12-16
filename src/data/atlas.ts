import facts from 'virtual:atlas/facts';
import { STATE_CODES, type StateCode } from './types';

/** Facts from the database, the same in every language. Wording: src/i18n. */
export const {
  states: STATES,
  clues: CLUES,
  lookalikes: LOOKALIKES,
  stops: STOPS,
  sights: SIGHTS,
  holidays: HOLIDAYS,
} = facts;

export const CODES: readonly StateCode[] = STATE_CODES;

export const DC = { name: 'Washington, D.C.', population: 689_545, electoralVotes: 3 } as const;
