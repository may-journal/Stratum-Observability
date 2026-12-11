#!/usr/bin/env node

import { readFileSync, writeFileSync } from 'node:fs';
import pkg from '../package.json' with { type: 'json' };

// Rollup stamps the library version into the JavaScript, and this script stamps it into the declaration tsc emits.
const declaration = 'dist/types/utils/injector.d.ts';
const placeholder = '__stratumLibraryVersion__';

const source = readFileSync(declaration, 'utf8');
if (!source.includes(placeholder)) {
  throw new Error(`${declaration} has no ${placeholder} to replace`);
}
writeFileSync(declaration, source.replaceAll(placeholder, pkg.version));
