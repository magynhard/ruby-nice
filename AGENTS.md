# AGENTS.md

Guidance for humans and AI agents working on **ruby-nice**. Read this before changing code. Where this file and the
code disagree, the "Known inconsistencies" section says which one is authoritative.

For detailed architectural, `Math`, JSDoc, and coverage matrix specifications, see [`docs/spec/README.md`](docs/spec/README.md).

## 1. What this library is

ruby-nice brings Ruby's convenience to JavaScript using a **Two-World Architecture (Option B)**:

1. **World 1 — Patched JS built-ins**: Ruby-style methods added to built-in prototypes (`Object.prototype`,
   `Array.prototype`, `String.prototype`, `Number.prototype`, `Date.prototype`, `Set.prototype`, `RegExp.prototype`)
   and hybrid-patched on `globalThis.Math` and `globalThis.RegExp`.
   Each ported Ruby 4.0 method exposes an idiomatic JS `camelCase` method (only when non-colliding, guarded at runtime)
   and an unconditional 1:1 mechanical Ruby mirror (`rb_<snake_case>`).
   Example: `[1,2,3].getSample()`, `[1,2,3].rb_sample()`, `"x".scan(/x/)`, `Math.rb_log(8, 2)`.
2. **World 2 — Own `RubyNice.*` static & instantiable classes**: static and instantiable classes that mirror Ruby
   core/stdlib classes (`File`, `Dir`, `FileUtils`, `ENV` → `Env`, `System`, `RubyNice.Math`, `RubyNice.Regexp`,
   `SecureRandom`, `Shellwords`, `Base64`, `Digest`, `RubyNice.Range`, `Pathname`, `CSV`, `Tempfile`, `Process`,
   `CGI`, `URI`, `IPAddr`, `Zlib`, `StringIO`, `Benchmark`, `Logger`, `StringScanner`).
   Pure `camelCase` static and instance methods only, with zero `rb_` aliases. Instantiable classes support both
   `new ClassName(...)` and `ClassName.new(...)`.
   Example: `File.read(path)`, `FileUtils.mkdirP(path)`, `RubyNice.Math.log(8, 2)`, `RubyNice.Range.new(1, 5)`.

Targets: **Node.js ≥ 22** (CJS and ESM) and the **browser** (a single concatenated `dist/` script).
Browser builds contain all World 1 core patches plus browser-safe World 2 classes (`RubyNice.Math`, `RubyNice.Regexp`,
`SecureRandom`, `Shellwords`, `Base64`, `RubyNice.Range`, in-memory `CSV`, `CGI`, `URI`, `IPAddr`, `StringIO`,
`Benchmark`, console/stream `Logger`, `StringScanner`) and `globalThis.Math` / `globalThis.RegExp` hybrid patches.
`File`, `Dir`, `FileUtils`, `Env`, `System`, `Digest`, `Pathname`, `Tempfile`, `Process`, `Zlib` (and `CSV` file-I/O
helpers / `Logger` file-path destinations) are Node-only and are not in `dist/` (or guard file-I/O helpers with
`ensureRunningInNodeJs()`).

Guiding idea: *a Ruby developer should be able to guess the API.* Behaviour should match Ruby wherever JavaScript allows.

## 2. Repository layout

