# Enumerable Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 3 (3 exact, 0 differs) | **Open:** 40 | **Native:** 16 | **Not portable:** 2 | **Portable coverage:** 7%

| Ruby | JS | Status | Note |
| --- | --- | --- | --- |
| `Enumerable#each_with_index` | `eachWithIndex()` | ✅ ported |  |
| `Enumerable#first` | `getFirst()` | ✅ ported |  |
| `Enumerable#map` | `mapObject()` | ✅ ported |  |
| `Enumerable#chain` | `chain()` | ❌ open |  |
| `Enumerable#chunk` | `chunk()` | ❌ open |  |
| `Enumerable#chunk_while` | `chunkWhile()` | ❌ open |  |
| `Enumerable#compact` | `compact()` | ❌ open |  |
| `Enumerable#count` | `count()` | ❌ open |  |
| `Enumerable#cycle` | `cycle()` | ❌ open |  |
| `Enumerable#drop` | `drop()` | ❌ open |  |
| `Enumerable#drop_while` | `dropWhile()` | ❌ open |  |
| `Enumerable#each_cons` | `eachCons()` | ❌ open |  |
| `Enumerable#each_entry` | `eachEntry()` | ❌ open |  |
| `Enumerable#each_slice` | `eachSlice()` | ❌ open |  |
| `Enumerable#each_with_object` | `eachWithObject()` | ❌ open |  |
| `Enumerable#entries` | `entries()` | ❌ open |  |
| `Enumerable#filter_map` | `filterMap()` | ❌ open |  |
| `Enumerable#grep` | `grep()` | ❌ open |  |
| `Enumerable#grep_v` | `grepV()` | ❌ open |  |
| `Enumerable#group_by` | `groupBy()` | ❌ open |  |
| `Enumerable#max` | `max()` | ❌ open |  |
| `Enumerable#max_by` | `maxBy()` | ❌ open |  |
| `Enumerable#min` | `min()` | ❌ open |  |
| `Enumerable#min_by` | `minBy()` | ❌ open |  |
| `Enumerable#minmax` | `minmax()` | ❌ open |  |
| `Enumerable#minmax_by` | `minmaxBy()` | ❌ open |  |
| `Enumerable#none?` | `isNone()` | ❌ open |  |
| `Enumerable#one?` | `isOne()` | ❌ open |  |
| `Enumerable#partition` | `partition()` | ❌ open |  |
| `Enumerable#reject` | `reject()` | ❌ open |  |
| `Enumerable#reverse_each` | `reverseEach()` | ❌ open |  |
| `Enumerable#slice_after` | `sliceAfter()` | ❌ open |  |
| `Enumerable#slice_before` | `sliceBefore()` | ❌ open |  |
| `Enumerable#slice_when` | `sliceWhen()` | ❌ open |  |
| `Enumerable#sort_by` | `sortBy()` | ❌ open |  |
| `Enumerable#sum` | `sum()` | ❌ open |  |
| `Enumerable#take` | `take()` | ❌ open |  |
| `Enumerable#take_while` | `takeWhile()` | ❌ open |  |
| `Enumerable#tally` | `tally()` | ❌ open |  |
| `Enumerable#to_a` | `toA()` | ❌ open |  |
| `Enumerable#to_h` | `toH()` | ❌ open |  |
| `Enumerable#uniq` | `uniq()` | ❌ open |  |
| `Enumerable#zip` | `zip()` | ❌ open |  |
| `Enumerable#all?` | – | 🟰 native | `Array#every()` |
| `Enumerable#any?` | – | 🟰 native | `Array#some()` |
| `Enumerable#collect` | – | 🟰 native | `Array#map()` |
| `Enumerable#collect_concat` | – | 🟰 native | `Array#flatMap()` |
| `Enumerable#detect` | – | 🟰 native | `Array#find()` |
| `Enumerable#filter` | – | 🟰 native | `Array#filter()` |
| `Enumerable#find` | – | 🟰 native | `Array#find()` |
| `Enumerable#find_all` | – | 🟰 native | `Array#filter()` |
| `Enumerable#find_index` | – | 🟰 native | `Array#findIndex()` |
| `Enumerable#flat_map` | – | 🟰 native | `Array#flatMap()` |
| `Enumerable#include?` | – | 🟰 native | `Array#includes()` |
| `Enumerable#inject` | – | 🟰 native | `Array#reduce()` |
| `Enumerable#member?` | – | 🟰 native | `Array#includes()` |
| `Enumerable#reduce` | – | 🟰 native | `Array#reduce()` |
| `Enumerable#select` | – | 🟰 native | `Array#filter()` |
| `Enumerable#sort` | – | 🟰 native | `Array#toSorted()` |
| `Enumerable#lazy` | – | 🚫 not portable | Ruby lazy Enumerator protocol |
| `Enumerable#to_set` | – | 🚫 not portable | Ruby Set integration |
