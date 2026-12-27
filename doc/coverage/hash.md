# Hash Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 41 (35 exact, 6 differs) | **Open:** 0 | **Native:** 11 | **Not portable:** 21 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Hash#any?` | `hasAnyObject()` | `rb_any__q()` | ✅ ported |  |
| `Hash#assoc` | `assocObject()` | `rb_assoc()` | ✅ ported |  |
| `Hash#clear` | `clearObject()` | `rb_clear()` | ✅ ported |  |
| `Hash#compact` | `compactObject()` | `rb_compact()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#compact!` | `compactBangObject()` | `rb_compact__b()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#delete_if` | `deleteIfObject()` | `rb_delete_if()` | ✅ ported |  |
| `Hash#dig` | `digObject()` | `rb_dig()` | ✅ ported |  |
| `Hash#each` | `eachObject()` | `rb_each()` | ✅ ported |  |
| `Hash#each_key` | `eachKeyObject()` | `rb_each_key()` | ✅ ported |  |
| `Hash#each_pair` | `eachPairObject()` | `rb_each_pair()` | ✅ ported |  |
| `Hash#each_value` | `eachValueObject()` | `rb_each_value()` | ✅ ported |  |
| `Hash#empty?` | `isEmptyObject()` | `rb_empty__q()` | ✅ ported |  |
| `Hash#except` | `exceptObject()` | `rb_except()` | ✅ ported |  |
| `Hash#fetch` | `fetchObject()` | `rb_fetch()` | ✅ ported |  |
| `Hash#fetch_values` | `fetchValuesObject()` | `rb_fetch_values()` | ✅ ported |  |
| `Hash#filter` | `filterObject()` | `rb_filter()` | ✅ ported |  |
| `Hash#filter!` | `filterBangObject()` | `rb_filter__b()` | ✅ ported |  |
| `Hash#flatten` | `flattenObject()` | `rb_flatten()` | ✅ ported |  |
| `Hash#has_value?` | `hasValueObject()` | `rb_has_value__q()` | ✅ ported |  |
| `Hash#invert` | `invertObject()` | `rb_invert()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#keep_if` | `keepIfObject()` | `rb_keep_if()` | ✅ ported |  |
| `Hash#key` | `keyObject()` | `rb_key()` | ✅ ported |  |
| `Hash#length` | `sizeObject()` | `rb_length()` | ✅ ported |  |
| `Hash#rassoc` | `rassocObject()` | `rb_rassoc()` | ✅ ported |  |
| `Hash#reject` | `rejectObject()` | `rb_reject()` | ✅ ported |  |
| `Hash#reject!` | `rejectBangObject()` | `rb_reject__b()` | ✅ ported |  |
| `Hash#replace` | `replaceObject()` | `rb_replace()` | ✅ ported |  |
| `Hash#select` | `filterObject()` | `rb_select()` | ✅ ported |  |
| `Hash#select!` | `filterBangObject()` | `rb_select__b()` | ✅ ported |  |
| `Hash#shift` | `shiftObject()` | `rb_shift()` | ✅ ported |  |
| `Hash#size` | `sizeObject()` | `rb_size()` | ✅ ported |  |
| `Hash#slice` | `sliceObject()` | `rb_slice()` | ✅ ported |  |
| `Hash#store` | `storeObject()` | `rb_store()` | ✅ ported |  |
| `Hash#to_h` | `toHObject()` | `rb_to_h()` | ✅ ported |  |
| `Hash#to_s` | `toSObject()` | `rb_to_s()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#transform_keys` | `transformKeysObject()` | `rb_transform_keys()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#transform_keys!` | `transformKeysBangObject()` | `rb_transform_keys__b()` | ⚠️ ported (differs) | See `src/ruby-nice/object.js` |
| `Hash#transform_values` | `transformValuesObject()` | `rb_transform_values()` | ✅ ported |  |
| `Hash#transform_values!` | `transformValuesBangObject()` | `rb_transform_values__b()` | ✅ ported |  |
| `Hash#value?` | `hasValueObject()` | `rb_value__q()` | ✅ ported |  |
| `Hash#values_at` | `valuesAtObject()` | `rb_values_at()` | ✅ ported |  |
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