| Path | Purpose |
|---|---|
| `src/ruby-nice/*.js` | **The source of truth.** CommonJS, one file per feature. |
| `src/ruby-nice/ruby-nice-class.js` | `RubyNiceClass`: environment helpers (`isRunningInNodeJs()`, `ensureRunningInNodeJs()`, `getVersion()`) and central patch helpers (`toRubyMethodName()`, `definePatchMethod()`). Exported as `RubyNice`. |
| `src/ruby-nice/ruby-nice.js` | CJS entry point. Loads all World 1 patches and attaches all World 2 classes (`Dir`, `Env`, `File`, `FileUtils`, `Math`, `System`, `SecureRandom`, `Regexp`, `Shellwords`, `Base64`, `Digest`, `Range`, `Pathname`, `CSV`, `Tempfile`, `Process`, `CGI`, `URI`, `IPAddr`, `Zlib`, `StringIO`, `Benchmark`, `Logger`, `StringScanner`) as properties. |
| `src/ruby-nice/ruby-nice.browser.js` | Browser CJS entry point with browser-safe World 1 patches and World 2 classes (`Math`, `Regexp`, `SecureRandom`, `Shellwords`, `Base64`, `Range`, `CSV`, `CGI`, `URI`, `IPAddr`, `StringIO`, `Benchmark`, `Logger`, `StringScanner`), excluding Node-only classes. |
| `src/esm/ruby-nice.js` | ESM entry point. A thin wrapper that imports the CJS files and re-exports them as named exports. |
| `src/esm/ruby-nice.browser.js` | Browser ESM entry point without Node-only classes. |
| `types/` | TypeScript declaration files (`.d.ts`, `.d.mts`, `.d.cts`) for World 1 global patches and World 2 `RubyNice.*` classes. |
| `docs/spec/` | Technical specifications (`README.md`, `architecture.md`, `math.md`, `jsdoc-and-coverage.md`). |
| `spec/*-spec.js` | Vitest unit tests, one per source file. |
| `spec/types/` | TypeScript type tests verified via `tsc --noEmit` (`yarn test:types`). |
| `spec/imports/` | Isolated consumer project (`file:../..`) that tests real `require`/`import` resolution via `node --test` (`.cjs`, `.mjs`). |
| `vitest.config.mjs` | Vitest configuration (`pool: 'forks'`, `isolate: true`). |
| `eslint.config.mjs` | ESLint 9 flat config (`no-undef`, `no-unused-vars`). |
| `.editorconfig` | Formatting defaults (UTF-8, LF, 4 spaces; 2 spaces for JSON/YAML). |
| `.nvmrc` | Recommended Node.js version for development (`22`). |
| `.github/workflows/test.yml` | CI workflow running lint and tests on Linux (Node 22, 24). |
| `scripts/build.js` | Concatenates and minifies browser bundles with Terser (ES2020) into `dist/`. |
| `scripts/doc.js` | Generates `doc/*.jsdoc.md` from JSDoc. |
| `scripts/coverage-matrix.js` | Generates Ruby 4.0 coverage matrix tables in `doc/coverage/` from `@see` tags and `doc/coverage/overrides.json`. |
| `doc/coverage/` | **Generated** Ruby 4.0 coverage matrix (`README.md`, `<class>.md`, `ruby-4.0-methods.json`). `overrides.json` is hand-maintained. |
| `doc/*.jsdoc.md` | **Generated**. Do not edit by hand. `doc/developer.md` is hand-written. |
| `dist/` | **Generated** release artefacts, committed. |
| `CHANGELOG.md` | Release changelog documenting version changes. |
| `spec/helpers/tmp-dir.js` | `useTmpDir()`: per-test temp dir in `os.tmpdir()`, restores `process.cwd()` afterwards. |

## 3. Architectural principles

### 3.1 One feature = one file in `src/ruby-nice/`
Each file is self-contained: it declares its own dependencies at the top and exports at the bottom. File names are
kebab-case versions of the Ruby name (`file-utils.js` → `FileUtils`).

### 3.2 Universal module pattern (CJS + browser)
Sources must run unchanged in Node (CJS) and as a plain `<script>`. So every file uses this skeleton:

```js
//<!-- MODULE --//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');   // node-only imports; `var`, not const/let
}
//<!-- /MODULE --//

...code...

//<!-- MODULE --//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Thing;               // patches export their name string, e.g. 'Array'
}
//<!-- /MODULE --//
```

Rules:
- Every source file requires everything it uses, including core patches (e.g. `file.js` uses `.getLast()` and
  therefore requires `./array`). Each spec file runs in a fresh process (vitest isolate), which enforces this.
- Everything between `MODULE` markers is **stripped by `scripts/build.js`** for the browser build. Anything that must
  exist in the browser must not sit inside these markers.
- Imports inside `MODULE` blocks use `var` so the names are visible in the file's scope in the concatenated browser
  build (where the library `Typifier` is a global).
- Never use ES `import`/`export` in `src/ruby-nice/`. ESM support lives only in `src/esm/`.
- Core patch files (`object.js`, `array.js`, `string.js`, `number.js`, `date.js`, `set.js`, `math.js`, `regexp.js`)
  import the central patch helper in their top `MODULE` block using `var RubyNice = require('./ruby-nice-class');` (so
  browser builds pick up the global `var RubyNice = RubyNiceClass;`).
