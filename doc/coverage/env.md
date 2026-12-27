# ENV Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 2 (2 exact, 0 differs) | **Open:** 41 | **Native:** 0 | **Not portable:** 6 | **Portable coverage:** 4.7%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `ENV.[]` | `get()` | – | ✅ ported |  |
| `ENV.[]=` | `set()` | – | ✅ ported |  |
| `ENV.assoc` | `assoc()` | – | ❌ open |  |
| `ENV.clear` | `clear()` | – | ❌ open |  |
| `ENV.delete` | `delete()` | – | ❌ open |  |
| `ENV.delete_if` | `deleteIf()` | – | ❌ open |  |
| `ENV.each` | `each()` | – | ❌ open |  |
| `ENV.each_key` | `eachKey()` | – | ❌ open |  |
| `ENV.each_pair` | `eachPair()` | – | ❌ open |  |
| `ENV.each_value` | `eachValue()` | – | ❌ open |  |
| `ENV.empty?` | `isEmpty()` | – | ❌ open |  |
| `ENV.except` | `except()` | – | ❌ open |  |
| `ENV.fetch` | `fetch()` | – | ❌ open |  |
| `ENV.filter` | `filter()` | – | ❌ open |  |
| `ENV.filter!` | `filterBang()` | – | ❌ open |  |
| `ENV.has_key?` | `hasKey()` | – | ❌ open |  |
| `ENV.has_value?` | `isHasValue()` | – | ❌ open |  |
| `ENV.include?` | `isInclude()` | – | ❌ open |  |
| `ENV.invert` | `invert()` | – | ❌ open |  |
| `ENV.keep_if` | `keepIf()` | – | ❌ open |  |
| `ENV.key` | `key()` | – | ❌ open |  |
| `ENV.key?` | `hasKey()` | – | ❌ open |  |
| `ENV.keys` | `getKeys()` | – | ❌ open |  |
| `ENV.length` | `length()` | – | ❌ open |  |
| `ENV.member?` | `isMember()` | – | ❌ open |  |
| `ENV.merge!` | `mergeBang()` | – | ❌ open |  |
| `ENV.rassoc` | `rassoc()` | – | ❌ open |  |
| `ENV.reject` | `reject()` | – | ❌ open |  |
| `ENV.reject!` | `rejectBang()` | – | ❌ open |  |
| `ENV.replace` | `replace()` | – | ❌ open |  |
| `ENV.select` | `select()` | – | ❌ open |  |
| `ENV.select!` | `selectBang()` | – | ❌ open |  |
| `ENV.shift` | `shift()` | – | ❌ open |  |
| `ENV.size` | `size()` | – | ❌ open |  |
| `ENV.slice` | `slice()` | – | ❌ open |  |
| `ENV.store` | `store()` | – | ❌ open |  |
| `ENV.to_a` | `toA()` | – | ❌ open |  |
| `ENV.to_h` | `toH()` | – | ❌ open |  |
| `ENV.to_s` | `toS()` | – | ❌ open |  |
| `ENV.update` | `update()` | – | ❌ open |  |
| `ENV.value?` | `isValue()` | – | ❌ open |  |
| `ENV.values` | `getValues()` | – | ❌ open |  |
| `ENV.values_at` | `valuesAt()` | – | ❌ open |  |
| `ENV.clone` | – | – | 🚫 not portable | Cannot clone process environment |
| `ENV.dup` | – | – | 🚫 not portable | Cannot dup process environment |
| `ENV.freeze` | – | – | 🚫 not portable | Ruby object freezing semantics |
| `ENV.inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `ENV.rehash` | – | – | 🚫 not portable | Ruby internal hash table operation |
| `ENV.to_hash` | – | – | 🚫 not portable | Ruby implicit coercion protocol |
