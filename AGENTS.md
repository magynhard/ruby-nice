# AGENTS.md

Guidance for humans and AI agents working on **ruby-nice**. Read this before changing code. Where this file and the
code disagree, the "Known inconsistencies" section says which one is authoritative.

## 1. What this library is

ruby-nice brings Ruby's convenience to JavaScript. It has two kinds of features:

1. **Core patches**: Ruby-style methods added to built-in prototypes (`Array`, `Object`, `String`, `Number`).
   Example: `[1,2,3].getSample()`, `"x".scan(/x/)`, `(5).timesWithIndex(...)`.
2. **Ported Ruby classes**: static-only classes that mirror Ruby core/stdlib classes (`File`, `Dir`, `FileUtils`,
   `ENV` → `Env`, `System`). Example: `File.read(path)`, `FileUtils.mkdirP(path)`.

Targets: **Node.js ≥ 22** (CJS and ESM) and the **browser** (a single concatenated `dist/` script).
Browser builds only contain the core patches. The ported classes need Node and are not in `dist/`.

Guiding idea: *a Ruby developer should be able to guess the API.* Behaviour should match Ruby wherever JavaScript allows.

## 2. Repository layout

| Path | Purpose |
|---|---|
| `src/ruby-nice/*.js` | **The source of truth.** CommonJS, one file per feature. |
| `src/ruby-nice/ruby-nice-class.js` | `RubyNiceClass`: environment helpers (`isRunningInNodeJs()`, `ensureRunningInNodeJs()`, `getVersion()`). Exported as `RubyNice`. |
| `src/ruby-nice/ruby-nice.js` | CJS entry point. Loads all patches, attaches the ported classes as properties. |
| `src/esm/ruby-nice.js` | ESM entry point. A thin wrapper that imports the CJS files and re-exports them as named exports. |
| `spec/*-spec.js` | Vitest unit tests, one per source file. |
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
- The ported classes are **Node-only**. Every public static method of a ported class calls
  `RubyNice.ensureRunningInNodeJs()` first (uniform and easy to review).

### 3.3 Two kinds of extension: patches vs. ported classes

**Core patches** (`array.js`, `object.js`, `string.js`, `number.js`)
- Add methods to the prototype, never to constructors.
- Use `Object.defineProperty(Proto, 'name', { value: function name(...) {...}, writable: true, configurable: true, enumerable: false })`
  so the addition does not leak into `for...in`, loading two copies of the library does not throw
  "Cannot redefine property", and user code can still assign to it.
- **As a general rule, never override existing built-in JavaScript functions, methods, or globals** (neither on built-in
  prototypes nor on built-in objects like `Math`), as doing so can break existing JavaScript code and third-party
  libraries. When Ruby and JS names collide (`each`, `forEach`, `map`, `flat`, `reverse`, `Math.*`), pick a
  non-colliding name instead of shadowing (`eachWithIndex`, `mapObject`, `flatten`).
- Object-level patches are shared via `Object.prototype` and handle `Array` and `Object` internally through
  `Typifier`. `array.js` therefore requires `object.js`. Add a method on `Object` first, and only specialise on
  `Array` if the semantics differ.
- Object-level patches only act on plain objects and arrays (checked via `Typifier`), but the property still exists on
  every object (`'name' in anyObject === true`), so names can collide with duck-typing in third-party code.
  - **Forbidden names** for `Object.prototype` patches (never add these): `then`, `catch`, `finally`, `get`, `set`,
    `has`, `delete`, `clear`, `add`, `size`, `length`, `count`, `keys`, `values`, `entries`, `forEach`, `each`, `map`,
    `filter`, `find`, `select`, `reject`, `toJSON`, `toString`, `valueOf`, `constructor`, `next`, `done`, `value`,
    `on`, `emit`, `pipe`, `call`, `apply`, `bind`.
  - When the natural Ruby name is forbidden or generic, use the `…Object` suffix, following `mapObject`/`filterObject`:
    e.g. Ruby `Hash#reject` → `rejectObject()`, `Hash#select` → `filterObject()`. Prefer names that are unique enough
    not to collide. This is enforced by `spec/object-naming-spec.js`.
