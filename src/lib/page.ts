import { ATLAS_IDS, type AtlasId } from '@/atlases/types';
import type { Locale } from '@/config/locales';
import type { Edition } from '@/i18n/types';

/** The atlas and language of the open page, for scripts outside React. The layout writes them on <html>. */
export function editionOfPage(): Edition | undefined {
  const { lang, dataset } = document.documentElement;
  const atlas = ATLAS_IDS.find((id: AtlasId) => id === dataset['atlas']);
  return atlas && { atlas, locale: lang as Locale };
}
