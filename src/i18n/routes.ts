import type { AtlasId, PlaceFacts } from '@/atlases/types';
import type { Locale } from '@/config/locales';
import type { Edition } from './types';

/** Pages outside the atlases. */
export const SITE_PAGE_IDS = ['home', 'privacy'] as const;
export type SitePageId = (typeof SITE_PAGE_IDS)[number];

/** Pages every atlas has. */
export const PAGE_IDS = ['map', 'places', 'route', 'games', 'street', 'about', 'plates', 'sources'] as const;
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

const SITE_PATHS: Record<Locale, Record<SitePageId, string>> = {
  az: { home: '/', privacy: '/mexfilik/' },
  en: { home: '/en/', privacy: '/en/privacy/' },
  tr: { home: '/tr/', privacy: '/tr/gizlilik/' },
  ru: { home: '/ru/', privacy: '/ru/konfidentsialnost/' },
};

/** The same word in both atlases, or one for each. */
type Slug = string | Record<AtlasId, string>;

const PATHS: Record<Locale, Record<PageId, Slug>> = {
  az: {
    map: { us: 'abs', europe: 'avropa' },
    places: { us: 'statlar', europe: 'olkeler' },
    route: 'oyrenme-yolu',
    games: 'oyunlar',
    street: 'kuce-ipuclari',
    about: 'haqqinda',
    plates: 'nomrelerim',
    sources: 'menbeler',
  },
  en: {
    map: { us: 'usa', europe: 'europe' },
    places: { us: 'states', europe: 'countries' },
    route: 'learn',
    games: 'games',
    street: 'street-clues',
    about: 'about',
    plates: 'my-plates',
    sources: 'sources',
  },
  tr: {
    map: { us: 'abd', europe: 'avrupa' },
    places: { us: 'eyaletler', europe: 'ulkeler' },
    route: 'ogrenme-yolu',
    games: 'oyunlar',
    street: 'sokak-ipuclari',
    about: 'hakkinda',
    plates: 'plakalarim',
    sources: 'kaynaklar',
  },
  ru: {
    map: { us: 'ssha', europe: 'evropa' },
    places: { us: 'shtaty', europe: 'strany' },
    route: 'marshrut',
    games: 'igry',
    street: 'podskazki',
    about: 'fakty',
    plates: 'moi-nomera',
    sources: 'istochniki',
  },
};

const GAME_SLUGS: Record<Locale, Record<GameId, Slug>> = {
  az: {
    find: { us: 'stati-tap', europe: 'olkeni-tap' },
    street: 'haradayam',
    name: 'adini-de',
    capital: 'paytaxtlar',
    shape: 'siluet',
    route: 'yol-qur',
    sprint: { us: '50-stat', europe: '50-olke' },
    civics: 'viktorina',
    mixed: 'qarisiq',
  },
  en: {
    find: { us: 'find-the-state', europe: 'find-the-country' },
    street: 'where-am-i',
    name: { us: 'name-the-state', europe: 'name-the-country' },
    capital: 'capitals',
    shape: 'silhouettes',
    route: 'build-a-route',
    sprint: { us: '50-states', europe: '50-countries' },
    civics: 'quiz',
    mixed: 'mixed',
  },
  tr: {
    find: { us: 'eyaleti-bul', europe: 'ulkeyi-bul' },
    street: 'neredeyim',
    name: 'adini-soyle',
    capital: 'baskentler',
    shape: 'siluet',
    route: 'rota-kur',
    sprint: { us: '50-eyalet', europe: '50-ulke' },
    civics: 'bilgi-yarismasi',
    mixed: 'karisik',
  },
  ru: {
    find: { us: 'naydi-shtat', europe: 'naydi-stranu' },
    street: 'gde-ya',
    name: { us: 'nazovi-shtat', europe: 'nazovi-stranu' },
    capital: 'stolitsy',
    shape: 'siluety',
    route: 'postroy-marshrut',
    sprint: { us: '50-shtatov', europe: '50-stran' },
    civics: 'viktorina',
    mixed: 'vperemeshku',
  },
};

const slugFor = (atlas: AtlasId, slug: Slug) => (typeof slug === 'string' ? slug : slug[atlas]);

export const sitePath = (locale: Locale, page: SitePageId) => SITE_PATHS[locale][page];

export function pagePath({ atlas, locale }: Edition, page: PageId): string {
  const map = `${SITE_PATHS[locale].home}${slugFor(atlas, PATHS[locale].map)}/`;
  return page === 'map' ? map : `${map}${slugFor(atlas, PATHS[locale][page])}/`;
}
export const placePath = (edition: Edition, place: Pick<PlaceFacts, 'slug'>) =>
  `${pagePath(edition, 'places')}${place.slug}/`;
export const gamePath = (edition: Edition, game: GameId) =>
  `${pagePath(edition, 'games')}${slugFor(edition.atlas, GAME_SLUGS[edition.locale][game])}/`;
