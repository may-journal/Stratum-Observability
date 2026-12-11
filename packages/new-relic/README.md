# Stratum New Relic plugin

This [Stratum](https://github.com/capitalone/Stratum-Observability) plugin sends every published event to New Relic as a browser interaction. The page must load the New Relic browser agent.

## Installation

```bash
npm install @capitalone/stratum-observability @capitalone/stratum-plugin-new-relic
```

## Usage

```ts
import { StratumService } from '@capitalone/stratum-observability';
import { NewRelicPluginFactory } from '@capitalone/stratum-plugin-new-relic';

const stratumService = new StratumService({
  productName: 'stratumExampleApp',
  productVersion: '1.0.0',
  plugins: [NewRelicPluginFactory()]
});
```

To define New Relic events in your catalog, use `@capitalone/stratum-plugin-new-relic-plus` instead.

To learn how catalogs and publishing work, read the [Stratum README](https://github.com/capitalone/Stratum-Observability#readme).
