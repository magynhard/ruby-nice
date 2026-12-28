# Architecture Specification: Two-World Architecture, No-Override Rule, and Central Patch Helper

This document defines the runtime architecture, naming rules, property descriptor contract, and central registration helper for `ruby-nice`.

---

## 1. Two-World Architecture (Option B)

`ruby-nice` divides its API into two clearly separated worlds:

### World 1: Patched JS Built-ins

Targets: `Object.prototype`, `Array.prototype`, `String.prototype`, `Number.prototype`, `Date.prototype`, `Set.prototype`, `RegExp.prototype`, and hybrid `globalThis.Math` & `globalThis.RegExp`.

Every ported Ruby 4.0 method in World 1 exposes up to two entry points sharing a single function reference:

1. **Direct idiomatic JS `camelCase` method** (e.g., `eachWithIndex`, `compactObject`, `isEven`, `erf`):
   - Registered **only when non-colliding**, protected at runtime by the No-Override existence guard (`!Object.prototype.hasOwnProperty.call(target, name)`).
   - Native JS methods (e.g., `Array.prototype.reverse`, `Array.prototype.map`, `String.prototype.split`, `Number.prototype.toFixed`, and the 22 native `globalThis.Math` methods) are never overridden or modified.
   - On `Object.prototype`, direct methods obey the forbidden-names list (`spec/object-naming-spec.js`) and use the `…Object` suffix when a Ruby name is forbidden or generic (e.g., `mapObject`, `filterObject`, `rejectObject`, `compactObject`, `isEmptyObject`).
   - Where Ruby 4.0 semantics differ from JS only in edge cases and a native method already exists on the target (e.g., `Math.log(x, base)`, `Math.sqrt(-0)`, `Math.hypot`), the native property on `target` remains untouched; Ruby-exact behavior is accessed via `Math.rb_<name>` or `RubyNice.Math.<name>`.
2. **1:1 mechanical Ruby mirror (`rb_<snake_case>`)** (e.g., `rb_each_with_index`, `rb_compact`, `rb_even__q`, `rb_compact__b`, `Math.rb_log`):
   - Always registered on the World 1 target for every ported Ruby 4.0 method, allowing Ruby developers to call the exact Ruby method name deterministically even when JS collisions prevent a direct `camelCase` method (such as `Math.rb_log(8, 2)` or `Object.prototype.rb_map`).
   - Pure JS convenience helpers that have no Ruby 4.0 counterpart (e.g., `Object#getLast`, `Object#getSample`, `String#getFirst`, `String#getLast`, `String#getSample`) do **not** register `rb_*` mirrors.

### World 2: Own `RubyNice.*` Static & Instantiable Classes

Targets:
- **Static-only**: `File`, `Dir`, `FileUtils`, `Env`, `System`, `RubyNice.Math` (`RubyNiceMath`), `SecureRandom`, `Shellwords`, `Base64`, `Process`, `CGI`, `Zlib`.
- **Instantiable**: `RubyNice.Range` (`RubyNiceRange`), `Pathname`, `CSV`, `Tempfile`, `Digest` (`Digest.SHA256`, `Digest.SHA512`, `Digest.SHA384`, `Digest.SHA1`, `Digest.MD5`), `URI`, `IPAddr`, `StringIO`, `Benchmark` (`Benchmark.Tms`), `Logger`, `StringScanner`.
- **Hybrid static class**: `RubyNice.Regexp` (`RubyNiceRegexp`, paired with World 1 `RegExp.prototype` and hybrid `globalThis.RegExp`).

