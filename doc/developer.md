# Developer documentation

This documentation is not for using but for developing this library.

## Setup

Both the library and its development tooling (Vitest, ESLint, Terser) require **Node.js ≥ 22** (see `.nvmrc`).

If you use `nvm`:

```bash
nvm use
```

Install dependencies (root and the isolated import-test package in `spec/imports/`):

```bash
yarn setup
```

*(Uses Yarn v1; if your environment needs `--ignore-engines` for legacy dev dependencies such as `jsdoc`, run
`yarn install --ignore-engines` and then `cd spec/imports && npm install`.)*

## Commands

| Command | Description |
|---|---|
| `yarn test` | Runs unit tests (`vitest run`) and isolated CJS/ESM import tests (`node --test`). |
| `yarn test:unit` | Runs Vitest unit tests once. |
| `yarn test:coverage` | Runs Vitest unit tests with v8 coverage report and minimum thresholds. |
| `yarn test:types` | Runs TypeScript type checks via `tsc --noEmit` against `spec/types/`. |
| `yarn test:watch` | Runs Vitest in watch mode. |
| `yarn test:imports` | Runs isolated CJS/ESM import tests in `spec/imports/` (Linux only). |
| `yarn lint` | Runs ESLint across the repository. |
| `yarn doc` | Regenerates `doc/*.jsdoc.md` from JSDoc (Linux only). |
| `yarn coverage:matrix` | Regenerates Ruby 4.0 coverage matrix tables in `doc/coverage/` (pass `--refresh` to re-query Docker `ruby:4.0`). |
| `yarn build` | Bumps the patch version and builds browser bundles in `dist/` with Terser. |
| `yarn build --minor` | Bumps the minor version and builds browser bundles in `dist/` with Terser. |
| `yarn build --no-bump` | Builds browser bundles in `dist/` without bumping the version. |
| `yarn publish_package` | Publishes the package to npm. |
