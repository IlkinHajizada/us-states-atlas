import type { Locale } from '@/config/locales';
import az from './az';
import en from './en';
import ru from './ru';
import tr from './tr';
import type { CommonUi, Content, Edition } from './types';

/**
 * Every atlas in every language at once, for .astro files and tests. React components use
 * ./client, which downloads only what the page needs.
 */
const COMMON: Record<Locale, CommonUi> = { az, en, tr, ru };
const CONTENT = import.meta.glob<Content>('/src/atlases/*/content/*.ts', { import: 'default', eager: true });

/** Wording for pages outside the atlases. */
export const getCommon = (locale: Locale): CommonUi => COMMON[locale];

/** An atlas may name its own content type, to read the wording only it has. */
export const getContent = <Own = unknown>({ atlas, locale }: Edition) =>
  CONTENT[`/src/atlases/${atlas}/content/${locale}.ts`] as Content<Own>;
