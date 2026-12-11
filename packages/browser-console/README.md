# Stratum Browser Console plugin

This [Stratum](https://github.com/capitalone/Stratum-Observability) plugin logs every published event to the browser console.

## Installation

```bash
npm install @capitalone/stratum-observability @capitalone/stratum-plugin-browser-console
```

## Usage

```ts
import { StratumService } from '@capitalone/stratum-observability';
import { BrowserConsolePluginFactory } from '@capitalone/stratum-plugin-browser-console';

const stratumService = new StratumService({
  productName: 'stratumExampleApp',
  productVersion: '1.0.0',
  plugins: [BrowserConsolePluginFactory()]
});
```

To learn how catalogs and publishing work, read the [Stratum README](https://github.com/capitalone/Stratum-Observability#readme).
