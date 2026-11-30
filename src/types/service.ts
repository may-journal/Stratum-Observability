import type { DefaultCatalogOptions } from './catalog';
import type { GenericPlugin } from './plugin';

/**
 * Options passed into the StratumService on initialization.
 */
export interface StratumServiceOptions {
  /**
   * Catalog metadata that can be optionally provided to
   * the service. The catalog registered via this property
   * will be stored as the default catalog.
   */
  catalog?: DefaultCatalogOptions;

  /**
   * Name of the application that is implementing Stratum.
   * This is a required value and is automatically populated based on
   * the respective value in StratumServiceOptions.
   */
  productName: string;

  /**
   * Version of the application that is implementing Stratum.
   * This is a required value and is automatically populated based on the
   * respective value in StratumServiceOptions.
   */
  productVersion: string;

  /**
   * Plugins to dynamically add to the service.
   *
   * A plugin is composed of one or more custom event models and
   * publisher models.
   *
   * Plugins can be used to leverage the catalog functionality
   * in new ways.
   */
  plugins?: GenericPlugin | GenericPlugin[];

  /**
   * Logger that receives every message Stratum logs, in place of the
   * console.
   *
   * If omitted, messages are written to the console only while
   * debug mode is enabled.
   */
  logger?: StratumLogger;
}

/**
 * Shape of a logger that an application can provide to Stratum via
 * `StratumServiceOptions.logger`. The built-in `console` and most
 * logging libraries satisfy it.
 *
 * Plugins and publishers can write to the same logger through
 * `injector.logger`.
 */
export interface StratumLogger {
  debug(...args: unknown[]): void;
  warn(...args: unknown[]): void;
  info(...args: unknown[]): void;
  trace(...args: unknown[]): void;
  error(...args: unknown[]): void;
}
