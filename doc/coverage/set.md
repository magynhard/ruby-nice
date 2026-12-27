# Set Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 41 (37 exact, 4 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 16 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Set#add` | `rb_add()` | `rb_add()` | ✅ ported |  |
| `Set#add?` | `addOrNull()` | `rb_add__q()` | ✅ ported |  |
| `Set#classify` | `classify()` | `rb_classify()` | ⚠️ ported (differs) | See `src/ruby-nice/set.js` |
| `Set#clear` | `rb_clear()` | `rb_clear()` | ✅ ported |  |
| `Set#collect!` | `mapBang()` | `rb_collect__b()` | ✅ ported |  |
| `Set#compare_by_identity` | `compareByIdentity()` | `rb_compare_by_identity()` | ⚠️ ported (differs) | See `src/ruby-nice/set.js` |
| `Set#compare_by_identity?` | `isCompareByIdentity()` | `rb_compare_by_identity__q()` | ⚠️ ported (differs) | See `src/ruby-nice/set.js` |
| `Set#delete` | `rb_delete()` | `rb_delete()` | ✅ ported |  |
| `Set#delete_if` | `deleteIf()` | `rb_delete_if()` | ✅ ported |  |
| `Set#delete?` | `deleteOrNull()` | `rb_delete__q()` | ✅ ported |  |
| `Set#difference` | `rb_difference()` | `rb_difference()` | ✅ ported |  |
| `Set#disjoint?` | `isDisjoint()` | `rb_disjoint__q()` | ✅ ported |  |
| `Set#divide` | `divide()` | `rb_divide()` | ✅ ported |  |
| `Set#each` | `rb_each()` | `rb_each()` | ✅ ported |  |
| `Set#empty?` | `isEmpty()` | `rb_empty__q()` | ✅ ported |  |
| `Set#filter!` | `filterBang()` | `rb_filter__b()` | ✅ ported |  |
| `Set#flatten` | `flatten()` | `rb_flatten()` | ✅ ported |  |
| `Set#flatten!` | `flattenBang()` | `rb_flatten__b()` | ✅ ported |  |
| `Set#include?` | `rb_include__q()` | `rb_include__q()` | ✅ ported |  |
| `Set#intersect?` | `isIntersect()` | `rb_intersect__q()` | ✅ ported |  |
| `Set#intersection` | `rb_intersection()` | `rb_intersection()` | ✅ ported |  |
| `Set#join` | `join()` | `rb_join()` | ✅ ported |  |
| `Set#keep_if` | `keepIf()` | `rb_keep_if()` | ✅ ported |  |
| `Set#length` | `rb_size()` | `rb_length()` | ✅ ported |  |
| `Set#map!` | `mapBang()` | `rb_map__b()` | ✅ ported |  |
| `Set#member?` | `rb_include__q()` | `rb_member__q()` | ✅ ported |  |
| `Set#merge` | `merge()` | `rb_merge()` | ✅ ported |  |
| `Set#proper_subset?` | `isProperSubset()` | `rb_proper_subset__q()` | ✅ ported |  |
| `Set#proper_superset?` | `isProperSuperset()` | `rb_proper_superset__q()` | ✅ ported |  |
| `Set#reject!` | `rejectBang()` | `rb_reject__b()` | ✅ ported |  |
| `Set#replace` | `replace()` | `rb_replace()` | ✅ ported |  |
| `Set#reset` | `reset()` | `rb_reset()` | ⚠️ ported (differs) | See `src/ruby-nice/set.js` |
| `Set#select!` | `filterBang()` | `rb_select__b()` | ✅ ported |  |
| `Set#size` | `rb_size()` | `rb_size()` | ✅ ported |  |
| `Set#subset?` | `isSubset()` | `rb_subset__q()` | ✅ ported |  |
| `Set#subtract` | `subtract()` | `rb_subtract()` | ✅ ported |  |
| `Set#superset?` | `isSuperset()` | `rb_superset__q()` | ✅ ported |  |
| `Set#to_a` | `toA()` | `rb_to_a()` | ✅ ported |  |
| `Set#to_s` | `toS()` | `rb_to_s()` | ✅ ported |  |
| `Set#to_set` | `toSet()` | `rb_to_set()` | ✅ ported |  |
| `Set#union` | `rb_union()` | `rb_union()` | ✅ ported |  |
| `Set#-` | – | – | 🚫 not portable | Ruby operator |
| `Set#&` | – | – | 🚫 not portable | Ruby operator |
| `Set#^` | – | – | 🚫 not portable | Ruby operator |
| `Set#+` | – | – | 🚫 not portable | Ruby operator |
| `Set#<` | – | – | 🚫 not portable | Ruby operator |
| `Set#<<` | – | – | 🚫 not portable | Ruby operator |
| `Set#<=` | – | – | 🚫 not portable | Ruby operator |
| `Set#<=>` | – | – | 🚫 not portable | Ruby operator |
| `Set#==` | – | – | 🚫 not portable | Ruby operator |
| `Set#===` | – | – | 🚫 not portable | Ruby operator |
| `Set#>` | – | – | 🚫 not portable | Ruby operator |
| `Set#>=` | – | – | 🚫 not portable | Ruby operator |
| `Set#\|` | – | – | 🚫 not portable | Ruby operator |
| `Set#eql?` | – | – | 🚫 not portable | Ruby object equality protocol |
| `Set#hash` | – | – | 🚫 not portable | Ruby object hashing |
| `Set#inspect` | – | – | 🚫 not portable | Ruby debug representation |