Contracts:
- Expose **pure `camelCase` static and instance methods only**, with **zero `rb_` aliases**.
- Instantiable classes support both `new ClassName(...)` and Ruby-idiomatic `ClassName.new(...)` static factory methods; loop callbacks support returning `false` to break.
- Do **not** patch colliding `globalThis` constructors/objects (`File`, `Range`, `CSV`, `Base64`, `Process`, `Pathname`, `Tempfile`, `Digest`, `SecureRandom`, `Shellwords`).
- **Browser bundle global-collision naming rule**: Classes whose names shadow browser/DOM/JS globals (`Math` → `RubyNiceMath`, `Regexp` → `RubyNiceRegexp`, `Range` → `RubyNiceRange`) declare `class RubyNice<Name>` (never top-level `class Math`, `class RegExp`, or `class Range`), and every browser-safe World 2 file attaches `RubyNice.<Name> = <ClassName>;` outside `//<!-- MODULE -->//`.
- **Runtime environments**:
  - `File`, `Dir`, `FileUtils`, `Env`, `System`, `Digest`, `Pathname`, `Tempfile`, `Process`, and `Zlib` are **Node-only**: constructors and every public static/instance method call `RubyNice.ensureRunningInNodeJs()`, and they are excluded from browser `dist/` bundles.
  - `RubyNice.Math`, `RubyNice.Regexp`, `SecureRandom`, `Shellwords`, `Base64`, `RubyNice.Range`, in-memory `CSV`, `CGI`, `URI`, `IPAddr`, `StringIO`, `Benchmark`, console/stream `Logger`, and `StringScanner` work identically in Node.js (CJS/ESM) and browser `dist/` bundles (`CSV` file-I/O methods and `Logger` file-path destinations guard with `RubyNice.ensureRunningInNodeJs()` and keep `require('fs')` inside `//<!-- MODULE -->//`).

---

## 1.1 Predicate Naming Rules (Ruby `?` Methods — Option A)

Direct `camelCase` predicate methods follow a **3-way grammatical rule** instead of blindly prepending `is`:

1. **State / adjective / type / role** (*"is it X?"*) → **`isX()`**:
   `empty?` → `isEmpty()`, `directory?` → `isDirectory()`, `even?` → `isEven()`, `subset?` → `isSubset()`, `closed?` → `isClosed()`, `loopback?` → `isLoopback()`.
2. **Possession / presence** (*"does it have X?"*) → **`hasX()`**:
   `key?` → `hasKey()`, `value?` → `hasValue()`, `any?` → `hasAnyObject()`, `member?` → `hasMember()` (`Range`), `rest?` → `hasRest()` (`StringScanner`), `fixed_encoding?` → `hasFixedEncoding()` (`RegExp`), `fixed_anchor?` → `hasFixedAnchor()` (`StringScanner`), `unconverted_fields?` → `hasUnconvertedFields()` (`CSV`).
3. **Transitive verb / behavioral option** (*"does it do X?"*) → **3rd-person singular `<verb>s()`** (matching native JS `Array#includes()`, `String#startsWith()`, `String#endsWith()`):
   - `include?` → `includes()` (`Range`, `IPAddr`)
   - `cover?` → `covers()` (`Range`)
   - `overlap?` → `overlaps()` (`Range`)
   - `exclude_end?` → `excludesEnd()` (`Range`)
   - `intersect?` → `intersects()` (`Array`, `Set` — unified across both classes)
   - `compare_by_identity?` → `comparesByIdentity()` (`Set`)
   - `match?` → `matches()` (`RegExp`)
   - `casecmp?` → `equalsIgnoreCase()` (`String`)
   - `return_headers?` → `returnsHeaders()`, `write_headers?` → `writesHeaders()`, `skip_blanks?` → `skipsBlanks()`, `force_quotes?` → `forcesQuotes()`, `liberal_parsing?` → `usesLiberalParsing()` (`CSV`)

Additional predicate hygiene rules:
- **Alias deduplication**: When a non-`?` Ruby method already exists as the same predicate behavior (e.g., `File.fnmatch` / `File.fnmatch?`, `Pathname#fnmatch` / `Pathname#fnmatch?`), keep only the single `fnmatch()` method with both `@see` tags instead of adding a redundant `isFnmatch()` alias.
- **No double `is` prefix**: Methods without `?` that already start with `is` (such as `StringIO#isatty`) never receive a second `is` prefix (`isatty()`, not `isIsatty()`). Enforced across World 1 and World 2 surfaces by `spec/ruby-nice-spec.js`.
- **Grandfathered pre-0.5.0 exceptions**: `File.isExisting()`, `Dir.isExisting()`, and `Pathname.isExisting()` remain unchanged for backward compatibility.
- **World 1 `rb_*` mirrors stay mechanical**: `rb_*` mirrors are never altered by this rule (`rb_intersect__q`, `rb_match__q`, `rb_casecmp__q`, `rb_fixed_encoding__q`, `rb_compare_by_identity__q`).

---

## 2. No-Override Rule & Runtime Existence Guard

