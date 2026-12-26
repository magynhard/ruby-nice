# AGENTS.md

Guidance for humans and AI agents working on **ruby-nice**. Read this before changing code. Where this file and the
code disagree, the "Known inconsistencies" section says which one is authoritative.

## 1. What this library is

ruby-nice brings Ruby's convenience to JavaScript. It has two kinds of features:

1. **Core patches**: Ruby-style methods added to built-in prototypes (`Array`, `Object`, `String`, `Number`).
   Example: `[1,2,3].getSample()`, `"x".scan(/x/)`, `(5).timesWithIndex(...)`.
2. **Ported Ruby classes**: static-only classes that mirror Ruby core/stdlib classes (`File`, `Dir`, `FileUtils`,
   `ENV` → `Env`, `System`). Example: `File.read(path)`, `FileUtils.mkdirP(path)`.

Targets: **Node.js ≥ 16.7** (CJS and ESM) and the **browser** (a single concatenated `dist/` script).
Browser builds only contain the core patches. The ported classes need Node and are not in `dist/`.

Guiding idea: *a Ruby developer should be able to guess the API.* Behaviour should match Ruby wherever JavaScript allows.

## 2. Repository layout

| Path | Purpose |
|---|---|
| `src/ruby-nice/*.js` | **The source of truth.** CommonJS, one file per feature. |
| `src/ruby-nice/ruby-nice-class.js` | `RubyNiceClass`: environment helpers (`isRunningInNodeJs()`, `ensureRunningInNodeJs()`, `getVersion()`). Exported as `RubyNice`. |
| `src/ruby-nice/ruby-nice.js` | CJS entry point. Loads all patches, attaches the ported classes as properties. |
| `src/esm/ruby-nice.js` | ESM entry point. A thin wrapper that imports the CJS files and re-exports them as named exports. |
| `spec/*-spec.js` | Jasmine unit tests, one per source file. |
| `spec/imports/` | Isolated consumer project (`file:../..`) that tests real `require`/`import` resolution (`.cjs`, `.mjs`). |
| `scripts/build.js` | Concatenates and minifies into `dist/`. |
| `scripts/doc.js` | Generates `doc/*.jsdoc.md` from JSDoc. |
| `doc/*.jsdoc.md` | **Generated**. Do not edit by hand. `doc/developer.md` is hand-written. |
| `dist/` | **Generated** release artefacts, committed. |
| `tmp/` | Scratch directory for tests, wiped by `spec/helpers/cleanup.js`. Git-ignored. |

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
  "Cannot redefine property", and user code can still assign to it. *(The `Object.assign(Proto, {...})` form is legacy, see §6.)*
- Never override an existing native method with different semantics. When Ruby and JS names collide (`each`,
  `forEach`, `map`, `flat`), pick a new name instead of shadowing (`eachWithIndex`, `mapObject`, `flatten`).
- Object-level patches are shared via `Object.prototype` and handle `Array` and `Object` internally through
  `Typifier`. `array.js` therefore requires `object.js`. Add a method on `Object` first, and only specialise on
  `Array` if the semantics differ.
- **Error policy**: programmer errors in ported signatures throw `new Error('ArgumentError (<ruby message>)')` or
  `new Error('TypeError (...)')`. OS errors from Node (carrying `code` such as `ENOENT`, analogous to
  `Errno::ENOENT`) propagate unwrapped. Return `null` only where Ruby returns `nil`. Never throw strings and never
  return `undefined` silently. Existing `console.warn` calls in patches are legacy kept for compatibility until
  1.0; new code must not add `console.warn`.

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
| `foo!` | not mapped yet. Discuss before introducing | n/a |

Additional naming rules:
- Split names **only at Ruby underscores**, camelCasing each part; single letters count as words:
  `mkdir_p` → `mkdirP`, `rm_rf` → `rmRf`, `cp_r` → `cpR`.