- `File`, `Dir`, `FileUtils`, `Env`, `System`, `Digest`, `Pathname`, `Tempfile`, and `Process` are **Node-only**. Every
  constructor and public static/instance method of those classes calls `RubyNice.ensureRunningInNodeJs()` first (uniform
  and easy to review). `RubyNice.Math` (`math.js`), `RubyNice.Regexp` (`regexp.js`), `SecureRandom` (`secure-random.js`),
  `Shellwords` (`shellwords.js`), `Base64` (`base64.js`), `RubyNice.Range` (`range.js`), and in-memory `CSV` (`csv.js`)
  work in both Node and the browser and must **never** call `ensureRunningInNodeJs()` in browser-safe methods (file-I/O
  helpers on `CSV` guard with `ensureRunningInNodeJs()` and keep `require('fs')` inside `//<!-- MODULE -->//`).

### 3.3 Two-World Architecture (Option B): World 1 patches vs. World 2 classes

**World 1 — Patched JS built-ins** (`object.js`, `array.js`, `string.js`, `number.js`, `date.js`, `set.js`, `regexp.js`, and hybrid `globalThis.Math` / `globalThis.RegExp`)
- Add methods to the prototype (or `globalThis.Math`), never to prototype constructors.
- **No-Override Rule & Runtime Existence Guard (Non-Negotiable):** Never override existing built-in JavaScript
  functions, methods, or globals—neither on built-in prototypes nor on global built-in objects (`globalThis.Math`,
  `globalThis.File`). Every direct (non-`rb_`) method attached to a JS prototype or built-in object MUST be guarded at
  runtime by `!Object.prototype.hasOwnProperty.call(target, name)` and defined with
  `{ writable: true, configurable: true, enumerable: false }`.
- **Central Patch Helper (`RubyNice.definePatchMethod`):** Register all World 1 methods via
  `RubyNice.definePatchMethod(target, js_name, ruby_names, fn)` in `src/ruby-nice/ruby-nice-class.js` (see
  [`docs/spec/architecture.md`](docs/spec/architecture.md)):
  - Uses `{ value: fn, writable: true, configurable: true, enumerable: false }` with zero duplicated logic.
  - Registers `js_name` only when `!Object.prototype.hasOwnProperty.call(target, js_name)`.
  - Unconditionally registers `rb_<snake_case>` mirror(s) (`RubyNice.toRubyMethodName`) for every ported Ruby 4.0 method
    (`?` → `__q`, `!` → `__b`; excluding Ruby operators and immutable `String#foo!` methods; pass `null` for JS-only
    convenience helpers with no Ruby 4.0 counterpart).
- When Ruby and JS names collide (`each`, `forEach`, `map`, `flat`, `reverse`, `Math.*`), pick a non-colliding direct
  name (`eachWithIndex`, `mapObject`, `flatten`) or omit the direct method on `globalThis.Math` while still registering
  the `rb_<snake_case>` mirror (`Math.rb_log`, `Object.prototype.rb_map`).
- For `globalThis.Math` (`src/ruby-nice/math.js`), hybrid-patch all 28 `Math.rb_<name>` mirrors and directly define only
  the 6 methods missing from JS `Math` (`erf`, `erfc`, `frexp`, `gamma`, `ldexp`, `lgamma`), leaving all 22 native JS
  `Math` methods untouched (see [`docs/spec/math.md`](docs/spec/math.md)).
- For `globalThis.RegExp` (`src/ruby-nice/regexp.js`), hybrid-patch static `RegExp.rb_<name>` mirrors and guard direct
  additions (`escape`, `quote`, `union`, `compile`, `tryConvert`, `isLinearTime`) so native `RegExp.lastMatch` and
  ES2025 `RegExp.escape` remain untouched; patch `RegExp.prototype` with non-colliding direct methods + `rb_*` mirrors.
- Object-level patches are shared via `Object.prototype` and handle `Array` and `Object` internally through
  `Typifier`. `array.js` therefore requires `object.js`. Add a method on `Object` first, and only specialise on
  `Array` (including specialized `Array.prototype` `rb_*` overrides such as `rb_compact`, `rb_reject`, `rb_empty__q`,
  `rb_last`, `rb_sample`) if the semantics differ.