1. **Never override existing built-in JS functions, methods, or globals**—neither on built-in prototypes (`Object.prototype`, `Array.prototype`, `String.prototype`, `Number.prototype`) nor on built-in global objects (`globalThis.Math`, `globalThis.File`).
2. **Runtime existence guard**: Every direct (non-`rb_`) method attached to a World 1 target MUST be guarded by:
   ```js
   if (!Object.prototype.hasOwnProperty.call(target, js_name)) {
       Object.defineProperty(target, js_name, descriptor);
   }
   ```
   - Using `Object.prototype.hasOwnProperty.call(target, js_name)` (own-property check, **not** the `in` operator) allows `Array.prototype` to define specialized methods such as `compact`, `reject`, and `isEmpty` even though `Object.prototype` is in its prototype chain, while guaranteeing that native own properties on `target` (or pre-existing user properties on `target`) are never overwritten.
   - `Object.prototype.hasOwnProperty.call(...)` is used instead of `target.hasOwnProperty(...)` so objects without `Object.prototype` or with shadowed `hasOwnProperty` cannot break the check.
3. **Property descriptor contract**: Every property defined by `ruby-nice` on a World 1 target (both direct `camelCase` methods and `rb_*` mirrors) MUST use:
   ```js
   {
       value: fn,
       writable: true,
       configurable: true,
       enumerable: false,
   }
   ```
   This prevents properties from leaking into `for...in`, allows safe reloading without `"Cannot redefine property"`, and allows user code to reassign or delete if needed.

---

## 3. `rb_<snake_case>` Mechanical Mirror Rules

1. **Prefix**: Every Ruby mirror starts with `rb_` followed by the Ruby 4.0 method name in `snake_case`.
2. **Suffix encoding**:
   - Predicate methods ending in `?` encode `?` as `__q` (double underscore + `q`): e.g. `empty?` → `rb_empty__q`, `even?` → `rb_even__q`.
   - Mutating bang methods ending in `!` encode `!` as `__b` (double underscore + `b`): e.g. `compact!` → `rb_compact__b`, `uniq!` → `rb_uniq__b`.
   - All other identifier characters are preserved verbatim in `snake_case`: e.g. `each_with_index` → `rb_each_with_index`, `log10` → `rb_log10`.
3. **Exclusions**:
   - **Ruby operators** (`+`, `[]`, `<=>`, `==`, `<<`, etc.) are not mirrored.
   - **Immutable `String#foo!` methods** are not ported and not mirrored because JavaScript strings are immutable.
4. **No `…Object` suffix on `rb_*`**:
   - On `Object.prototype`, direct JS methods use the `…Object` suffix (`mapObject`, `filterObject`, `rejectObject`, `compactObject`, `isEmptyObject`, `sliceObject`, `exceptObject`, `invertObject`, `digObject`, `transformKeysObject`, `transformValuesObject`, `fetchObject`), while their `rb_*` mirrors use the exact Ruby `Hash`/`Enumerable` names: `rb_map`, `rb_filter`, `rb_select`, `rb_reject`, `rb_compact`, `rb_empty__q`, `rb_slice`, `rb_except`, `rb_invert`, `rb_dig`, `rb_transform_keys`, `rb_transform_values`, `rb_fetch`.
5. **`Array.prototype` specialization**:
   - `Array` inherits `Object.prototype` mirrors (`rb_each_with_index`, `rb_first`, etc.).
   - Wherever `Array` and `Hash` semantics differ (`compact`, `reject`, `empty?`), `Array.prototype` defines its own specialized `rb_*` mirror (`rb_compact`, `rb_reject`, `rb_empty__q`), overriding `Object.prototype` on arrays without altering plain objects.
   - `Array.prototype` also registers `rb_last` and `rb_sample` delegating to `Object.prototype.getLast` and `Object.prototype.getSample` (since `last` and `sample` are Ruby `Array` methods, not Ruby `Hash` methods).

---

## 4. `Object.prototype` Forbidden-Names Rule

Because `Object.prototype` properties appear on every object via prototype lookup (`'name' in anyObject === true`), adding generic names to `Object.prototype` risks breaking duck-typing in third-party code.

`spec/object-naming-spec.js` enforces that none of the following `FORBIDDEN_NAMES` may ever be added to `Object.prototype`:

