# Array Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 96 (76 exact, 20 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 17 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Array#all?` | `rb_all__q()` | `rb_all__q()` | ✅ ported |  |
| `Array#any?` | `rb_any__q()` | `rb_any__q()` | ✅ ported |  |
| `Array#append` | `rb_append()` | `rb_append()` | ✅ ported |  |
| `Array#assoc` | `assoc()` | `rb_assoc()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#at` | `rb_at()` | `rb_at()` | ✅ ported |  |
| `Array#bsearch` | `bsearch()` | `rb_bsearch()` | ✅ ported |  |
| `Array#bsearch_index` | `bsearchIndex()` | `rb_bsearch_index()` | ✅ ported |  |
| `Array#clear` | `clear()` | `rb_clear()` | ✅ ported |  |
| `Array#collect` | `rb_collect()` | `rb_collect()` | ✅ ported |  |
| `Array#collect!` | `collectBang()` | `rb_collect__b()` | ✅ ported |  |
| `Array#combination` | `combination()` | `rb_combination()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#compact` | `compact()` | `rb_compact()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#compact!` | `compactBang()` | `rb_compact__b()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#concat` | `rb_concat()` | `rb_concat()` | ✅ ported |  |
| `Array#count` | `count()` | `rb_count()` | ✅ ported |  |
| `Array#cycle` | `cycle()` | `rb_cycle()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#delete` | `delete()` | `rb_delete()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#delete_at` | `deleteAt()` | `rb_delete_at()` | ✅ ported |  |
| `Array#delete_if` | `deleteIf()` | `rb_delete_if()` | ✅ ported |  |
| `Array#detect` | `rb_detect()` | `rb_detect()` | ✅ ported |  |
| `Array#difference` | `difference()` | `rb_difference()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#dig` | `dig()` | `rb_dig()` | ✅ ported |  |
| `Array#drop` | `drop()` | `rb_drop()` | ✅ ported |  |
| `Array#drop_while` | `dropWhile()` | `rb_drop_while()` | ✅ ported |  |
| `Array#each` | `rb_each()` | `rb_each()` | ✅ ported |  |
| `Array#each_index` | `eachIndex()` | `rb_each_index()` | ✅ ported |  |
| `Array#empty?` | `isEmpty()` | `rb_empty__q()` | ✅ ported |  |
| `Array#fetch` | `fetch()` | `rb_fetch()` | ✅ ported |  |
| `Array#fetch_values` | `fetchValues()` | `rb_fetch_values()` | ✅ ported |  |
| `Array#fill` | `rb_fill()` | `rb_fill()` | ✅ ported |  |
| `Array#filter` | `rb_filter()` | `rb_filter()` | ✅ ported |  |
| `Array#filter!` | `filterBang()` | `rb_filter__b()` | ✅ ported |  |
| `Array#find` | `rb_find()` | `rb_find()` | ✅ ported |  |
| `Array#find_index` | `rb_find_index()` | `rb_find_index()` | ✅ ported |  |
| `Array#first` | `getFirst()` | `rb_first()` | ✅ ported |  |
| `Array#flatten` | `flatten()` | `rb_flatten()` | ✅ ported |  |
| `Array#flatten!` | `flattenBang()` | `rb_flatten__b()` | ✅ ported |  |
| `Array#include?` | `rb_include__q()` | `rb_include__q()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#index` | `rb_index()` | `rb_index()` | ✅ ported |  |
| `Array#insert` | `insert()` | `rb_insert()` | ✅ ported |  |
| `Array#intersect?` | `isIntersecting()` | `rb_intersect__q()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#intersection` | `intersection()` | `rb_intersection()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#join` | `rb_join()` | `rb_join()` | ✅ ported |  |
| `Array#keep_if` | `keepIf()` | `rb_keep_if()` | ✅ ported |  |
| `Array#last` | `getLast()` | `rb_last()` | ✅ ported |  |
| `Array#length` | `rb_length()` | `rb_length()` | ✅ ported |  |
| `Array#map` | `rb_map()` | `rb_map()` | ✅ ported |  |
| `Array#map!` | `mapBang()` | `rb_map__b()` | ✅ ported |  |
| `Array#max` | `getMax()` | `rb_max()` | ✅ ported |  |
| `Array#min` | `getMin()` | `rb_min()` | ✅ ported |  |
| `Array#minmax` | `minmax()` | `rb_minmax()` | ✅ ported |  |
| `Array#none?` | `hasNone()` | `rb_none__q()` | ✅ ported |  |
| `Array#one?` | `hasOne()` | `rb_one__q()` | ✅ ported |  |
| `Array#permutation` | `permutation()` | `rb_permutation()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#pop` | `rb_pop()` | `rb_pop()` | ✅ ported |  |
| `Array#prepend` | `rb_prepend()` | `rb_prepend()` | ✅ ported |  |
| `Array#product` | `product()` | `rb_product()` | ✅ ported |  |
| `Array#push` | `rb_push()` | `rb_push()` | ✅ ported |  |
| `Array#rassoc` | `rassoc()` | `rb_rassoc()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#reject` | `reject()` | `rb_reject()` | ✅ ported |  |
| `Array#reject!` | `rejectBang()` | `rb_reject__b()` | ✅ ported |  |
| `Array#repeated_combination` | `repeatedCombination()` | `rb_repeated_combination()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#repeated_permutation` | `repeatedPermutation()` | `rb_repeated_permutation()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#replace` | `replace()` | `rb_replace()` | ✅ ported |  |
| `Array#reverse` | `rb_reverse()` | `rb_reverse()` | ✅ ported |  |
| `Array#reverse_each` | `reverseEach()` | `rb_reverse_each()` | ✅ ported |  |
| `Array#reverse!` | `rb_reverse__b()` | `rb_reverse__b()` | ✅ ported |  |
| `Array#rfind` | `rb_rfind()` | `rb_rfind()` | ✅ ported |  |
| `Array#rindex` | `rb_rindex()` | `rb_rindex()` | ✅ ported |  |
| `Array#rotate` | `rotate()` | `rb_rotate()` | ✅ ported |  |
| `Array#rotate!` | `rotateBang()` | `rb_rotate__b()` | ✅ ported |  |
| `Array#sample` | `getSample()` | `rb_sample()` | ✅ ported |  |
| `Array#select` | `rb_select()` | `rb_select()` | ✅ ported |  |
| `Array#select!` | `selectBang()` | `rb_select__b()` | ✅ ported |  |
| `Array#shift` | `rb_shift()` | `rb_shift()` | ✅ ported |  |
| `Array#shuffle` | `shuffle()` | `rb_shuffle()` | ✅ ported |  |
| `Array#shuffle!` | `shuffleBang()` | `rb_shuffle__b()` | ✅ ported |  |
| `Array#size` | `rb_size()` | `rb_size()` | ✅ ported |  |
| `Array#slice` | `rb_slice()` | `rb_slice()` | ✅ ported |  |
| `Array#slice!` | `sliceBang()` | `rb_slice__b()` | ✅ ported |  |
| `Array#sort` | `rb_sort()` | `rb_sort()` | ✅ ported |  |
| `Array#sort_by!` | `sortByBang()` | `rb_sort_by__b()` | ✅ ported |  |
| `Array#sort!` | `rb_sort__b()` | `rb_sort__b()` | ✅ ported |  |
| `Array#sum` | `sum()` | `rb_sum()` | ✅ ported |  |
| `Array#take` | `take()` | `rb_take()` | ✅ ported |  |
| `Array#take_while` | `takeWhile()` | `rb_take_while()` | ✅ ported |  |
| `Array#to_a` | `toA()` | `rb_to_a()` | ✅ ported |  |
| `Array#to_h` | `toH()` | `rb_to_h()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#to_s` | `toS()` | `rb_to_s()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#transpose` | `transpose()` | `rb_transpose()` | ✅ ported |  |
| `Array#union` | `union()` | `rb_union()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#uniq` | `uniq()` | `rb_uniq()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#uniq!` | `uniqBang()` | `rb_uniq__b()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#unshift` | `rb_unshift()` | `rb_unshift()` | ✅ ported |  |
| `Array#values_at` | `valuesAt()` | `rb_values_at()` | ✅ ported |  |
| `Array#zip` | `zip()` | `rb_zip()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#-` | – | – | 🚫 not portable | Ruby operator |
| `Array#[]` | – | – | 🚫 not portable | Ruby operator |
| `Array#[]=` | – | – | 🚫 not portable | Ruby operator |
| `Array#*` | – | – | 🚫 not portable | Ruby operator |
| `Array#&` | – | – | 🚫 not portable | Ruby operator |
| `Array#+` | – | – | 🚫 not portable | Ruby operator |
| `Array#<<` | – | – | 🚫 not portable | Ruby operator |
| `Array#<=>` | – | – | 🚫 not portable | Ruby operator |
| `Array#==` | – | – | 🚫 not portable | Ruby operator |
| `Array#\|` | – | – | 🚫 not portable | Ruby operator |
| `Array#deconstruct` | – | – | 🚫 not portable | Ruby pattern matching protocol |
| `Array#eql?` | – | – | 🚫 not portable | Ruby object equality protocol |
| `Array#freeze` | – | – | 🚫 not portable | Ruby object freezing semantics |
| `Array#hash` | – | – | 🚫 not portable | Ruby object hashing |
| `Array#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `Array#pack` | – | – | 🚫 not portable | Ruby binary pack/unpack DSL |
| `Array#to_ary` | – | – | 🚫 not portable | Ruby implicit coercion protocol |