- **Error policy**: programmer errors in ported signatures throw `new Error('ArgumentError (<ruby message>)')` or
  `new Error('TypeError (...)')`. OS errors from Node (carrying `code` such as `ENOENT`, analogous to
  `Errno::ENOENT`) propagate unwrapped. Return `null` only where Ruby returns `nil`. Never throw strings and never
  return `undefined` silently. Wrong receiver types on `Object.prototype` patches throw
  `new Error('NoMethodError (...)')`; missing or invalid callbacks throw `ArgumentError`/`TypeError`. Never use
  `console.warn` for errors.

**Ported classes** (`file.js`, `dir.js`, `file-utils.js`, `env.js`, `system.js`)
- A class with only `static` methods. No instances, no state.
- Ruby *module functions* and *class methods* become static methods.
- Ruby's `ENV[...]` and `Dir[...]` cannot be expressed. Use explicit `get`/`set`/`glob` and say so in the class doc.
- Cross-class dependencies go through `require('./x')` at the top, in the `MODULE` block (e.g. `Dir` uses `File`).

### 3.4 Naming conventions (the Ruby → JS mapping)
Public API names are `camelCase`. The mapping is documented in the README and is binding:

| Ruby | JS rule | Example |
|---|---|---|
| `foo?` | `isFoo()` | `exist?` → `isExisting()`, `directory?` → `isDirectory()` |
| accessor / property-like (`basename`, `size`) | `getFoo()` | `getBasename()`, `getSize()` |
| verbs / `to_x` | plain camelCase | `expandPath()`, `toUpCase()` |
| loops (`each`, `times`) | keep Ruby name unless it collides with JS | `eachWithIndex()`, `timesWithIndex()` |
| `foo!` | `fooBang()` (Arrays and plain Objects only; not ported for immutable Strings) | `compact!` → `compactBang()` |

Additional naming rules:
- Split names **only at Ruby underscores**, camelCasing each part; single letters count as words:
  `mkdir_p` → `mkdirP`, `rm_rf` → `rmRf`, `cp_r` → `cpR`.