> `then`, `catch`, `finally`, `get`, `set`, `has`, `delete`, `clear`, `add`, `size`, `length`, `count`, `keys`, `values`, `entries`, `forEach`, `each`, `map`, `filter`, `find`, `select`, `reject`, `toJSON`, `toString`, `valueOf`, `constructor`, `next`, `done`, `value`, `on`, `emit`, `pipe`, `call`, `apply`, `bind`.

- Direct `Object.prototype` methods use the `…Object` suffix (`mapObject`, `filterObject`, `rejectObject`, etc.) whenever the Ruby name is forbidden or generic.
- All `rb_<snake_case>` mirrors are inherently prefixed with `rb_`, so none collide with `FORBIDDEN_NAMES`.

---

## 5. Central Patch Helper (`RubyNiceClass`)

All World 1 patch registrations go through two static methods on `RubyNiceClass` in `src/ruby-nice/ruby-nice-class.js` (exposed globally as `var RubyNice = RubyNiceClass;` in both Node and concatenated browser builds, because `ruby-nice-class.js` is first in `scripts/build.js` `core_source_files`).

Core patch files (`object.js`, `array.js`, `string.js`, `number.js`, `date.js`, `set.js`, `math.js`, `regexp.js`) import it inside their top `//<!-- MODULE -->//` block using `var`:

```js
//<!-- MODULE --//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
}
//<!-- /MODULE --//
```

### 5.1 `RubyNiceClass.toRubyMethodName(ruby_name)`

Converts a Ruby 4.0 method name into its mechanical `rb_<snake_case>` mirror name.

- **Parameter**: `ruby_name` (`string`) — non-empty Ruby 4.0 method name.
- **Validation**: throws `new Error('ArgumentError (ruby_name must be a non-empty string)')` if `typeof ruby_name !== 'string' || ruby_name.length === 0`.
- **Conversion**:
  - Ends with `'?'` → `'rb_' + ruby_name.slice(0, -1) + '__q'`
  - Ends with `'!'` → `'rb_' + ruby_name.slice(0, -1) + '__b'`
  - Otherwise → `'rb_' + ruby_name`

### 5.2 `RubyNiceClass.definePatchMethod(target, js_name, ruby_names, fn)`

Registers a World 1 patch function once with zero duplicated implementation logic, enforcing the No-Override existence guard and property descriptor contract.

- **Parameters**:
  - `target` (`Object`): prototype or built-in object to patch (e.g., `Object.prototype`, `Array.prototype`, `String.prototype`, `Number.prototype`, `globalThis.Math`).
  - `js_name` (`string|null|undefined`): direct `camelCase` method name, or `null`/`undefined` when registering `rb_*` mirror(s) only (e.g., `Array.prototype` `rb_last` / `rb_sample`).
  - `ruby_names` (`string|Array<string>|null|undefined`): Ruby 4.0 method name or list of alias names (e.g., `['filter', 'select']` for `filterObject`), or `null`/`undefined` for JS-only convenience helpers without a Ruby counterpart.
  - `fn` (`Function`): implementation function.
- **Validation**:
  - If `target === null || (typeof target !== 'object' && typeof target !== 'function')` → throw `new Error('TypeError (target must be an object)')`.
  - If `typeof fn !== 'function'` → throw `new Error('TypeError (fn must be a function)')`.
- **Behavior**:
  1. Construct descriptor `{ value: fn, writable: true, configurable: true, enumerable: false }`.
  2. If `typeof js_name === 'string' && js_name.length > 0`, define `js_name` on `target` **only if** `!Object.prototype.hasOwnProperty.call(target, js_name)`.
  3. Normalize `ruby_names`: `null` or `undefined` maps to `[]`; arrays are iterated in order; any other value (including falsy invalid values like `''`, `false`, `0`) is wrapped as `[ruby_names]` so `toRubyMethodName` rejects invalid names loudly.
  4. For each `ruby_name`, compute `rb_name = self.toRubyMethodName(ruby_name)` and define `rb_name` on `target` unconditionally using the same `descriptor`.
  5. Return `fn`.

---

## 6. Complete Core Patch Method Mapping

### 6.1 `Object.prototype` (`src/ruby-nice/object.js`)

