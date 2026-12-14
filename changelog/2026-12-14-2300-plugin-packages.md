### 2026.12.14.2300

> The core package ships without plugins, so each plugin can release on its own schedule.

To migrate, install the plugins you use and change each import path. Every export keeps its name.

| Version 2 import path                                       | Version 3 package                            |
| ----------------------------------------------------------- | -------------------------------------------- |
| `@capitalone/stratum-observability/plugins/browser-console` | `@capitalone/stratum-plugin-browser-console` |
| `@capitalone/stratum-observability/plugins/new-relic`       | `@capitalone/stratum-plugin-new-relic`       |
| `@capitalone/stratum-observability/plugins/new-relic-plus`  | `@capitalone/stratum-plugin-new-relic-plus`  |

- feat(plugins)!: Each built-in plugin is its own package with a peer dependency on the core package.
- build(core): The core package builds only `src/index.ts` and drops the `plugins/*` import paths.
- test(requirements): Acceptance 0001.1 installs each packed package in its own new project and imports it.
