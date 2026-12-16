/**
 * Languages of the site. To add one:
 * 1. add its code here,
 * 2. copy and translate src/i18n/az/ and src/atlases/<atlas>/{ui,content}/az.ts,
 * 3. add its rows to the *_texts tables of db/atlas.db,
 * 4. fill in the gaps `npm run check` and `npm run build` list: paths, loaders, missing texts,
 * 5. add its subtitles in scripts/build-og.mjs and run `npm run og` for its share images.
 */
export const LOCALES = ['az', 'en', 'tr', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];
/** Lives at the root of the site; the others have their code in front: /en/, /tr/, /ru/. */
export const DEFAULT_LOCALE: Locale = 'az';
/** What search engines should show to readers of any other language. */
export const FALLBACK_LOCALE: Locale = 'en';

interface LocaleInfo {
  label: string;
  /** For sorting names. Browsers do not all know the order of Azerbaijani, so we do not ask them. */
  alphabet: string;
  openGraph: string;
  /**
   * Google does not allow its ad code on pages whose main language it does not support:
   * https://support.google.com/adsense/answer/9727
   */
  adsense: boolean;
}

export const LOCALE_INFO: Record<Locale, LocaleInfo> = {
  az: {
    label: 'Azərbaycanca',
    alphabet: 'abcçdeəfgğhxıijkqlmnoöprsştuüvwyz',
    openGraph: 'az_AZ',
    adsense: false,
  },
  en: { label: 'English', alphabet: 'abcdefghijklmnopqrstuvwxyz', openGraph: 'en_US', adsense: true },
  tr: { label: 'Türkçe', alphabet: 'abcçdefgğhıijklmnoöpqrsştuüvwxyz', openGraph: 'tr_TR', adsense: true },
  ru: { label: 'Русский', alphabet: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя', openGraph: 'ru_RU', adsense: true },
};
