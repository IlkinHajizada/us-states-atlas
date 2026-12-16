import type { MapCode, PlaceCode, RegionId, TimeZoneId } from '@/atlases/types';
import { LOCALE_INFO } from '@/config/locales';
import type { Content } from '@/i18n/types';

/** The wording for an id from the database. src/db/queries.ts has checked that none is missing. */
export const textOf = <T>(texts: Readonly<Record<string, T>>, id: string): T => texts[id] as T;

/** States go by their English names, countries by their names in the reader's language. */
export const nameOf = ({ atlas, places }: Content, code: PlaceCode): string =>
  (atlas.englishNames ? atlas.places : places)[code].name;

/** The name in the other of the two languages, or nothing when it is spelled the same. */
export function otherName(content: Content, code: PlaceCode): string | undefined {
  const { atlas, places } = content;
  const { name } = (atlas.englishNames ? places : atlas.places)[code];
  return name === nameOf(content, code) ? undefined : name;
}

export const isPlace = ({ atlas }: Content, code: MapCode): code is PlaceCode => code in atlas.places;

/** Also works for what is on the map without being a place: Washington, D.C. */
export const mapName = (content: Content, code: MapCode): string =>
  isPlace(content, code) ? nameOf(content, code) : (content.atlas.district?.name ?? code);

/** Place codes in the alphabetical order of their names. */
export function codesByName(content: Content): PlaceCode[] {
  const { atlas, edition } = content;
  const locale = atlas.englishNames ? 'en' : edition.locale;
  const { alphabet } = LOCALE_INFO[locale];
  // A string that sorts correctly by itself. Spaces and hyphens come first.
  const key = (code: PlaceCode) =>
    Array.from(nameOf(content, code).toLocaleLowerCase(locale), (letter) =>
      String.fromCharCode(alphabet.indexOf(letter) + 2),
    ).join('');
  const keys = new Map(atlas.codes.map((code) => [code, key(code)]));
  return [...atlas.codes].sort((a, b) => ((keys.get(a) ?? '') < (keys.get(b) ?? '') ? -1 : 1));
}

/** Every atlas words its own regions and time zones; the types only know all of them together. */
export const regionName = ({ ui }: Content, id: RegionId): string => textOf(ui.regions, id);
export const zoneName = ({ ui }: Content, id: TimeZoneId): string => textOf(ui.zones, id);
