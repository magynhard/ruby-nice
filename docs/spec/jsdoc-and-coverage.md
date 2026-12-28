# JSDoc and Coverage Matrix Specification

This document specifies mandatory JSDoc conventions, single-canonical-entry documentation rules, `scripts/doc.js` guarantees, and the Ruby 4.0 coverage matrix format (`scripts/coverage-matrix.js`).

---

## 1. Mandatory JSDoc Rule

Every public method in `ruby-nice` MUST have complete JSDoc containing:
- A clear description of behavior (including `**Difference to Ruby:** ...` whenever JS semantics or signatures intentionally diverge from Ruby 4.0).
- At least one `@example` block.
- `@param` tags for every parameter and a `@returns` tag.
- `@see <https://docs.ruby-lang.org/en/4.0/...>` pointing to the Ruby 4.0 documentation anchor for every ported Ruby method (used by `scripts/coverage-matrix.js` to detect ported methods).

---

## 2. Single-Canonical-Entry Pattern (Zero `## value` Headings)

### 2.1 Why `## value` Previously Occurred

Previously, core patch files placed a second JSDoc block inside `Object.defineProperty(Proto, 'name', { /** ... */ value: function name() {} })`. `jsdoc-to-markdown` parsed `/** ... */ value:` as a top-level global symbol named `value`, generating `<a name="value"></a>` and `## value(...)` headings in `doc/*.jsdoc.md`.

### 2.2 Canonical Placement Rules

Each public method is documented **exactly once**:

1. **Prototype patch files (`object.js`, `array.js`, `string.js`, `number.js`, `date.js`, `set.js`, `regexp.js`)**:
   - The single canonical JSDoc entry lives in the `//<!-- DOC -->// ... //<!-- /DOC -->//` class stub block at the top of the file.
   - **NEVER** place JSDoc comments inside or directly above `RubyNice.definePatchMethod(...)` or `Object.defineProperty(...)` calls.
   - Each Ruby-ported method in the `DOC` stub documents its mirror in the description body using:
     - `**Ruby alias:** \`rb_<snake_case>()\`` (or `**Ruby aliases:** \`rb_filter()\`, \`rb_select()\`` when multiple Ruby methods map to one JS method).
     - `Array` methods inheriting `Object.prototype.getLast` / `Object.prototype.getSample` (`array.js` `DOC` stub) include `**Ruby alias:** \`rb_last()\`` / `**Ruby alias:** \`rb_sample()\``.
     - JS-only convenience helpers with no Ruby counterpart (`Object#getLast`, `Object#getSample`, `String#getFirst`, `String#getLast`, `String#getSample`) omit `**Ruby alias:**`.
   - If a patched method collides with a native JS property so that only `rb_<snake_case>` is registered on the prototype (e.g., `Date#rb_year`, `Set#rb_union`), its single canonical JSDoc entry is placed directly on `rb_<snake_case>(...)` inside the `DOC` stub.

2. **Hybrid World 2 / World 1 classes (`math.js` → `RubyNiceMath`, `regexp.js` → `RubyNiceRegexp`)**:
   - JSDoc for static constants and static methods lives directly on `class RubyNiceMath` / `class RubyNiceRegexp` (never on the `globalThis.Math` / `globalThis.RegExp` `definePatchMethod` loops).
   - Each static method includes `@see https://docs.ruby-lang.org/en/4.0/...#method-c-<name>` and notes `**Ruby alias:** \`Math.rb_<name>()\`` or `**Ruby alias:** \`RegExp.rb_<name>()\`` (plus whether the native JS property is untouched or patched on `globalThis`).

3. **World 2 static & instantiable classes (`file.js`, `dir.js`, `file-utils.js`, `env.js`, `system.js`, `secure-random.js`, `shellwords.js`, `base64.js`, `digest.js`, `range.js`, `pathname.js`, `csv.js`, `tempfile.js`, `process.js`, `cgi.js`, `uri.js`, `ipaddr.js`, `zlib.js`, `stringio.js`, `benchmark.js`, `logger.js`, `string-scanner.js`)**:
   - JSDoc lives directly on each constructor, static method, and instance method, with zero `rb_` aliases.
   - Global-colliding classes (`RubyNiceRange` → `RubyNice.Range`, `RubyNiceRegexp` → `RubyNice.Regexp`, `RubyNiceMath` → `RubyNice.Math`) are rewritten to `RubyNice.<Name>` in `scripts/doc.js`.

### 2.3 `scripts/doc.js` Contract

- Generates `doc/<name>.jsdoc.md` from `src/ruby-nice/**/*.js` (excluding `ruby-nice.js` and `ruby-nice.browser.js`; mapping `ruby-nice-class.js` → `ruby-nice.jsdoc.md`).
- For `math.jsdoc.md`, `regexp.jsdoc.md`, `range.jsdoc.md`, and `csv.jsdoc.md`, `beautifyDoc()` maps `RubyNiceMath` → `RubyNice.Math`, `RubyNiceRegexp` → `RubyNice.Regexp`, `RubyNiceRange` → `RubyNice.Range`, and `Csv` → `CSV`, and strips the `## Classes` preamble up to the first class anchor.
- `beautifyDoc()` MUST fail fast (throw an `Error`) if any generated `doc/*.jsdoc.md` contains a `^## value\b` heading. Running `yarn doc` MUST produce **0 `## value` headings** across all generated documentation files.

