import { defineConfig } from 'vitest/config';

export default defineConfig({
  // relative paths, so the build also works inside the game collection
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 1200 },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
});
