# Enumerable Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 49 (33 exact, 16 differs) | **Open:** 0 | **Native:** 10 | **Not portable:** 2 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Enumerable#chain` | `chain()` | `rb_chain()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#chunk` | `chunk()` | `rb_chunk()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#chunk_while` | `chunkWhile()` | `rb_chunk_while()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#collect_concat` | `rb_collect_concat()` | `rb_collect_concat()` | ✅ ported |  |
| `Enumerable#compact` | `compact()` | `rb_compact()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#count` | `count()` | `rb_count()` | ✅ ported |  |
| `Enumerable#cycle` | `cycle()` | `rb_cycle()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#drop` | `drop()` | `rb_drop()` | ✅ ported |  |
| `Enumerable#drop_while` | `dropWhile()` | `rb_drop_while()` | ✅ ported |  |
| `Enumerable#each_cons` | `eachCons()` | `rb_each_cons()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#each_entry` | `eachEntry()` | `rb_each_entry()` | ✅ ported |  |
| `Enumerable#each_slice` | `eachSlice()` | `rb_each_slice()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#each_with_index` | `eachWithIndex()` | `rb_each_with_index()` | ✅ ported |  |
| `Enumerable#each_with_object` | `eachWithObject()` | `rb_each_with_object()` | ✅ ported |  |
| `Enumerable#entries` | `rb_entries()` | `rb_entries()` | ✅ ported |  |
| `Enumerable#filter_map` | `filterMap()` | `rb_filter_map()` | ✅ ported |  |
| `Enumerable#find_all` | `rb_find_all()` | `rb_find_all()` | ✅ ported |  |
| `Enumerable#first` | `getFirst()` | `rb_first()` | ✅ ported |  |
| `Enumerable#flat_map` | `rb_flat_map()` | `rb_flat_map()` | ✅ ported |  |
| `Enumerable#grep` | `grep()` | `rb_grep()` | ✅ ported |  |
| `Enumerable#grep_v` | `grepV()` | `rb_grep_v()` | ✅ ported |  |
| `Enumerable#group_by` | `groupBy()` | `rb_group_by()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#inject` | `rb_inject()` | `rb_inject()` | ✅ ported |  |
| `Enumerable#map` | `mapObject()` | `rb_map()` | ✅ ported |  |
| `Enumerable#max` | `getMax()` | `rb_max()` | ✅ ported |  |
| `Enumerable#max_by` | `maxBy()` | `rb_max_by()` | ✅ ported |  |
| `Enumerable#member?` | `rb_member__q()` | `rb_member__q()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#min` | `getMin()` | `rb_min()` | ✅ ported |  |
| `Enumerable#min_by` | `minBy()` | `rb_min_by()` | ✅ ported |  |
| `Enumerable#minmax` | `minmax()` | `rb_minmax()` | ✅ ported |  |
| `Enumerable#minmax_by` | `minmaxBy()` | `rb_minmax_by()` | ✅ ported |  |
| `Enumerable#none?` | `hasNone()` | `rb_none__q()` | ✅ ported |  |
| `Enumerable#one?` | `hasOne()` | `rb_one__q()` | ✅ ported |  |
| `Enumerable#partition` | `partition()` | `rb_partition()` | ✅ ported |  |
| `Enumerable#reduce` | `rb_reduce()` | `rb_reduce()` | ✅ ported |  |
| `Enumerable#reject` | `reject()` | `rb_reject()` | ✅ ported |  |
| `Enumerable#reverse_each` | `reverseEach()` | `rb_reverse_each()` | ✅ ported |  |
| `Enumerable#slice_after` | `sliceAfter()` | `rb_slice_after()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#slice_before` | `sliceBefore()` | `rb_slice_before()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#slice_when` | `sliceWhen()` | `rb_slice_when()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#sort_by` | `sortBy()` | `rb_sort_by()` | ✅ ported |  |
| `Enumerable#sum` | `sum()` | `rb_sum()` | ✅ ported |  |
| `Enumerable#take` | `take()` | `rb_take()` | ✅ ported |  |
| `Enumerable#take_while` | `takeWhile()` | `rb_take_while()` | ✅ ported |  |
| `Enumerable#tally` | `tally()` | `rb_tally()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#to_a` | `toA()` | `rb_to_a()` | ✅ ported |  |
| `Enumerable#to_h` | `toH()` | `rb_to_h()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#uniq` | `uniq()` | `rb_uniq()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#zip` | `zip()` | `rb_zip()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#all?` | – | – | 🟰 native | `Array#every()` |
| `Enumerable#any?` | – | – | 🟰 native | `Array#some()` |
| `Enumerable#collect` | – | – | 🟰 native | `Array#map()` |
| `Enumerable#detect` | – | – | 🟰 native | `Array#find()` |
| `Enumerable#filter` | – | – | 🟰 native | `Array#filter()` |
| `Enumerable#find` | – | – | 🟰 native | `Array#find()` |
| `Enumerable#find_index` | – | – | 🟰 native | `Array#findIndex()` |
| `Enumerable#include?` | – | – | 🟰 native | `Array#includes()` |
| `Enumerable#select` | – | – | 🟰 native | `Array#filter()` |
| `Enumerable#sort` | – | – | 🟰 native | `Array#toSorted()` |
| `Enumerable#lazy` | – | – | 🚫 not portable | Ruby lazy Enumerator protocol |
| `Enumerable#to_set` | – | – | 🚫 not portable | Ruby Set integration |
