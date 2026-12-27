<a name="Array"></a>

## Array
RubyNice version to add methods directly to the class by monkey patching

* [Array](#Array)
    * [.eachWithIndex(loop_function)](#Array+eachWithIndex) &rarr; <code>Array.&lt;any&gt;</code>
    * [.flatten()](#Array+flatten) &rarr; [<code>Array</code>](#Array)
    * [.getFirst()](#Array+getFirst) &rarr; <code>any</code>
    * [.getLast()](#Array+getLast) &rarr; <code>any</code>
    * [.getMax()](#Array+getMax) &rarr; <code>number</code> \| <code>null</code>
    * [.getMin()](#Array+getMin) &rarr; <code>number</code> \| <code>null</code>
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
    * [.rotate([count])](#Array+rotate) &rarr; <code>Array.&lt;any&gt;</code>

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

### array.flatten() &rarr; [<code>Array</code>](#Array)
Returns a new array that is a one dimensional flattening of itself.

Different to Javascript flat(), which only flattens one dimension.

**Ruby alias:** `rb_flatten()`
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-flatten  

**Example**
```js
[[1, 2], [3, [4, 5]]].flatten() // => [1, 2, 3, 4, 5]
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

### array.getMax() &rarr; <code>number</code> \| <code>null</code>
Returns the max element of the array. All values must be of type number.

**Ruby alias:** `rb_max()`

**Returns**: <code>number</code> \| <code>null</code> - returns null if array is empty  
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-max  

**Example**
```js
[3,7,2].getMax() // => 7
```
<a name="Array+getMin"></a>

### array.getMin() &rarr; <code>number</code> \| <code>null</code>
Returns the min element of the array. All values must be of type number.

**Ruby alias:** `rb_min()`

**Returns**: <code>number</code> \| <code>null</code> - returns null if array is empty  
**See**: https://docs.ruby-lang.org/en/4.0/Array.html#method-i-min  

**Example**
```js
[3,7,2,9].getMin() // => 2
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
<a name="eachArrayLoopCallback"></a>

## eachArrayLoopCallback : <code>function</code>
**Kind**: global typedef  

| Param | Type |
| --- | --- |
| value | <code>any</code> | 
| index | <code>number</code> | 

