# Developer documentation

This documentation is not for using but for developing this library.

## Setup

Development tooling (Vitest, ESLint, Terser) requires **Node.js ≥ 20** (see `.nvmrc`). The library itself still targets
Node.js ≥ 16.7.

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
| `yarn test:watch` | Runs Vitest in watch mode. |
| `yarn test:imports` | Runs isolated CJS/ESM import tests in `spec/imports/` (Linux only). |
| `yarn lint` | Runs ESLint across the repository. |
| `yarn doc` | Regenerates `doc/*.jsdoc.md` from JSDoc (Linux only). |
| `yarn build` | Bumps the patch version and builds browser bundles in `dist/` with Terser. |
| `yarn build --no-bump` | Builds browser bundles in `dist/` without bumping the version. |
| `yarn publish_package` | Publishes the package to npm. |
