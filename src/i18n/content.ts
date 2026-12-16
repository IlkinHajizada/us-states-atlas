import type { Atlas } from '@/atlases/types';
import type { Locale } from '@/config/locales';
import type { AtlasUi, CommonUi, Content, DbTexts } from './types';

type Tree = Record<string, unknown>;
const isTree = (value: unknown): value is Tree =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Puts two trees of texts together. No text is in both. */
function merge<A extends object, B extends object>(a: A, b: B): A & B {
  const result = { ...a } as Tree;
  for (const [key, value] of Object.entries(b)) {
    const other = result[key];
    result[key] = isTree(other) && isTree(value) ? merge(other, value) : value;
  }
  return result as A & B;
}

/** Joins an atlas with its wording. One file per atlas and language: src/atlases/<atlas>/content. */
export const defineContent = <Own>(
  atlas: Atlas,
  locale: Locale,
  common: CommonUi,
  ui: AtlasUi & { own: Own },
  texts: DbTexts,
): Content<Own> => ({
  edition: { atlas: atlas.id, locale },
  atlas,
  ui: merge(common, ui),
  ...texts,
});
