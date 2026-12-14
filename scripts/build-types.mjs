#!/usr/bin/env node

// Usage: npm run build:types writes the declaration files of the core package, then of each plugin package.
// It exits non-zero when the local tsc, which npm puts on PATH, reports an error.

import { execFileSync } from 'node:child_process';
import { plugins } from './packages.mjs';

const emit = (project) =>
  execFileSync('tsc', ['-p', project, '--noEmit', 'false', '--emitDeclarationOnly'], { stdio: 'inherit' });

emit('.');

// Plugins resolve the core package through its built declarations, so they come after it.
for (const plugin of plugins) {
  emit(`packages/${plugin}`);
}
