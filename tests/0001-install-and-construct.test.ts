import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rollup } from 'rollup';
import { loadConfigFile } from 'rollup/loadConfigFile';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { generateDefaultSessionId, STORED_SESSION_ID_KEY, uuid } from '../src';
import { globalWindow, PRODUCT_NAME, PRODUCT_VERSION, STRATUM_LIBRARY_VERSION_PLACEHOLDER } from './utils/constants';
import { createSampleService, createService, getPublishers, isUuid, mockCrypto, resetStratum } from './utils/helpers';

const NPM = 'npm';
const MANIFEST = 'package.json';
const CORE_PACKAGE = '@capitalone/stratum-observability';
const PLUGIN_PREFIX = '@capitalone/stratum-plugin-';
const REPO_ROOT = fileURLToPath(new URL('..', import.meta.url));

// Each package an app installs, one export it must provide, and the exports of other plugins it must leave out.
const INSTALLED_PACKAGES = [
  { name: CORE_PACKAGE, provides: 'StratumService', leavesOut: /NewRelic|BrowserConsole/ },
  {
    name: '@capitalone/stratum-plugin-browser-console',
    provides: 'BrowserConsolePluginFactory',
    leavesOut: /NewRelic/
  },
  { name: '@capitalone/stratum-plugin-new-relic', provides: 'NewRelicPluginFactory', leavesOut: /Plus|BrowserConsole/ },
  {
    name: '@capitalone/stratum-plugin-new-relic-plus',
    provides: 'NewRelicPlusPluginFactory',
    leavesOut: /^NewRelicPluginFactory$|BrowserConsole/
  }
];

/**
 * Installs one packed package into a new project with the core package and the Stratum packages it declares.
 * It returns the names the package exports when imported there.
 */
const exportsInNewProject = (name: string, tarballOf: Map<string, string>): string[] => {
  const project = mkdtempSync(join(tmpdir(), 'stratum-app-'));
  try {
    const tarballs = new Set([tarballOf.get(CORE_PACKAGE), tarballOf.get(name)]);
    const pending = [name];
    for (let current = pending.pop(); current; current = pending.pop()) {
      const manifest = join(
        REPO_ROOT,
        current === CORE_PACKAGE ? '' : `packages/${current.replace(PLUGIN_PREFIX, '')}`
      );
      const { dependencies = {} } = JSON.parse(readFileSync(join(manifest, MANIFEST), 'utf8'));
      for (const dependency of Object.keys(dependencies).filter((dep) => tarballOf.has(dep))) {
        tarballs.add(tarballOf.get(dependency));
        pending.push(dependency);
      }
    }
    writeFileSync(join(project, MANIFEST), JSON.stringify({ name: 'app', private: true, type: 'module' }));
    const installArgs = ['--offline', '--no-audit', '--no-fund', '--ignore-scripts'];
    execFileSync(NPM, ['install', ...installArgs, ...(tarballs as Set<string>)], { cwd: project, stdio: 'ignore' });
    const script = `console.log(JSON.stringify(Object.keys(await import('${name}'))))`;
    return JSON.parse(
      execFileSync('node', ['--input-type=module', '--eval', script], { cwd: project, encoding: 'utf8' })
    );
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
};

describe('0001 Install and Construct', () => {
  beforeEach(() => {
    mockCrypto();
  });

  afterEach(() => {
    resetStratum();
  });

  it('0001.1 each loads without the other plugins', { timeout: 300_000 }, () => {
    const packDir = mkdtempSync(join(tmpdir(), 'stratum-packed-'));
    try {
      execFileSync(NPM, ['run', 'build'], { cwd: REPO_ROOT, stdio: 'ignore' });
      const packArgs = ['--json', '--ignore-scripts', '--workspaces', '--include-workspace-root'];
      const packed = JSON.parse(
        execFileSync(NPM, ['pack', ...packArgs, '--pack-destination', packDir], { cwd: REPO_ROOT, encoding: 'utf8' })
      ) as { name: string; filename: string }[];
      const tarballOf = new Map(packed.map(({ name, filename }) => [name, join(packDir, filename)]));

      // Each package goes into its own new project with only the core package and the packages it declares.
      for (const { name, provides, leavesOut } of INSTALLED_PACKAGES) {
        const exported = exportsInNewProject(name, tarballOf);
        expect.soft(exported, name).toContain(provides);
        expect
          .soft(
            exported.filter((key) => leavesOut.test(key)),
            name
          )
          .toStrictEqual([]);
      }
    } finally {
      rmSync(packDir, { recursive: true, force: true });
    }
  });

  it('0001.2 the service reports the product name, the product version and the library version', () => {
    const stratum = createSampleService();

    expect(stratum.id).toEqual(PRODUCT_NAME);
    expect(stratum.version).toEqual(STRATUM_LIBRARY_VERSION_PLACEHOLDER);
    expect(stratum.injector.productName).toEqual(PRODUCT_NAME);
    expect(stratum.injector.productVersion).toEqual(PRODUCT_VERSION);
  });

  it('0001.3 the service holds no catalogs, plugins, publishers or listeners', () => {
    const empty = createService();

    expect(getPublishers(empty)).toEqual([]);
    expect(Object.keys(empty.injector.eventTypeModelMap)).toHaveLength(1);
    expect(Object.keys(empty.catalogs)).toHaveLength(0);
    expect(empty.defaultCatalog).toBeUndefined();
    expect(Object.keys(empty.injector.plugins)).toHaveLength(0);
    expect(empty.injector.getExternalSnapshotListeners()).toEqual([]);
  });

  it('0001.4 each creates a new random session ID and each stores it for the tab', () => {
    expect(sessionStorage.getItem(STORED_SESSION_ID_KEY)).toBeNull();
    const first = generateDefaultSessionId();
    expect(isUuid(first)).toBe(true);
    expect(sessionStorage.getItem(STORED_SESSION_ID_KEY)).toEqual(first);

    sessionStorage.clear();
    const second = generateDefaultSessionId();
    expect(isUuid(second)).toBe(true);
    expect(second).not.toEqual(first);
  });

  it('0001.5 the service uses that stored ID', () => {
    sessionStorage.setItem(STORED_SESSION_ID_KEY, 'test-id');
    expect(createService().stratumSessionId).toEqual('test-id');
  });

  it('0001.6 the service still gets a random session ID', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error();
    });
    expect(isUuid(generateDefaultSessionId())).toBe(true);
  });

  it('0001.7 the ID is all zeros', () => {
    delete globalWindow.crypto;
    expect(uuid()).toEqual('00000000-0000-0000-0000-000000000000');
  });

  it('0001.8 the built library reports its version without that metadata', async () => {
    const fromRoot = (path: string) => fileURLToPath(new URL(`../${path}`, import.meta.url));
    const { options, warnings } = await loadConfigFile(fromRoot('rollup.config.mjs'), {});
    warnings.flush();
    const bundle = await rollup({ ...options[0], input: fromRoot('src/utils/injector.ts'), external: () => true });
    const { output } = await bundle.generate({ format: 'es' });
    await bundle.close();
    const [, version] = output[0].code.match(/version = ["'](.+?)["']/) ?? [];
    const { version: packageVersion } = JSON.parse(readFileSync(fromRoot(MANIFEST), 'utf8'));
    expect(version).toBe(packageVersion.split('+')[0]);
    expect(version).not.toContain('+');
  });
});
