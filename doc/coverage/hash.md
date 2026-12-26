# Hash Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 12 (9 exact, 3 differs) | **Open:** 29 | **Native:** 11 | **Not portable:** 21 | **Portable coverage:** 29.3%

| Ruby | JS | Status | Note |
| --- | --- | --- | --- |
| `Hash#compact` | `compactObject()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#dig` | `digObject()` | ✅ ported |  |
| `Hash#empty?` | `isEmptyObject()` | ✅ ported |  |
| `Hash#except` | `exceptObject()` | ✅ ported |  |
| `Hash#fetch` | `fetchObject()` | ✅ ported |  |
| `Hash#filter` | `filterObject()` | ✅ ported |  |
| `Hash#invert` | `invertObject()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#reject` | `rejectObject()` | ✅ ported |  |
| `Hash#select` | `filterObject()` | ✅ ported |  |
| `Hash#slice` | `sliceObject()` | ✅ ported |  |
| `Hash#transform_keys` | `transformKeysObject()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#transform_values` | `transformValuesObject()` | ✅ ported |  |
| `Hash#any?` | `isAny()` | ❌ open |  |
| `Hash#assoc` | `assoc()` | ❌ open |  |
| `Hash#clear` | `clearObject()` | ❌ open |  |
| `Hash#compact!` | `compactBangObject()` | ❌ open |  |
| `Hash#delete_if` | `deleteIf()` | ❌ open |  |
| `Hash#each` | `eachObject()` | ❌ open |  |
| `Hash#each_key` | `eachKey()` | ❌ open |  |
| `Hash#each_pair` | `eachPair()` | ❌ open |  |
| `Hash#each_value` | `eachValue()` | ❌ open |  |
| `Hash#fetch_values` | `fetchValues()` | ❌ open |  |
| `Hash#filter!` | `filterBang()` | ❌ open |  |
| `Hash#flatten` | `flatten()` | ❌ open |  |
| `Hash#has_value?` | `isHasValue()` | ❌ open |  |
| `Hash#keep_if` | `keepIf()` | ❌ open |  |
| `Hash#key` | `key()` | ❌ open |  |
| `Hash#length` | `sizeObject()` | ❌ open |  |
| `Hash#rassoc` | `rassoc()` | ❌ open |  |
| `Hash#reject!` | `rejectBang()` | ❌ open |  |
| `Hash#replace` | `replace()` | ❌ open |  |
| `Hash#select!` | `selectBang()` | ❌ open |  |
| `Hash#shift` | `shift()` | ❌ open |  |
| `Hash#size` | `sizeObject()` | ❌ open |  |
| `Hash#store` | `store()` | ❌ open |  |
| `Hash#to_h` | `toH()` | ❌ open |  |
| `Hash#to_s` | `toS()` | ❌ open |  |
| `Hash#transform_keys!` | `transformKeysBang()` | ❌ open |  |
| `Hash#transform_values!` | `transformValuesBang()` | ❌ open |  |
| `Hash#value?` | `isValue()` | ❌ open |  |
| `Hash#values_at` | `valuesAtObject()` | ❌ open |  |
| `Hash#delete` | – | 🟰 native | `delete obj[k]` |
| `Hash#has_key?` | – | 🟰 native | `Object.hasOwn()` |
| `Hash#include?` | – | 🟰 native | `Object.hasOwn()` |
| `Hash#key?` | – | 🟰 native | `Object.hasOwn()` |
| `Hash#keys` | – | 🟰 native | `Object.keys()` |
| `Hash#member?` | – | 🟰 native | `Object.hasOwn()` |
| `Hash#merge` | – | 🟰 native | `Object.assign({}, a, b) / {...a, ...b}` |
| `Hash#merge!` | – | 🟰 native | `Object.assign(a, b)` |
| `Hash#to_a` | – | 🟰 native | `Object.entries()` |
| `Hash#update` | – | 🟰 native | `Object.assign(a, b)` |
| `Hash#values` | – | 🟰 native | `Object.values()` |
| `Hash#[]` | – | 🚫 not portable | Ruby operator |
| `Hash#[]=` | – | 🚫 not portable | Ruby operator |
| `Hash#<` | – | 🚫 not portable | Ruby operator |
| `Hash#<=` | – | 🚫 not portable | Ruby operator |
| `Hash#==` | – | 🚫 not portable | Ruby operator |
| `Hash#>` | – | 🚫 not portable | Ruby operator |
| `Hash#>=` | – | 🚫 not portable | Ruby operator |
| `Hash#compare_by_identity` | – | 🚫 not portable | Ruby object-identity Hash mode |
| `Hash#compare_by_identity?` | – | 🚫 not portable | Ruby object-identity Hash mode |
| `Hash#deconstruct_keys` | – | 🚫 not portable | Ruby pattern matching protocol |
| `Hash#default` | – | 🚫 not portable | Ruby Hash default value protocol |
| `Hash#default_proc` | – | 🚫 not portable | Ruby Hash default proc protocol |
| `Hash#default_proc=` | – | 🚫 not portable | Ruby Hash default proc protocol |
| `Hash#default=` | – | 🚫 not portable | Ruby Hash default value protocol |
| `Hash#eql?` | – | 🚫 not portable | Ruby object equality protocol |
| `Hash#freeze` | – | 🚫 not portable | Ruby object freezing semantics |
| `Hash#hash` | – | 🚫 not portable | Ruby object hashing |
| `Hash#inspect` | – | 🚫 not portable | Ruby debug representation |
| `Hash#rehash` | – | 🚫 not portable | Ruby internal hash table operation |
| `Hash#to_hash` | – | 🚫 not portable | Ruby implicit coercion protocol |
| `Hash#to_proc` | – | 🚫 not portable | Ruby Symbol/Hash#to_proc protocol |
