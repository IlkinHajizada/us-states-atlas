import type { Plugin } from 'vite';
import { ATLAS_IDS, type AtlasId } from '../atlases/types.ts';
import { LOCALES, type Locale } from '../config/locales.ts';
import { DB_FILE, openDb, type Db } from './connection.ts';
import { readFacts, readPhotos, readTexts } from './queries.ts';

const PREFIX = 'virtual:atlas/';

function read(db: Db, name: string) {
  const [atlas, table, locale] = name.split('/') as [AtlasId, string, Locale];
  if (ATLAS_IDS.includes(atlas)) {
    if (table === 'facts') return readFacts(db, atlas);
    if (table === 'photos') return readPhotos(db, atlas);
    if (table === 'texts' && LOCALES.includes(locale)) return readTexts(db, atlas, locale);
  }
  throw new Error(`Unknown module: ${PREFIX}${name}`);
}

/**
 * Serves the database as modules: virtual:atlas/<atlas>/facts, …/photos and …/texts/<locale>.
 * They are read while the site is built, so visitors never wait for the database. The dev server
 * reads them again whenever the file changes.
 */
export const atlasDb = (): Plugin => ({
  name: 'atlas-db',
  resolveId: (id) => (id.startsWith(PREFIX) ? `\0${id}` : undefined),
  load(id) {
    if (!id.startsWith(`\0${PREFIX}`)) return undefined;
    const db = openDb();
    try {
      return `export default ${JSON.stringify(read(db, id.slice(PREFIX.length + 1)))}`;
    } finally {
      db.close();
    }
  },
  configureServer(server) {
    server.watcher.add(DB_FILE);
  },
  hotUpdate({ file }) {
    if (file !== DB_FILE) return;
    // Nothing accepts a change in these modules, so every page that uses them is read again.
    const { moduleGraph, hot } = this.environment;
    for (const [id, module] of moduleGraph.idToModuleMap) {
      if (id.startsWith(`\0${PREFIX}`)) moduleGraph.invalidateModule(module);
    }
    hot.send({ type: 'full-reload' });
    return [];
  },
});
