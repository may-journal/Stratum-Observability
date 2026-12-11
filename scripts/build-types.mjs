#!/usr/bin/env node

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import pkg from '../package.json' with { type: 'json' };
import { plugins } from './packages.mjs';

const emit = (project) =>
  execFileSync('tsc', ['-p', project, '--noEmit', 'false', '--emitDeclarationOnly'], { stdio: 'inherit' });

emit('.');

// Rollup stamps the library version into the JavaScript, and this stamps it into the declaration tsc emits.
const declaration = 'dist/types/utils/injector.d.ts';
const version = /(?<=readonly version = ")\w+(?=";)/;
const source = readFileSync(declaration, 'utf8');
if (!version.test(source)) {
  throw new Error(`${declaration} declares no library version to stamp`);
}
writeFileSync(declaration, source.replace(version, pkg.version));

// Plugins resolve the core package through its built declarations, so they come after it.
for (const plugin of plugins) {
  emit(`packages/${plugin}`);
}
