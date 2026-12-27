# `Math` Specification (`src/ruby-nice/math.js`)

This document specifies `RubyNiceMath` (`RubyNice.Math`) and hybrid patching of `globalThis.Math` for Ruby 4.0 (`ruby:4.0`) parity.

---

## 1. Module Structure, Naming, and Exports

- **File**: `src/ruby-nice/math.js`
- **Internal class name**: `RubyNiceMath`
  - **CRITICAL**: Never declare a top-level `class Math` in `src/ruby-nice/math.js`. In concatenated browser `<script>` bundles (`dist/`), a top-level `class Math` would collide with and shadow `window.Math` / `globalThis.Math`.
- **No Node-only guard**: `RubyNiceMath` is pure JavaScript and works in Node.js (CJS and ESM) and in browser `<script>` bundles. It MUST **never** call `RubyNice.ensureRunningInNodeJs()`.
- **Dependencies (`MODULE` block)**:
  ```js
  //<!-- MODULE --//
  if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
      var Typifier = require('typifier');
      var RubyNice = require('./ruby-nice-class');
  }
  //<!-- /MODULE --//
  ```
- **Constants on `RubyNiceMath`**:
  - `RubyNiceMath.E = Math.E;` (`2.718281828459045`)
  - `RubyNiceMath.PI = Math.PI;` (`3.141592653589793`)
- **World 2 export (pure `camelCase`, zero `rb_` methods)**:
  - Outside `MODULE` markers: `RubyNice.Math = RubyNiceMath;`
  - Bottom `MODULE` block: `module.exports = RubyNiceMath;`
  - CJS entry (`src/ruby-nice/ruby-nice.js`): `exports.Math = require('./math');`
  - Subpath import: `require('ruby-nice/math')` returns `RubyNiceMath`.
  - ESM entry (`src/esm/ruby-nice.js`): `import cMath from '../ruby-nice/math.js'; export const Math = cMath;`, plus `import Math from 'ruby-nice/math'` and `import { Math as RMath } from 'ruby-nice'`.
  - Browser build (`scripts/build.js`): `./src/ruby-nice/math.js` is included in `core_source_files` (after `ruby-nice-class.js`) so both `RubyNice.Math` and `globalThis.Math` patches are available in `dist/ruby-nice*.js`.

---

## 2. Hybrid Patching of `globalThis.Math` (World 1)

`src/ruby-nice/math.js` captures the native `globalThis.Math` functions up front (before patching `globalThis.Math`), then registers all 28 Ruby 4.0 `Math` methods onto `globalThis.Math` via `RubyNice.definePatchMethod`:

```js
RubyNice.definePatchMethod(globalThis.Math, name, name, RubyNiceMath[name]);
```

This produces an exact hybrid split with `{ writable: true, configurable: true, enumerable: false }`:

1. **All 28 `Math.rb_<name>` mirrors are registered unconditionally**:
   `rb_acos`, `rb_acosh`, `rb_asin`, `rb_asinh`, `rb_atan`, `rb_atan2`, `rb_atanh`, `rb_cbrt`, `rb_cos`, `rb_cosh`, `rb_erf`, `rb_erfc`, `rb_exp`, `rb_expm1`, `rb_frexp`, `rb_gamma`, `rb_hypot`, `rb_ldexp`, `rb_lgamma`, `rb_log`, `rb_log10`, `rb_log1p`, `rb_log2`, `rb_sin`, `rb_sinh`, `rb_sqrt`, `rb_tan`, `rb_tanh`.
2. **Only the 6 methods missing from native JS `Math` are registered directly on `globalThis.Math`** (guarded by `!Object.prototype.hasOwnProperty.call(globalThis.Math, name)`):
   - `Math.erf`
   - `Math.erfc`
   - `Math.frexp`
   - `Math.gamma`
   - `Math.ldexp`
   - `Math.lgamma`
3. **All 22 native JS `Math` methods remain 100% untouched** (`hasOwnProperty` is `true`, so `definePatchMethod` skips direct registration):
   - `acos`, `acosh`, `asin`, `asinh`, `atan`, `atan2`, `atanh`, `cbrt`, `cos`, `cosh`, `exp`, `expm1`, `hypot`, `log`, `log10`, `log1p`, `log2`, `sin`, `sinh`, `sqrt`, `tan`, `tanh`.