- Object-level patches only act on plain objects and arrays (checked via `Typifier`), but the property still exists on
  every object (`'name' in anyObject === true`), so names can collide with duck-typing in third-party code.
  - **Forbidden names** for `Object.prototype` patches (never add these): `then`, `catch`, `finally`, `get`, `set`,
    `has`, `delete`, `clear`, `add`, `size`, `length`, `count`, `keys`, `values`, `entries`, `forEach`, `each`, `map`,
    `filter`, `find`, `select`, `reject`, `toJSON`, `toString`, `valueOf`, `constructor`, `next`, `done`, `value`,
    `on`, `emit`, `pipe`, `call`, `apply`, `bind`.
  - When the natural Ruby name is forbidden or generic, use the `…Object` suffix for the direct JS method, following
    `mapObject`/`filterObject`: e.g. Ruby `Hash#reject` → `rejectObject()`, `Hash#select` → `filterObject()`. Never add
    the `…Object` suffix to `rb_*` mirrors (`rb_reject`, `rb_select`, `rb_map`, `rb_empty__q`). Enforced by
    `spec/object-naming-spec.js`.
- **Error policy**: programmer errors in ported signatures throw `new Error('ArgumentError (<ruby message>)')`,
  `new Error('TypeError (...)')`, `new Error('RangeError (...)')`, or `new Error('Math::DomainError (...)')`. OS errors
  from Node (carrying `code` such as `ENOENT`, analogous to `Errno::ENOENT`) propagate unwrapped. Return `null` only
  where Ruby returns `nil`. Never throw strings and never return `undefined` silently. Wrong receiver types on
  `Object.prototype` patches throw `new Error('NoMethodError (...)')`; missing or invalid callbacks throw
  `ArgumentError`/`TypeError`. Never use `console.warn` for errors.

**World 2 — Ported `RubyNice.*` static & instantiable classes** (`file.js`, `dir.js`, `file-utils.js`, `env.js`, `system.js`, `math.js`, `regexp.js`, `secure-random.js`, `shellwords.js`, `base64.js`, `digest.js`, `range.js`, `pathname.js`, `csv.js`, `tempfile.js`, `process.js`)
- Static-only classes expose only `static` methods (plus constants like `Math.E`, `Math.PI`, `Process.WNOHANG`).
- Instantiable classes (`Range`, `Pathname`, `CSV`, `Tempfile`, and `Digest.SHA256`..`MD5` instances) support both
  `new ClassName(...)` and Ruby-idiomatic `ClassName.new(...)`, with loop callbacks supporting `false` to break.
- **Pure `camelCase` only — zero `rb_` aliases** on World 2 classes (both static and instance methods).
- Never patch colliding `globalThis` constructors/objects (`File`, `Range`, `CSV`, `Base64`, `Process`, `Pathname`,
  `Tempfile`, `Digest`, `SecureRandom`, `Shellwords`).
- **Global-collision naming rule (`RubyNice<Name>`)**: classes whose name shadows a browser/DOM/JS global (`Math` →
  `RubyNiceMath`, `Regexp` → `RubyNiceRegexp`, `Range` → `RubyNiceRange`) must declare `class RubyNice<Name>` (never
  top-level `class Math`, `class RegExp`, or `class Range`, which would shadow globals in concatenated browser
  `<script>` bundles). Every browser-safe World 2 file must attach `RubyNice.<Name> = <ClassName>;` outside
  `//<!-- MODULE -->//`.
- Ruby *module functions* and *class methods* become static methods.
- Ruby's `ENV[...]` and `Dir[...]` cannot be expressed. Use explicit `get`/`set`/`glob` and say so in the class doc.
- Cross-class dependencies go through `require('./x')` at the top, in the `MODULE` block (e.g. `Dir` uses `File`).

### 3.4 Naming conventions (the Ruby → JS mapping)
Public API names are `camelCase`. The mapping is documented in the README and is binding:

| Ruby | JS rule | Example |
|---|---|---|
| `foo?` (state / adjective / type) | `isFoo()` | `empty?` → `isEmpty()`, `directory?` → `isDirectory()` |
| `foo?` (possession / presence) | `hasFoo()` | `key?` → `hasKey()`, `member?` → `hasMember()`, `rest?` → `hasRest()` |
| `foo?` (transitive verb / option) | `<verb>s()` (Option A, 3rd-person singular) | `include?` → `includes()`, `cover?` → `covers()`, `overlap?` → `overlaps()`, `intersect?` → `intersects()`, `match?` → `matches()` |
| accessor / property-like (`basename`, `size`) | `getFoo()` | `getBasename()`, `getSize()` |
| verbs / `to_x` | plain camelCase | `expandPath()`, `toUpCase()` |
| loops (`each`, `times`) | keep Ruby name unless it collides with JS | `eachWithIndex()`, `timesWithIndex()` |
| `foo!` | `fooBang()` (Arrays and plain Objects only; not ported for immutable Strings) | `compact!` → `compactBang()` |

