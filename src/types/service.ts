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
   * Plugins to dynamically add to the service, each composed of custom event models and publisher models.
   * Plugins can be used to leverage the catalog functionality in new ways.
   */
  plugins?: GenericPlugin | GenericPlugin[];

  /**
   * Logger that receives every debug line Stratum writes, in place of the console.
   * When omitted, lines go to the console only while debug mode is on.
   */
  logger?: StratumLogger;
}

/**
 * Shape of a logger an application can hand to Stratum, which `console` and most logging libraries satisfy.
 * Plugins and publishers write to the same logger through `injector.logger`.
 */
export interface StratumLogger {
  debug(...args: unknown[]): void;
  warn(...args: unknown[]): void;
  info(...args: unknown[]): void;
  trace(...args: unknown[]): void;
  error(...args: unknown[]): void;
}