- Never invent word boundaries: `basename` → `getBasename` (not `getBaseName`).
- Renames keep the old name as a `@deprecated` alias for at least one minor release.
- `Dir.isExisting` is intentional (it mirrors Ruby's `Dir.exist?`, which checks directories), not a duplicate of `File.isExisting`.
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
  `System` as properties (and `RubyNice.RubyNice`).
- `require('ruby-nice/<name>')` → a single file (via `package.json` `exports: "./*"`). Patch files export a name string.
  Class files export the class.
- ESM: `import RubyNice, { File, ... } from 'ruby-nice'` and `import File from 'ruby-nice/file'`.
- **Adding a new file means touching all of these**: `src/ruby-nice/ruby-nice.js`, `src/esm/ruby-nice.js`,
  `scripts/build.js` (if browser-relevant), `package.json#files` (covered by globs), README feature list, and the
  import tests in `spec/imports/`.

### 3.6 Dependencies
Runtime dependencies are deliberately few: `typifier` (type checks; also bundled in the browser build), `fs-extra`,
`glob`, `mime`. Do not add a runtime dependency without a strong reason. Use `Typifier` for type checks rather than
ad-hoc `typeof`/`instanceof`, except for trivial cases.

## 4. Documentation

- Every public method has JSDoc with a description, at least one `@example`, `@param` and `@returns`. This is the user
  documentation: `doc/*.jsdoc.md` is generated from it (`yarn doc`, Linux only).
- **Patches are documented twice on purpose.** A fake `class Array { ... }` inside an IIFE between
  `//<!-- DOC -->//` and `//<!-- /DOC -->//` makes JSDoc render them as a class. The real implementation follows with
  its own JSDoc. Both must be updated together. The `DOC` block is stripped from `dist/`.
- Never edit `doc/*.jsdoc.md` or `dist/*` by hand.
- User-facing changes also go into `README.md` (naming table, feature list).

## 5. Testing, build, release

Setup: use Node ≥ 22 (see `.nvmrc`), then run `yarn setup` (installs root deps with `yarn` and runs `npm install` inside `spec/imports`). See `doc/developer.md`.

| Command | What it does |
|---|---|
| `yarn test` | Unit specs (`vitest run`) and the three import specs (`spec/imports/*` via `node --test`). |
| `yarn test:unit` | Unit specs only (175 passing at the time of writing). |
| `yarn test:coverage` | Unit specs with v8 coverage report and minimum thresholds. |
| `yarn test:watch` | Vitest watch mode. |
| `yarn test:imports` | Isolated CJS/ESM import tests via `node --test` (Linux only). |
| `yarn lint` | ESLint check across the repository. |
| `yarn doc` | Regenerate `doc/*.jsdoc.md`. |
| `yarn coverage:matrix` | Regenerate Ruby 4.0 coverage matrix tables in `doc/coverage/` (pass `--refresh` to re-query Docker `ruby:4.0`). |
| `yarn build` | **Bumps the patch version** and writes `dist/*`. Pass `--no-bump` to test the build without bumping. |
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

Release flow: update code, docs and tests → `yarn lint && yarn test && yarn test:coverage` → `yarn doc` → `yarn build` → commit `dist/`,
`doc/`, `package.json`, `src/ruby-nice/ruby-nice-class.js` → tag/release → `yarn publish_package`.

## 6. Known inconsistencies and cleanup backlog

These open items are known and tracked for future cleanup. They are not intentional design; prefer fixing them over copying them.

1. **`mapObject`/`filterObject` use `structuredClone`**: deep copies values and fails on functions, whereas Ruby's
   `map`/`select` pass the real values. Decide whether to keep deep-cloning or switch to shallow semantics (breaking).
2. **Cross-OS CI**: `.github/workflows/test.yml` currently runs only on `ubuntu-latest`. Add macOS/Windows jobs (skipping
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
5. Implement the method following §3.
6. Add JSDoc with `@example` and `@see <https://docs.ruby-lang.org/en/<x.y>/... link to the method>`. Document any
   unavoidable deviation directly in the JSDoc as `**Difference to Ruby:** ...`.
7. Run `yarn lint && yarn test && yarn test:coverage && yarn doc && yarn coverage:matrix`, and update `README.md` if the change is user-facing.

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
- Lint, tests, and `yarn test:coverage` green; generated docs and coverage matrix regenerated.

## 8. Checklists

### Add a method to a core patch (e.g. `String`)
1. Check that Ruby has it, and that the JS name does not collide with a native member. Apply the naming table (§3.4).
2. Implement in `src/ruby-nice/string.js` with `Object.defineProperty(String.prototype, ..., enumerable: false)`.
3. Add the matching stub with JSDoc to the `DOC` block at the top of the file. Add full JSDoc (with `@example`) to the
   implementation.
4. Add specs to `spec/string-spec.js` following the §5 **Test coverage policy** (including the "function is defined" check,
   edge cases, error cases, and Ruby-verified expected values).
5. `yarn lint`, `yarn test:unit`, `yarn test:coverage`, `yarn doc`, `yarn coverage:matrix`, review the diff of `doc/string.jsdoc.md` and `doc/coverage/`.

### Add a ported class (e.g. `Time`, `IO`)
1. Create `src/ruby-nice/<kebab-name>.js` using the skeleton in §3.2. It requires `./ruby-nice-class`, and guards Node APIs with `ensureRunningInNodeJs()`.
2. Static methods only. Follow §3.4.
3. Register it in `src/ruby-nice/ruby-nice.js` and `src/esm/ruby-nice.js` (both default-import and named export).
4. Add `spec/<name>-spec.js` following the §5 **Test coverage policy** and extend the `spec/imports/*` import tests.
5. `yarn doc`, `yarn coverage:matrix`, then add it to the README feature list.

### Before opening a PR
- `yarn lint`, `yarn test`, and `yarn test:coverage` are green. New behaviour and bug fixes are covered per §5.
- JSDoc and `DOC` stubs are in sync. `doc/` (including `doc/coverage/`) is regenerated but `dist/` is **not** rebuilt (that is part of the release).
- No new runtime dependency, no Node-only code outside a `MODULE` block, no top-level `const`/`let` that would clash in the concatenated browser bundle.
