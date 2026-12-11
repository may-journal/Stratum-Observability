import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    // Tests run against the sources, so no build is needed first.
    alias: [
      { find: /^@capitalone\/stratum-observability$/, replacement: fromRoot('./src/index.ts') },
      { find: /^@capitalone\/stratum-plugin-([a-z-]+)$/, replacement: fromRoot('./packages/$1/src/index.ts') }
    ]
  },
  test: {
    include: ['tests/**/*.test.ts', 'packages/*/tests/**/*.test.ts'],
    setupFiles: ['tests/vitest.setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'lcov'],
      include: ['src/**', 'packages/*/src/**'],
      exclude: [],
      thresholds: {
        branches: 100,
        functions: 100,
        lines: 100,
        statements: 100
      }
    }
  }
});
