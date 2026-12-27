# TODO & Roadmap Ideas

Ideas for future releases beyond the 100% portable Ruby 4.0 core/stdlib scope of `0.5.0`.

## ActiveSupport / Rails Ergonomics (`0.6.0+`, opt-in `ruby-nice/active-support`)

To preserve strict 1:1 Ruby 4.0 core/stdlib parity in the default exports, Rails ActiveSupport helpers should live in a dedicated opt-in module (`ruby-nice/active-support`):

- **Presence & empty-value handling**
  - `isBlank()` / `isPresent()` / `presence()` on `String`, `Array`, `Object`, and helper functions
- **String inflections & formatting**
  - `camelize()`, `underscore()`, `dasherize()`, `parameterize()` (URL slugs), `titleize()`, `humanize()`
  - `squish()`, `truncate()`, `truncateWords()`, `pluralize()`, `singularize()`
- **Deep object / JSON payload helpers**
  - `deepMergeObject()`, `deepTransformKeysObject()` (e.g. `snake_case` ↔ `camelCase` API payloads)
  - `deepTransformValuesObject()`, `compactBlankObject()`
- **Array collection helpers**
  - `indexBy()`, `pluck()`, `inGroupsOf()`, `without()`, `toSentence()`
- **Duration & byte-size helpers (`Date` / `Number`)**
  - `(5).days()`, `(3).hours()`, `.ago()`, `.fromNow()`
  - `beginningOfDay()`, `endOfDay()`, `beginningOfMonth()`, `endOfMonth()`
  - `(10).kilobytes()`, `(10).megabytes()`, `(2).gigabytes()`

## Additional Ruby Stdlib Candidates

- **`ERB`** — Embedded Ruby-style templates (evaluate browser CSP restrictions regarding `new Function`)
- **`YAML`** — Evaluate zero-dependency minimal subset vs. optional parser dependency trade-off
- **`Struct` / `Data` / `OpenStruct`** — Lightweight immutable value objects and dynamic record helpers
- **`OptionParser`** — CLI argument parser for Node.js scripts
- **Async `Net::HTTP` / `OpenURI` wrapper** — Promise-based ergonomics layered on native `fetch()` (Node 22 + Browser) without blocking the event loop
- **`Monitor` / `Mutex` / `Queue`** — Async-friendly concurrency primitives for Node.js and browsers

## Infrastructure & Tooling

- **Cross-OS CI matrix** — Add `macos-latest` and `windows-latest` jobs to `.github/workflows/test.yml` (skipping Linux-only `spec/imports/` there)
- **Headless browser E2E test suite** — Run `dist/ruby-nice.bundle.min.js` in Chromium/Playwright to verify real DOM global coexistence (`File`, `Range`, `RegExp`, `Math`, `crypto`, `Intl`)
- **npm provenance publishing** — Enable trusted publishing / `--provenance` in release workflow
