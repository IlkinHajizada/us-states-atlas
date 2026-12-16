import type { Locale } from '@/config/locales';
import { STATES } from '@/data/atlas';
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
  en: {
    home: '/en/',
    states: '/en/states/',
    route: '/en/learn/',
    games: '/en/games/',
    street: '/en/street-clues/',
    about: '/en/about-usa/',
    plates: '/en/my-plates/',
    sources: '/en/sources/',
    privacy: '/en/privacy/',
  },
  tr: {
    home: '/tr/',
    states: '/tr/eyaletler/',
    route: '/tr/ogrenme-yolu/',
    games: '/tr/oyunlar/',
    street: '/tr/sokak-ipuclari/',
    about: '/tr/abd-hakkinda/',
    plates: '/tr/plakalarim/',
    sources: '/tr/kaynaklar/',
    privacy: '/tr/gizlilik/',
  },
  ru: {
    home: '/ru/',
    states: '/ru/shtaty/',
    route: '/ru/marshrut/',
    games: '/ru/igry/',
    street: '/ru/podskazki/',
    about: '/ru/o-ssha/',
    plates: '/ru/moi-nomera/',
    sources: '/ru/istochniki/',
    privacy: '/ru/konfidentsialnost/',
  },
};

const GAME_SLUGS: Record<Locale, Record<GameId, string>> = {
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
  en: {
    find: 'find-the-state',
    street: 'where-am-i',
    name: 'name-the-state',
    capital: 'capitals',
    shape: 'silhouettes',
    route: 'build-a-route',
    sprint: '50-states',
    civics: 'usa-quiz',
    mixed: 'mixed',
  },
  tr: {
    find: 'eyaleti-bul',
    street: 'neredeyim',
    name: 'adini-soyle',
    capital: 'baskentler',
    shape: 'siluet',
    route: 'rota-kur',
    sprint: '50-eyalet',
    civics: 'bilgi-yarismasi',
    mixed: 'karisik',
  },
  ru: {
    find: 'naydi-shtat',
    street: 'gde-ya',
    name: 'nazovi-shtat',
    capital: 'stolitsy',
    shape: 'siluety',
    route: 'postroy-marshrut',
    sprint: '50-shtatov',
    civics: 'viktorina',
    mixed: 'vperemeshku',
  },
};

export const pagePath = (locale: Locale, page: PageId) => PATHS[locale][page];
export const statePath = (locale: Locale, code: StateCode) => `${PATHS[locale].states}${STATES[code].slug}/`;
export const gamePath = (locale: Locale, game: GameId) =>
  `${PATHS[locale].games}${GAME_SLUGS[locale][game]}/`;
