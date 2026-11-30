import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEBUG_LOG_PREFIX, debugModeEnabled, LOG_LEVEL, Logger } from '../src';
import { createService, enableDebugMode, resetStratum, spyOnConsoleDebug } from './utils/helpers';

const UNKNOWN_KEY = 'missing-key';
const UNHANDLED_REJECTION = 'unhandledRejection';
const LOG_LEVELS = Object.values(LOG_LEVEL);

function createLogger() {
  return { debug: vi.fn(), warn: vi.fn(), info: vi.fn(), trace: vi.fn(), error: vi.fn() };
}

describe('0010 Debug Log', () => {
  afterEach(() => {
    resetStratum();
  });

  it('0010.1 the console shows the line, marked as Stratum, only while the flag is on', () => {
    const logger = new Logger();
    const consoleSpy = spyOnConsoleDebug();
    const message = 'test-string';

    logger.debug(message);
    expect(consoleSpy).toHaveBeenCalledTimes(0);

    enableDebugMode(true);
    logger.debug(message);
    expect(consoleSpy).toHaveBeenCalledExactlyOnceWith(DEBUG_LOG_PREFIX, message);
  });

  it('0010.2 debug mode is off and nothing fails', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error();
    });
    expect(() => debugModeEnabled()).not.toThrow();
    expect(debugModeEnabled()).toEqual(false);
  });

  it('0010.3 my logger receives the line', async () => {
    const logger = createLogger();
    const consoleSpy = spyOnConsoleDebug();

    expect(await createService({ logger }).publish(UNKNOWN_KEY)).toBe(false);
    expect(logger.debug).toHaveBeenCalledExactlyOnceWith(expect.stringContaining(UNKNOWN_KEY));
    expect(consoleSpy).not.toHaveBeenCalled();
  });

  it('0010.4 publishing carries on and nothing is thrown into my app', async () => {
    const debug = vi.fn(() => {
      throw new Error('logger failed');
    });

    const publishing = createService({ logger: { ...createLogger(), debug } }).publish(UNKNOWN_KEY);

    await expect(publishing).resolves.toBe(false);
    expect(debug).toHaveBeenCalledOnce();
  });

  it('0010.5 publishing carries on and no rejection goes unhandled', async () => {
    // A plain function, since a mock would handle the rejected promise itself.
    let lines = 0;
    const debug = async () => {
      lines += 1;
      throw new Error('logger rejected');
    };
    const unhandled = vi.fn();
    process.on(UNHANDLED_REJECTION, unhandled);

    const publishing = createService({ logger: { ...createLogger(), debug } }).publish(UNKNOWN_KEY);

    await expect(publishing).resolves.toBe(false);
    await new Promise((resolve) => setTimeout(resolve));
    process.off(UNHANDLED_REJECTION, unhandled);
    expect(lines).toBe(1);
    expect(unhandled).not.toHaveBeenCalled();
  });

  it('0010.6 my logger receives the line at that level and the other levels stay quiet', () => {
    for (const level of LOG_LEVELS) {
      const logger = createLogger();
      const consoleSpy = vi.spyOn(console, level).mockImplementation(() => {});

      createService({ logger }).injector.logger[level](UNKNOWN_KEY, level);

      expect.soft(logger[level], level).toHaveBeenCalledExactlyOnceWith(UNKNOWN_KEY, level);
      for (const other of LOG_LEVELS.filter((name) => name !== level)) {
        expect.soft(logger[other], `${level} to ${other}`).not.toHaveBeenCalled();
      }
      expect.soft(consoleSpy, level).not.toHaveBeenCalled();
    }
  });

  it('0010.7 the console shows the line at that level, marked as Stratum, only while the flag is on', () => {
    for (const level of LOG_LEVELS) {
      enableDebugMode(false);
      const logger = new Logger();
      const consoleSpy = vi.spyOn(console, level).mockImplementation(() => {});

      logger[level](UNKNOWN_KEY);
      expect.soft(consoleSpy, level).toHaveBeenCalledTimes(0);

      enableDebugMode(true);
      logger[level](UNKNOWN_KEY);
      expect.soft(consoleSpy, level).toHaveBeenCalledExactlyOnceWith(DEBUG_LOG_PREFIX, UNKNOWN_KEY);
    }
  });
});
