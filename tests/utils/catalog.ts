import type { CatalogEvent, StratumCatalog } from '../../src';
import { BASE_EVENT_TYPE } from './constants';
import { type AEvent, type BEvent, SampleEventType } from './sample-plugin';

export const ADDED_KEY = 'abc';

const FIRST_A_ITEM = {
  eventType: SampleEventType.A,
  prop1: 'prop1',
  prop2: 'prop2',
  description: 'event 1',
  id: 1
} satisfies Partial<AEvent>;

export const SAMPLE_A_CATALOG = {
  1: { ...FIRST_A_ITEM, name: '{{PLACEHOLDER_2}}' },
  2: {
    eventType: SampleEventType.A,
    name: 'name2',
    prop1: 'def',
    prop2: '456',
    description: 'event 2',
    id: 2
  },
  3: {
    eventType: SampleEventType.A,
    name: 'name3',
    prop1: 'xyz',
    prop2: '789',
    description: 'event 3',
    id: 4
  },
  4: {
    eventType: SampleEventType.A,
    name: 'name4',
    prop1: 'mmm',
    prop2: 'nnn',
    description: 'event 4',
    id: 8
  }
} satisfies StratumCatalog<AEvent>;

export const SAMPLE_A_CATALOG_2 = {
  [ADDED_KEY]: {
    eventType: SampleEventType.A,
    name: ADDED_KEY,
    prop1: '1prop',
    prop2: '2prop',
    description: 'event 5',
    id: 1000
  }
} satisfies StratumCatalog<AEvent>;

export const SAMPLE_B_CATALOG = {
  1: {
    eventType: SampleEventType.B,
    prop3: true,
    prop4: 1,
    description: FIRST_A_ITEM.description,
    id: 1
  },
  2: {
    eventType: SampleEventType.B,
    prop3: false,
    prop4: 0,
    prop5: 'prop5',
    description: 'event 2b',
    id: 1
  }
} satisfies StratumCatalog<BEvent>;

export const INVALID_SAMPLE_CATALOG: StratumCatalog<CatalogEvent> = {
  // @ts-expect-error testing runtime handling with invalid types
  0: {},
  1: {
    eventType: SampleEventType.A,
    // @ts-expect-error testing runtime handling with invalid types
    prop1: FIRST_A_ITEM.prop1
  },
  // @ts-expect-error testing runtime handling with invalid types
  3: {
    eventType: SampleEventType.B
  },
  correct: FIRST_A_ITEM,
  duplicate: FIRST_A_ITEM
};

export const BASE_CATALOG = {
  1: {
    eventType: BASE_EVENT_TYPE,
    description: 'base event 1',
    id: 1
  },
  2: {
    eventType: BASE_EVENT_TYPE,
    description: 'base event 2'
  }
} satisfies StratumCatalog;
