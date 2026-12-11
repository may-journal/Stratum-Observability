import terser from '@rollup/plugin-terser';
import esbuild from 'rollup-plugin-esbuild';
import { plugins } from './scripts/packages.mjs';

const bundle = (input, name) => ({
  input,
  external: /^@capitalone\//,
  output: [{ dir: `temp/${name}`, format: 'es' }],
  plugins: [esbuild({ target: 'esnext' }), terser()]
});

export default [
  bundle('src/index.ts', 'core'),
  ...plugins.map((name) => bundle(`packages/${name}/src/index.ts`, `plugins/${name}`))
];
