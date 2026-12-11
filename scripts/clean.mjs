#!/usr/bin/env node

import { rmSync } from 'node:fs';
import { plugins } from './packages.mjs';

for (const root of ['.', ...plugins.map((name) => `packages/${name}`)]) {
  rmSync(`${root}/dist`, { recursive: true, force: true });
}
