import astro from 'eslint-plugin-astro';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  {
    ignores: [
      'dist',
      '.astro',
      '.wrangler',
      'node_modules',
      'test-results',
      'playwright-report',
      'studio/out',
    ],
  },
  tseslint.configs.recommended,
  astro.configs['flat/recommended'],
);
