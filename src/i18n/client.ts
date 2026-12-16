import { use } from 'react';
import type { Locale } from '@/config/locales';
import type { Content } from './types';

const LOADERS: Record<Locale, () => Promise<{ default: Content }>> = {
  az: () => import('./az'),
  en: () => import('./en'),
  tr: () => import('./tr'),
  ru: () => import('./ru'),
};
const loaded: Partial<Record<Locale, Promise<Content>>> = {};

/** Texts of one language, downloaded once. */
export const loadContent = (locale: Locale): Promise<Content> =>
  (loaded[locale] ??= LOADERS[locale]().then((module) => module.default));

/** The page's texts. The server-rendered HTML stays on screen until they arrive. */
export const useContent = (locale: Locale): Content => use(loadContent(locale));
