import { use } from 'react';
import type { Content, Edition } from './types';

const LOADERS = import.meta.glob<Content>('/src/atlases/*/content/*.ts', { import: 'default' });
const loaded: Record<string, Promise<Content>> = {};

/** One atlas in one language, downloaded once. */
export function loadContent({ atlas, locale }: Edition): Promise<Content> {
  const file = `/src/atlases/${atlas}/content/${locale}.ts`;
  return (loaded[file] ??= (LOADERS[file] as () => Promise<Content>)());
}

/** What the page shows. The server-rendered HTML stays on screen until it arrives. */
export const useContent = (edition: Edition): Content => use(loadContent(edition));