---

## 3. Coverage Matrix Rules (`scripts/coverage-matrix.js`)

The Ruby 4.0 coverage matrix under `doc/coverage/` tracks porting progress across **32 Ruby 4.0 classes/modules**:

1. **World 1 (`WORLD_1_CLASSES`)**: `String`, `Array`, `Hash`, `Enumerable`, `Integer`, `Float`, `Math`, `Time`, `Date`, `Set`, `Regexp`.
2. **World 2**: `File`, `Dir`, `FileUtils`, `ENV`, `SecureRandom`, `Shellwords`, `Base64`, `Digest`, `Range`, `Pathname`, `CSV`, `Tempfile`, `Process`, `CGI`, `URI`, `IPAddr`, `Zlib`, `StringIO`, `Benchmark`, `Logger`, `StringScanner`.

Dual-surface classes (`Regexp`, `Digest`, `Pathname`, `CSV`, `Tempfile`, `URI`, `IPAddr`, `StringIO`, `Benchmark`, `Logger`, `StringScanner`) store `{ singleton: [...], instance: [...] }` in `ruby-4.0-methods.json` and track both `.` (singleton) and `#` (instance) rows in a single matrix table, supporting kind-qualified keys (`.name` / `#name`) in `doc/coverage/overrides.json`.

### 3.1 Table Format

Every class matrix (`doc/coverage/<class>.md`) uses a 5-column Markdown table:

```markdown
| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
```

- **Ruby**: `` `Class#method` `` or `` `Class.method` ``.
- **JS**:
  - For World 1 prototype classes (`String`, `Array`, `Hash`, `Enumerable`, `Integer`, `Float`, `Time`, `Date`, `Set`, and `Regexp#`): `` `<js_name>()` `` when `ported`, `ported_differs`, or `open`; `–` when `native` or `not_portable`.
  - For `Math`: `` `RubyNice.Math.<name>()` `` for the 22 native JS `Math` methods, or `` `RubyNice.Math.<name>()` / `Math.<name>()` `` for the 6 methods missing from native JS `Math` (`erf`, `erfc`, `frexp`, `gamma`, `ldexp`, `lgamma`).
  - For `Regexp.` (singleton): `` `RubyNice.Regexp.<js_name>()` `` when native on `globalThis.RegExp`, or `` `RubyNice.Regexp.<js_name>()` / `RegExp.<js_name>()` `` when patched on `globalThis.RegExp`.
  - For World 2 classes (`File`, `Dir`, `FileUtils`, `ENV`, `SecureRandom`, `Shellwords`, `Base64`, `Digest`, `Range`, `Pathname`, `CSV`, `Tempfile`, `Process`, `CGI`, `URI`, `IPAddr`, `Zlib`, `StringIO`, `Benchmark`, `Logger`, `StringScanner`): `` `<js_name>()` `` when `ported`, `ported_differs`, or `open`; `–` when `native` or `not_portable`.
- **Ruby mirror**:
  - For World 1 classes when `ported` or `ported_differs`:
    - Prototype classes (`String`, `Array`, `Hash`, `Enumerable`, `Integer`, `Float`, `Time`, `Date`, `Set`, `Regexp#`): `` `rb_<snake_case>()` `` (`?` → `__q`, `!` → `__b`).
    - `Math`: `` `Math.rb_<name>()` ``.
    - `Regexp.`: `` `RegExp.rb_<name>()` ``.
  - For World 1 `open`, `native`, or `not_portable` rows: `–`.
  - For World 2 classes: always `–` (pure `camelCase`, no `rb_` mirrors).
- **Status**: `✅ ported`, `⚠️ ported (differs)`, `❌ open`, `🟰 native`, or `🚫 not portable`.
- **Note**:
  - For `Math`, native JS methods explicitly note `Native Math.<name>() untouched` (appending `See \`src/ruby-nice/math.js\`` when `ported_differs`); the 6 missing methods note `Patched on globalThis.Math` (combined with `See \`src/ruby-nice/math.js\`` when `ported_differs`).
  - Native JS `Math` detection uses `Object.prototype.hasOwnProperty.call(globalThis.Math, method)` directly (since `scripts/coverage-matrix.js` runs against unpatched Node `globalThis.Math`).

### 3.2 Data Files

- `doc/coverage/ruby-4.0-methods.json`: Snapshot of Ruby 4.0 method lists for all 32 classes (refreshed via `node scripts/coverage-matrix.js --refresh` using Docker `ruby:4.0`).
- `doc/coverage/overrides.json`: Hand-maintained `native`, `not_portable`, and `planned_names` entries for all 32 classes (including `"Math": { "native": {}, "not_portable": {}, "planned_names": {} }`).
- `doc/coverage/README.md`: Summary table linking all 32 class coverage pages and total portable coverage percentage (`Ported / (Ported + Open)`).
