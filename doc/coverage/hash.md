# Hash Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 2 (2 exact, 0 differs) | **Open:** 39 | **Native:** 11 | **Not portable:** 21 | **Portable coverage:** 4.9%

| Ruby | JS | Status | Note |
| --- | --- | --- | --- |
| `Hash#filter` | `filterObject()` | ✅ ported |  |
| `Hash#select` | `filterObject()` | ✅ ported |  |
| `Hash#any?` | `isAny()` | ❌ open |  |
| `Hash#assoc` | `assoc()` | ❌ open |  |
| `Hash#clear` | `clearObject()` | ❌ open |  |
| `Hash#compact` | `compactObject()` | ❌ open |  |
| `Hash#compact!` | `compactBangObject()` | ❌ open |  |
| `Hash#delete_if` | `deleteIf()` | ❌ open |  |
| `Hash#dig` | `digObject()` | ❌ open |  |
| `Hash#each` | `eachObject()` | ❌ open |  |
| `Hash#each_key` | `eachKey()` | ❌ open |  |
| `Hash#each_pair` | `eachPair()` | ❌ open |  |
| `Hash#each_value` | `eachValue()` | ❌ open |  |
| `Hash#empty?` | `isEmptyObject()` | ❌ open |  |
| `Hash#except` | `exceptObject()` | ❌ open |  |
| `Hash#fetch` | `fetchObject()` | ❌ open |  |
| `Hash#fetch_values` | `fetchValues()` | ❌ open |  |
| `Hash#filter!` | `filterBang()` | ❌ open |  |
| `Hash#flatten` | `flatten()` | ❌ open |  |
| `Hash#has_value?` | `isHasValue()` | ❌ open |  |
| `Hash#invert` | `invertObject()` | ❌ open |  |
| `Hash#keep_if` | `keepIf()` | ❌ open |  |
| `Hash#key` | `key()` | ❌ open |  |
| `Hash#length` | `sizeObject()` | ❌ open |  |
| `Hash#rassoc` | `rassoc()` | ❌ open |  |
| `Hash#reject` | `rejectObject()` | ❌ open |  |
| `Hash#reject!` | `rejectBang()` | ❌ open |  |
| `Hash#replace` | `replace()` | ❌ open |  |
| `Hash#select!` | `selectBang()` | ❌ open |  |
| `Hash#shift` | `shift()` | ❌ open |  |
| `Hash#size` | `sizeObject()` | ❌ open |  |
| `Hash#slice` | `sliceObject()` | ❌ open |  |
| `Hash#store` | `store()` | ❌ open |  |
| `Hash#to_h` | `toH()` | ❌ open |  |
| `Hash#to_s` | `toS()` | ❌ open |  |
| `Hash#transform_keys` | `transformKeysObject()` | ❌ open |  |
| `Hash#transform_keys!` | `transformKeysBang()` | ❌ open |  |
| `Hash#transform_values` | `transformValuesObject()` | ❌ open |  |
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
