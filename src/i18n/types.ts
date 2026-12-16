import type { StateCode } from '@/data/types';
import type azUi from './az/ui';

/** A short fact: a title and the text after it. */
export interface Note {
  title: string;
  text: string;
}

export type StateTexts = Record<
  StateCode,
  {
    /** The state's name in this language. The English name is in STATES. */
    name: string;
    nickname: string;
    fact: string;
    hook: string;
    landscape: string;
    marker: string;
    plate: string;
  }
>;

export interface StreetTexts {
  clues: Record<string, { title: string; detail: string }>;
  lookalikes: Record<string, { title: string; tip: string; states: Partial<Record<StateCode, string>> }>;
  /** What to look at first during a round. */
  order: Note[];
}

export interface CivicsQuestion {
  question: string;
  answer: string;
  wrong: string[];
  note: string;
}

export interface AboutTexts {
  sights: Record<string, { name: string; text: string }>;
  stops: Record<string, { name: string; text: string }>;
  holidays: Record<string, string>;
  history: { year: number; text: string }[];
  mixups: { a: string; b: string; text: string }[];
  civics: CivicsQuestion[];
  flag: Note[];
  nature: Note[];
  daily: Note[];
}

/** One language's texts from the database. */
export interface DbTexts {
  states: StateTexts;
  street: StreetTexts;
  about: AboutTexts;
}

/** Interface wording. Azerbaijani is the source language: the others must provide the same keys. */
export type UiTexts = typeof azUi;

export interface Content extends DbTexts {
  ui: UiTexts;
}
