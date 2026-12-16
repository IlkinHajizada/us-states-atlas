import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite',
  schema: './src/db/schema.ts',
  out: './db/migrations',
  dbCredentials: { url: './db/atlas.db' },
  casing: 'snake_case',
});
