import type { StratumSnapshot } from '../../src';
import { BASE_CATALOG } from './catalog';
import {
  DEFAULT_CATALOG_ID,
  GENERATED_DEFAULT_METADATA,
  PRODUCT_NAME,
  PRODUCT_VERSION,
  SESSION_ID,
  STRATUM_LIBRARY_VERSION_PLACEHOLDER
} from './constants';

export const BASE_EVENT_MOCK: StratumSnapshot = {
  abTestSchemas: [],
  catalog: {
    id: DEFAULT_CATALOG_ID,
    metadata: GENERATED_DEFAULT_METADATA
  },
  data: BASE_CATALOG[1],
  globalContext: {},
  plugins: {},
  productName: PRODUCT_NAME,
  productVersion: PRODUCT_VERSION,
  stratumSessionId: SESSION_ID,
  stratumVersion: STRATUM_LIBRARY_VERSION_PLACEHOLDER,
  event: {
    eventType: BASE_CATALOG[1].eventType,
    id: BASE_CATALOG[1].id,
    key: '1'
  }
};
