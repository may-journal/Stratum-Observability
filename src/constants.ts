/**
 * Sessions storage key used to store the default session id across
 * a user session.
 */
export const STORED_SESSION_ID_KEY = 'stm_internal_id';

/**
 * Session storage key that controls whether debug mode is enabled.
 */
export const DEBUG_KEY = 'stratumdb';

/**
 * Levels a line can be logged at, each naming the logger and console method that receives it.
 */
export const LOG_LEVEL = { DEBUG: 'debug', WARN: 'warn', INFO: 'info', TRACE: 'trace', ERROR: 'error' } as const;

/**
 * Prefix of every debug line Stratum writes to the console.
 */
export const DEBUG_LOG_PREFIX = '[Stratum]';

/**
 * Key on the globalThis object that stratum will check for when
 * looking for event listener callbacks.
 *
 * Callback functions registered under
 * `globalThis[GLOBAL_LISTENER_KEY].listeners` will be
 * executed by any StratumService instance regardless of productName.
 */
export const GLOBAL_LISTENER_KEY = 'stratum_global';

/**
 * Event type every StratumService accepts without a plugin. Catalog
 * items of this type map to the BaseEventModel.
 */
export const BASE_EVENT_TYPE = 'base';
