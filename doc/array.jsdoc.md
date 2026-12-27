<a name="Array"></a>

## Array
RubyNice version to add methods directly to the class by monkey patching

* [Array](#Array)
    * [.eachWithIndex(loop_function)](#Array+eachWithIndex) &rarr; <code>Array.&lt;any&gt;</code>
    * [.flatten([level])](#Array+flatten) &rarr; [<code>Array</code>](#Array)
    * [.flattenBang([level])](#Array+flattenBang) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.getFirst()](#Array+getFirst) &rarr; <code>any</code>
    * [.getLast()](#Array+getLast) &rarr; <code>any</code>
    * [.getMax([n_or_cmp], [comparator])](#Array+getMax) &rarr; <code>any</code>
    * [.getMin([n_or_cmp], [comparator])](#Array+getMin) &rarr; <code>any</code>
    * [.maxBy(n_or_fn, [key_function])](#Array+maxBy) &rarr; <code>any</code>
    * [.minBy(n_or_fn, [key_function])](#Array+minBy) &rarr; <code>any</code>
    * [.minmax([comparator])](#Array+minmax) &rarr; <code>Array.&lt;any&gt;</code>
    * [.minmaxBy(key_function)](#Array+minmaxBy) &rarr; <code>Array.&lt;any&gt;</code>
    * [.sortBy(key_function)](#Array+sortBy) &rarr; <code>Array.&lt;any&gt;</code>
    * [.sortByBang(key_function)](#Array+sortByBang) &rarr; <code>Array.&lt;any&gt;</code>
    * [.getSample()](#Array+getSample) &rarr; <code>any</code>
    * [.compact()](#Array+compact) &rarr; <code>Array.&lt;any&gt;</code>
    * [.compactBang()](#Array+compactBang) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.uniq([key_function])](#Array+uniq) &rarr; <code>Array.&lt;any&gt;</code>
    * [.uniqBang([key_function])](#Array+uniqBang) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.sum([init_or_fn], [map_function])](#Array+sum) &rarr; <code>any</code>
    * [.isEmpty()](#Array+isEmpty) &rarr; <code>boolean</code>
    * [.eachSlice(n, [loop_function])](#Array+eachSlice) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.eachCons(n, [loop_function])](#Array+eachCons) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.groupBy(key_function)](#Array+groupBy) &rarr; <code>Object</code>
    * [.partition(predicate_function)](#Array+partition) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.tally([counts_hash])](#Array+tally) &rarr; <code>Object</code>
    * [.zip(...others_and_optional_cb)](#Array+zip) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code> \| <code>null</code>
    * [.take(n)](#Array+take) &rarr; <code>Array.&lt;any&gt;</code>
    * [.drop(n)](#Array+drop) &rarr; <code>Array.&lt;any&gt;</code>
    * [.chunk(key_function)](#Array+chunk) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.reject(predicate_function)](#Array+reject) &rarr; <code>Array.&lt;any&gt;</code>
    * [.shuffle()](#Array+shuffle) &rarr; <code>Array.&lt;any&gt;</code>
    * [.shuffleBang()](#Array+shuffleBang) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rotate([count])](#Array+rotate) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rotateBang([count])](#Array+rotateBang) &rarr; <code>Array.&lt;any&gt;</code>
    * [.filterMap(map_function)](#Array+filterMap) &rarr; <code>Array.&lt;any&gt;</code>
    * [.count([item_or_fn])](#Array+count) &rarr; <code>number</code>
    * [.hasNone([arg_or_fn])](#Array+hasNone) &rarr; <code>boolean</code>
    * [.hasOne([arg_or_fn])](#Array+hasOne) &rarr; <code>boolean</code>
    * [.eachWithObject(obj, loop_function)](#Array+eachWithObject) &rarr; <code>any</code>
    * [.takeWhile(predicate_function)](#Array+takeWhile) &rarr; <code>Array.&lt;any&gt;</code>
    * [.dropWhile(predicate_function)](#Array+dropWhile) &rarr; <code>Array.&lt;any&gt;</code>
    * [.reverseEach(loop_function)](#Array+reverseEach) &rarr; <code>Array.&lt;any&gt;</code>
    * [.dig(...keys)](#Array+dig) &rarr; <code>any</code>
    * [.fetch(index, [default_or_fn], [fallback_fn])](#Array+fetch) &rarr; <code>any</code>
    * [.valuesAt(...indices)](#Array+valuesAt) &rarr; <code>Array.&lt;any&gt;</code>
    * [.fetchValues(...indices_and_optional_fn)](#Array+fetchValues) &rarr; <code>Array.&lt;any&gt;</code>
    * [.deleteAt(index)](#Array+deleteAt) &rarr; <code>any</code>
    * [.delete(obj, [fallback_fn])](#Array+delete) &rarr; <code>any</code>
    * [.deleteIf(predicate_function)](#Array+deleteIf) &rarr; <code>Array.&lt;any&gt;</code>
    * [.keepIf(predicate_function)](#Array+keepIf) &rarr; <code>Array.&lt;any&gt;</code>
    * [.transpose()](#Array+transpose) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.union(...other_arrays)](#Array+union) &rarr; <code>Array.&lt;any&gt;</code>
    * [.intersection(...other_arrays)](#Array+intersection) &rarr; <code>Array.&lt;any&gt;</code>
    * [.difference(...other_arrays)](#Array+difference) &rarr; <code>Array.&lt;any&gt;</code>
    * [.isIntersecting(other_array)](#Array+isIntersecting) &rarr; <code>boolean</code>
    * [.combination(n, [loop_function])](#Array+combination) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.repeatedCombination(n, [loop_function])](#Array+repeatedCombination) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.permutation([n_or_fn], [loop_function])](#Array+permutation) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.repeatedPermutation(n, [loop_function])](#Array+repeatedPermutation) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.product(...others_and_optional_cb)](#Array+product) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.bsearch(predicate_function)](#Array+bsearch) &rarr; <code>any</code>
    * [.bsearchIndex(predicate_function)](#Array+bsearchIndex) &rarr; <code>number</code> \| <code>null</code>
    * [.mapBang(map_function)](#Array+mapBang) &rarr; <code>Array.&lt;any&gt;</code>
    * [.collectBang(map_function)](#Array+collectBang) &rarr; <code>Array.&lt;any&gt;</code>
    * [.filterBang(predicate_function)](#Array+filterBang) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.selectBang(predicate_function)](#Array+selectBang) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.rejectBang(predicate_function)](#Array+rejectBang) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.sliceBang(start, [length])](#Array+sliceBang) &rarr; <code>any</code>
    * [.assoc(obj)](#Array+assoc) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.rassoc(obj)](#Array+rassoc) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.clear()](#Array+clear) &rarr; <code>Array.&lt;any&gt;</code>
    * [.insert(index, ...objs)](#Array+insert) &rarr; <code>Array.&lt;any&gt;</code>
    * [.replace(other_array)](#Array+replace) &rarr; <code>Array.&lt;any&gt;</code>
    * [.cycle(n_or_fn, [loop_function])](#Array+cycle) &rarr; <code>null</code>
    * [.eachIndex(loop_function)](#Array+eachIndex) &rarr; <code>Array.&lt;any&gt;</code>
    * [.grep(pattern, [map_function])](#Array+grep) &rarr; <code>Array.&lt;any&gt;</code>
    * [.grepV(pattern, [map_function])](#Array+grepV) &rarr; <code>Array.&lt;any&gt;</code>
    * [.chunkWhile(predicate_function)](#Array+chunkWhile) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.sliceBefore(pattern_or_fn)](#Array+sliceBefore) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.sliceAfter(pattern_or_fn)](#Array+sliceAfter) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.sliceWhen(predicate_function)](#Array+sliceWhen) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
    * [.chain(...other_arrays)](#Array+chain) &rarr; <code>Array.&lt;any&gt;</code>
    * [.eachEntry(loop_function)](#Array+eachEntry) &rarr; <code>Array.&lt;any&gt;</code>
    * [.toA()](#Array+toA) &rarr; <code>Array.&lt;any&gt;</code>
    * [.toH([map_function])](#Array+toH) &rarr; <code>Object</code>
    * [.toS()](#Array+toS) &rarr; <code>string</code>
    * [.rb_reverse()](#Array+rb_reverse) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_reverse__b()](#Array+rb_reverse__b) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_sort([comparator])](#Array+rb_sort) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_sort__b([comparator])](#Array+rb_sort__b) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_each(loop_function)](#Array+rb_each) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_map(map_function)](#Array+rb_map) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_collect(map_function)](#Array+rb_collect) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_filter(predicate_function)](#Array+rb_filter) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_select(predicate_function)](#Array+rb_select) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_find_all(predicate_function)](#Array+rb_find_all) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_find(ifnone_or_predicate, [predicate_function])](#Array+rb_find) &rarr; <code>any</code>
    * [.rb_detect(ifnone_or_predicate, [predicate_function])](#Array+rb_detect) &rarr; <code>any</code>
    * [.rb_find_index(val_or_fn)](#Array+rb_find_index) &rarr; <code>number</code> \| <code>null</code>
    * [.rb_index(val_or_fn)](#Array+rb_index) &rarr; <code>number</code> \| <code>null</code>
    * [.rb_rindex(val_or_fn)](#Array+rb_rindex) &rarr; <code>number</code> \| <code>null</code>
    * [.rb_rfind(ifnone_or_predicate, [predicate_function])](#Array+rb_rfind) &rarr; <code>any</code>
    * [.rb_include__q(obj)](#Array+rb_include__q) &rarr; <code>boolean</code>
    * [.rb_member__q(obj)](#Array+rb_member__q) &rarr; <code>boolean</code>
    * [.rb_all__q([arg_or_fn])](#Array+rb_all__q) &rarr; <code>boolean</code>
    * [.rb_any__q([arg_or_fn])](#Array+rb_any__q) &rarr; <code>boolean</code>
    * [.rb_slice(start, [length])](#Array+rb_slice) &rarr; <code>any</code>
    * [.rb_flat_map(map_function)](#Array+rb_flat_map) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_collect_concat(map_function)](#Array+rb_collect_concat) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_reduce(initial_or_fn, [fn_or_op])](#Array+rb_reduce) &rarr; <code>any</code>
    * [.rb_inject(initial_or_fn, [fn_or_op])](#Array+rb_inject) &rarr; <code>any</code>
    * [.rb_entries()](#Array+rb_entries) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_length()](#Array+rb_length) &rarr; <code>number</code>
    * [.rb_size()](#Array+rb_size) &rarr; <code>number</code>
    * [.rb_join([separator])](#Array+rb_join) &rarr; <code>string</code>
    * [.rb_concat(...other_arrays)](#Array+rb_concat) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_push(...objs)](#Array+rb_push) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_append(...objs)](#Array+rb_append) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_pop([n])](#Array+rb_pop) &rarr; <code>any</code>
    * [.rb_shift([n])](#Array+rb_shift) &rarr; <code>any</code>
    * [.rb_unshift(...objs)](#Array+rb_unshift) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_prepend(...objs)](#Array+rb_prepend) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_fill(arg1, [arg2], [arg3])](#Array+rb_fill) &rarr; <code>Array.&lt;any&gt;</code>
    * [.rb_at(index)](#Array+rb_at) &rarr; <code>any</code>

<a name="Array+eachWithIndex"></a>

### array.eachWithIndex(loop_function) &rarr; <code>Array.&lt;any&gt;</code>
Iterates over all elements of the array

Breaks if returning false

**Ruby alias:** `rb_each_with_index()`

**Returns**: <code>Array.&lt;any&gt;</code> - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_with_index  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachArrayLoopCallback</code>](#eachArrayLoopCallback) | 


**Example**
```js
['one','two','three'].eachWithIndex((elem, index) => {
         if(condition) return false;
         console.log(elem);
     })
```
<a name="Array+flatten"></a>

### array.flatten([level]) &rarr; [<code>Array</code>](#Array)
Returns a new array that is a one dimensional flattening of itself.
Accepts an optional recursion depth `level`.

Different to Javascript flat(), which only flattens one dimension by default.

**Ruby alias:** `rb_flatten()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-flatten  

| Param | Type |
| --- | --- |
| [level] | <code>number</code> | 


**Example**
```js
[[1, 2], [3, [4, 5]]].flatten() // => [1, 2, 3, 4, 5]
[[1, 2], [3, [4, 5]]].flatten(1) // => [1, 2, 3, [4, 5]]
```
<a name="Array+flattenBang"></a>

### array.flattenBang([level]) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Flattens `this` in place (up to optional `level` dimensions).
Returns the array itself if any nested arrays were flattened, or null otherwise.

**Ruby alias:** `rb_flatten__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-flatten-21  

| Param | Type |
| --- | --- |
| [level] | <code>number</code> | 


**Example**
```js
[1, [2, [3]]].flattenBang() // => [1, 2, 3]
     [1, 2, 3].flattenBang() // => null
```
<a name="Array+getFirst"></a>

### array.getFirst() &rarr; <code>any</code>
Returns the first element of the array

**Ruby alias:** `rb_first()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-first  

**Example**
```js
['one','two','three'].getFirst() // => 'one'
```
<a name="Array+getLast"></a>

### array.getLast() &rarr; <code>any</code>
Returns the last element of the array

**Ruby alias:** `rb_last()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-last  

**Example**
```js
['one','two','three'].getLast() // => 'three'
```
<a name="Array+getMax"></a>

### array.getMax([n_or_cmp], [comparator]) &rarr; <code>any</code>
Returns the max element of the array, or the top `n` elements in descending order.
Accepts an optional count `n` and/or comparator callback `(a, b) => number`.

**Ruby alias:** `rb_max()`

**Returns**: <code>any</code> - max element, array of top `n` elements, `null` if empty (without `n`), or `[]` (with `n`)  
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-max
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-max


| Param | Type | Description |
| --- | --- | --- |
| [n_or_cmp] | <code>number</code> \| <code>null</code> \| <code>function</code> | optional element count or comparator |
| [comparator] | <code>function</code> | optional comparator returning negative, zero, or positive |


**Example**
```js
[3,7,2].getMax() // => 7
     [3,7,2].getMax(2) // => [7, 3]
     ['a', 'ccc', 'bb'].getMax((a, b) => a.length - b.length) // => 'ccc'
```
<a name="Array+getMin"></a>

### array.getMin([n_or_cmp], [comparator]) &rarr; <code>any</code>
Returns the min element of the array, or the bottom `n` elements in ascending order.
Accepts an optional count `n` and/or comparator callback `(a, b) => number`.

**Ruby alias:** `rb_min()`

**Returns**: <code>any</code> - min element, array of bottom `n` elements, `null` if empty (without `n`), or `[]` (with `n`)  
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-min
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-min


| Param | Type | Description |
| --- | --- | --- |
| [n_or_cmp] | <code>number</code> \| <code>null</code> \| <code>function</code> | optional element count or comparator |
| [comparator] | <code>function</code> | optional comparator returning negative, zero, or positive |


**Example**
```js
[3,7,2,9].getMin() // => 2
     [3,7,2,9].getMin(2) // => [2, 3]
     ['a', 'ccc', 'bb'].getMin((a, b) => a.length - b.length) // => 'a'
```
<a name="Array+maxBy"></a>

### array.maxBy(n_or_fn, [key_function]) &rarr; <code>any</code>
Returns the element (or top `n` elements) that gives the maximum value from the given callback.

**Ruby alias:** `rb_max_by()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-max_by  

| Param | Type |
| --- | --- |
| n_or_fn | <code>number</code> \| <code>function</code> | 
| [key_function] | <code>function</code> | 


**Example**
```js
['albatross', 'dog', 'horse'].maxBy((s) => s.length) // => 'albatross'
     ['albatross', 'dog', 'horse'].maxBy(2, (s) => s.length) // => ['albatross', 'horse']
```
<a name="Array+minBy"></a>

### array.minBy(n_or_fn, [key_function]) &rarr; <code>any</code>
Returns the element (or top `n` elements) that gives the minimum value from the given callback.

**Ruby alias:** `rb_min_by()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-min_by  

| Param | Type |
| --- | --- |
| n_or_fn | <code>number</code> \| <code>function</code> | 
| [key_function] | <code>function</code> | 


**Example**
```js
['albatross', 'dog', 'horse'].minBy((s) => s.length) // => 'dog'
     ['albatross', 'dog', 'horse'].minBy(2, (s) => s.length) // => ['dog', 'horse']
```
<a name="Array+minmax"></a>

### array.minmax([comparator]) &rarr; <code>Array.&lt;any&gt;</code>
Returns a two-element array containing the minimum and maximum values in the array.
Throws `ArgumentError` on incomparable mixed types when no comparator is passed.

**Ruby alias:** `rb_minmax()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-minmax
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-minmax


| Param | Type |
| --- | --- |
| [comparator] | <code>function</code> | 


**Example**
```js
[3, 1, 2].minmax() // => [1, 3]
     [].minmax() // => [null, null]
```
<a name="Array+minmaxBy"></a>

### array.minmaxBy(key_function) &rarr; <code>Array.&lt;any&gt;</code>
Returns a two-element array containing the elements corresponding to the minimum and maximum
values returned by `key_function`.

**Ruby alias:** `rb_minmax_by()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-minmax_by  

| Param | Type |
| --- | --- |
| key_function | <code>function</code> | 


**Example**
```js
['albatross', 'dog', 'horse'].minmaxBy((s) => s.length) // => ['dog', 'albatross']
     [].minmaxBy((s) => s) // => [null, null]
```
<a name="Array+sortBy"></a>

### array.sortBy(key_function) &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array sorted by the values returned by `key_function`.

**Ruby alias:** `rb_sort_by()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-sort_by  

| Param | Type |
| --- | --- |
| key_function | <code>function</code> | 


**Example**
```js
['apple', 'pear', 'fig'].sortBy((s) => s.length) // => ['fig', 'pear', 'apple']
```
<a name="Array+sortByBang"></a>

### array.sortByBang(key_function) &rarr; <code>Array.&lt;any&gt;</code>
Sorts `this` in place using the values returned by `key_function`, returning `this`.

**Ruby alias:** `rb_sort_by__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-sort_by-21  

| Param | Type |
| --- | --- |
| key_function | <code>function</code> | 


**Example**
```js
['apple', 'pear', 'fig'].sortByBang((s) => s.length) // => ['fig', 'pear', 'apple']
```
<a name="Array+getSample"></a>

### array.getSample() &rarr; <code>any</code>
Returns a random element of the array

**Ruby alias:** `rb_sample()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-sample  

**Example**
```js
['one','two','three'].getSample() // => 'two'
```
<a name="Array+compact"></a>

### array.compact() &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array with all null and undefined elements removed.

**Difference to Ruby:** Removes both `null` and `undefined` (JavaScript has both nullish values).

**Ruby alias:** `rb_compact()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-compact
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-compact


**Example**
```js
['a', null, 'b', undefined, 'c'].compact() // => ['a', 'b', 'c']
```
<a name="Array+compactBang"></a>

### array.compactBang() &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Removes all null and undefined elements from the array in place.
Returns the array itself if any changes were made, or null otherwise.

**Difference to Ruby:** Removes both `null` and `undefined` (JavaScript has both nullish values).

**Ruby alias:** `rb_compact__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-compact-21  

**Example**
```js
['a', null, 'b'].compactBang() // => ['a', 'b']
     ['a', 'b'].compactBang() // => null
```
<a name="Array+uniq"></a>

### array.uniq([key_function]) &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array by removing duplicate values.
If a key_function is given, uses its return values for comparison.

**Difference to Ruby:** Without a callback, uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?` for object or array elements.

**Ruby alias:** `rb_uniq()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-uniq
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-uniq


| Param | Type |
| --- | --- |
| [key_function] | <code>function</code> | 


**Example**
```js
[1, 2, 1, 3, 2].uniq() // => [1, 2, 3]
     ['a', 'aa', 'b'].uniq((s) => s.length) // => ['a', 'aa']
```
<a name="Array+uniqBang"></a>

### array.uniqBang([key_function]) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Removes duplicate elements from the array in place.
Returns the array itself if any changes were made, or null otherwise.

**Difference to Ruby:** Without a callback, uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?` for object or array elements.

**Ruby alias:** `rb_uniq__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-uniq-21  

| Param | Type |
| --- | --- |
| [key_function] | <code>function</code> | 


**Example**
```js
[1, 2, 1].uniqBang() // => [1, 2]
     [1, 2].uniqBang() // => null
```
<a name="Array+sum"></a>

### array.sum([init_or_fn], [map_function]) &rarr; <code>any</code>
Returns the sum of elements.
Accepts an optional initial value and/or mapping callback.

**Ruby alias:** `rb_sum()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-sum
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-sum


| Param | Type | Default |
| --- | --- | --- |
| [init_or_fn] | <code>any</code> \| <code>function</code> | <code>0</code> | 
| [map_function] | <code>function</code> |  | 


**Example**
```js
[1, 2, 3].sum() // => 6
     [1, 2, 3].sum(10, (x) => x * 2) // => 22
     ['a', 'b'].sum('') // => 'ab'
```
<a name="Array+isEmpty"></a>

### array.isEmpty() &rarr; <code>boolean</code>
Returns true if the array contains no elements.

**Ruby alias:** `rb_empty__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-empty-3F  

**Example**
```js
[].isEmpty() // => true
     [1].isEmpty() // => false
```
<a name="Array+eachSlice"></a>

### array.eachSlice(n, [loop_function]) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Iterates the given callback for each slice of n elements.
Breaks if the callback returns false.

**Difference to Ruby:** Returns an array of slices when `loop_function` is omitted instead of an Enumerator.

**Ruby alias:** `rb_each_slice()`

**Returns**: <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code> - returns itself if callback given, or array of slices  
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_slice  

| Param | Type |
| --- | --- |
| n | <code>number</code> | 
| [loop_function] | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4, 5].eachSlice(2) // => [[1, 2], [3, 4], [5]]
     [1, 2, 3, 4].eachSlice(2, (slice) => { console.log(slice); }) // => [1, 2, 3, 4]
```
<a name="Array+eachCons"></a>

### array.eachCons(n, [loop_function]) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Iterates the given callback for each array of consecutive n elements.
Breaks if the callback returns false.

**Difference to Ruby:** Returns an array of consecutive slices when `loop_function` is omitted instead of an Enumerator.

**Ruby alias:** `rb_each_cons()`

**Returns**: <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code> - returns itself if callback given, or array of windows  
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_cons  

| Param | Type |
| --- | --- |
| n | <code>number</code> | 
| [loop_function] | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].eachCons(2) // => [[1, 2], [2, 3], [3, 4]]
     [1, 2, 3].eachCons(2, (win) => { console.log(win); }) // => [1, 2, 3]
```
<a name="Array+groupBy"></a>

### array.groupBy(key_function) &rarr; <code>Object</code>
Groups the collection by result of the callback.
Returns a plain object where keys are the evaluated results and values are arrays of elements.

**Difference to Ruby:** JavaScript object keys are coerced to strings (e.g., `true` becomes `'true'`).

**Ruby alias:** `rb_group_by()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-group_by  

| Param | Type |
| --- | --- |
| key_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].groupBy((n) => n % 2 === 0) // => { false: [1, 3], true: [2, 4] }
```
<a name="Array+partition"></a>

### array.partition(predicate_function) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Returns two arrays, the first containing the elements for which the predicate evaluates to truthy,
and the second containing the rest.

**Ruby alias:** `rb_partition()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-partition  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].partition((n) => n % 2 === 0) // => [[2, 4], [1, 3]]
```
<a name="Array+tally"></a>

### array.tally([counts_hash]) &rarr; <code>Object</code>
Tallies the collection, counting occurrences of each element in a plain object.
Optionally increments counts in the given counts_hash object.

**Difference to Ruby:** JavaScript object keys are coerced to strings (e.g., `1` becomes `'1'`).

**Ruby alias:** `rb_tally()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-tally  

| Param | Type |
| --- | --- |
| [counts_hash] | <code>Object</code> | 


**Example**
```js
['a', 'b', 'a'].tally() // => { a: 2, b: 1 }
     ['a'].tally({ a: 2, c: 1 }) // => { a: 3, c: 1 }
```
<a name="Array+zip"></a>

### array.zip(...others_and_optional_cb) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code> \| <code>null</code>
Converts any arguments to arrays, then merges elements of self with corresponding elements from each argument.
If a trailing callback is given, invokes it for each row (breaking on false) and returns null.

**Difference to Ruby:** Other arguments must be `Array` instances rather than arbitrary enumerables.

**Ruby alias:** `rb_zip()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-zip
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-zip


| Param | Type |
| --- | --- |
| ...others_and_optional_cb | <code>Array.&lt;any&gt;</code> \| <code>function</code> | 


**Example**
```js
[1, 2, 3].zip([4, 5], [6]) // => [[1, 4, 6], [2, 5, null], [3, null, null]]
     [1, 2].zip([3, 4], (row) => { console.log(row); }) // => null
```
<a name="Array+take"></a>

### array.take(n) &rarr; <code>Array.&lt;any&gt;</code>
Returns the first n elements from the array.

**Ruby alias:** `rb_take()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-take
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-take


| Param | Type |
| --- | --- |
| n | <code>number</code> | 


**Example**
```js
[1, 2, 3, 4].take(2) // => [1, 2]
```
<a name="Array+drop"></a>

### array.drop(n) &rarr; <code>Array.&lt;any&gt;</code>
Drops first n elements from the array and returns the rest of the elements in an array.

**Ruby alias:** `rb_drop()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-drop
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-drop


| Param | Type |
| --- | --- |
| n | <code>number</code> | 


**Example**
```js
[1, 2, 3, 4].drop(2) // => [3, 4]
```
<a name="Array+chunk"></a>

### array.chunk(key_function) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Chunks elements together based on the return value of key_function.
Consecutive elements returning the same key (compared with Object.is) are grouped into [key, [elements...]].
Elements returning null/undefined are dropped and split the current chunk.
Elements returning Symbol.for('_alone') or '_alone' are placed in their own single-element chunk.

**Difference to Ruby:** Returns an array of `[key, elements]` pairs instead of an Enumerator, and treats `'_alone'` as well as `Symbol.for('_alone')` as the single-element separator.

**Ruby alias:** `rb_chunk()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-chunk  

| Param | Type |
| --- | --- |
| key_function | <code>function</code> | 


**Example**
```js
[3, 1, 4, 1, 5].chunk((n) => n % 2 === 0) // => [[false, [3, 1]], [true, [4]], [false, [1, 5]]]
```
<a name="Array+reject"></a>

### array.reject(predicate_function) &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array containing the items in self for which the given predicate returns falsy.

**Ruby alias:** `rb_reject()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-reject
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-reject


| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].reject((n) => n % 2 === 0) // => [1, 3]
```
<a name="Array+shuffle"></a>

### array.shuffle() &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array with elements of self shuffled.

**Ruby alias:** `rb_shuffle()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-shuffle  

**Example**
```js
[1, 2, 3].shuffle() // => [2, 3, 1]
```
<a name="Array+shuffleBang"></a>

### array.shuffleBang() &rarr; <code>Array.&lt;any&gt;</code>
Shuffles the elements of `this` in place using Fisher-Yates and returns `this`.

**Ruby alias:** `rb_shuffle__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-shuffle-21  

**Example**
```js
[1, 2, 3].shuffleBang() // => [3, 1, 2]
```
<a name="Array+rotate"></a>

### array.rotate([count]) &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array by rotating self so that the element at count is the first element.

**Ruby alias:** `rb_rotate()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-rotate  

| Param | Type | Default |
| --- | --- | --- |
| [count] | <code>number</code> | <code>1</code> | 


**Example**
```js
[1, 2, 3, 4].rotate() // => [2, 3, 4, 1]
     [1, 2, 3, 4].rotate(-1) // => [4, 1, 2, 3]
```
<a name="Array+rotateBang"></a>

### array.rotateBang([count]) &rarr; <code>Array.&lt;any&gt;</code>
Rotates `this` in place so that the element at `count` becomes first, and returns `this`.

**Ruby alias:** `rb_rotate__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-rotate-21  

| Param | Type | Default |
| --- | --- | --- |
| [count] | <code>number</code> | <code>1</code> | 


**Example**
```js
[1, 2, 3, 4].rotateBang(2) // => [3, 4, 1, 2]
```
<a name="Array+filterMap"></a>

### array.filterMap(map_function) &rarr; <code>Array.&lt;any&gt;</code>
Maps elements through `map_function` and returns a new array keeping every result
that is neither `false`, `null`, nor `undefined`.

**Ruby alias:** `rb_filter_map()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-filter_map  

| Param | Type |
| --- | --- |
| map_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].filterMap((n) => n % 2 === 0 ? n * 10 : null) // => [20, 40]
```
<a name="Array+count"></a>

### array.count([item_or_fn]) &rarr; <code>number</code>
Returns the number of elements in the array, the number equal to `item_or_fn`,
or the number for which `item_or_fn` returns truthy.

**Ruby alias:** `rb_count()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-count
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-count


| Param | Type |
| --- | --- |
| [item_or_fn] | <code>any</code> \| <code>function</code> | 


**Example**
```js
[1, 2, 4, 2].count() // => 4
     [1, 2, 4, 2].count(2) // => 2
     [1, 2, 4, 2].count((n) => n % 2 === 0) // => 3
```
<a name="Array+hasNone"></a>

### array.hasNone([arg_or_fn]) &rarr; <code>boolean</code>
Returns true if none of the elements match the predicate/pattern (or if none are Ruby-truthy when omitted).

**Ruby alias:** `rb_none__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-none-3F
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-none-3F


| Param | Type |
| --- | --- |
| [arg_or_fn] | <code>any</code> \| <code>function</code> | 


**Example**
```js
[null, false].hasNone() // => true
     [1, 2, 3].hasNone((n) => n > 5) // => true
```
<a name="Array+hasOne"></a>

### array.hasOne([arg_or_fn]) &rarr; <code>boolean</code>
Returns true if exactly one element matches the predicate/pattern (or is Ruby-truthy when omitted).

**Ruby alias:** `rb_one__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-one-3F
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-one-3F


| Param | Type |
| --- | --- |
| [arg_or_fn] | <code>any</code> \| <code>function</code> | 


**Example**
```js
[null, true, false].hasOne() // => true
     [1, 2, 3].hasOne((n) => n > 2) // => true
```
<a name="Array+eachWithObject"></a>

### array.eachWithObject(obj, loop_function) &rarr; <code>any</code>
Iterates the given callback for each element and an arbitrary object `obj`,
returning `obj`. Breaks early if the callback returns `false`.

**Ruby alias:** `rb_each_with_object()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_with_object  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 
| loop_function | <code>function</code> | 


**Example**
```js
[1, 2, 3].eachWithObject({}, (n, acc) => { acc[n] = n * 2; }) // => { '1': 2, '2': 4, '3': 6 }
```
<a name="Array+takeWhile"></a>

### array.takeWhile(predicate_function) &rarr; <code>Array.&lt;any&gt;</code>
Passes elements to `predicate_function` until it returns falsy, and returns an array
of all prior elements.

**Ruby alias:** `rb_take_while()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-take_while
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-take_while


| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4, 0].takeWhile((n) => n < 3) // => [1, 2]
```
<a name="Array+dropWhile"></a>

### array.dropWhile(predicate_function) &rarr; <code>Array.&lt;any&gt;</code>
Drops elements up to, but not including, the first element for which `predicate_function`
returns falsy, and returns an array of the remaining elements.

**Ruby alias:** `rb_drop_while()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-drop_while
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-drop_while


| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4, 0].dropWhile((n) => n < 3) // => [3, 4, 0]
```
<a name="Array+reverseEach"></a>

### array.reverseEach(loop_function) &rarr; <code>Array.&lt;any&gt;</code>
Traverses the array in reverse order, passing each element to `loop_function`.
Breaks early if `loop_function` returns `false`. Returns `this`.

**Ruby alias:** `rb_reverse_each()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-reverse_each
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-reverse_each


| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
[1, 2, 3].reverseEach((n) => console.log(n)) // => [1, 2, 3]
```
<a name="Array+dig"></a>

### array.dig(...keys) &rarr; <code>any</code>
Extracts the nested value specified by the sequence of integer indices / object keys.
Returns `null` if any intermediate index is out of bounds or key is missing.

**Ruby alias:** `rb_dig()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-dig  

| Param | Type |
| --- | --- |
| ...keys | <code>number</code> \| <code>string</code> | 


**Example**
```js
[1, [2, { a: 3 }]].dig(1, 1, 'a') // => 3
     [1, 2].dig(5) // => null
```
<a name="Array+fetch"></a>

### array.fetch(index, [default_or_fn], [fallback_fn]) &rarr; <code>any</code>
Tries to return the element at position `index`, throwing `IndexError` if out of bounds
unless a default value or fallback function is given. Supports negative indices.

**Ruby alias:** `rb_fetch()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-fetch  

| Param | Type |
| --- | --- |
| index | <code>number</code> | 
| [default_or_fn] | <code>any</code> | 
| [fallback_fn] | <code>function</code> | 


**Example**
```js
[10, 20, 30].fetch(-1) // => 30
     [10, 20, 30].fetch(5, 'default') // => 'default'
```
<a name="Array+valuesAt"></a>

### array.valuesAt(...indices) &rarr; <code>Array.&lt;any&gt;</code>
Returns an array containing the elements corresponding to the given `indices`.
Supports negative indices and returns `null` for out-of-range indices.

**Ruby alias:** `rb_values_at()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-values_at  

| Param | Type |
| --- | --- |
| ...indices | <code>number</code> | 


**Example**
```js
['a', 'b', 'c'].valuesAt(0, -1, 5) // => ['a', 'c', null]
```
<a name="Array+fetchValues"></a>

### array.fetchValues(...indices_and_optional_fn) &rarr; <code>Array.&lt;any&gt;</code>
Returns an array containing the elements corresponding to the given `indices`.
Throws `IndexError` if any index is out of bounds unless a trailing fallback function is provided.

**Ruby alias:** `rb_fetch_values()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-fetch_values  

| Param | Type |
| --- | --- |
| ...indices_and_optional_fn | <code>number</code> \| <code>function</code> | 


**Example**
```js
['a', 'b', 'c'].fetchValues(0, -1) // => ['a', 'c']
     ['a', 'b'].fetchValues(0, 5, (i) => `miss:${i}`) // => ['a', 'miss:5']
```
<a name="Array+deleteAt"></a>

### array.deleteAt(index) &rarr; <code>any</code>
Deletes the element at the specified `index` in place, returning that element
or `null` if the index is out of range. Supports negative indices.

**Ruby alias:** `rb_delete_at()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-delete_at  

| Param | Type |
| --- | --- |
| index | <code>number</code> | 


**Example**
```js
['a', 'b', 'c'].deleteAt(1) // => 'b'
```
<a name="Array+delete"></a>

### array.delete(obj, [fallback_fn]) &rarr; <code>any</code>
Deletes all elements equal to `obj` in place.
Returns the deleted value, or `null` (or `fallback_fn()` result) if not found.

**Difference to Ruby:** Uses JavaScript `SameValueZero` identity rather than `==` for object/array elements.

**Ruby alias:** `rb_delete()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-delete  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 
| [fallback_fn] | <code>function</code> | 


**Example**
```js
[1, 2, 3, 2].delete(2) // => 2
     [1, 2].delete(9, () => 'none') // => 'none'
```
<a name="Array+deleteIf"></a>

### array.deleteIf(predicate_function) &rarr; <code>Array.&lt;any&gt;</code>
Deletes every element of `this` for which `predicate_function` evaluates to truthy,
modifying the array in place and always returning `this`.

**Ruby alias:** `rb_delete_if()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-delete_if  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].deleteIf((n) => n % 2 === 0) // => [1, 3]
```
<a name="Array+keepIf"></a>

### array.keepIf(predicate_function) &rarr; <code>Array.&lt;any&gt;</code>
Deletes every element of `this` for which `predicate_function` evaluates to falsy,
modifying the array in place and always returning `this`.

**Ruby alias:** `rb_keep_if()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-keep_if  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].keepIf((n) => n % 2 === 0) // => [2, 4]
```
<a name="Array+transpose"></a>

### array.transpose() &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Assumes that `this` is an array of arrays and transposes the rows and columns.

**Ruby alias:** `rb_transpose()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-transpose  

**Example**
```js
[[1, 2], [3, 4], [5, 6]].transpose() // => [[1, 3, 5], [2, 4, 6]]
```
<a name="Array+union"></a>

### array.union(...other_arrays) &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array by joining `this` with `other_arrays`, preserving order from left to right
and removing duplicates.

**Difference to Ruby:** Uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?`.

**Ruby alias:** `rb_union()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-union  

| Param | Type |
| --- | --- |
| ...other_arrays | <code>Array.&lt;any&gt;</code> | 


**Example**
```js
[1, 2, 2].union([2, 3], [4, 1]) // => [1, 2, 3, 4]
```
<a name="Array+intersection"></a>

### array.intersection(...other_arrays) &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array containing unique elements common to `this` and all given `other_arrays`,
preserving order from `this`.

**Difference to Ruby:** Uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?`.

**Ruby alias:** `rb_intersection()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-intersection  

| Param | Type |
| --- | --- |
| ...other_arrays | <code>Array.&lt;any&gt;</code> | 


**Example**
```js
[1, 2, 2, 3].intersection([2, 3, 4], [2, 5]) // => [2]
```
<a name="Array+difference"></a>

### array.difference(...other_arrays) &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array that is a copy of `this`, removing any items that also appear in `other_arrays`.
Order and duplicates from `this` are preserved.

**Difference to Ruby:** Uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?`.

**Ruby alias:** `rb_difference()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-difference  

| Param | Type |
| --- | --- |
| ...other_arrays | <code>Array.&lt;any&gt;</code> | 


**Example**
```js
[1, 1, 2, 3, 4].difference([2, 4], [3]) // => [1, 1]
```
<a name="Array+isIntersecting"></a>

### array.isIntersecting(other_array) &rarr; <code>boolean</code>
Returns true if `this` and `other_array` have at least one element in common.

**Difference to Ruby:** Uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?`.

**Ruby alias:** `rb_intersect__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-intersect-3F  

| Param | Type |
| --- | --- |
| other_array | <code>Array.&lt;any&gt;</code> | 


**Example**
```js
[1, 2, 3].isIntersecting([3, 4]) // => true
     [1, 2].isIntersecting([3, 4]) // => false
```
<a name="Array+combination"></a>

### array.combination(n, [loop_function]) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Yields or returns all combinations of length `n` of elements from `this`.
If `loop_function` is provided, invokes it for each combination (breaking on `false`) and returns `this`.

**Difference to Ruby:** Returns an array of arrays when `loop_function` is omitted instead of an Enumerator.

**Ruby alias:** `rb_combination()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-combination  

| Param | Type |
| --- | --- |
| n | <code>number</code> | 
| [loop_function] | <code>function</code> | 


**Example**
```js
[1, 2, 3].combination(2) // => [[1, 2], [1, 3], [2, 3]]
```
<a name="Array+repeatedCombination"></a>

### array.repeatedCombination(n, [loop_function]) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Yields or returns all repeated combinations of length `n` of elements from `this`.
If `loop_function` is provided, invokes it for each combination (breaking on `false`) and returns `this`.

**Difference to Ruby:** Returns an array of arrays when `loop_function` is omitted instead of an Enumerator.

**Ruby alias:** `rb_repeated_combination()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-repeated_combination  

| Param | Type |
| --- | --- |
| n | <code>number</code> | 
| [loop_function] | <code>function</code> | 


**Example**
```js
[1, 2].repeatedCombination(2) // => [[1, 1], [1, 2], [2, 2]]
```
<a name="Array+permutation"></a>

### array.permutation([n_or_fn], [loop_function]) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Yields or returns all permutations of length `n` (defaults to `this.length`) of elements from `this`.
If `loop_function` is provided, invokes it for each permutation (breaking on `false`) and returns `this`.

**Difference to Ruby:** Returns an array of arrays when `loop_function` is omitted instead of an Enumerator.

**Ruby alias:** `rb_permutation()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-permutation  

| Param | Type |
| --- | --- |
| [n_or_fn] | <code>number</code> \| <code>function</code> | 
| [loop_function] | <code>function</code> | 


**Example**
```js
[1, 2, 3].permutation(2) // => [[1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 2]]
```
<a name="Array+repeatedPermutation"></a>

### array.repeatedPermutation(n, [loop_function]) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Yields or returns all repeated permutations of length `n` of elements from `this`.
If `loop_function` is provided, invokes it for each permutation (breaking on `false`) and returns `this`.

**Difference to Ruby:** Returns an array of arrays when `loop_function` is omitted instead of an Enumerator.

**Ruby alias:** `rb_repeated_permutation()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-repeated_permutation  

| Param | Type |
| --- | --- |
| n | <code>number</code> | 
| [loop_function] | <code>function</code> | 


**Example**
```js
[1, 2].repeatedPermutation(2) // => [[1, 1], [1, 2], [2, 1], [2, 2]]
```
<a name="Array+product"></a>

### array.product(...others_and_optional_cb) &rarr; <code>Array.&lt;any&gt;</code> \| <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Returns an array of all combinations of elements from all arrays.
If a trailing callback is given, invokes it for each tuple (breaking on `false`) and returns `this`.

**Ruby alias:** `rb_product()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-product  

| Param | Type |
| --- | --- |
| ...others_and_optional_cb | <code>Array.&lt;any&gt;</code> \| <code>function</code> | 


**Example**
```js
[1, 2].product([3, 4], [5]) // => [[1, 3, 5], [1, 4, 5], [2, 3, 5], [2, 4, 5]]
```
<a name="Array+bsearch"></a>

### array.bsearch(predicate_function) &rarr; <code>any</code>
Performs binary search on a sorted array in either find-minimum mode (boolean callback)
or find-any mode (numeric `<0 / 0 / >0` callback). Returns the found element or `null`.

**Ruby alias:** `rb_bsearch()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-bsearch  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[0, 4, 7, 10, 12].bsearch((x) => x >= 4) // => 4
     [0, 4, 7, 10, 12].bsearch((x) => 7 - x) // => 7
```
<a name="Array+bsearchIndex"></a>

### array.bsearchIndex(predicate_function) &rarr; <code>number</code> \| <code>null</code>
Performs binary search on a sorted array in either find-minimum mode (boolean callback)
or find-any mode (numeric `<0 / 0 / >0` callback). Returns the matching index or `null`.

**Ruby alias:** `rb_bsearch_index()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-bsearch_index  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[0, 4, 7, 10, 12].bsearchIndex((x) => x >= 4) // => 1
     [0, 4, 7, 10, 12].bsearchIndex((x) => 7 - x) // => 2
```
<a name="Array+mapBang"></a>

### array.mapBang(map_function) &rarr; <code>Array.&lt;any&gt;</code>
Replaces each element in `this` with the value returned by `map_function` in place,
and returns `this`.

**Ruby alias:** `rb_map__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-map-21  

| Param | Type |
| --- | --- |
| map_function | <code>function</code> | 


**Example**
```js
[1, 2, 3].mapBang((n) => n * 2) // => [2, 4, 6]
```
<a name="Array+collectBang"></a>

### array.collectBang(map_function) &rarr; <code>Array.&lt;any&gt;</code>
Alias of `mapBang`. Replaces each element in `this` with the value returned by `map_function`
in place, and returns `this`.

**Ruby alias:** `rb_collect__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-collect-21  

| Param | Type |
| --- | --- |
| map_function | <code>function</code> | 


**Example**
```js
[1, 2, 3].collectBang((n) => n * 2) // => [2, 4, 6]
```
<a name="Array+filterBang"></a>

### array.filterBang(predicate_function) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Keeps only elements for which `predicate_function` returns truthy in place.
Returns `this` if any elements were removed, or `null` otherwise.

**Ruby alias:** `rb_filter__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-filter-21  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].filterBang((n) => n % 2 === 0) // => [2, 4]
     [2, 4].filterBang((n) => n % 2 === 0) // => null
```
<a name="Array+selectBang"></a>

### array.selectBang(predicate_function) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Alias of `filterBang`. Keeps only elements for which `predicate_function` returns truthy in place.
Returns `this` if any elements were removed, or `null` otherwise.

**Ruby alias:** `rb_select__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-select-21  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].selectBang((n) => n % 2 === 0) // => [2, 4]
     [2, 4].selectBang((n) => n % 2 === 0) // => null
```
<a name="Array+rejectBang"></a>

### array.rejectBang(predicate_function) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Deletes elements for which `predicate_function` returns truthy in place.
Returns `this` if any elements were removed, or `null` otherwise.

**Ruby alias:** `rb_reject__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-reject-21  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].rejectBang((n) => n % 2 === 0) // => [1, 3]
     [1, 3].rejectBang((n) => n % 2 === 0) // => null
```
<a name="Array+sliceBang"></a>

### array.sliceBang(start, [length]) &rarr; <code>any</code>
Deletes the element(s) specified by `start` (and optional `length`) from `this` in place.
Returns the deleted element/subarray, or `null` if out of range.

**Ruby alias:** `rb_slice__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-slice-21  

| Param | Type |
| --- | --- |
| start | <code>number</code> | 
| [length] | <code>number</code> | 


**Example**
```js
const a = [1, 2, 3, 4]; a.sliceBang(1, 2) // => [2, 3], a is [1, 4]
```
<a name="Array+assoc"></a>

### array.assoc(obj) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Searches through an array whose elements are also arrays, comparing `obj` with the first
element of each contained array. Returns the first contained array that matches or `null`.

**Difference to Ruby:** Uses JavaScript `SameValueZero` identity rather than `==` for object/array keys.

**Ruby alias:** `rb_assoc()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-assoc  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 


**Example**
```js
[['a', 1], ['b', 2]].assoc('b') // => ['b', 2]
```
<a name="Array+rassoc"></a>

### array.rassoc(obj) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Searches through the array comparing `obj` with the second element of each contained array.
Returns the first contained array that matches or `null`.

**Difference to Ruby:** Uses JavaScript `SameValueZero` identity rather than `==` for object/array keys.

**Ruby alias:** `rb_rassoc()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-rassoc  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 


**Example**
```js
[['a', 1], ['b', 2]].rassoc(2) // => ['b', 2]
```
<a name="Array+clear"></a>

### array.clear() &rarr; <code>Array.&lt;any&gt;</code>
Removes all elements from `this` in place and returns `this`.

**Ruby alias:** `rb_clear()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-clear  

**Example**
```js
[1, 2, 3].clear() // => []
```
<a name="Array+insert"></a>

### array.insert(index, ...objs) &rarr; <code>Array.&lt;any&gt;</code>
Inserts the given values before the element with the given `index` (may be negative).
Pads with `null` if positive `index` exceeds current length. Returns `this`.

**Ruby alias:** `rb_insert()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-insert  

| Param | Type |
| --- | --- |
| index | <code>number</code> | 
| ...objs | <code>any</code> | 


**Example**
```js
['a', 'b', 'c'].insert(1, 'x', 'y') // => ['a', 'x', 'y', 'b', 'c']
     ['a', 'b'].insert(-1, 'z') // => ['a', 'b', 'z']
```
<a name="Array+replace"></a>

### array.replace(other_array) &rarr; <code>Array.&lt;any&gt;</code>
Replaces the contents of `this` with the contents of `other_array` in place, returning `this`.

**Ruby alias:** `rb_replace()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-replace  

| Param | Type |
| --- | --- |
| other_array | <code>Array.&lt;any&gt;</code> | 


**Example**
```js
[1, 2].replace([3, 4, 5]) // => [3, 4, 5]
```
<a name="Array+cycle"></a>

### array.cycle(n_or_fn, [loop_function]) &rarr; <code>null</code>
Calls `loop_function` for each element repeatedly `n` times (or forever if `n` is omitted/null)
until `loop_function` returns `false`. Returns `null`.

**Difference to Ruby:** Requires a callback function; does not return an Enumerator.

**Ruby alias:** `rb_cycle()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-cycle
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-cycle


| Param | Type |
| --- | --- |
| n_or_fn | <code>number</code> \| <code>null</code> \| <code>function</code> | 
| [loop_function] | <code>function</code> | 


**Example**
```js
const out = [];
     [1, 2].cycle(2, (x) => { out.push(x); }); // out is [1, 2, 1, 2]
```
<a name="Array+eachIndex"></a>

### array.eachIndex(loop_function) &rarr; <code>Array.&lt;any&gt;</code>
Passes the index of each element (instead of the element itself) to `loop_function`.
Breaks early on `return false`. Returns `this`.

**Ruby alias:** `rb_each_index()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-each_index  

| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
['a', 'b', 'c'].eachIndex((i) => console.log(i)) // => ['a', 'b', 'c']
```
<a name="Array+grep"></a>

### array.grep(pattern, [map_function]) &rarr; <code>Array.&lt;any&gt;</code>
Returns an array of every element matching `pattern` (RegExp or SameValueZero equality),
optionally transformed by `map_function`.

**Ruby alias:** `rb_grep()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-grep  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>any</code> | 
| [map_function] | <code>function</code> | 


**Example**
```js
['foo', 'bar', 'baz'].grep(/^ba/) // => ['bar', 'baz']
     ['foo', 'bar'].grep(/^ba/, (s) => s.toUpperCase()) // => ['BAR']
```
<a name="Array+grepV"></a>

### array.grepV(pattern, [map_function]) &rarr; <code>Array.&lt;any&gt;</code>
Returns an array of every element NOT matching `pattern` (RegExp or SameValueZero equality),
optionally transformed by `map_function`.

**Ruby alias:** `rb_grep_v()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-grep_v  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>any</code> | 
| [map_function] | <code>function</code> | 


**Example**
```js
['foo', 'bar', 'baz'].grepV(/^ba/) // => ['foo']
```
<a name="Array+chunkWhile"></a>

### array.chunkWhile(predicate_function) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Chunks adjacent elements together as long as `predicate_function(prev, curr)` returns truthy.

**Difference to Ruby:** Returns an array of chunks instead of an Enumerator.

**Ruby alias:** `rb_chunk_while()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-chunk_while  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 4, 9, 10, 11].chunkWhile((a, b) => a + 1 === b) // => [[1, 2], [4], [9, 10, 11]]
```
<a name="Array+sliceBefore"></a>

### array.sliceBefore(pattern_or_fn) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Splits the array into chunks before each element matching `pattern_or_fn`.

**Difference to Ruby:** Returns an array of chunks instead of an Enumerator.

**Ruby alias:** `rb_slice_before()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-slice_before  

| Param | Type |
| --- | --- |
| pattern_or_fn | <code>RegExp</code> \| <code>any</code> \| <code>function</code> | 


**Example**
```js
[1, 2, 3, 4, 5].sliceBefore((n) => n % 2 === 0) // => [[1], [2, 3], [4, 5]]
```
<a name="Array+sliceAfter"></a>

### array.sliceAfter(pattern_or_fn) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Splits the array into chunks after each element matching `pattern_or_fn`.

**Difference to Ruby:** Returns an array of chunks instead of an Enumerator.

**Ruby alias:** `rb_slice_after()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-slice_after  

| Param | Type |
| --- | --- |
| pattern_or_fn | <code>RegExp</code> \| <code>any</code> \| <code>function</code> | 


**Example**
```js
[1, 2, 3, 4, 5].sliceAfter((n) => n % 2 === 0) // => [[1, 2], [3, 4], [5]]
```
<a name="Array+sliceWhen"></a>

### array.sliceWhen(predicate_function) &rarr; <code>Array.&lt;Array.&lt;any&gt;&gt;</code>
Splits the array into chunks between adjacent elements `(prev, curr)` for which `predicate_function` returns truthy.

**Difference to Ruby:** Returns an array of chunks instead of an Enumerator.

**Ruby alias:** `rb_slice_when()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-slice_when  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 4, 9, 10].sliceWhen((a, b) => a + 1 !== b) // => [[1, 2], [4], [9, 10]]
```
<a name="Array+chain"></a>

### array.chain(...other_arrays) &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array concatenating `this` and all given `other_arrays`.

**Difference to Ruby:** Returns a concatenated Array instead of a lazy `Enumerator::Chain`.

**Ruby alias:** `rb_chain()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-chain  

| Param | Type |
| --- | --- |
| ...other_arrays | <code>Array.&lt;any&gt;</code> | 


**Example**
```js
[1, 2].chain([3, 4], [5]) // => [1, 2, 3, 4, 5]
```
<a name="Array+eachEntry"></a>

### array.eachEntry(loop_function) &rarr; <code>Array.&lt;any&gt;</code>
Calls `loop_function` once for each element, passing the element as a single argument
(including nested arrays without splatting). Breaks on `return false`. Returns `this`.

**Ruby alias:** `rb_each_entry()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_entry  

| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
[1, [2, 3]].eachEntry((x) => console.log(x)) // => [1, [2, 3]]
```
<a name="Array+toA"></a>

### array.toA() &rarr; <code>Array.&lt;any&gt;</code>
Returns `this`.

**Ruby alias:** `rb_to_a()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-to_a
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-to_a


**Example**
```js
[1, 2, 3].toA() // => [1, 2, 3]
```
<a name="Array+toH"></a>

### array.toH([map_function]) &rarr; <code>Object</code>
Converts an array of `[key, value]` pairs (or elements transformed via `map_function` into pairs)
into a plain object.

**Difference to Ruby:** JavaScript object keys are coerced to strings (or symbols).

**Ruby alias:** `rb_to_h()`
**See**

- https://docs.ruby-lang.org/en/4.0/Array.html#method-i-to_h
- https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-to_h


| Param | Type |
| --- | --- |
| [map_function] | <code>function</code> | 


**Example**
```js
[['a', 1], ['b', 2]].toH() // => { a: 1, b: 2 }
     [1, 2].toH((n) => [String(n), n * 10]) // => { '1': 10, '2': 20 }
```
<a name="Array+toS"></a>

### array.toS() &rarr; <code>string</code>
Returns a string representation of the array.

**Difference to Ruby:** Formats JavaScript values (e.g., `null` instead of `nil`, `undefined`).

**Ruby alias:** `rb_to_s()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-to_s  

**Example**
```js
[1, 'a', null].toS() // => '[1, "a", null]'
```
<a name="Array+rb_reverse"></a>

### array.rb\_reverse() &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#reverse`: returns a new array containing `this`'s elements in reverse order
without mutating `this`. Native `Array.prototype.reverse()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-reverse  

**Example**
```js
[1, 2, 3].rb_reverse() // => [3, 2, 1]
```
<a name="Array+rb_reverse__b"></a>

### array.rb\_reverse\_\_b() &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#reverse!`: reverses `this` in place and returns `this`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-reverse-21  

**Example**
```js
[1, 2, 3].rb_reverse__b() // => [3, 2, 1]
```
<a name="Array+rb_sort"></a>

### array.rb\_sort([comparator]) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#sort`: returns a new sorted array using Ruby comparison semantics
(numeric order for numbers, UTF-16 code unit order for strings, lexicographical for arrays,
or custom comparator). Throws `ArgumentError` on incomparable mixed types without a comparator.
Native `Array.prototype.sort()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-sort  

| Param | Type |
| --- | --- |
| [comparator] | <code>function</code> | 


**Example**
```js
[10, 2, 1].rb_sort() // => [1, 2, 10]
```
<a name="Array+rb_sort__b"></a>

### array.rb\_sort\_\_b([comparator]) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#sort!`: sorts `this` in place using Ruby comparison semantics and returns `this`.
Throws `ArgumentError` on incomparable mixed types without a comparator.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-sort-21  

| Param | Type |
| --- | --- |
| [comparator] | <code>function</code> | 


**Example**
```js
[10, 2, 1].rb_sort__b() // => [1, 2, 10]
```
<a name="Array+rb_each"></a>

### array.rb\_each(loop_function) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#each`: calls `loop_function` once for each element, passing that element.
Breaks on `return false`. Returns `this`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-each  

| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_each((x) => console.log(x)) // => [1, 2, 3]
```
<a name="Array+rb_map"></a>

### array.rb\_map(map_function) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#map`: returns a new array containing the results of invoking `map_function`
on each element. Native `Array.prototype.map()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-map  

| Param | Type |
| --- | --- |
| map_function | <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_map((x) => x * 2) // => [2, 4, 6]
```
<a name="Array+rb_collect"></a>

### array.rb\_collect(map_function) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#collect`: alias of `rb_map()`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-collect  

| Param | Type |
| --- | --- |
| map_function | <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_collect((x) => x * 2) // => [2, 4, 6]
```
<a name="Array+rb_filter"></a>

### array.rb\_filter(predicate_function) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#filter`: returns a new array containing all elements for which
`predicate_function` returns truthy. Native `Array.prototype.filter()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-filter  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].rb_filter((x) => x % 2 === 0) // => [2, 4]
```
<a name="Array+rb_select"></a>

### array.rb\_select(predicate_function) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#select`: alias of `rb_filter()`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-select  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].rb_select((x) => x % 2 === 0) // => [2, 4]
```
<a name="Array+rb_find_all"></a>

### array.rb\_find\_all(predicate_function) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Enumerable#find_all`: alias of `rb_filter()`.
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-find_all  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].rb_find_all((x) => x % 2 === 0) // => [2, 4]
```
<a name="Array+rb_find"></a>

### array.rb\_find(ifnone_or_predicate, [predicate_function]) &rarr; <code>any</code>
Ruby mirror of `Array#find`: returns the first element for which `predicate_function` returns truthy,
or calls `ifnone_fn` if provided, or returns `null`. Native `Array.prototype.find()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-find  

| Param | Type |
| --- | --- |
| ifnone_or_predicate | <code>function</code> | 
| [predicate_function] | <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_find((x) => x > 1) // => 2
     [1, 2].rb_find(() => 'none', (x) => x > 5) // => 'none'
```
<a name="Array+rb_detect"></a>

### array.rb\_detect(ifnone_or_predicate, [predicate_function]) &rarr; <code>any</code>
Ruby mirror of `Array#detect`: alias of `rb_find()`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-detect  

| Param | Type |
| --- | --- |
| ifnone_or_predicate | <code>function</code> | 
| [predicate_function] | <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_detect((x) => x > 1) // => 2
```
<a name="Array+rb_find_index"></a>

### array.rb\_find\_index(val_or_fn) &rarr; <code>number</code> \| <code>null</code>
Ruby mirror of `Array#find_index`: returns the index of the first element matching `val_or_fn`,
or `null` if not found. Native `Array.prototype.findIndex()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-find_index  

| Param | Type |
| --- | --- |
| val_or_fn | <code>any</code> \| <code>function</code> | 


**Example**
```js
[10, 20, 30].rb_find_index(20) // => 1
     [10, 20, 30].rb_find_index((x) => x > 15) // => 1
```
<a name="Array+rb_index"></a>

### array.rb\_index(val_or_fn) &rarr; <code>number</code> \| <code>null</code>
Ruby mirror of `Array#index`: alias of `rb_find_index()`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-index  

| Param | Type |
| --- | --- |
| val_or_fn | <code>any</code> \| <code>function</code> | 


**Example**
```js
[10, 20, 30].rb_index(20) // => 1
```
<a name="Array+rb_rindex"></a>

### array.rb\_rindex(val_or_fn) &rarr; <code>number</code> \| <code>null</code>
Ruby mirror of `Array#rindex`: returns the index of the last element matching `val_or_fn`,
or `null` if not found.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-rindex  

| Param | Type |
| --- | --- |
| val_or_fn | <code>any</code> \| <code>function</code> | 


**Example**
```js
[10, 20, 10].rb_rindex(10) // => 2
```
<a name="Array+rb_rfind"></a>

### array.rb\_rfind(ifnone_or_predicate, [predicate_function]) &rarr; <code>any</code>
Ruby mirror of `Array#rfind`: returns the last element for which `predicate_function` returns truthy,
or calls `ifnone_fn` if provided, or returns `null`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-rfind  

| Param | Type |
| --- | --- |
| ifnone_or_predicate | <code>function</code> | 
| [predicate_function] | <code>function</code> | 


**Example**
```js
[1, 2, 3, 4].rb_rfind((x) => x % 2 === 0) // => 4
```
<a name="Array+rb_include__q"></a>

### array.rb\_include\_\_q(obj) &rarr; <code>boolean</code>
Ruby mirror of `Array#include?`: returns `true` if `obj` is present in `this` (SameValueZero).
Native `Array.prototype.includes()` is left untouched.

**Difference to Ruby:** Uses JavaScript `SameValueZero` identity rather than `==` for object/array elements.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-include-3F  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 


**Example**
```js
[1, 2, 3].rb_include__q(2) // => true
```
<a name="Array+rb_member__q"></a>

### array.rb\_member\_\_q(obj) &rarr; <code>boolean</code>
Ruby mirror of `Enumerable#member?`: alias of `rb_include__q()`.

**Difference to Ruby:** Uses JavaScript `SameValueZero` identity rather than `==` for object/array elements.
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-member-3F  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 


**Example**
```js
[1, 2, 3].rb_member__q(2) // => true
```
<a name="Array+rb_all__q"></a>

### array.rb\_all\_\_q([arg_or_fn]) &rarr; <code>boolean</code>
Ruby mirror of `Array#all?`: returns `true` if all elements match `arg_or_fn`
(or are Ruby-truthy when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-all-3F  

| Param | Type |
| --- | --- |
| [arg_or_fn] | <code>any</code> \| <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_all__q((x) => x > 0) // => true
```
<a name="Array+rb_any__q"></a>

### array.rb\_any\_\_q([arg_or_fn]) &rarr; <code>boolean</code>
Ruby mirror of `Array#any?`: returns `true` if any element matches `arg_or_fn`
(or is Ruby-truthy when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-any-3F  

| Param | Type |
| --- | --- |
| [arg_or_fn] | <code>any</code> \| <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_any__q((x) => x > 2) // => true
```
<a name="Array+rb_slice"></a>

### array.rb\_slice(start, [length]) &rarr; <code>any</code>
Ruby mirror of `Array#slice`: returns element at `start` (or `null` if out of range),
or subarray of `length` elements starting at `start` (supports negative `start`).
Native `Array.prototype.slice()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-slice  

| Param | Type |
| --- | --- |
| start | <code>number</code> | 
| [length] | <code>number</code> | 


**Example**
```js
[1, 2, 3, 4].rb_slice(1, 2) // => [2, 3]
     [1, 2, 3].rb_slice(10) // => null
```
<a name="Array+rb_flat_map"></a>

### array.rb\_flat\_map(map_function) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Enumerable#flat_map`: returns a new array with the concatenated results
of running `map_function` once for every element. Native `Array.prototype.flatMap()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-flat_map  

| Param | Type |
| --- | --- |
| map_function | <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_flat_map((x) => [x, -x]) // => [1, -1, 2, -2, 3, -3]
```
<a name="Array+rb_collect_concat"></a>

### array.rb\_collect\_concat(map_function) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Enumerable#collect_concat`: alias of `rb_flat_map()`.
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-collect_concat  

| Param | Type |
| --- | --- |
| map_function | <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_collect_concat((x) => [x, -x]) // => [1, -1, 2, -2, 3, -3]
```
<a name="Array+rb_reduce"></a>

### array.rb\_reduce(initial_or_fn, [fn_or_op]) &rarr; <code>any</code>
Ruby mirror of `Enumerable#reduce`: combines all elements by applying a binary operation
specified by a callback or operator string (`'+'`, `'-'`, `'*'`, `'/'`), with optional initial value.
Native `Array.prototype.reduce()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-reduce  

| Param | Type |
| --- | --- |
| initial_or_fn | <code>any</code> \| <code>function</code> | 
| [fn_or_op] | <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_reduce((acc, x) => acc + x) // => 6
     [1, 2, 3].rb_reduce(10, '+') // => 16
```
<a name="Array+rb_inject"></a>

### array.rb\_inject(initial_or_fn, [fn_or_op]) &rarr; <code>any</code>
Ruby mirror of `Enumerable#inject`: alias of `rb_reduce()`.
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-inject  

| Param | Type |
| --- | --- |
| initial_or_fn | <code>any</code> \| <code>function</code> | 
| [fn_or_op] | <code>function</code> | 


**Example**
```js
[1, 2, 3].rb_inject(10, (acc, x) => acc + x) // => 16
```
<a name="Array+rb_entries"></a>

### array.rb\_entries() &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Enumerable#entries`: returns a shallow copy of `this`.
Native `Array.prototype.entries()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-entries  

**Example**
```js
[1, 2, 3].rb_entries() // => [1, 2, 3]
```
<a name="Array+rb_length"></a>

### array.rb\_length() &rarr; <code>number</code>
Ruby mirror of `Array#length`: returns the number of elements in `this`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-length  

**Example**
```js
[1, 2, 3].rb_length() // => 3
```
<a name="Array+rb_size"></a>

### array.rb\_size() &rarr; <code>number</code>
Ruby mirror of `Array#size`: alias of `rb_length()`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-size  

**Example**
```js
[1, 2, 3].rb_size() // => 3
```
<a name="Array+rb_join"></a>

### array.rb\_join([separator]) &rarr; <code>string</code>
Ruby mirror of `Array#join`: returns a string created by converting each element to a string,
recursively flattening nested arrays, separated by `separator` (defaults to `''`).
Native `Array.prototype.join()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-join  

| Param | Type | Default |
| --- | --- | --- |
| [separator] | <code>string</code> | <code>&quot;&#x27;&#x27;&quot;</code> | 


**Example**
```js
[1, [2, 3]].rb_join('-') // => '1-2-3'
     [1, 2, 3].rb_join() // => '123'
```
<a name="Array+rb_concat"></a>

### array.rb\_concat(...other_arrays) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#concat`: appends the elements of `other_arrays` to `this` in place
and returns `this`. Native `Array.prototype.concat()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-concat  

| Param | Type |
| --- | --- |
| ...other_arrays | <code>Array.&lt;any&gt;</code> | 


**Example**
```js
[1, 2].rb_concat([3, 4], [5]) // => [1, 2, 3, 4, 5]
```
<a name="Array+rb_push"></a>

### array.rb\_push(...objs) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#push`: appends `objs` to `this` in place and returns `this`.
Native `Array.prototype.push()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-push  

| Param | Type |
| --- | --- |
| ...objs | <code>any</code> | 


**Example**
```js
[1, 2].rb_push(3, 4) // => [1, 2, 3, 4]
```
<a name="Array+rb_append"></a>

### array.rb\_append(...objs) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#append`: alias of `rb_push()`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-append  

| Param | Type |
| --- | --- |
| ...objs | <code>any</code> | 


**Example**
```js
[1, 2].rb_append(3, 4) // => [1, 2, 3, 4]
```
<a name="Array+rb_pop"></a>

### array.rb\_pop([n]) &rarr; <code>any</code>
Ruby mirror of `Array#pop`: removes and returns the last element (or `null` if empty),
or the last `n` elements as an array if `n` is given. Native `Array.prototype.pop()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-pop  

| Param | Type |
| --- | --- |
| [n] | <code>number</code> | 


**Example**
```js
[1, 2, 3].rb_pop() // => 3
     [1, 2, 3].rb_pop(2) // => [2, 3]
```
<a name="Array+rb_shift"></a>

### array.rb\_shift([n]) &rarr; <code>any</code>
Ruby mirror of `Array#shift`: removes and returns the first element (or `null` if empty),
or the first `n` elements as an array if `n` is given. Native `Array.prototype.shift()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-shift  

| Param | Type |
| --- | --- |
| [n] | <code>number</code> | 


**Example**
```js
[1, 2, 3].rb_shift() // => 1
     [1, 2, 3].rb_shift(2) // => [1, 2]
```
<a name="Array+rb_unshift"></a>

### array.rb\_unshift(...objs) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#unshift`: prepends `objs` to the front of `this` in place and returns `this`.
Native `Array.prototype.unshift()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-unshift  

| Param | Type |
| --- | --- |
| ...objs | <code>any</code> | 


**Example**
```js
[1, 2].rb_unshift(-1, 0) // => [-1, 0, 1, 2]
```
<a name="Array+rb_prepend"></a>

### array.rb\_prepend(...objs) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#prepend`: alias of `rb_unshift()`.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-prepend  

| Param | Type |
| --- | --- |
| ...objs | <code>any</code> | 


**Example**
```js
[1, 2].rb_prepend(-1, 0) // => [-1, 0, 1, 2]
```
<a name="Array+rb_fill"></a>

### array.rb\_fill(arg1, [arg2], [arg3]) &rarr; <code>Array.&lt;any&gt;</code>
Ruby mirror of `Array#fill`: fills selected elements of `this` in place with `obj` or
callback results and returns `this`. Native `Array.prototype.fill()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-fill  

| Param | Type |
| --- | --- |
| arg1 | <code>any</code> | 
| [arg2] | <code>any</code> | 
| [arg3] | <code>any</code> | 


**Example**
```js
[1, 2, 3].rb_fill('x', 1, 2) // => [1, 'x', 'x']
     [1, 2, 3].rb_fill((i) => i * 10) // => [0, 10, 20]
```
<a name="Array+rb_at"></a>

### array.rb\_at(index) &rarr; <code>any</code>
Ruby mirror of `Array#at`: returns the element at `index` (supports negative indices)
or `null` if out of bounds. Native `Array.prototype.at()` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-at  

| Param | Type |
| --- | --- |
| index | <code>number</code> | 


**Example**
```js
[1, 2, 3].rb_at(-1) // => 3
     [1, 2, 3].rb_at(5) // => null
```
<a name="eachArrayLoopCallback"></a>

## eachArrayLoopCallback : <code>function</code>
**Kind**: global typedef  

| Param | Type |
| --- | --- |
| value | <code>any</code> | 
| index | <code>number</code> | 

