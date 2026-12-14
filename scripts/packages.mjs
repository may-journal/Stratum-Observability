// Usage: import { plugins } from './packages.mjs' lists the plugin package folders under packages/ for the build scripts.
// Each folder comes after the plugins it depends on, so it builds last.
export const plugins = ['browser-console', 'new-relic', 'new-relic-plus'];
