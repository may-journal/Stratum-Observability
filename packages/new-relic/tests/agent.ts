import type { CatalogEvent } from '@capitalone/stratum-observability';
import { expect, type MockInstance, vi } from 'vitest';
import {
  AB_TEST_SCHEMA,
  DEFAULT_CATALOG_ID,
  GENERATED_DEFAULT_METADATA,
  globalWindow,
  PRODUCT_NAME,
  PRODUCT_VERSION,
  SESSION_ID,
  STRATUM_LIBRARY_VERSION_PLACEHOLDER
} from '../../../tests/utils/constants';

const NEW_RELIC_METHODS = ['end', 'interaction', 'save', 'setAttribute', 'setName'] as const;

export type NewRelicSpies = Record<(typeof NEW_RELIC_METHODS)[number], MockInstance>;

type NewRelicApi = Record<(typeof NEW_RELIC_METHODS)[number], () => NewRelicApi>;

const CATALOG_ONLY_FIELDS = ['eventType', 'name', 'description', 'id'];

/**
 * New Relic attributes the publisher sends for every event, before the
 * catalog item's own fields.
 */
export function nrAttributes(
  item: CatalogEvent,
  metadata = GENERATED_DEFAULT_METADATA,
  catalogId = DEFAULT_CATALOG_ID
) {
  const itemFields = Object.entries(item).filter(([key]) => !CATALOG_ONLY_FIELDS.includes(key));
  return {
    abTests: [AB_TEST_SCHEMA],
    catalogEventType: item.eventType,
    catalogId,
    ...metadata,
    isValid: undefined,
    productName: PRODUCT_NAME,
    productVersion: PRODUCT_VERSION,
    stratumLibraryVersion: STRATUM_LIBRARY_VERSION_PLACEHOLDER,
    stratumSessionId: SESSION_ID,
    stratumEventId: String(item.id),
    ...Object.fromEntries(itemFields)
  };
}

export function mockNewRelic() {
  const newrelic = {} as NewRelicApi;
  for (const method of NEW_RELIC_METHODS) {
    newrelic[method] = () => newrelic;
  }
  vi.stubGlobal('newrelic', newrelic);
}

export function spyOnNewRelic(): NewRelicSpies {
  const newrelic: NewRelicApi = globalWindow.newrelic;
  return {
    end: vi.spyOn(newrelic, 'end'),
    interaction: vi.spyOn(newrelic, 'interaction'),
    save: vi.spyOn(newrelic, 'save'),
    setAttribute: vi.spyOn(newrelic, 'setAttribute'),
    setName: vi.spyOn(newrelic, 'setName')
  };
}

export function newRelicAttributes(spies: NewRelicSpies): Record<string, unknown> {
  return Object.fromEntries(spies.setAttribute.mock.calls);
}

/**
 * Asserts that one New Relic interaction was saved with exactly these
 * attributes and this name.
 */
export function expectNewRelicEvent(spies: NewRelicSpies, attributes: object, name: string) {
  expect(spies.setAttribute).toHaveBeenCalledTimes(Object.keys(attributes).length);
  expect(newRelicAttributes(spies)).toMatchObject(attributes);
  expect(spies.setName).toHaveBeenCalledExactlyOnceWith(name);
  expect(spies.save).toHaveBeenCalledTimes(1);
  expect(spies.interaction).toHaveBeenCalledTimes(2);
  expect(spies.end).toHaveBeenCalledTimes(2);
}