Additional naming rules:
- **3-way predicate rule (Option A)** — see [`docs/spec/architecture.md`](docs/spec/architecture.md) §1.1:
  use `isX()` for states/adjectives/types, `hasX()` for possession/presence, and `<verb>s()` (3rd-person singular) for
  transitive verbs and behavioral options (`includes()`, `covers()`, `overlaps()`, `excludesEnd()`, `intersects()`,
  `comparesByIdentity()`, `matches()`, `equalsIgnoreCase()`, `returnsHeaders()`, `writesHeaders()`, `skipsBlanks()`,
  `forcesQuotes()`, `usesLiberalParsing()`).
- **Alias deduplication & no double `is` prefix**: do not add redundant `isFnmatch()` aliases when `fnmatch()` already
  covers both `fnmatch` and `fnmatch?`, and never add `is` to non-`?` methods already starting with `is` (`isatty()` →
  `isatty()`, not `isIsatty()`). Enforced by `spec/ruby-nice-spec.js`.
- **Grandfathered pre-0.5.0 exceptions**: `File.isExisting()`, `Dir.isExisting()`, and `Pathname.isExisting()` remain
  unchanged for backward compatibility.
- Split names **only at Ruby underscores**, camelCasing each part; single letters count as words:
  `mkdir_p` → `mkdirP`, `rm_rf` → `rmRf`, `cp_r` → `cpR`.
