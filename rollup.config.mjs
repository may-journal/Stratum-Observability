import replace from '@rollup/plugin-replace';
import esbuild from 'rollup-plugin-esbuild';
import pkg from './package.json' with { type: 'json' };
import { plugins } from './scripts/packages.mjs';

const compile = () => esbuild({ target: 'esnext' });

const output = (root, format) => ({
  dir: `${root}/dist/${format === 'es' ? 'esm' : 'cjs'}`,
  format,
  exports: 'auto',
  preserveModules: true,
  preserveModulesRoot: `${root}/src`
});

const core = {
  input: 'src/index.ts',
  output: [output('.', 'cjs'), output('.', 'es')],
  plugins: [
    replace({
      preventAssignment: true,
      __stratumLibraryVersion__: pkg.version.split('+')[0]
    }),
    compile()
  ]
};

// Each plugin package imports the core package and other plugins by name, so they stay out of its bundle.
const pluginPackages = plugins.map((name) => ({
  input: `packages/${name}/src/index.ts`,
  external: /^@capitalone\//,
  output: [output(`packages/${name}`, 'cjs'), output(`packages/${name}`, 'es')],
  plugins: [compile()]
}));

export default [core, ...pluginPackages];
