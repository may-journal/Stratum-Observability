### 2026.12.21.1600

> The Fitness suite passes dependency-currency again, since `rollup` and `typescript` are on their latest releases.

- Build: bump `rollup` to version 5.2.0 and `typescript` to version 7.1.2 in `package.json`.
- Build: an npm override gives `rollup-plugin-esbuild` the same `rollup`, since version 6.2.1 does not list rollup 5 yet.
- Chore: `.fitnessrc.json` lists the `package.json` properties npm makes each plugin repeat, so `duplicate-code` stops counting them.
- Test: the build, the type check and the tests pass on the new versions.