- Never invent word boundaries: `basename` → `getBasename` (not `getBaseName`).
- Renames keep the old name as a `@deprecated` alias for at least one minor release.
- `Dir.isExisting` is intentional (it mirrors Ruby's `Dir.exist?`, which checks directories), not a duplicate of `File.isExisting`.
- **World 1 `rb_<snake_case>` mirrors** (`RubyNice.toRubyMethodName`): every ported Ruby 4.0 method on patched built-ins
  (`Object.prototype`, `Array.prototype`, `String.prototype`, `Number.prototype`, `Date.prototype`, `Set.prototype`,
  `RegExp.prototype`, `globalThis.Math`, `globalThis.RegExp`) also registers a 1:1 mechanical mirror: `foo` → `rb_foo`,
  `foo?` → `rb_foo__q`, `foo!` → `rb_foo__b` (excluding Ruby operators, immutable `String#foo!`, and JS-only
  convenience helpers; no `…Object` suffix on `rb_*`; no `rb_` aliases on World 2 `RubyNice.*` classes).
- **Bang methods (`foo!`)**: mutate the receiver in place and follow Ruby's return convention — return the mutated receiver when a change was made, or `null` when nothing changed. Only applicable to mutable types (`Array`, plain `Object`); Ruby `String#foo!` methods are not ported because JavaScript strings are immutable.

Internal conventions:
- **Parameters and local variables are `snake_case`** (`file_name`, `loop_function`, `dir_string`). Methods and
  classes are `camelCase`/`PascalCase`.
- Private helpers are prefixed with `_` (`File._cutTrailingSlash`) and are not documented as API.
- Options are passed as a trailing object (`opt` / `options`) following Ruby's keyword-argument spirit.
- Loop callbacks may return `false` to break (Ruby's `break`). Preserve this in every new iterator.
- Paths are **always normalised to forward slashes** (`File.normalizePath`) and Windows drive letters are handled
  explicitly. Keep new path code OS-independent.
- Inside static methods the idiom is `const self = ClassName;` and then `self.otherMethod()`. This avoids `this` pitfalls
  when methods are destructured or aliased. Follow it in ported classes.

### 3.5 Entry points and public surface
- `require('ruby-nice')` → loads **all** patches and returns `RubyNice` with `Dir`, `Env`, `File`, `FileUtils`,
  `Math`, `System`, `SecureRandom`, `Regexp`, `Shellwords`, `Base64`, `Digest`, `Range`, `Pathname`, `CSV`, `Tempfile`,
  `Process`, `CGI`, `URI`, `IPAddr`, `Zlib`, `StringIO`, `Benchmark`, `Logger`, `StringScanner` as properties (and
  `RubyNice.RubyNice`).
- `require('ruby-nice/<name>')` → a single file (via `package.json` `exports`). Patch files export a name string.
  Class files export the class (e.g. `require('ruby-nice/math')` exports `RubyNiceMath`, `require('ruby-nice/range')`
  exports `RubyNiceRange`).
- ESM: `import RubyNice, { File, Math as RMath, ... } from 'ruby-nice'`, `import File from 'ruby-nice/file'`, and
  `import Math from 'ruby-nice/math'`.
- Browser (`scripts/build.js`): `core_source_files` bundles `ruby-nice-class.js`, `math.js`, `object.js`, `array.js`,
  `string.js`, `number.js`, `date.js`, `set.js`, `regexp.js`, `secure-random.js`, `shellwords.js`, `base64.js`,
  `range.js`, `csv.js`, `cgi.js`, `uri.js`, `ipaddr.js`, `stringio.js`, `benchmark.js`, `logger.js`, and
  `string-scanner.js`, exposing all World 1 patches and browser-safe World 2 classes (`RubyNice.Math`,
  `RubyNice.Regexp`, `SecureRandom`, `Shellwords`, `Base64`, `RubyNice.Range`, `CSV`, `CGI`, `URI`, `IPAddr`,
  `StringIO`, `Benchmark`, `Logger`, `StringScanner`).
- **Adding a new file means touching all of these**: `src/ruby-nice/ruby-nice.js`, `src/esm/ruby-nice.js`,
  `scripts/build.js` (if browser-relevant), `package.json#files` (covered by globs), README feature list, and the
  import tests in `spec/imports/`.

### 3.6 Dependencies
Runtime dependencies are deliberately few: `typifier` (type checks; also bundled in the browser build), `fs-extra`,
`glob`, `mime`. Do not add a runtime dependency without a strong reason. Use `Typifier` for type checks rather than
ad-hoc `typeof`/`instanceof`, except for trivial cases.

## 4. Documentation

For the full specification, see [`docs/spec/jsdoc-and-coverage.md`](docs/spec/jsdoc-and-coverage.md).

- **JSDoc is mandatory for every public method**: include a description, at least one `@example`, `@param`, `@returns`,
  and `@see <https://docs.ruby-lang.org/en/4.0/...>` (for Ruby ports). `doc/*.jsdoc.md` is generated from it
  (`yarn doc`, Linux only).
- **Single-canonical-entry rule (0 `## value` headings):**
  - Prototype patch files (`object.js`, `array.js`, `string.js`, `number.js`, `date.js`, `set.js`, `regexp.js`) document
  every public method **once** inside the fake `class ...` in `//<!-- DOC -->// ... //<!-- /DOC -->//` (which is
  stripped from `dist/`). Include `**Ruby alias:** \`rb_<snake_case>()\`` (or document directly under
  `rb_<snake_case>` if a native JS collision prevents a direct method). **Never** put JSDoc comments inside or above
  `RubyNice.definePatchMethod(...)` / `Object.defineProperty(...)` calls—doing so causes `jsdoc-to-markdown` to emit
  stray `## value` headings.
- `math.js` and `regexp.js` document `RubyNiceMath` / `RubyNiceRegexp` static members once directly on their classes
  (and never on the `globalThis.Math` / `globalThis.RegExp` patch loops).
  - `yarn doc` enforces **0 `## value` headings** across all generated `doc/*.jsdoc.md` files.
- Never edit `doc/*.jsdoc.md` or `dist/*` by hand.
- User-facing changes also go into `README.md` (naming table, feature list).

## 5. Testing, build, release

Setup: use Node ≥ 22 (see `.nvmrc`), then run `yarn setup` (installs root deps with `yarn` and runs `npm install` inside `spec/imports`). See `doc/developer.md`.

| Command | What it does |
|---|---|
| `yarn test` | Unit specs (`vitest run`) and the three import specs (`spec/imports/*` via `node --test`). |
| `yarn test:unit` | Unit specs only (1055 passing at the time of writing). |
| `yarn test:coverage` | Unit specs with v8 coverage report and minimum thresholds. |
| `yarn test:types` | Runs TypeScript type checks via `tsc --noEmit` against `spec/types/`. |
| `yarn test:watch` | Vitest watch mode. |
| `yarn test:imports` | Isolated CJS/ESM import tests via `node --test` (Linux only). |
| `yarn lint` | ESLint check across the repository. |
| `yarn doc` | Regenerate `doc/*.jsdoc.md`. |
| `yarn coverage:matrix` | Regenerate Ruby 4.0 coverage matrix tables in `doc/coverage/` (pass `--refresh` to re-query Docker `ruby:4.0`). |
| `yarn build` | **Bumps the patch version** (or minor with `--minor`) and writes `dist/*`. Pass `--no-bump` to test the build without bumping. |
| `yarn publish_package` | `npm publish`. |

Testing rules:
- Every new or changed public method needs a spec in the matching `spec/<name>-spec.js`.
- Specs `require` the source from `../src/ruby-nice/...` (inside `beforeEach` for patches). Each spec file runs in a
  fresh process (`isolate: true` in `vitest.config.mjs`), which catches missing `require(...)` calls.
- Spec files run in forks (`pool: 'forks'`, required for `process.chdir()`).
  File-system specs must use `useTmpDir()` from `spec/helpers/tmp-dir.js` and never write to fixed shared paths;
  `process.chdir()` is only allowed inside a test that uses `useTmpDir()` (cwd is restored automatically). Never write
  outside the helper's temp directory.
- The import specs only work on real Linux (not Windows or WSL) because of the `file:` dependency.
- Behaviour must hold on Linux, macOS and Windows paths. Do not use platform-specific assumptions in `File`/`Dir`.

### Test coverage policy
- Every public method has specs covering: the normal case, edge cases (empty, `null`/`undefined`, negative numbers,
  Unicode, Windows/drive-letter paths where relevant), error cases (what is thrown, with the Ruby-style message), and
  loop-break behaviour for iterators.
- **Ruby parity is the test oracle**: expected values come from actually running the Ruby expression in the reference
  Ruby version (`docker run --rm ruby:<x.y> ruby -e '...'`). The spec title quotes the Ruby expression. Deviations are
  tested explicitly and documented as `**Difference to Ruby:**`.
- Every bug fix starts with a failing regression spec.
- `yarn test:coverage` must stay at or above the configured thresholds in `vitest.config.mjs`. Raise the thresholds when
  coverage grows; never lower them.

Release flow: update code, docs and tests → `yarn lint && yarn test:types && yarn test && yarn test:coverage` → `yarn doc` → `yarn build` → commit `dist/`,
`doc/`, `package.json`, `src/ruby-nice/ruby-nice-class.js` → tag/release → `yarn publish_package`.

## 6. Known inconsistencies and cleanup backlog

These open items are known and tracked for future cleanup. They are not intentional design; prefer fixing them over copying them.

1. **Cross-OS CI**: `.github/workflows/test.yml` currently runs only on `ubuntu-latest`. Add macOS/Windows jobs (skipping
   the Linux-only import tests there) to catch path regressions.

## 7. Workflow: porting Ruby behaviour

- **Reference Ruby version: 4.0**
- Always work against the latest *stable* Ruby release docs at `https://docs.ruby-lang.org/en/<x.y>/` (never `master`).
  Verify the current stable release on `https://www.ruby-lang.org/en/downloads/` and bump the version recorded above
  deliberately when a new Ruby release ships — only when the official `ruby:<x.y>` docker image exists.

Steps:
1. Pick the class or method from the Ruby docs and read the full specification including edge cases.
2. Verify the actual behaviour in Ruby (`ruby -e '...'`, `irb`, or `docker run --rm ruby:<x.y> ruby -e '...'` when the
   local Ruby lags behind the reference version — currently local Ruby is 3.3.5).
3. Write specs **first** from the Ruby results (include `null`/empty/negative/Unicode/Windows path cases as relevant).
   Spec titles may quote the Ruby expression they verify.
4. Map the name and signature using §3.4: blocks → trailing callback, keyword arguments → trailing options object with
   `snake_case` keys, `nil` → `null`, `break` → callback returns `false`.
5. Implement the method following §3 (using `RubyNice.definePatchMethod` for World 1 built-in patches).
6. Add mandatory single-entry JSDoc with `@example`, `@param`, `@returns`, `@see <https://docs.ruby-lang.org/en/<x.y>/...>`,
   and `**Ruby alias:** \`rb_…()\`` (for World 1 methods). Document any unavoidable deviation directly in the JSDoc as
   `**Difference to Ruby:** ...`.
7. Run `yarn lint && yarn test:types && yarn test && yarn test:coverage && yarn doc && yarn coverage:matrix` (confirming 0 `## value`
   headings and updated 24-class coverage tables including `JS` and `Ruby mirror` columns), and update `README.md` if
   the change is user-facing.

### Don't blindly forward to JS/Node APIs
A similar JS or Node function is only a building block, never assumed equivalent. Compare semantics and re-implement
where they differ. Verified examples:
- `Math.round(-2.5)` → `-2`, while Ruby `(-2.5).round` → `-3` (Ruby rounds half away from zero).
- Ruby `File.dirname("file.txt")` → `"."` (fixed; previously returned `""`).
- Ruby `Dir.delete` only removes empty directories (raises `Errno::ENOTEMPTY`), whereas Node `rmSync({ recursive: true })` deletes everything.
- `String.prototype.toLocaleLowerCase()` depends on the host locale; Ruby `String#downcase` does not.
- Ruby `"hELLO".capitalize` → `"Hello"` (lowercases the rest of the string).

### Definition of done for a ported method
- Ruby-derived specs meeting the §5 **Test coverage policy** (normal, edge, error, and loop-break cases as applicable).
- JSDoc with `@example`, `@see` link to `docs.ruby-lang.org`, and any `**Difference to Ruby:**` notes.
- Lint, type checks, tests, and `yarn test:coverage` green; generated docs and coverage matrix regenerated.

## 8. Checklists

### Add a method to a core patch (e.g. `String`)
1. Check that Ruby has it, and that the JS name does not collide with a native member (and obeys `Object.prototype`
   `FORBIDDEN_NAMES` if on `Object`). Apply the naming table (§3.4).
2. Implement in `src/ruby-nice/string.js` via `RubyNice.definePatchMethod(String.prototype, js_name, ruby_names, fn)`
   (no JSDoc comment inside or above `definePatchMethod`).
3. Add the single canonical stub with full JSDoc (`@example`, `@param`, `@returns`, `@see`, `**Ruby alias:** \`rb_…()\``)
   to the `DOC` block at the top of the file (or under `rb_…` directly if a native JS collision prevents a direct method).
4. Add specs to `spec/string-spec.js` following the §5 **Test coverage policy** (direct method, `rb_*` mirror, existence
   guard, descriptor flags, edge cases, error cases, and Ruby-verified expected values).
5. `yarn lint`, `yarn test:types`, `yarn test:unit`, `yarn test:coverage`, `yarn doc` (verify 0 `## value` headings), `yarn coverage:matrix`,
   review the diff of `doc/string.jsdoc.md` and `doc/coverage/`.

### Add a ported class (e.g. `Time`, `IO`)
1. Create `src/ruby-nice/<kebab-name>.js` using the skeleton in §3.2. It requires `./ruby-nice-class`, and guards Node-only
   APIs with `RubyNice.ensureRunningInNodeJs()` (pure-JS browser-capable classes such as `RubyNiceMath` omit the Node guard
   and avoid shadowing global names in concatenated browser builds).
2. Static or instantiable methods use pure `camelCase` with no `rb_` aliases (World 2), supporting `new ClassName(...)`
   and `ClassName.new(...)` for instantiable classes. Follow §3.4.
3. Register it in `src/ruby-nice/ruby-nice.js`, `src/esm/ruby-nice.js` (both default-import and named export), and
   `scripts/build.js` if browser-compatible.
4. Add `spec/<name>-spec.js` following the §5 **Test coverage policy** and extend the `spec/imports/*` import tests.
5. `yarn doc`, `yarn coverage:matrix`, then add it to the README feature list.

### Before opening a PR
- `yarn lint`, `yarn test:types`, `yarn test`, and `yarn test:coverage` are green. New behaviour and bug fixes are covered per §5.
- Single-entry JSDoc is complete and yields 0 `## value` headings in `yarn doc`; `docs/spec/` matches the code.
  `doc/` (including `doc/coverage/`) is regenerated, and `dist/` is **not** modified by `yarn build` outside a release
  (restore `git checkout -- dist/` if tested with `node scripts/build.js --no-bump`).
- No new runtime dependency, no Node-only code outside a `MODULE` block, no top-level `const`/`let` that would clash in the concatenated browser bundle.
