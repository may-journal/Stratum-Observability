import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  resolve: {
    // Tests run against the sources, so the core and plugin packages need no build first.
    alias: [
      { find: /^@capitalone\/stratum-observability$/, replacement: r('./src/index.ts') },
      { find: /^@capitalone\/stratum-plugin-([a-z-]+)$/, replacement: r('./packages/$1/src/index.ts') },
      { find: /^@types$/, replacement: r('./src/types') },
      { find: /^@$/, replacement: r('./src') }
    ]
  },
  test: {
    unstubGlobals: true,
    include: ['tests/**/*.{spec,test}.{ts,tsx}', 'packages/*/tests/**/*.{spec,test}.{ts,tsx}'],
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
