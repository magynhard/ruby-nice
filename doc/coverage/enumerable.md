# Enumerable Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 16 (8 exact, 8 differs) | **Open:** 27 | **Native:** 16 | **Not portable:** 2 | **Portable coverage:** 37.2%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Enumerable#chunk` | `chunk()` | `rb_chunk()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#compact` | `compact()` | `rb_compact()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#drop` | `drop()` | `rb_drop()` | ✅ ported |  |
| `Enumerable#each_cons` | `eachCons()` | `rb_each_cons()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#each_slice` | `eachSlice()` | `rb_each_slice()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#each_with_index` | `eachWithIndex()` | `rb_each_with_index()` | ✅ ported |  |
| `Enumerable#first` | `getFirst()` | `rb_first()` | ✅ ported |  |
| `Enumerable#group_by` | `groupBy()` | `rb_group_by()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#map` | `mapObject()` | `rb_map()` | ✅ ported |  |
| `Enumerable#partition` | `partition()` | `rb_partition()` | ✅ ported |  |
| `Enumerable#reject` | `reject()` | `rb_reject()` | ✅ ported |  |
| `Enumerable#sum` | `sum()` | `rb_sum()` | ✅ ported |  |
| `Enumerable#take` | `take()` | `rb_take()` | ✅ ported |  |
| `Enumerable#tally` | `tally()` | `rb_tally()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#uniq` | `uniq()` | `rb_uniq()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#zip` | `zip()` | `rb_zip()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Enumerable#chain` | `chain()` | – | ❌ open |  |
| `Enumerable#chunk_while` | `chunkWhile()` | – | ❌ open |  |
| `Enumerable#count` | `count()` | – | ❌ open |  |
| `Enumerable#cycle` | `cycle()` | – | ❌ open |  |
| `Enumerable#drop_while` | `dropWhile()` | – | ❌ open |  |
| `Enumerable#each_entry` | `eachEntry()` | – | ❌ open |  |
| `Enumerable#each_with_object` | `eachWithObject()` | – | ❌ open |  |
| `Enumerable#entries` | `entries()` | – | ❌ open |  |
| `Enumerable#filter_map` | `filterMap()` | – | ❌ open |  |
| `Enumerable#grep` | `grep()` | – | ❌ open |  |
| `Enumerable#grep_v` | `grepV()` | – | ❌ open |  |
| `Enumerable#max` | `max()` | – | ❌ open |  |
| `Enumerable#max_by` | `maxBy()` | – | ❌ open |  |
| `Enumerable#min` | `min()` | – | ❌ open |  |
| `Enumerable#min_by` | `minBy()` | – | ❌ open |  |
| `Enumerable#minmax` | `minmax()` | – | ❌ open |  |
| `Enumerable#minmax_by` | `minmaxBy()` | – | ❌ open |  |
| `Enumerable#none?` | `isNone()` | – | ❌ open |  |
| `Enumerable#one?` | `isOne()` | – | ❌ open |  |
| `Enumerable#reverse_each` | `reverseEach()` | – | ❌ open |  |
| `Enumerable#slice_after` | `sliceAfter()` | – | ❌ open |  |
| `Enumerable#slice_before` | `sliceBefore()` | – | ❌ open |  |
| `Enumerable#slice_when` | `sliceWhen()` | – | ❌ open |  |
| `Enumerable#sort_by` | `sortBy()` | – | ❌ open |  |
| `Enumerable#take_while` | `takeWhile()` | – | ❌ open |  |
| `Enumerable#to_a` | `toA()` | – | ❌ open |  |
| `Enumerable#to_h` | `toH()` | – | ❌ open |  |
| `Enumerable#all?` | – | – | 🟰 native | `Array#every()` |
| `Enumerable#any?` | – | – | 🟰 native | `Array#some()` |
| `Enumerable#collect` | – | – | 🟰 native | `Array#map()` |
| `Enumerable#collect_concat` | – | – | 🟰 native | `Array#flatMap()` |
| `Enumerable#detect` | – | – | 🟰 native | `Array#find()` |
| `Enumerable#filter` | – | – | 🟰 native | `Array#filter()` |
| `Enumerable#find` | – | – | 🟰 native | `Array#find()` |
| `Enumerable#find_all` | – | – | 🟰 native | `Array#filter()` |
| `Enumerable#find_index` | – | – | 🟰 native | `Array#findIndex()` |
| `Enumerable#flat_map` | – | – | 🟰 native | `Array#flatMap()` |
| `Enumerable#include?` | – | – | 🟰 native | `Array#includes()` |
| `Enumerable#inject` | – | – | 🟰 native | `Array#reduce()` |
| `Enumerable#member?` | – | – | 🟰 native | `Array#includes()` |
| `Enumerable#reduce` | – | – | 🟰 native | `Array#reduce()` |
| `Enumerable#select` | – | – | 🟰 native | `Array#filter()` |
| `Enumerable#sort` | – | – | 🟰 native | `Array#toSorted()` |
| `Enumerable#lazy` | – | – | 🚫 not portable | Ruby lazy Enumerator protocol |
| `Enumerable#to_set` | – | – | 🚫 not portable | Ruby Set integration |
