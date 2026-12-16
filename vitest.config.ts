import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { atlasDb } from './src/db/plugin.ts';

export default defineConfig({
  plugins: [atlasDb()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { include: ['tests/unit/**/*.test.ts'] },
});
