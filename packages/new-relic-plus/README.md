# Stratum New Relic+ plugin

This [Stratum](https://github.com/capitalone/Stratum-Observability) plugin sends every published event to New Relic as a browser interaction. It also adds event types for general events, API responses and errors. The page must load the New Relic browser agent.

## Installation

```bash
npm install @capitalone/stratum-observability @capitalone/stratum-plugin-new-relic-plus
```

## Usage

```ts
import { StratumService } from '@capitalone/stratum-observability';
import { NewRelicEventType, NewRelicPlusPluginFactory } from '@capitalone/stratum-plugin-new-relic-plus';

const stratumService = new StratumService({
  productName: 'stratumExampleApp',
  productVersion: '1.0.0',
  plugins: [NewRelicPlusPluginFactory()],
  catalog: {
    items: {
      'login-failed': {
        eventType: NewRelicEventType.ERROR,
        name: 'loginFailed',
        errorCode: 'AUTH_401',
        description: 'The login request was rejected',
        id: 1
      }
    }
  }
});
```

Register this plugin or `@capitalone/stratum-plugin-new-relic`, never both. They share one plugin name, so the second is skipped.

To learn how catalogs and publishing work, read the [Stratum README](https://github.com/capitalone/Stratum-Observability#readme).
