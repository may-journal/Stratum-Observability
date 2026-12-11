import type { StratumCatalog } from '@capitalone/stratum-observability';
import { type NewRelicEvents, NewRelicEventType } from '../src';

export const NR_API_KEY = 'nrApiValid';
export const NR_MESSAGE = 'nr-message';
export const NR_DESCRIPTION = 'description';
export const NR_FEATURE_NAME = 'featureName';
export const NR_EVENT_NAME = 'nr-event';
export const NR_API_NAME = 'nr-api-response';
export const NR_ERROR_NAME = 'nr-error';

export const PLACEHOLDERS: { [key: string]: string } = {
  PLACEHOLDER_1: 'foo',
  PLACEHOLDER_2: 'bar',
  PLACEHOLDER_3: 'baz',
  PLACEHOLDER_4: 'tac',
  PLACEHOLDER_5: 'sod',
  PLACEHOLDER_6: 'row',
  PLACEHOLDER_7: 'lop'
};

export const NR_CATALOG = {
  nrEventValid: {
    eventType: NewRelicEventType.EVENT,
    message: NR_MESSAGE,
    name: NR_EVENT_NAME,
    description: NR_DESCRIPTION,
    id: 100
  },
  nrEventInvalid: {
    eventType: NewRelicEventType.EVENT,
    name: '',
    description: NR_DESCRIPTION,
    id: 101
  },
  [NR_API_KEY]: {
    eventType: NewRelicEventType.API_RESPONSE,
    message: NR_MESSAGE,
    featureName: NR_FEATURE_NAME,
    name: NR_API_NAME,
    requestHeaders: 'requestHeaders',
    requestUri: 'requestUri',
    statusCode: 'statusCode',
    statusText: 'statusText',
    description: NR_DESCRIPTION,
    id: 102
  },
  // @ts-expect-error testing runtime handling with invalid types
  nrApiInvalid: {
    eventType: NewRelicEventType.API_RESPONSE,
    name: NR_API_NAME,
    requestHeaders: '',
    statusText: '',
    description: NR_DESCRIPTION,
    id: 103
  },
  nrErrorValid: {
    errorCode: 'my-error-code',
    errorText: 'error-text',
    eventType: NewRelicEventType.ERROR,
    featureName: NR_FEATURE_NAME,
    isVisual: false,
    message: 'errormessage',
    name: NR_ERROR_NAME,
    reason: 'my-reason',
    description: NR_DESCRIPTION,
    id: 104
  },
  // @ts-expect-error testing runtime handling with invalid types
  nrErrorInvalid: {
    eventType: NewRelicEventType.ERROR,
    name: NR_ERROR_NAME,
    description: NR_DESCRIPTION,
    id: 104 // Intentional repeat of already-in-use id
  },
  nrApiPlaceholders: {
    eventType: NewRelicEventType.API_RESPONSE,
    message: '{{PLACEHOLDER_1}}',
    featureName: '{{PLACEHOLDER_2}}',
    name: '{{PLACEHOLDER_3}}',
    requestHeaders: '{{PLACEHOLDER_4}}',
    requestUri: '{{PLACEHOLDER_5}}',
    statusCode: '{{PLACEHOLDER_6}}',
    statusText: '{{PLACEHOLDER_7}}',
    description: NR_DESCRIPTION,
    id: 105
  }
} satisfies StratumCatalog<NewRelicEvents>;
