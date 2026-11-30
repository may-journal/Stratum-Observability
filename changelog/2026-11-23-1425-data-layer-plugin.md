### 2026.11.23.1425

> Tag manager teams get every Stratum event in the page's data layer by adding one plugin.

- Feat: a `data-layer` plugin pushes one entry per published event onto the page's `dataLayer` array.
- Docs: requirement 0131 gives each result its own THEN step, and the README and the architecture views name the new plugin.
- Test: one test per acceptance of requirement 0131 asserts each split result, with coverage still full.
