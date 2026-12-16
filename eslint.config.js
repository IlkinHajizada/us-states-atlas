import { defineConfig } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import hooks from 'eslint-plugin-react-hooks';
import ts from 'typescript-eslint';

export default defineConfig(
  { ignores: ['dist/', 'build/', '.astro/', 'test-results/', 'playwright-report/', '.github/'] },
  ...ts.configs.recommended,
  ...astro.configs.recommended,
  { rules: { '@typescript-eslint/no-unused-vars': ['error', { ignoreRestSiblings: true }] } },
  { files: ['**/*.tsx', '**/*.ts'], extends: [hooks.configs.flat['recommended-latest']] },
);
