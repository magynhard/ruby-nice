# Array Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 18 (13 exact, 5 differs) | **Open:** 48 | **Native:** 30 | **Not portable:** 17 | **Portable coverage:** 27.3%

| Ruby | JS | Status | Note |
| --- | --- | --- | --- |
| `Array#compact` | `compact()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#compact!` | `compactBang()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#drop` | `drop()` | ✅ ported |  |
| `Array#empty?` | `isEmpty()` | ✅ ported |  |
| `Array#first` | `getFirst()` | ✅ ported |  |
| `Array#flatten` | `flatten()` | ✅ ported |  |
| `Array#last` | `getLast()` | ✅ ported |  |
| `Array#max` | `getMax()` | ✅ ported |  |
| `Array#min` | `getMin()` | ✅ ported |  |
| `Array#reject` | `reject()` | ✅ ported |  |
| `Array#rotate` | `rotate()` | ✅ ported |  |
| `Array#sample` | `getSample()` | ✅ ported |  |
| `Array#shuffle` | `shuffle()` | ✅ ported |  |
| `Array#sum` | `sum()` | ✅ ported |  |
| `Array#take` | `take()` | ✅ ported |  |
| `Array#uniq` | `uniq()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#uniq!` | `uniqBang()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#zip` | `zip()` | ⚠️ ported (differs) | See `src/ruby-nice/array.js` |
| `Array#assoc` | `assoc()` | ❌ open |  |
| `Array#bsearch` | `bsearch()` | ❌ open |  |
| `Array#bsearch_index` | `bsearchIndex()` | ❌ open |  |
| `Array#clear` | `clear()` | ❌ open |  |
| `Array#collect!` | `collectBang()` | ❌ open |  |
| `Array#combination` | `combination()` | ❌ open |  |
| `Array#count` | `count()` | ❌ open |  |
| `Array#cycle` | `cycle()` | ❌ open |  |
| `Array#delete` | `delete()` | ❌ open |  |
| `Array#delete_at` | `deleteAt()` | ❌ open |  |
| `Array#delete_if` | `deleteIf()` | ❌ open |  |
| `Array#difference` | `difference()` | ❌ open |  |
| `Array#dig` | `dig()` | ❌ open |  |
| `Array#drop_while` | `dropWhile()` | ❌ open |  |
| `Array#each` | `each()` | ❌ open |  |
| `Array#each_index` | `eachIndex()` | ❌ open |  |
| `Array#fetch` | `fetch()` | ❌ open |  |
| `Array#fetch_values` | `fetchValues()` | ❌ open |  |
| `Array#filter!` | `filterBang()` | ❌ open |  |
| `Array#flatten!` | `flattenBang()` | ❌ open |  |
| `Array#insert` | `insert()` | ❌ open |  |
| `Array#intersect?` | `isIntersect()` | ❌ open |  |
| `Array#intersection` | `intersection()` | ❌ open |  |
| `Array#keep_if` | `keepIf()` | ❌ open |  |
| `Array#map!` | `mapBang()` | ❌ open |  |
| `Array#minmax` | `minmax()` | ❌ open |  |
| `Array#none?` | `isNone()` | ❌ open |  |
| `Array#one?` | `isOne()` | ❌ open |  |
| `Array#permutation` | `permutation()` | ❌ open |  |
| `Array#product` | `product()` | ❌ open |  |
| `Array#rassoc` | `rassoc()` | ❌ open |  |
| `Array#reject!` | `rejectBang()` | ❌ open |  |
| `Array#repeated_combination` | `repeatedCombination()` | ❌ open |  |
| `Array#repeated_permutation` | `repeatedPermutation()` | ❌ open |  |
| `Array#replace` | `replace()` | ❌ open |  |
| `Array#reverse_each` | `reverseEach()` | ❌ open |  |
| `Array#rotate!` | `rotateBang()` | ❌ open |  |
| `Array#select!` | `selectBang()` | ❌ open |  |
| `Array#shuffle!` | `shuffleBang()` | ❌ open |  |
| `Array#slice!` | `sliceBang()` | ❌ open |  |
| `Array#sort_by!` | `sortByBang()` | ❌ open |  |
| `Array#take_while` | `takeWhile()` | ❌ open |  |
| `Array#to_a` | `toA()` | ❌ open |  |
| `Array#to_h` | `toH()` | ❌ open |  |
| `Array#to_s` | `toS()` | ❌ open |  |
| `Array#transpose` | `transpose()` | ❌ open |  |
| `Array#union` | `union()` | ❌ open |  |
| `Array#values_at` | `valuesAt()` | ❌ open |  |
| `Array#all?` | – | 🟰 native | `every()` |
| `Array#any?` | – | 🟰 native | `some()` |
| `Array#append` | – | 🟰 native | `push()` |
| `Array#at` | – | 🟰 native | `at()` |
| `Array#collect` | – | 🟰 native | `map()` |
| `Array#concat` | – | 🟰 native | `concat()` |
| `Array#detect` | – | 🟰 native | `find()` |
| `Array#fill` | – | 🟰 native | `fill()` |
| `Array#filter` | – | 🟰 native | `filter()` |
| `Array#find` | – | 🟰 native | `find()` |
| `Array#find_index` | – | 🟰 native | `findIndex()` |
| `Array#include?` | – | 🟰 native | `includes()` |
| `Array#index` | – | 🟰 native | `indexOf()` |
| `Array#join` | – | 🟰 native | `join()` |
| `Array#length` | – | 🟰 native | `.length` |
| `Array#map` | – | 🟰 native | `map()` |
| `Array#pop` | – | 🟰 native | `pop()` |
| `Array#prepend` | – | 🟰 native | `unshift()` |
| `Array#push` | – | 🟰 native | `push()` |
| `Array#reverse` | – | 🟰 native | `toReversed()` |
| `Array#reverse!` | – | 🟰 native | `reverse()` |
| `Array#rfind` | – | 🟰 native | `findLast()` |
| `Array#rindex` | – | 🟰 native | `lastIndexOf()` |
| `Array#select` | – | 🟰 native | `filter()` |
| `Array#shift` | – | 🟰 native | `shift()` |
| `Array#size` | – | 🟰 native | `.length` |
| `Array#slice` | – | 🟰 native | `slice()` |
| `Array#sort` | – | 🟰 native | `toSorted()` |
| `Array#sort!` | – | 🟰 native | `sort()` |
| `Array#unshift` | – | 🟰 native | `unshift()` |
| `Array#-` | – | 🚫 not portable | Ruby operator |
| `Array#[]` | – | 🚫 not portable | Ruby operator |
| `Array#[]=` | – | 🚫 not portable | Ruby operator |
| `Array#*` | – | 🚫 not portable | Ruby operator |
| `Array#&` | – | 🚫 not portable | Ruby operator |
| `Array#+` | – | 🚫 not portable | Ruby operator |
| `Array#<<` | – | 🚫 not portable | Ruby operator |
| `Array#<=>` | – | 🚫 not portable | Ruby operator |
| `Array#==` | – | 🚫 not portable | Ruby operator |
| `Array#\|` | – | 🚫 not portable | Ruby operator |
| `Array#deconstruct` | – | 🚫 not portable | Ruby pattern matching protocol |
| `Array#eql?` | – | 🚫 not portable | Ruby object equality protocol |
| `Array#freeze` | – | 🚫 not portable | Ruby object freezing semantics |
| `Array#hash` | – | 🚫 not portable | Ruby object hashing |
| `Array#inspect` | – | 🚫 not portable | Ruby debug representation |
| `Array#pack` | – | 🚫 not portable | Ruby binary pack/unpack DSL |
| `Array#to_ary` | – | 🚫 not portable | Ruby implicit coercion protocol |
