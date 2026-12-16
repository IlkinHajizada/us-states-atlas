import type { Locale } from '@/config/locales';
import { STATES } from '@/data/states';
import type { StateCode } from '@/data/types';

export const PAGE_IDS = [
  'home',
  'states',
  'route',
  'games',
  'street',
  'about',
  'plates',
  'sources',
  'privacy',
] as const;
export type PageId = (typeof PAGE_IDS)[number];

export const GAME_IDS = [
  'find',
  'street',
  'name',
  'capital',
  'shape',
  'route',
  'sprint',
  'civics',
  'mixed',
] as const;
export type GameId = (typeof GAME_IDS)[number];

const PATHS: Record<Locale, Record<PageId, string>> = {
  az: {
    home: '/',
    states: '/statlar/',
    route: '/oyrenme-yolu/',
    games: '/oyunlar/',
    street: '/kuce-ipuclari/',
    about: '/abs-haqqinda/',
    plates: '/nomrelerim/',
    sources: '/menbeler/',
    privacy: '/mexfilik/',
  },
};

export const GAME_SLUGS: Record<Locale, Record<GameId, string>> = {
  az: {
    find: 'stati-tap',
    street: 'haradayam',
    name: 'adini-de',
    capital: 'paytaxtlar',
    shape: 'siluet',
    route: 'yol-qur',
    sprint: '50-stat',
    civics: 'viktorina',
    mixed: 'qarisiq',
  },
};

export const pagePath = (locale: Locale, page: PageId) => PATHS[locale][page];
export const statePath = (locale: Locale, code: StateCode) => `${PATHS[locale].states}${STATES[code].slug}/`;
export const gamePath = (locale: Locale, game: GameId) =>
  `${PATHS[locale].games}${GAME_SLUGS[locale][game]}/`;
