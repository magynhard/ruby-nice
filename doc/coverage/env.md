# ENV Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 43 (23 exact, 20 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 6 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `ENV.[]` | `get()` | – | ✅ ported |  |
| `ENV.[]=` | `set()` | – | ✅ ported |  |
| `ENV.assoc` | `assoc()` | – | ✅ ported |  |
| `ENV.clear` | `clear()` | – | ✅ ported |  |
| `ENV.delete` | `delete()` | – | ✅ ported |  |
| `ENV.delete_if` | `deleteIf()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.each` | `each()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.each_key` | `eachKey()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.each_pair` | `each()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.each_value` | `eachValue()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.empty?` | `isEmpty()` | – | ✅ ported |  |
| `ENV.except` | `except()` | – | ✅ ported |  |
| `ENV.fetch` | `fetch()` | – | ✅ ported |  |
| `ENV.filter` | `filter()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.filter!` | `filterBang()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.has_key?` | `hasKey()` | – | ✅ ported |  |
| `ENV.has_value?` | `hasValue()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.include?` | `hasKey()` | – | ✅ ported |  |
| `ENV.invert` | `invert()` | – | ✅ ported |  |
| `ENV.keep_if` | `keepIf()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.key` | `key()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.key?` | `hasKey()` | – | ✅ ported |  |
| `ENV.keys` | `getKeys()` | – | ✅ ported |  |
| `ENV.length` | `getSize()` | – | ✅ ported |  |
| `ENV.member?` | `hasKey()` | – | ✅ ported |  |
| `ENV.merge!` | `mergeBang()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.rassoc` | `rassoc()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.reject` | `reject()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.reject!` | `rejectBang()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.replace` | `replace()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.select` | `select()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.select!` | `selectBang()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.shift` | `shift()` | – | ✅ ported |  |
| `ENV.size` | `getSize()` | – | ✅ ported |  |
| `ENV.slice` | `slice()` | – | ✅ ported |  |
| `ENV.store` | `store()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.to_a` | `toA()` | – | ✅ ported |  |
| `ENV.to_h` | `toH()` | – | ✅ ported |  |
| `ENV.to_s` | `toS()` | – | ✅ ported |  |
| `ENV.update` | `update()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.value?` | `hasValue()` | – | ⚠️ ported (differs) | See `src/ruby-nice/env.js` |
| `ENV.values` | `getValues()` | – | ✅ ported |  |
| `ENV.values_at` | `valuesAt()` | – | ✅ ported |  |
| `ENV.clone` | – | – | 🚫 not portable | Cannot clone process environment |
| `ENV.dup` | – | – | 🚫 not portable | Cannot dup process environment |
| `ENV.freeze` | – | – | 🚫 not portable | Ruby object freezing semantics |
| `ENV.inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `ENV.rehash` | – | – | 🚫 not portable | Ruby internal hash table operation |
| `ENV.to_hash` | – | – | 🚫 not portable | Ruby implicit coercion protocol |
