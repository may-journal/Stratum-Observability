#!/usr/bin/env node

// Usage: node scripts/clean.mjs deletes the dist folder of the core package and of every plugin package.
// It takes no arguments and always exits 0, so old build output never reaches a published package.

import { rmSync } from 'node:fs';
import { plugins } from './packages.mjs';

for (const root of ['.', ...plugins.map((name) => `packages/${name}`)]) {
  rmSync(`${root}/dist`, { recursive: true, force: true });
}
