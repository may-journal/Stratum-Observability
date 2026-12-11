# Changelog

## v3.0.0

### Changed

1. **Breaking:** The built-in plugins are separate npm packages, each with its own version
   - `@capitalone/stratum-plugin-browser-console`
   - `@capitalone/stratum-plugin-new-relic`
   - `@capitalone/stratum-plugin-new-relic-plus`

### Removed

1. **Breaking:** The `@capitalone/stratum-observability/plugins/*` import paths. See the [migration guide](docs/migrating-to-v3.md)

## v2.0.0

### Added

1. Catalog-level publishing via `catalog.publish(key)` with compile-time key safety
2. `PluginHooks` parameter on `onRegister`, exposing `hooks.addCatalog()` for plugin-owned catalogs
3. `addItems()` on `RegisteredStratumCatalog` to add items after catalog creation

### Changed

1. **Breaking:** `addCatalog()` returns a `RegisteredStratumCatalog` instance instead of a catalog ID string
2. Duplicate catalog IDs now merge items into the existing catalog instead of rejecting
3. Integrates BiomeJS and resolves open findings

### Removed

1. Remove `prettier`, `eslint`, `lint-staged` and related devDependencies
2. Convert ci scripts to ESM
3. Remove `semver` and `shelljs` devDependencies