- Never invent word boundaries: `basename` → `getBasename` (not `getBaseName`).
- Renames keep the old name as a `@deprecated` alias for at least one minor release.
- `Dir.isExisting` is intentional (it mirrors Ruby's `Dir.exist?`, which checks directories), not a duplicate of `File.isExisting`.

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

Setup: `yarn setup` (or `yarn install --ignore-engines`, then `npm install` inside `spec/imports`). See `doc/developer.md`.

| Command | What it does |
|---|---|
| `yarn test` | Unit specs (`jasmine`) and the three import specs (`spec/imports/*`). |
| `yarn jasmine` | Unit specs only (106 passing at the time of writing). |
| `yarn doc` | Regenerate `doc/*.jsdoc.md`. |
| `yarn build` | **Bumps the patch version** and writes `dist/*`. Run this only when releasing. |
| `yarn publish_package` | `npm publish`. |

Testing rules:
- Every new or changed public method needs a spec in the matching `spec/<name>-spec.js`.
- Specs `require` the source from `../src/ruby-nice/...` (inside `beforeEach` for patches, so that each file is
  verified in isolation).
- Tests are order-dependent (`random: false`). File-system tests use the git-ignored `tmp/`, which
  `spec/helpers/cleanup.js` wipes before each run. Clean up behind yourself and never write outside `tmp/` or
  `os.tmpdir()`.
- The import specs only work on real Linux (not Windows or WSL) because of the `file:` dependency.
- Behaviour must hold on Linux, macOS and Windows paths. Do not use platform-specific assumptions in `File`/`Dir`.

Release flow: update code, docs and tests → `yarn test` → `yarn doc` → `yarn build` → commit `dist/`, `doc/`,
`package.json` → tag/release → `yarn publish_package`.

## 6. Known inconsistencies and cleanup backlog

These were found in the initial analysis. They are not intentional design. Prefer fixing them over copying them.

1. **Version drift**: `RubyNiceClass._version` in `ruby-nice-class.js` is `"0.1.12"` while `package.json` is `0.4.0`.
   `scripts/build.js` tries to update `RubyNice._version` in `ruby-nice.js`, but the field lives in
   `ruby-nice-class.js` under another name, so the regex never matches. `RubyNice.getVersion()` is therefore wrong.
   Fix: have the build update `ruby-nice-class.js`, or read the version from `package.json`.
2. **Browser build is incomplete**: `scripts/build.js` bundles only `array, file, number, object, string, ruby-nice`.
   `ruby-nice-class.js` is missing (so `RubyNice` is undefined in `dist/`), and `ruby-nice.js` becomes empty because
   it is entirely `MODULE`-wrapped. `file.js` ends up in the browser build although it is Node-only and calls
   `RubyNice.ensureRunningInNodeJs()`. Decide: either drop `file.js` from the browser build, or add
   `ruby-nice-class.js` so the intended "only available in Node" error appears. Also check that the README claim
   "browser version" is what we actually ship.
3. **Circular require**: `dir.js`, `env.js`, `system.js` require `./ruby-nice` (the entry point), which in turn requires
   them. If one of those is required first (`require('ruby-nice/dir')` followed by `require('ruby-nice')`),
   `RubyNice.Dir` ends up as an empty `{}` and Node warns about a circular dependency. `file.js` and `file-utils.js`
   correctly require `./ruby-nice-class.js`. Rule: **ported classes must require `./ruby-nice-class`, never the entry point.**
4. **Enumerable patches on `Array` and `String`**: `array.js` (`flatten`, `getMax`, `getMin`) and parts of
   `string.js` (`toDownCase`, `toUpCase`) use `Object.assign(Proto, ...)`, which creates enumerable properties.
   `for (k in [1])` then yields `flatten`, `getMax`, `getMin`. Migrate to `Object.defineProperty(..., enumerable: false)`.
5. **Unused imports and noise**: `src/esm/ruby-nice.js` imports `cArrayPatch`, `cObjectPatch`, `cStringPatch` and
   `cNumberPatch` only for their side effects. This is fine but should be `import '...'`. `system.js` imports `execSync` and `File`
   without using them, and `file-utils.js` imports `Mime`/`Path` it does not use. Remove unused imports.
6. **`src/ruby-nice/package.json`** contains a self-referencing `dependencies: { "ruby-nice": "file:../.." }` (a copy of the
   `spec/imports` file) and no `"type": "commonjs"`. It should either be removed or declare `{"type": "commonjs"}`,
   so that CJS stays CJS inside projects that set `"type": "module"`.
7. **Tooling gaps**: no linter or formatter, no `.editorconfig`, no CI test workflow, `tmp/` and `.idea/` in the
   working tree, and `jasmine` needs `--ignore-engines`. Style is currently enforced by convention (4 spaces, single quotes
   mostly, semicolons).
8. **Test isolation**: specs call `process.chdir()` and rely on shared `tmp/`. Prefer per-test temp dirs
   (`fs.mkdtempSync`) when touching those specs.

## 7. Workflow: porting Ruby behaviour

- **Reference Ruby version: 4.1**
- Always work against the latest *stable* Ruby release docs at `https://docs.ruby-lang.org/en/<x.y>/` (never `master`).
  Verify the current stable release on `https://www.ruby-lang.org/en/downloads/` and bump the version recorded above
  deliberately when a new Ruby release ships.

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
7. Run `yarn lint && yarn test && yarn doc`, and update `README.md` if the change is user-facing.

### Don't blindly forward to JS/Node APIs
A similar JS or Node function is only a building block, never assumed equivalent. Compare semantics and re-implement
where they differ. Verified examples:
- `Math.round(-2.5)` → `-2`, while Ruby `(-2.5).round` → `-3` (Ruby rounds half away from zero).
- Ruby `File.dirname("file.txt")` → `"."`, whereas our current implementation returns `""`.
- Ruby `Dir.delete` only removes empty directories (raises `Errno::ENOTEMPTY`), whereas Node `rmSync({ recursive: true })` deletes everything.
- `String.prototype.toLocaleLowerCase()` depends on the host locale; Ruby `String#downcase` does not.
- Ruby `"hELLO".capitalize` → `"Hello"` (lowercases the rest of the string).

### Definition of done for a ported method
- Ruby-derived specs covering normal and edge cases.
- JSDoc with `@example`, `@see` link to `docs.ruby-lang.org`, and any `**Difference to Ruby:**` notes.
- Lint and tests green; generated docs regenerated.

## 8. Checklists

### Add a method to a core patch (e.g. `String`)
1. Check that Ruby has it, and that the JS name does not collide with a native member. Apply the naming table (§3.4).
2. Implement in `src/ruby-nice/string.js` with `Object.defineProperty(String.prototype, ..., enumerable: false)`.
3. Add the matching stub with JSDoc to the `DOC` block at the top of the file. Add full JSDoc (with `@example`) to the
   implementation.
4. Add specs to `spec/string-spec.js`, including the "function is defined" check, edge cases (empty, `null`) and the
   Ruby-equivalent behaviour.
5. `yarn jasmine`, `yarn doc`, review the diff of `doc/string.jsdoc.md`.

### Add a ported class (e.g. `Time`, `IO`)
1. Create `src/ruby-nice/<kebab-name>.js` using the skeleton in §3.2. It requires `./ruby-nice-class`, and guards Node APIs with `ensureRunningInNodeJs()`.
2. Static methods only. Follow §3.4.
3. Register it in `src/ruby-nice/ruby-nice.js` and `src/esm/ruby-nice.js` (both default-import and named export).
4. Add `spec/<name>-spec.js` and extend the `spec/imports/*` import tests.
5. `yarn doc`, then add it to the README feature list.

### Before opening a PR
- `yarn test` is green. New behaviour is covered.
- JSDoc and `DOC` stubs are in sync. `doc/` is regenerated but `dist/` is **not** rebuilt (that is part of the release).
- No new runtime dependency, no Node-only code outside a `MODULE` block, no top-level `const`/`let` that would clash in the concatenated browser bundle.
