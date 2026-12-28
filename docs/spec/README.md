# ruby-nice Technical Specifications

This directory contains the authoritative architectural and implementation specifications for **ruby-nice**, targeting **Node.js >= 22** (CommonJS and ESM) and **browser** bundles (`dist/`), with **Ruby 4.0** (`ruby:4.0`) as the reference behavioral oracle.

## Specification Index

| Document | Scope |
|---|---|
| [`architecture.md`](architecture.md) | Two-World Architecture (Option B), No-Override Rule and runtime existence guard, descriptor contract, `rb_<snake_case>` mechanical mirror rules, `Object.prototype` naming rules, and the `RubyNiceClass.definePatchMethod` / `toRubyMethodName` helper contract. |
| [`math.md`](math.md) | `src/ruby-nice/math.js` (`RubyNiceMath` / `RubyNice.Math`), 28 Ruby 4.0 `Math` methods + `E`/`PI` constants, hybrid patching of `globalThis.Math`, Ruby 4.0 error and edge-case semantics, and CJS/ESM/browser integration. |
| [`jsdoc-and-coverage.md`](jsdoc-and-coverage.md) | Mandatory JSDoc rules, single-canonical-entry pattern, prevention of `## value` headings in `yarn doc`, and the 32-class Ruby 4.0 coverage matrix (`| Ruby | JS | Ruby mirror | Status | Note |`). |

## High-Level Summary

### Two-World Architecture (Option B)

`ruby-nice` separates its surface into two distinct worlds:

1. **World 1 — Patched JS Built-ins (`Object.prototype`, `Array.prototype`, `String.prototype`, `Number.prototype`, `Date.prototype`, `Set.prototype`, `RegExp.prototype`, `globalThis.Math`, `globalThis.RegExp`)**:
   - **Direct `camelCase` methods** are attached only when non-colliding, guarded at runtime with `!Object.prototype.hasOwnProperty.call(target, name)`. `Object.prototype` patches additionally follow the forbidden-names rule (`spec/object-naming-spec.js`) and `…Object` suffixing.
   - **1:1 mechanical Ruby mirrors (`rb_<snake_case>`)** are registered unconditionally for every ported Ruby 4.0 method (`?` → `__q`, `!` → `__b`; excluding Ruby operators and immutable `String#foo!` methods; no `…Object` suffix on `rb_*`; specialized on `Array.prototype` where `Array` and `Hash` semantics differ).
   - Direct methods and their `rb_*` mirrors share the exact same function reference via `RubyNice.definePatchMethod(...)`.

2. **World 2 — Own `RubyNice.*` Static & Instantiable Classes (`File`, `Dir`, `FileUtils`, `Env`, `System`, `RubyNice.Math`, `RubyNice.Regexp`, `SecureRandom`, `Shellwords`, `Base64`, `Digest`, `RubyNice.Range`, `Pathname`, `CSV`, `Tempfile`, `Process`, `CGI`, `URI`, `IPAddr`, `Zlib`, `StringIO`, `Benchmark`, `Logger`, `StringScanner`)**:
   - Expose **pure `camelCase` static and instance methods only**, with **zero `rb_` aliases**.
   - Instantiable classes (`Range`, `Pathname`, `CSV`, `Tempfile`, `Digest.SHA256`..`MD5`, `URI`, `IPAddr`, `StringIO`, `Benchmark.Tms`, `Logger`, `StringScanner`) support both `new ClassName(...)` and `ClassName.new(...)`.
   - Never patch colliding `globalThis` constructors/objects (`File`, `Range`, `CSV`, `Base64`, `Process`, `Pathname`, `Tempfile`, `Digest`, `SecureRandom`, `Shellwords`); classes whose names shadow browser/DOM/JS globals declare `class RubyNice<Name>` (`RubyNiceMath`, `RubyNiceRegexp`, `RubyNiceRange`) and attach `RubyNice.<Name>`.
   - `File`, `Dir`, `FileUtils`, `Env`, `System`, `Digest`, `Pathname`, `Tempfile`, `Process`, and `Zlib` are Node-only (guarded by `RubyNice.ensureRunningInNodeJs()`) and excluded from browser `dist/` bundles.
   - `RubyNice.Math`, `RubyNice.Regexp`, `SecureRandom`, `Shellwords`, `Base64`, `RubyNice.Range`, in-memory `CSV`, `CGI`, `URI`, `IPAddr`, `StringIO`, `Benchmark`, console/stream `Logger`, and `StringScanner` work in both Node.js and browser bundles (`CSV` file-I/O methods and `Logger` file-path destinations guard with `ensureRunningInNodeJs()`).

### No-Override Rule

`ruby-nice` **never overrides existing built-in JavaScript functions, methods, or globals**—neither on prototypes nor on global built-in objects like `globalThis.Math`. Every direct (non-`rb_`) method added to a JS prototype or built-in object is guarded by `!Object.prototype.hasOwnProperty.call(target, name)` and defined with `{ writable: true, configurable: true, enumerable: false }`.
