import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';

/** The content database: one SQLite file, kept in git and only read by the site. */
export const DB_FILE = fileURLToPath(new URL('../../db/atlas.db', import.meta.url));

export function openDb(file = DB_FILE) {
  const client = new Database(file, { readonly: true, fileMustExist: true });
  client.pragma('foreign_keys = ON');
  return Object.assign(drizzle({ client, casing: 'snake_case' }), { close: () => client.close() });
}

export type Db = ReturnType<typeof openDb>;