| Direct JS Name | Ruby 4.0 Method(s) | `rb_` Mirror(s) on `Object.prototype` | Receiver Scope & Notes |
|---|---|---|---|
| `eachWithIndex` | `Enumerable#each_with_index` | `rb_each_with_index` | Plain `Object` and `Array` |
| `mapObject` | `Enumerable#map` | `rb_map` | Plain `Object` only (`NoMethodError` on `Array`) |
| `filterObject` | `Hash#filter`, `Hash#select` | `rb_filter`, `rb_select` | Plain `Object` only |
| `getFirst` | `Enumerable#first` | `rb_first` | Plain `Object` and `Array` |
| `getLast` | *(JS extension for Object)* | *(none on `Object.prototype`)* | `ruby_names = null`; `Array.prototype` defines `rb_last` |
| `getSample` | *(JS extension for Object)* | *(none on `Object.prototype`)* | `ruby_names = null`; `Array.prototype` defines `rb_sample` |
| `rejectObject` | `Hash#reject` | `rb_reject` | Plain `Object` only; specialized on `Array.prototype` |
| `compactObject` | `Hash#compact` | `rb_compact` | Plain `Object` only; specialized on `Array.prototype` |
| `isEmptyObject` | `Hash#empty?` | `rb_empty__q` | Plain `Object` only; specialized on `Array.prototype` |
| `sliceObject` | `Hash#slice` | `rb_slice` | Plain `Object` only |
| `exceptObject` | `Hash#except` | `rb_except` | Plain `Object` only |
| `invertObject` | `Hash#invert` | `rb_invert` | Plain `Object` only |
| `digObject` | `Hash#dig` | `rb_dig` | Plain `Object` only |
| `transformKeysObject` | `Hash#transform_keys` | `rb_transform_keys` | Plain `Object` only |
| `transformValuesObject` | `Hash#transform_values` | `rb_transform_values` | Plain `Object` only |
| `fetchObject` | `Hash#fetch` | `rb_fetch` | Plain `Object` only |

### 6.2 `Array.prototype` (`src/ruby-nice/array.js`)

| Direct JS Name | Ruby 4.0 Method | `rb_` Mirror on `Array.prototype` | Notes |
|---|---|---|---|
| `flatten` | `Array#flatten` | `rb_flatten` | |
| `getMax` | `Array#max` | `rb_max` | |
| `getMin` | `Array#min` | `rb_min` | |
| `compact` | `Array#compact` | `rb_compact` | Specialized override of `Object.prototype.rb_compact` |
| `compactBang` | `Array#compact!` | `rb_compact__b` | |
| `uniq` | `Array#uniq` | `rb_uniq` | |
| `uniqBang` | `Array#uniq!` | `rb_uniq__b` | |
| `sum` | `Array#sum` | `rb_sum` | |
| `isEmpty` | `Array#empty?` | `rb_empty__q` | Specialized override of `Object.prototype.rb_empty__q` |
| `eachSlice` | `Enumerable#each_slice` | `rb_each_slice` | |
| `eachCons` | `Enumerable#each_cons` | `rb_each_cons` | |
| `groupBy` | `Enumerable#group_by` | `rb_group_by` | |
| `partition` | `Enumerable#partition` | `rb_partition` | |
| `tally` | `Enumerable#tally` | `rb_tally` | |
| `zip` | `Array#zip` | `rb_zip` | |
| `take` | `Array#take` | `rb_take` | |
| `drop` | `Array#drop` | `rb_drop` | |
| `chunk` | `Enumerable#chunk` | `rb_chunk` | |
| `reject` | `Array#reject` | `rb_reject` | Specialized override of `Object.prototype.rb_reject` |
| `shuffle` | `Array#shuffle` | `rb_shuffle` | |
| `rotate` | `Array#rotate` | `rb_rotate` | |
| *(inherited `getLast`)* | `Array#last` | `rb_last` | `definePatchMethod(Array.prototype, null, 'last', Object.prototype.getLast)` |
| *(inherited `getSample`)* | `Array#sample` | `rb_sample` | `definePatchMethod(Array.prototype, null, 'sample', Object.prototype.getSample)` |

### 6.3 `String.prototype` (`src/ruby-nice/string.js`)

