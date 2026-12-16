import type { ClueGroup, ClueId, LookalikeId } from '@/data/clues';
import type { HolidayId } from '@/data/holidays';
import type { StopId } from '@/data/regions';
import type { SightId } from '@/data/sights';
import type { StateCode } from '@/data/types';

export type StateTexts = Record<
  StateCode,
  {
    /** The state's name in this language. The English name is in src/data/states.ts. */
    name: string;
    nickname: string;
    fact: string;
    /** A trick for remembering the state. */
    hook: string;
    /** What the roadside usually looks like. */
    landscape: string;
    /** What the state route marker looks like. */
    marker: string;
    /** What the standard plate looks like from a distance. */
    plate: string;
  }
>;

export interface StreetTexts {
  groups: Record<ClueGroup, string>;
  clues: Record<ClueId, { title: string; detail: string }>;
  lookalikes: Record<LookalikeId, { title: string; tip: string; states: Partial<Record<StateCode, string>> }>;
}

export interface CivicsQuestion {
  question: string;
  answer: string;
  wrong: string[];
  note: string;
}

export interface AboutTexts {
  sights: Record<SightId, { name: string; text: string }>;
  stops: Record<StopId, { name: string; text: string }>;
  holidays: Record<HolidayId, string>;
  history: { year: number; text: string }[];
  mixups: { a: string; b: string; text: string }[];
  civics: CivicsQuestion[];
}