For example, native `Math.sqrt(-1)` continues to return `NaN`, whereas `RubyNice.Math.sqrt(-1)` and `Math.rb_sqrt(-1)` throw `Math::DomainError`; native `Math.log(8, 2)` continues to ignore the second argument, whereas `RubyNice.Math.log(8, 2)` and `Math.rb_log(8, 2)` return `3`.

---

## 3. Argument Validation & Error Parity (Ruby 4.0.10)

Every `RubyNiceMath` static method validates argument count and numeric types before computing:

1. **Arity check**:
   - Missing or excess arguments throw:
     `new Error(\`ArgumentError (wrong number of arguments (given ${arguments.length}, expected ${expected}))\`)`
     where `expected` is `'1'`, `'2'`, or `'1..2'` (for `log`).
2. **Type check**:
   - Every argument must be a JS `number` (`typeof arg === 'number'`).
   - `null` throws: `new Error("TypeError (can't convert nil into Float)")`
   - Any other non-number value throws: `new Error(\`TypeError (can't convert ${type_name} into Float)\`)` (using `Typifier` / Ruby-aligned type names such as `String`, `Array`, `Hash`, `Boolean`).
3. **Domain errors**:
   - Out-of-domain real inputs throw:
     `new Error(\`Math::DomainError (Numerical argument is out of domain - ${method_name})\`)`
4. **Range errors (`ldexp`)**:
   - Non-finite exponent throws:
     `new Error(\`RangeError (float ${float_label} out of range of integer)\`)` (`NaN`, `Inf`, `-Inf`).
   - Truncated integer exponent outside signed 32-bit C `int` bounds throws:
     - `> 2147483647`: `new Error(\`RangeError (integer ${int_exp} too big to convert to 'int')\`)`
     - `< -2147483648`: `new Error(\`RangeError (integer ${int_exp} too small to convert to 'int')\`)`

---

## 4. Method-by-Method Ruby 4.0 Semantics (All 28 Methods)

### 4.1 Direct Native-Backed Methods (13 methods: 11 unary, 2 binary)

`asinh(x)`, `atan(x)`, `cbrt(x)`, `cos(x)`, `cosh(x)`, `exp(x)`, `expm1(x)`, `sin(x)`, `sinh(x)`, `tan(x)`, `tanh(x)`:
- Validate arity `1` and numeric `x`, then delegate to the captured native JS `Math.<name>(x)`.

`atan2(y, x)`, `hypot(x, y)` (2 args):
- Validate arity strictly equal to `2` and numeric arguments (note: Ruby `Math.hypot(x, y)` accepts exactly 2 arguments, unlike variadic JS `Math.hypot(...)`).
- Delegate to captured native JS `Math.atan2(y, x)` / `Math.hypot(x, y)`.

### 4.2 Domain-Guarded Unary Methods (8 methods, 1 arg)

| Method | Domain Error Condition (`Math::DomainError`) | Edge Cases (`Ruby 4.0.10`) |
|---|---|---|
| `acos(x)` | `x < -1 \|\| x > 1` | `NaN` → `NaN`; else native `Math.acos(x)` |
| `acosh(x)` | `x < 1` | `NaN` → `NaN`; else native `Math.acosh(x)` |
| `asin(x)` | `x < -1 \|\| x > 1` | `NaN` → `NaN`; else native `Math.asin(x)` |
| `atanh(x)` | `x < -1 \|\| x > 1` | `1` → `Infinity`; `-1` → `-Infinity`; `NaN` → `NaN`; else native `Math.atanh(x)` |
| `log10(x)` | `x < 0` | `0` → `-Infinity`; `NaN` → `NaN`; else native `Math.log10(x)` |
| `log1p(x)` | `x < -1` | `-1` → `-Infinity`; `NaN` → `NaN`; else native `Math.log1p(x)` |
| `log2(x)` | `x < 0` | `0` → `-Infinity`; `NaN` → `NaN`; else native `Math.log2(x)` |
| `sqrt(x)` | `x < 0` | `Object.is(x, -0)` → `0` (Ruby `Math.sqrt(-0.0) => 0.0`); `NaN` → `NaN`; else native `Math.sqrt(x)` |

*(Counting `sqrt`, that is 8 domain-guarded unary methods above; together with 11 pure-native unary methods + `atan2` + `hypot` + `log` + `erf` + `erfc` + `frexp` + `gamma` + `ldexp` + `lgamma` = 28 methods total.)*

