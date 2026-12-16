import type { Locale } from '@/config/locales';
import azAbout from './az/about';
import azStates from './az/states';
import azStreet from './az/street';
import azUi from './az/ui';
import type { AboutTexts, StateTexts, StreetTexts } from './types';

/** Azerbaijani is the source language: other languages must provide the same keys. */
export type UiTexts = typeof azUi;

export interface Content {
  ui: UiTexts;
  states: StateTexts;
  street: StreetTexts;
  about: AboutTexts;
}

const CONTENT: Record<Locale, Content> = {
  az: { ui: azUi, states: azStates, street: azStreet, about: azAbout },
};

export const getContent = (locale: Locale): Content => CONTENT[locale];
