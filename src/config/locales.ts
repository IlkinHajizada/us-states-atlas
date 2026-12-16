/**
 * Languages of the site. To add one:
 * 1. add its code here,
 * 2. add src/i18n/<code>/ (TypeScript lists every missing text),
 * 3. add its paths in src/i18n/routes.ts,
 * 4. add src/pages/<code>/ with the same thin pages.
 */
export const LOCALES = ['az'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'az';

export const LOCALE_INFO: Record<Locale, { label: string; intl: string; adsense: boolean }> = {
  // Google does not allow its ad code on pages whose main language it does not support,
  // and Azerbaijani is not on the list: https://support.google.com/adsense/answer/9727
  az: { label: 'Azərbaycanca', intl: 'az-AZ', adsense: false },
};
