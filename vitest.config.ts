import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  test: {
    environment: 'jsdom',
    setupFiles: ['tests/setup.ts'],
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
    coverage: {
      provider: 'v8',
      include: ['src/kit/**/*.ts', 'src/kit/**/*.tsx', 'src/registry/**/*.ts'],
      exclude: ['src/kit/vue*/**', 'src/kit/sprite.ts', 'src/kit/logo/paths.ts'],
      reporter: ['text-summary', 'html'],
    },
  },
});