### 4.3 `log(x, base)` (1 or 2 args)

- Accepts 1 or 2 arguments (`expected = '1..2'`).
- If `x < 0` → `Math::DomainError - log`.
- If 1 argument → native `Math.log(x)`.
- With 2 arguments `(x, base)`:
  1. If `base < 0` → `Math::DomainError - log`.
  2. If `base === 0` → `x === 0 ? NaN : -0` (checked before `NaN` so `log(NaN, 0)` / `log(Infinity, 0)` / `log(1, 0)` return `-0` and `log(0, 0)` returns `NaN`).
  3. If `Number.isNaN(base)` → `x === 0 ? -Infinity : NaN`.
  4. If `Number.isNaN(x)` → `NaN`.
  5. If `base === 1` → `x === 0 ? -Infinity : NaN`.
  6. If `base === 10` → `Math.log10(x)`.
  7. If `base === 2` → `Math.log2(x)`.
  8. If `x === 0 && base === Infinity` → `-Infinity`.
  9. Otherwise → `Math.log(x) / Math.log(base)`.

### 4.4 Special Functions Missing from JS `Math` (6 methods)

1. **`erf(x)`**:
   - `0` → `0`, `-0` → `-0`, `Infinity` → `1`, `-Infinity` → `-1`, `NaN` → `NaN`.
   - High-precision IEEE-754 rational Chebyshev approximation (Cody's algorithm, ~`1e-15` relative accuracy; odd symmetry `erf(-x) = -erf(x)`).
2. **`erfc(x)`**:
   - `0` → `1`, `Infinity` → `0`, `-Infinity` → `2`, `NaN` → `NaN`.
   - Cody's algorithm computing `erfc(x)` directly with `exp(-x * x)` scaling for `x >= 0.46875` so tail values like `erfc(10)` retain full precision without catastrophic cancellation.
3. **`frexp(x)`**:
   - `0` → `[0, 0]`, `-0` → `[-0, 0]` (`Object.is(x, -0)` preserved).
   - `Infinity` → `[Infinity, 0]`, `-Infinity` → `[-Infinity, 0]`, `NaN` → `[NaN, 0]`.
   - Finite non-zero `x`: exact binary mantissa/exponent decomposition (including subnormals) returning `[m, exp]` with `0.5 <= Math.abs(m) < 1` and `m * 2**exp === x`.
4. **`ldexp(x, exp)`**:
   - Strict 2-argument check; `exp` finite and truncated to signed 32-bit `int` range `[-2147483648, 2147483647]` (throws `RangeError` otherwise).
   - If `x === 0 || !Number.isFinite(x)` → return `x` immediately (preserves `-0`, `±Infinity`, `NaN`).
   - Scale iteratively in steps of at most `±1023` (`Math.pow(2, step)`), stopping early if `result === 0 || !Number.isFinite(result)`.
5. **`gamma(x)`**:
   - `0` → `Object.is(x, -0) ? -Infinity : Infinity`.
   - `x === -Infinity` or (`x < 0 && Number.isInteger(x)`) → `Math::DomainError - gamma`.
   - `x === Infinity` → `Infinity`, `NaN` → `NaN`.
   - Positive integers `1..22`: exact factorial `(x - 1)!`.
   - `x >= 0.5`: Lanczos approximation (`g = 7`, 9 coefficients); overflow returns `Infinity`.
   - Negative non-integers (`x < 0.5`): Euler reflection when `1 - x <= 170`; log-space reflection using `lgamma(1 - x)[0]` when `1 - x > 170` so values such as `gamma(-171.5)` do not prematurely underflow to `0`.
6. **`lgamma(x)`**:
   - `0` → `[Infinity, Object.is(x, -0) ? -1 : 1]`.
   - `x === -Infinity` → `Math::DomainError - lgamma`.
   - `x === Infinity` → `[Infinity, 1]`, `NaN` → `[NaN, 1]`.
   - Negative integer (`x < 0 && Number.isInteger(x)`) → `[Infinity, 1]`.
   - `x === 1 || x === 2` → `[0, 1]`.
   - Positive `x`: `[lanczosLgamma(x), 1]`.
   - Negative non-integer `x < 0`: `[Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lanczosLgamma(1 - x), sign]` where `sign = Math.floor(x) % 2 !== 0 ? -1 : 1`.
