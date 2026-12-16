import type { Locale } from '@/config/locales';
import az from './az';
import en from './en';
import ru from './ru';
import tr from './tr';
import type { Content } from './types';

/**
 * Every language at once, for .astro files and tests. React components use ./client,
 * which downloads only the page's language.
 */
const CONTENT: Record<Locale, Content> = { az, en, tr, ru };

export const getContent = (locale: Locale): Content => CONTENT[locale];
