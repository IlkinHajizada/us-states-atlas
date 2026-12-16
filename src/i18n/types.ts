import type { Atlas, AtlasId, PlaceCode } from '@/atlases/types';
import type usUi from '@/atlases/us/ui/az';
import type { Locale } from '@/config/locales';
import type commonUi from './az';
import type { format } from './az/format';

/** Which atlas a page belongs to, and in which language. */
export interface Edition {
  atlas: AtlasId;
  locale: Locale;
}

/** A short fact: a title and the text after it. */
export interface Note {
  title: string;
  text: string;
}

export type PlaceTexts = Record<
  PlaceCode,
  {
    /** The name in this language. The English name is in the atlas. */
    name: string;
    /** In English for states, in this language for countries. */
    capital: string;
    largestCity: string;
    fact: string;
    hook: string;
    landscape: string;
    marker: string;
    plate: string;
    /** Only states. */
    nickname?: string;
    /** Only countries. */
    languages?: string;
    currency?: string;
    /** Other names the typing game accepts. */
    aliases?: string[];
  }
>;

export interface StreetTexts {
  clues: Record<string, { title: string; detail: string }>;
  lookalikes: Record<string, { title: string; tip: string; places: Partial<Record<PlaceCode, string>> }>;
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

/** One atlas's texts from the database, in one language. */
export interface DbTexts {
  places: PlaceTexts;
  street: StreetTexts;
  about: AboutTexts;
}

/** A year on the history layer of the map. */
export interface YearText {
  count: number;
  joined: string[];
  left: string[];
}

// Interface wording. Azerbaijani is the source language: the others must provide the same keys.

export type Format = typeof format;
/** The same in every atlas: src/i18n/<locale>. */
export type CommonUi = typeof commonUi;
type Words = Record<string, string>;
type UsUi = typeof usUi;
/**
 * What every atlas words for itself: src/atlases/<atlas>/ui. Regions, time zones and clue groups
 * differ from atlas to atlas, and `own` is read only by the atlas's own code.
 */
export type AtlasUi = Omit<UsUi, 'own' | 'district' | 'regions' | 'zones' | 'street'> & {
  regions: Words;
  zones: Words;
  street: Omit<UsUi['street'], 'groups'> & { groups: Words };
  district?: UsUi['district'];
};

/** Everything a page of an atlas needs. `Own` is the atlas's own part of the wording. */
export interface Content<Own = unknown> extends DbTexts {
  edition: Edition;
  atlas: Atlas;
  ui: CommonUi & AtlasUi & { own: Own };
}