| Direct JS Name | Ruby 4.0 Method | `rb_` Mirror on `String.prototype` | Notes |
|---|---|---|---|
| `capitalize` | `String#capitalize` | `rb_capitalize` | |
| `toDownCase` | `String#downcase` | `rb_downcase` | |
| `toUpCase` | `String#upcase` | `rb_upcase` | |
| `getFirst` | *(JS convenience helper)* | *(none)* | `ruby_names = null` |
| `getLast` | *(JS convenience helper)* | *(none)* | `ruby_names = null` |
| `getSample` | *(JS convenience helper)* | *(none)* | `ruby_names = null` |
| `scan` | `String#scan` | `rb_scan` | |
| `strip` | `String#strip` | `rb_strip` | |
| `lstrip` | `String#lstrip` | `rb_lstrip` | |
| `rstrip` | `String#rstrip` | `rb_rstrip` | |
| `chomp` | `String#chomp` | `rb_chomp` | |
| `chop` | `String#chop` | `rb_chop` | |
| `swapcase` | `String#swapcase` | `rb_swapcase` | |
| `reverse` | `String#reverse` | `rb_reverse` | Not native on `String.prototype`; guarded via `hasOwnProperty` |
| `chars` | `String#chars` | `rb_chars` | |
| `lines` | `String#lines` | `rb_lines` | |
| `squeeze` | `String#squeeze` | `rb_squeeze` | |
| `tr` | `String#tr` | `rb_tr` | |
| `deletePrefix` | `String#delete_prefix` | `rb_delete_prefix` | |
| `deleteSuffix` | `String#delete_suffix` | `rb_delete_suffix` | |
| `isEmpty` | `String#empty?` | `rb_empty__q` | |
| `center` | `String#center` | `rb_center` | |
| `ljust` | `String#ljust` | `rb_ljust` | |
| `rjust` | `String#rjust` | `rb_rjust` | |

### 6.4 `Number.prototype` (`src/ruby-nice/number.js`)

| Direct JS Name | Ruby 4.0 Method | `rb_` Mirror on `Number.prototype` | Notes |
|---|---|---|---|
| `timesWithIndex` | `Integer#times` | `rb_times` | |
| `isEven` | `Integer#even?` | `rb_even__q` | |
| `isOdd` | `Integer#odd?` | `rb_odd__q` | |
| `isZero` | `Integer#zero?`, `Float#zero?` | `rb_zero__q` | |
| `isPositive` | `Float#positive?` | `rb_positive__q` | |
| `isNegative` | `Float#negative?` | `rb_negative__q` | |
| `upto` | `Integer#upto` | `rb_upto` | |
| `downto` | `Integer#downto` | `rb_downto` | |
| `digits` | `Integer#digits` | `rb_digits` | |
| `round` | `Float#round`, `Integer#round` | `rb_round` | Not native on `Number.prototype`; guarded via `hasOwnProperty` |
| `ceil` | `Float#ceil`, `Integer#ceil` | `rb_ceil` | Not native on `Number.prototype`; guarded via `hasOwnProperty` |
| `floor` | `Float#floor`, `Integer#floor` | `rb_floor` | Not native on `Number.prototype`; guarded via `hasOwnProperty` |

### 6.5 `globalThis.Math` & `RubyNice.Math` (`src/ruby-nice/math.js`)

See [`math.md`](math.md) for the complete 28-method hybrid patching specification.

### 6.6 `Date.prototype`, `Set.prototype`, and `RegExp` (`date.js`, `set.js`, `regexp.js`)

- `Date.prototype` (`src/ruby-nice/date.js`) registers Ruby `Time#` and portable `Date#` methods via `definePatchMethod`, leaving native `Date.prototype` methods (`getMonth`, `getDay`, `getFullYear`, etc.) untouched (`rb_year` uses `js_name = null`), and tracking UTC vs. local mode per instance in a `WeakSet`.
- `Set.prototype` (`src/ruby-nice/set.js`) registers Ruby `Set#` methods via `definePatchMethod`, leaving all native ES2025 `Set.prototype` methods untouched and providing `rb_*`-only mirrors (`rb_union`, `rb_intersection`, `rb_difference`, `rb_delete`, `rb_clear`, `rb_include__q`, `rb_member__q`, `rb_each`, `rb_add`, `rb_append`, `rb_size`, `rb_length`) with `js_name = null`.
- `RegExp` (`src/ruby-nice/regexp.js`) hybrid-patches `globalThis.RegExp` (leaving native `RegExp.lastMatch` and ES2025 `RegExp.escape` untouched while registering `rb_*` mirrors), patches `RegExp.prototype` with non-mutating `lastIndex` safety, and exposes `RubyNice.Regexp` (`RubyNiceRegexp`) with pure `camelCase` static methods.
