# Regexp Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 17 (10 exact, 7 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 10 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Regexp.compile` | `RubyNice.Regexp.compile()` / `RegExp.compile()` | `RegExp.rb_compile()` | ✅ ported | Patched on `globalThis.RegExp` |
| `Regexp.escape` | `RubyNice.Regexp.escape()` / `RegExp.escape()` | `RegExp.rb_escape()` | ✅ ported | Patched on `globalThis.RegExp` |
| `Regexp.last_match` | `RubyNice.Regexp.lastMatch()` | `RegExp.rb_last_match()` | ⚠️ ported (differs) | Native `RegExp.lastMatch()` untouched. See `src/ruby-nice/regexp.js` |
| `Regexp.linear_time?` | `RubyNice.Regexp.isLinearTime()` / `RegExp.isLinearTime()` | `RegExp.rb_linear_time__q()` | ⚠️ ported (differs) | Patched on `globalThis.RegExp`. See `src/ruby-nice/regexp.js` |
| `Regexp.quote` | `RubyNice.Regexp.quote()` / `RegExp.quote()` | `RegExp.rb_quote()` | ✅ ported | Patched on `globalThis.RegExp` |
| `Regexp.try_convert` | `RubyNice.Regexp.tryConvert()` / `RegExp.tryConvert()` | `RegExp.rb_try_convert()` | ✅ ported | Patched on `globalThis.RegExp` |
| `Regexp.union` | `RubyNice.Regexp.union()` / `RegExp.union()` | `RegExp.rb_union()` | ⚠️ ported (differs) | Patched on `globalThis.RegExp`. See `src/ruby-nice/regexp.js` |
| `Regexp#casefold?` | `isCasefold()` | `rb_casefold__q()` | ✅ ported |  |
| `Regexp#encoding` | `getEncoding()` | `rb_encoding()` | ⚠️ ported (differs) | See `src/ruby-nice/regexp.js` |
| `Regexp#fixed_encoding?` | `hasFixedEncoding()` | `rb_fixed_encoding__q()` | ⚠️ ported (differs) | See `src/ruby-nice/regexp.js` |
| `Regexp#match` | `match()` | `rb_match()` | ⚠️ ported (differs) | See `src/ruby-nice/regexp.js` |
| `Regexp#match?` | `matches()` | `rb_match__q()` | ✅ ported |  |
| `Regexp#named_captures` | `getNamedCaptures()` | `rb_named_captures()` | ✅ ported |  |
| `Regexp#names` | `getNames()` | `rb_names()` | ✅ ported |  |
| `Regexp#options` | `getOptions()` | `rb_options()` | ⚠️ ported (differs) | See `src/ruby-nice/regexp.js` |
| `Regexp#source` | `getSource()` | `rb_source()` | ✅ ported |  |
| `Regexp#to_s` | `toS()` | `rb_to_s()` | ✅ ported |  |
| `Regexp.timeout` | – | – | 🚫 not portable | Ruby Regexp match timeout setting (not supported in JS RegExp) |
| `Regexp.timeout=` | – | – | 🚫 not portable | Ruby Regexp match timeout setting (not supported in JS RegExp) |
| `Regexp#==` | – | – | 🚫 not portable | Ruby operator |
| `Regexp#===` | – | – | 🚫 not portable | Ruby operator |
| `Regexp#=~` | – | – | 🚫 not portable | Ruby operator |
| `Regexp#~` | – | – | 🚫 not portable | Ruby operator |
| `Regexp#eql?` | – | – | 🚫 not portable | Ruby object equality protocol |
| `Regexp#hash` | – | – | 🚫 not portable | Ruby object hashing |
| `Regexp#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `Regexp#timeout` | – | – | 🚫 not portable | Ruby Regexp match timeout setting (not supported in JS RegExp) |
