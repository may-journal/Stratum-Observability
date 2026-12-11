import { afterEach, describe, expect, it } from 'vitest';
import type { BasePlugin, PluginContext } from '../src';
import { SAMPLE_A_CATALOG } from './utils/catalog';
import { UPDATED_CONTEXT_VALUE } from './utils/constants';
import { captureSnapshot, createService, enableDebugMode, resetStratum } from './utils/helpers';
import { DEFAULT_VAR1, PLUGIN_A_NAME, PluginAFactory, VAR1 } from './utils/sample-plugin';

const UNKNOWN_VAR = 'var3';

describe('0006 Plugin Context', () => {
  afterEach(() => {
    resetStratum();
  });

  it('0006.1 the plugin reports the new value', () => {
    const plugin = PluginAFactory();
    expect(plugin.setContext(VAR1, UPDATED_CONTEXT_VALUE)).toBe(true);
    expect(plugin.getContext(VAR1)).toBe(UPDATED_CONTEXT_VALUE);
  });

  it('0006.2 the plugin refuses it and the plugin keeps no value', () => {
    const plugin = PluginAFactory() as unknown as BasePlugin<PluginContext, never>;
    expect(plugin.setContext(UNKNOWN_VAR, '456')).toBe(false);
    expect(plugin.getContext(UNKNOWN_VAR)).toBeUndefined();
  });

  it("0006.3 the event's context keys carry no plugin name", async () => {
    enableDebugMode(true);
    const pluginA = PluginAFactory();
    const stratum = createService({ catalog: { items: SAMPLE_A_CATALOG }, plugins: [pluginA] });
    pluginA.useGlobalContextPrefix = false;

    const { snapshot } = await captureSnapshot(stratum, () => stratum.publish(1));
    expect(snapshot.globalContext[PLUGIN_A_NAME]).toStrictEqual({ [VAR1]: DEFAULT_VAR1 });
  });
});
