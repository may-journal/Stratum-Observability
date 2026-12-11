# Migrating to version 3

The core package no longer contains plugins. Each built-in plugin is its own npm package, so it can release on its own schedule. Nothing else in the core package's public exports changed.

## 1. Install the plugins you use

```bash
npm install @capitalone/stratum-observability@3 @capitalone/stratum-plugin-new-relic
```

Each plugin needs version 3 of the core package as a peer dependency.

## 2. Change the import paths

| Version 2 import path                                       | Version 3 package                            |
| ----------------------------------------------------------- | -------------------------------------------- |
| `@capitalone/stratum-observability/plugins/browser-console` | `@capitalone/stratum-plugin-browser-console` |
| `@capitalone/stratum-observability/plugins/new-relic`       | `@capitalone/stratum-plugin-new-relic`       |
| `@capitalone/stratum-observability/plugins/new-relic-plus`  | `@capitalone/stratum-plugin-new-relic-plus`  |

Every export keeps its name, so only the path changes:

```diff
 import { StratumService } from '@capitalone/stratum-observability';
-import { NewRelicPluginFactory } from '@capitalone/stratum-observability/plugins/new-relic';
+import { NewRelicPluginFactory } from '@capitalone/stratum-plugin-new-relic';
```

The old paths fail to resolve in version 3, so a build or type check finds every import left to change.
