# Hash Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 12 (9 exact, 3 differs) | **Open:** 29 | **Native:** 11 | **Not portable:** 21 | **Portable coverage:** 29.3%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Hash#compact` | `compactObject()` | `rb_compact()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#dig` | `digObject()` | `rb_dig()` | ✅ ported |  |
| `Hash#empty?` | `isEmptyObject()` | `rb_empty__q()` | ✅ ported |  |
| `Hash#except` | `exceptObject()` | `rb_except()` | ✅ ported |  |
| `Hash#fetch` | `fetchObject()` | `rb_fetch()` | ✅ ported |  |
| `Hash#filter` | `filterObject()` | `rb_filter()` | ✅ ported |  |
| `Hash#invert` | `invertObject()` | `rb_invert()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#reject` | `rejectObject()` | `rb_reject()` | ✅ ported |  |
| `Hash#select` | `filterObject()` | `rb_select()` | ✅ ported |  |
| `Hash#slice` | `sliceObject()` | `rb_slice()` | ✅ ported |  |
| `Hash#transform_keys` | `transformKeysObject()` | `rb_transform_keys()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#transform_values` | `transformValuesObject()` | `rb_transform_values()` | ✅ ported |  |
| `Hash#any?` | `isAny()` | – | ❌ open |  |
| `Hash#assoc` | `assoc()` | – | ❌ open |  |
| `Hash#clear` | `clearObject()` | – | ❌ open |  |
| `Hash#compact!` | `compactBangObject()` | – | ❌ open |  |
| `Hash#delete_if` | `deleteIf()` | – | ❌ open |  |
| `Hash#each` | `eachObject()` | – | ❌ open |  |
| `Hash#each_key` | `eachKey()` | – | ❌ open |  |
| `Hash#each_pair` | `eachPair()` | – | ❌ open |  |
| `Hash#each_value` | `eachValue()` | – | ❌ open |  |
| `Hash#fetch_values` | `fetchValues()` | – | ❌ open |  |
| `Hash#filter!` | `filterBang()` | – | ❌ open |  |
| `Hash#flatten` | `flatten()` | – | ❌ open |  |
| `Hash#has_value?` | `isHasValue()` | – | ❌ open |  |
| `Hash#keep_if` | `keepIf()` | – | ❌ open |  |
| `Hash#key` | `key()` | – | ❌ open |  |
| `Hash#length` | `sizeObject()` | – | ❌ open |  |
| `Hash#rassoc` | `rassoc()` | – | ❌ open |  |
| `Hash#reject!` | `rejectBang()` | – | ❌ open |  |
| `Hash#replace` | `replace()` | – | ❌ open |  |
| `Hash#select!` | `selectBang()` | – | ❌ open |  |
| `Hash#shift` | `shift()` | – | ❌ open |  |
| `Hash#size` | `sizeObject()` | – | ❌ open |  |
| `Hash#store` | `store()` | – | ❌ open |  |
| `Hash#to_h` | `toH()` | – | ❌ open |  |
| `Hash#to_s` | `toS()` | – | ❌ open |  |
| `Hash#transform_keys!` | `transformKeysBang()` | – | ❌ open |  |
| `Hash#transform_values!` | `transformValuesBang()` | – | ❌ open |  |
| `Hash#value?` | `isValue()` | – | ❌ open |  |
| `Hash#values_at` | `valuesAtObject()` | – | ❌ open |  |
| `Hash#delete` | – | – | 🟰 native | `delete obj[k]` |
| `Hash#has_key?` | – | – | 🟰 native | `Object.hasOwn()` |
| `Hash#include?` | – | – | 🟰 native | `Object.hasOwn()` |
| `Hash#key?` | – | – | 🟰 native | `Object.hasOwn()` |
| `Hash#keys` | – | – | 🟰 native | `Object.keys()` |
| `Hash#member?` | – | – | 🟰 native | `Object.hasOwn()` |
| `Hash#merge` | – | – | 🟰 native | `Object.assign({}, a, b) / {...a, ...b}` |
| `Hash#merge!` | – | – | 🟰 native | `Object.assign(a, b)` |
| `Hash#to_a` | – | – | 🟰 native | `Object.entries()` |
| `Hash#update` | – | – | 🟰 native | `Object.assign(a, b)` |
| `Hash#values` | – | – | 🟰 native | `Object.values()` |
| `Hash#[]` | – | – | 🚫 not portable | Ruby operator |
| `Hash#[]=` | – | – | 🚫 not portable | Ruby operator |
| `Hash#<` | – | – | 🚫 not portable | Ruby operator |
| `Hash#<=` | – | – | 🚫 not portable | Ruby operator |
| `Hash#==` | – | – | 🚫 not portable | Ruby operator |
| `Hash#>` | – | – | 🚫 not portable | Ruby operator |
| `Hash#>=` | – | – | 🚫 not portable | Ruby operator |
| `Hash#compare_by_identity` | – | – | 🚫 not portable | Ruby object-identity Hash mode |
| `Hash#compare_by_identity?` | – | – | 🚫 not portable | Ruby object-identity Hash mode |
| `Hash#deconstruct_keys` | – | – | 🚫 not portable | Ruby pattern matching protocol |
| `Hash#default` | – | – | 🚫 not portable | Ruby Hash default value protocol |
| `Hash#default_proc` | – | – | 🚫 not portable | Ruby Hash default proc protocol |
| `Hash#default_proc=` | – | – | 🚫 not portable | Ruby Hash default proc protocol |
| `Hash#default=` | – | – | 🚫 not portable | Ruby Hash default value protocol |
| `Hash#eql?` | – | – | 🚫 not portable | Ruby object equality protocol |
| `Hash#freeze` | – | – | 🚫 not portable | Ruby object freezing semantics |
| `Hash#hash` | – | – | 🚫 not portable | Ruby object hashing |
| `Hash#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `Hash#rehash` | – | – | 🚫 not portable | Ruby internal hash table operation |
| `Hash#to_hash` | – | – | 🚫 not portable | Ruby implicit coercion protocol |
| `Hash#to_proc` | – | – | 🚫 not portable | Ruby Symbol/Hash#to_proc protocol |
