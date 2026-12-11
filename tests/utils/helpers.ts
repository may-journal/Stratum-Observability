import { webcrypto } from 'node:crypto';
import { vi } from 'vitest';
import {
  BaseEventModel,
  type BasePublisher,
  type CatalogEvent,
  DEBUG_KEY,
  type GenericPlugin,
  GLOBAL_LISTENER_KEY,
  Injector,
  Logger,
  RegisteredStratumCatalog,
  STORED_SESSION_ID_KEY,
  type StratumCatalog,
  StratumService,
  type StratumServiceOptions,
  type StratumSnapshot
} from '../../src';
import { SAMPLE_A_CATALOG } from './catalog';
import {
  BASE_EVENT_TYPE,
  CATALOG_ID,
  CATALOG_METADATA,
  globalWindow,
  MODEL_KEY,
  PRODUCT_NAME,
  PRODUCT_VERSION,
  SESSION_ID
} from './constants';
import { PLUGIN_B_OPTIONS, PluginA, PluginAFactory, PluginB, SamplePublisher } from './sample-plugin';

/** Name of the one log level Stratum writes, on its logger and on the console. */
const DEBUG_LEVEL = 'debug';

export function createService(options: Partial<StratumServiceOptions> = {}) {
  return new StratumService({ productName: PRODUCT_NAME, productVersion: PRODUCT_VERSION, ...options });
}

/**
 * A service holding the sample catalog as its default catalog and the
 * sample plugin.
 */
export function createSampleService() {
  return createService({ catalog: { items: SAMPLE_A_CATALOG }, plugins: [PluginAFactory()] });
}

/**
 * An injector with the sample plugin registered, for building catalogs
 * and items without a service.
 */
export function createInjector() {
  const injector = new Injector(PRODUCT_NAME, PRODUCT_VERSION);
  injector.registerPlugin(PluginAFactory());
  return injector;
}

export function createCatalog(injector: Injector, items: StratumCatalog<CatalogEvent> | object = SAMPLE_A_CATALOG) {
  const options = { items: items as StratumCatalog<CatalogEvent>, ...CATALOG_METADATA };
  return new RegisteredStratumCatalog(CATALOG_ID, options, injector, vi.fn());
}

export function createModel(injector: Injector, item: object) {
  return new BaseEventModel(
    MODEL_KEY,
    { eventType: BASE_EVENT_TYPE, description: 'model', ...item },
    CATALOG_ID,
    injector
  );
}

export function getPublishers(service: StratumService) {
  return Object.values(service.publishers);
}

export function enableDebugMode(value: boolean) {
  sessionStorage.setItem(DEBUG_KEY, `${value}`);
}

export function isUuid(uuid: string) {
  const regExp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return regExp.test(uuid);
}

/**
 * Silences Stratum's debug logger and returns its spy, to assert on the
 * lines it would write.
 */
export function spyOnDebugLog() {
  return vi.spyOn(Logger.prototype, DEBUG_LEVEL).mockImplementation(() => {});
}

/**
 * Silences console.debug and returns its spy, to assert on the debug
 * lines a user would see.
 */
export function spyOnConsoleDebug() {
  return vi.spyOn(console, DEBUG_LEVEL).mockImplementation(() => {});
}

export function spyOnPublish(publisher: BasePublisher) {
  return vi.spyOn(publisher, 'publish');
}

/**
 * Registers a listener, runs `act` and resolves with the first
 * snapshot the service hands to that listener.
 */
export async function captureSnapshot(stratum: StratumService, act: () => unknown) {
  const listener = vi.fn();
  const snapshot = await new Promise<StratumSnapshot>((resolve) => {
    listener.mockImplementation(resolve);
    stratum.addSnapshotListener(listener);
    act();
  });
  return { listener, snapshot };
}

export function mockCrypto() {
  vi.stubGlobal('crypto', webcrypto);
}

export function setGlobalPlugins(globalPlugins?: GenericPlugin[]) {
  globalWindow[GLOBAL_LISTENER_KEY] = globalPlugins ? { globalPlugins } : {};
}

export function createSamplePlugins(): [PluginA, PluginB] {
  return [new PluginA(), new PluginB(PLUGIN_B_OPTIONS, new SamplePublisher('sample'))];
}

/**
 * Clears Stratum's globals, session storage, every spy and every stubbed
 * global, so the next case of a test starts clean.
 */
export function resetStratum() {
  for (const key of Reflect.ownKeys(globalThis)) {
    if (typeof key === 'string' && key.startsWith('stratum')) {
      Reflect.deleteProperty(globalThis, key);
    }
  }
  sessionStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
}

export function mockSessionId(id?: string) {
  sessionStorage.setItem(STORED_SESSION_ID_KEY, id ? id : SESSION_ID);
}
