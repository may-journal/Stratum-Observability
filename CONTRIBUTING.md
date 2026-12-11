# Contributions

We love to hear feedback from the community. We encourage developers to contribute bugfixes, feature requests, and new plugins whenever possible.

If you are looking to contribute a new feature, we recommend first implementing it as a custom plugin if possible. If you think your plugin is useful to others, let us know! We'd love to learn more and help you make it available.

## Intake

To maintain Stratum, we require every contribution (feature request or bug) to go through intake via GitHub issues. Maintainers can then evaluate the impact of changes and guide the implementation.

### Any contributions you make will be under the Apache License 2.0

In short, when you submit code changes, your submissions are understood to be under the same [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) that covers the project. Feel free to contact the maintainers if that's a concern.

### We develop with GitHub

We use github to host code, to track issues and feature requests, as well as accept pull requests.

### Process 

#### Submit a GitHub issue in the Stratum repository

[Stratum GitHub issues page.](https://github.com/capitalone/Stratum-Observability/issues/new/choose) Fill out the "Stratum Intake Request" issue template for both bugs and enhancements, providing as much detail as possible for your request.

#### Intake approval process

Once an issue is created, a maintainer will review the issue and provide feedback. The intake approval process is relatively informal. We will

- Go over your request and use cases
- Provide any feedback, questions, technical considerations, or complications that we notice
- Let you know if any specific updates would be required with your changes

If we need more information, we label the issue _"engaged"_ to show it is mid-process. We also add the right request category, such as _"bug"_, _"enhancement"_ or _"documentation"_.

Once we've looked over the issue, we'll label your PR as one of the following:

- _"ready for contribution"_ - your intake is approved and awaiting contributions
- _"duplicate"_ - the issue outlines a request that's already been decided on
- _"wontfix"_ - we do not plan to incorporate your intake into Stratum. It may be better suited as a custom plugin.

## Local development

### 1. Fork the Repository

Start by forking the [@capitalone/Stratum-Observability repository](https://github.com/capitalone/Stratum-Observability/), and cloning that forked repository onto your local machine.

### 2. Install dependencies

```
nvm use && npm ci
```

### 3. Build

The repository is an npm workspace. The core package sits at the root, and each plugin is its own package under `packages/`. This command builds each package into its own `dist/` folder.

```
npm run build
```

#### build:watch

To continuously build the application as you make changes, run

```
npm run build:watch
```

#### build:analyze

Since Stratum is a build-time integration, bundle size is definitely one of our priorities. Run

```
npm run build:analyze
```
to get an estimate of the gzipped size of the core package and each plugin.

#### Watching for changes

For continuous building on changes, use the `build:watch` script instead.

```
npm run build:watch
```

### 4. Code quality & maintenance

#### lint

Run code quality checks via BiomeJS and attempt to fix any violations. The repo workflow will check if lint rules are satisfied as part of a pre-commit hook and on PR build. Run the following script and resolve any open findings that cannot be applied automatically.

```
npm run lint
```

#### typecheck

Type-check the source and the tests with the TypeScript compiler. The repo workflow runs it on PR build next to lint.

```
npm run typecheck
```

### 5. Unit tests

Unit tests are run via Vitest. Each file in [docs/requirements](docs/requirements) states a behavior as numbered acceptances, and one test named after its number proves each acceptance. Core tests sit in `tests/`, and each plugin's tests sit in its package.

#### test

Run full unit test suite.

```
npm run test
```

#### test:coverage

Run full unit test suite and calculate code coverage reports. The run fails below 100% coverage.

```
npm run test:coverage
```

## Pull requests

Once you are ready to merge your changes, open a pull request (PR) from your forked repository to the main project repository. Complete the provided template to help reviewers understand your changes.

The template will prompt you for the following information:

- A link to the connected Stratum intake request GitHub issue (include the "Fixes" prefix so that your issue will auto-close on PR merge)
- Testing steps so that we can test your changes locally
- A pre-release checklist to document the scope of your changes

Once your PR is submitted, all Stratum maintainers will be automatically be requested for review. PRs require at least one maintainer to approve before it can be merged.

## Release process

After a maintainer approves your PR, they will merge it to the base branch and handle any release activities.

- Add a _"complete"_ label to your intake request.
- If your changes need a new release, we verify the new version is downloadable. We then create a release tag crediting you!

We absolutely love and welcome any and all contributions. Thanks for being a part of the community!
