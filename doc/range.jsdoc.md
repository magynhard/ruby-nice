<a name="RubyNice.Range"></a>

## RubyNice.Range
Range represents an interval - a set of values with a beginning and an end.

Pure JavaScript implementation of Ruby 4.0 `Range`, supporting numbers, strings
(with Ruby `succ` semantics), `Date` objects, and beginless/endless (`null`) bounds.
Works in both Node.js and browser environments.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-c-new  

* [RubyNice.Range](#RubyNice.Range)
    * [new RubyNice.Range(begin, end, [exclude_end])](#new_RubyNice.Range_new)
    * _instance_
        * [.getBegin()](#RubyNice.Range+getBegin) &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>null</code>
        * [.getEnd()](#RubyNice.Range+getEnd) &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>null</code>
        * [.isExcludeEnd()](#RubyNice.Range+isExcludeEnd) &rarr; <code>boolean</code>
        * [.toA()](#RubyNice.Range+toA) &rarr; <code>Array.&lt;(number\|string\|Date)&gt;</code>
        * [.getEntries()](#RubyNice.Range+getEntries) &rarr; <code>Array.&lt;(number\|string\|Date)&gt;</code>
        * [.getFirst([n])](#RubyNice.Range+getFirst) &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>Array.&lt;(number\|string\|Date)&gt;</code>
        * [.getLast([n])](#RubyNice.Range+getLast) &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>Array.&lt;(number\|string\|Date)&gt;</code>
        * [.each([fn])](#RubyNice.Range+each) &rarr; [<code>RubyNice.Range</code>](#RubyNice.Range) \| <code>Array.&lt;(number\|string\|Date)&gt;</code>
        * [.step([n], [fn])](#RubyNice.Range+step) &rarr; [<code>RubyNice.Range</code>](#RubyNice.Range) \| <code>Array.&lt;(number\|string\|Date)&gt;</code>
        * [.reverseEach([fn])](#RubyNice.Range+reverseEach) &rarr; [<code>RubyNice.Range</code>](#RubyNice.Range) \| <code>Array.&lt;(number\|string\|Date)&gt;</code>
        * [.isInclude(val)](#RubyNice.Range+isInclude) &rarr; <code>boolean</code>
        * [.isMember(val)](#RubyNice.Range+isMember) &rarr; <code>boolean</code>
        * [.isCover(val)](#RubyNice.Range+isCover) &rarr; <code>boolean</code>
        * [.isOverlap(other)](#RubyNice.Range+isOverlap) &rarr; <code>boolean</code>
        * [.getMin([n_or_fn], [fn])](#RubyNice.Range+getMin) &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>Array.&lt;(number\|string\|Date)&gt;</code> \| <code>null</code>
        * [.getMax([n_or_fn], [fn])](#RubyNice.Range+getMax) &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>Array.&lt;(number\|string\|Date)&gt;</code> \| <code>null</code>
        * [.minmax([fn])](#RubyNice.Range+minmax) &rarr; <code>Array.&lt;(number\|string\|Date\|null)&gt;</code>
        * [.getSize()](#RubyNice.Range+getSize) &rarr; <code>number</code> \| <code>null</code>
        * [.count([item_or_fn])](#RubyNice.Range+count) &rarr; <code>number</code>
        * [.bsearch(fn)](#RubyNice.Range+bsearch) &rarr; <code>number</code> \| <code>null</code>
        * [.map(fn)](#RubyNice.Range+map) &rarr; <code>Array.&lt;\*&gt;</code>
        * [.select(fn)](#RubyNice.Range+select) &rarr; <code>Array.&lt;(number\|string\|Date)&gt;</code>
        * [.filter(fn)](#RubyNice.Range+filter) &rarr; <code>Array.&lt;(number\|string\|Date)&gt;</code>
        * [.reject(fn)](#RubyNice.Range+reject) &rarr; <code>Array.&lt;(number\|string\|Date)&gt;</code>
        * [.toS()](#RubyNice.Range+toS) &rarr; <code>string</code>
        * [.toSet()](#RubyNice.Range+toSet) &rarr; <code>Set.&lt;(number\|string\|Date)&gt;</code>
        * [.isEqual(other)](#RubyNice.Range+isEqual) &rarr; <code>boolean</code>
    * _static_
        * [.new(begin, end, [exclude_end])](#RubyNice.Range.new) &rarr; [<code>RubyNice.Range</code>](#RubyNice.Range)

<a name="new_RubyNice.Range_new"></a>

### new RubyNice.Range(begin, end, [exclude_end])
Creates a new `RubyNice.Range` from `begin` to `end`.

Pass `null` for `begin` to create a beginless range, or `null` for `end` to
create an endless range. Set `exclude_end` to `true` to exclude the end value (`...`).


| Param | Type | Default |
| --- | --- | --- |
| begin | <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>null</code> |  | 
| end | <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>null</code> |  | 
| [exclude_end] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
const r = new RubyNice.Range(1, 5);
r.toA(); // => [1, 2, 3, 4, 5]

const exclusive = new RubyNice.Range(1, 5, true);
exclusive.toA(); // => [1, 2, 3, 4]
```
<a name="RubyNice.Range+getBegin"></a>

### rubyNiceRange.getBegin() &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>null</code>
Returns the object that defines the beginning of the range, or `null` for a beginless range.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-begin  

**Example**
```js
RubyNice.Range.new(1, 5).getBegin(); // => 1
RubyNice.Range.new(null, 5).getBegin(); // => null
```
<a name="RubyNice.Range+getEnd"></a>

### rubyNiceRange.getEnd() &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>null</code>
Returns the object that defines the end of the range, or `null` for an endless range.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-end  

**Example**
```js
RubyNice.Range.new(1, 5).getEnd(); // => 5
RubyNice.Range.new(1, null).getEnd(); // => null
```
<a name="RubyNice.Range+isExcludeEnd"></a>

### rubyNiceRange.isExcludeEnd() &rarr; <code>boolean</code>
Returns `true` if the range excludes its end value (`...`), `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-exclude_end-3F  

**Example**
```js
RubyNice.Range.new(1, 5).isExcludeEnd(); // => false
RubyNice.Range.new(1, 5, true).isExcludeEnd(); // => true
```
<a name="RubyNice.Range+toA"></a>

### rubyNiceRange.toA() &rarr; <code>Array.&lt;(number\|string\|Date)&gt;</code>
Returns an array containing all elements in the range.

Throws `RangeError` for endless ranges and `TypeError` for beginless or non-discrete ranges.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-to_a  

**Example**
```js
RubyNice.Range.new(1, 5).toA(); // => [1, 2, 3, 4, 5]
RubyNice.Range.new('a', 'c').toA(); // => ['a', 'b', 'c']
```
<a name="RubyNice.Range+getEntries"></a>

### rubyNiceRange.getEntries() &rarr; <code>Array.&lt;(number\|string\|Date)&gt;</code>
Alias of [toA](#RubyNice.Range+toA). Returns an array containing all elements in the range.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-entries  

**Example**
```js
RubyNice.Range.new(1, 3).getEntries(); // => [1, 2, 3]
```
<a name="RubyNice.Range+getFirst"></a>

### rubyNiceRange.getFirst([n]) &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>Array.&lt;(number\|string\|Date)&gt;</code>
Returns the first element of the range, or an array of the first `n` elements when `n` is given.

Throws `RangeError` for beginless ranges and `ArgumentError` if `n < 0`.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-first  

| Param | Type |
| --- | --- |
| [n] | <code>number</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).getFirst(); // => 1
RubyNice.Range.new(1, 5).getFirst(2); // => [1, 2]
```
<a name="RubyNice.Range+getLast"></a>

### rubyNiceRange.getLast([n]) &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>Array.&lt;(number\|string\|Date)&gt;</code>
Returns the last element of the range, or an array of the last `n` elements when `n` is given.

Throws `RangeError` for endless ranges and `ArgumentError` if `n < 0`.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-last  

| Param | Type |
| --- | --- |
| [n] | <code>number</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).getLast(); // => 5
RubyNice.Range.new(1, 5, true).getLast(2); // => [3, 4]
```
<a name="RubyNice.Range+each"></a>

### rubyNiceRange.each([fn]) &rarr; [<code>RubyNice.Range</code>](#RubyNice.Range) \| <code>Array.&lt;(number\|string\|Date)&gt;</code>
Iterates over the elements of the range, passing each to `fn`.

Breaks early if `fn` returns `false`. If `fn` is omitted, returns `toA()`.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-each  

| Param | Type |
| --- | --- |
| [fn] | <code>function</code> | 


**Example**
```js
const items = [];
RubyNice.Range.new(1, 3).each((x) => { items.push(x); });
// items => [1, 2, 3]
```
<a name="RubyNice.Range+step"></a>

### rubyNiceRange.step([n], [fn]) &rarr; [<code>RubyNice.Range</code>](#RubyNice.Range) \| <code>Array.&lt;(number\|string\|Date)&gt;</code>
Iterates over the range, passing every `n`-th element to `fn`.

Supports positive steps, negative steps on numeric/Date ranges, and float steps on numeric ranges.
Breaks early if `fn` returns `false`. When `fn` is omitted, returns an array of stepped elements.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-step  

| Param | Type | Default |
| --- | --- | --- |
| [n] | <code>number</code> \| <code>function</code> | <code>1</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
RubyNice.Range.new(1, 10).step(3); // => [1, 4, 7, 10]
RubyNice.Range.new(1.0, 2.0).step(0.5); // => [1, 1.5, 2]
```
<a name="RubyNice.Range+reverseEach"></a>

### rubyNiceRange.reverseEach([fn]) &rarr; [<code>RubyNice.Range</code>](#RubyNice.Range) \| <code>Array.&lt;(number\|string\|Date)&gt;</code>
Iterates over the elements of the range in reverse order, passing each to `fn`.

Breaks early if `fn` returns `false`. When `fn` is omitted, returns the reversed array.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-reverse_each  

| Param | Type |
| --- | --- |
| [fn] | <code>function</code> | 


**Example**
```js
RubyNice.Range.new(1, 4).reverseEach(); // => [4, 3, 2, 1]
RubyNice.Range.new(1, 4, true).reverseEach(); // => [3, 2, 1]
```
<a name="RubyNice.Range+isInclude"></a>

### rubyNiceRange.isInclude(val) &rarr; <code>boolean</code>
Returns `true` if `val` is an element of the range, `false` otherwise.

For numeric and Date ranges, checks continuous bounds; for bounded string ranges,
checks exact `succ` sequence membership (matching Ruby `Range#include?`).
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-include-3F  

| Param | Type |
| --- | --- |
| val | <code>\*</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).isInclude(3); // => true
RubyNice.Range.new('a', 'e').isInclude('cc'); // => false
```
<a name="RubyNice.Range+isMember"></a>

### rubyNiceRange.isMember(val) &rarr; <code>boolean</code>
Alias of [isInclude](#RubyNice.Range+isInclude).
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-member-3F  

| Param | Type |
| --- | --- |
| val | <code>\*</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).isMember(3); // => true
```
<a name="RubyNice.Range+isCover"></a>

### rubyNiceRange.isCover(val) &rarr; <code>boolean</code>
Returns `true` if `val` (a single value or another `RubyNice.Range`) lies within the bounds of this range.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-cover-3F  

| Param | Type |
| --- | --- |
| val | <code>number</code> \| <code>string</code> \| <code>Date</code> \| [<code>RubyNice.Range</code>](#RubyNice.Range) | 


**Example**
```js
RubyNice.Range.new('a', 'e').isCover('cc'); // => true
RubyNice.Range.new(1, 5).isCover(RubyNice.Range.new(2, 4)); // => true
```
<a name="RubyNice.Range+isOverlap"></a>

### rubyNiceRange.isOverlap(other) &rarr; <code>boolean</code>
Returns `true` if `other` is a `RubyNice.Range` that overlaps with this range, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-overlap-3F  

| Param | Type |
| --- | --- |
| other | [<code>RubyNice.Range</code>](#RubyNice.Range) | 


**Example**
```js
RubyNice.Range.new(1, 5).isOverlap(RubyNice.Range.new(5, 10)); // => true
RubyNice.Range.new(1, 5, true).isOverlap(RubyNice.Range.new(5, 10)); // => false
```
<a name="RubyNice.Range+getMin"></a>

### rubyNiceRange.getMin([n_or_fn], [fn]) &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>Array.&lt;(number\|string\|Date)&gt;</code> \| <code>null</code>
Returns the minimum value(s) in the range.

Accepts an optional count `n` and/or a comparator function `(a, b) => number`.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-min  

| Param | Type |
| --- | --- |
| [n_or_fn] | <code>number</code> \| <code>function</code> | 
| [fn] | <code>function</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).getMin(); // => 1
RubyNice.Range.new(1, 5).getMin(2); // => [1, 2]
```
<a name="RubyNice.Range+getMax"></a>

### rubyNiceRange.getMax([n_or_fn], [fn]) &rarr; <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>Array.&lt;(number\|string\|Date)&gt;</code> \| <code>null</code>
Returns the maximum value(s) in the range.

Accepts an optional count `n` and/or a comparator function `(a, b) => number`.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-max  

| Param | Type |
| --- | --- |
| [n_or_fn] | <code>number</code> \| <code>function</code> | 
| [fn] | <code>function</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).getMax(); // => 5
RubyNice.Range.new(1, 5, true).getMax(); // => 4
RubyNice.Range.new(1, 5).getMax(2); // => [5, 4]
```
<a name="RubyNice.Range+minmax"></a>

### rubyNiceRange.minmax([fn]) &rarr; <code>Array.&lt;(number\|string\|Date\|null)&gt;</code>
Returns a two-element array `[min, max]` for the range.

Accepts an optional comparator function `(a, b) => number`.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-minmax  

| Param | Type |
| --- | --- |
| [fn] | <code>function</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).minmax(); // => [1, 5]
RubyNice.Range.new(5, 1).minmax(); // => [null, null]
```
<a name="RubyNice.Range+getSize"></a>

### rubyNiceRange.getSize() &rarr; <code>number</code> \| <code>null</code>
Returns the number of elements in the range for numeric ranges, or `null` for non-numeric ranges.

Throws `TypeError` if the beginning of the range is `null` or a non-integer float (matching Ruby 4.0).
Returns `Infinity` for endless integer ranges.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-size  

**Example**
```js
RubyNice.Range.new(1, 5).getSize(); // => 5
RubyNice.Range.new(1, 5, true).getSize(); // => 4
RubyNice.Range.new(1, null).getSize(); // => Infinity
RubyNice.Range.new('a', 'z').getSize(); // => null
```
<a name="RubyNice.Range+count"></a>

### rubyNiceRange.count([item_or_fn]) &rarr; <code>number</code>
Returns the count of elements in the range.

With no arguments, returns total element count. With a value argument, counts occurrences
equal to `item_or_fn`. With a function argument, counts elements for which `fn(el)` is truthy.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-count  

| Param | Type |
| --- | --- |
| [item_or_fn] | <code>\*</code> \| <code>function</code> | 


**Example**
```js
RubyNice.Range.new('a', 'c').count(); // => 3
RubyNice.Range.new(1, 5).count(3); // => 1
RubyNice.Range.new(1, 5).count((x) => x % 2 === 0); // => 2
```
<a name="RubyNice.Range+bsearch"></a>

### rubyNiceRange.bsearch(fn) &rarr; <code>number</code> \| <code>null</code>
Performs a binary search on a numeric range using `fn`.

Supports both find-minimum mode (callback returns `boolean`) and find-any mode
(callback returns a number `< 0`, `0`, or `> 0`, e.g., `(x) => target - x`).
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-bsearch  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
RubyNice.Range.new(1, 10).bsearch((x) => x >= 7); // => 7
RubyNice.Range.new(1, 10).bsearch((x) => 7 - x); // => 7
RubyNice.Range.new(1.0, 5.0).bsearch((x) => x >= 2.5); // => 2.5
```
<a name="RubyNice.Range+map"></a>

### rubyNiceRange.map(fn) &rarr; <code>Array.&lt;\*&gt;</code>
Maps each element of the range through `fn` and returns a new array.
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-map  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
RubyNice.Range.new(1, 4).map((x) => x * 2); // => [2, 4, 6, 8]
```
<a name="RubyNice.Range+select"></a>

### rubyNiceRange.select(fn) &rarr; <code>Array.&lt;(number\|string\|Date)&gt;</code>
Returns an array of all elements in the range for which `fn` returns a truthy value.
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-select  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).select((x) => x % 2 === 0); // => [2, 4]
```
<a name="RubyNice.Range+filter"></a>

### rubyNiceRange.filter(fn) &rarr; <code>Array.&lt;(number\|string\|Date)&gt;</code>
Alias of [select](#RubyNice.Range+select).
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-filter  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).filter((x) => x > 3); // => [4, 5]
```
<a name="RubyNice.Range+reject"></a>

### rubyNiceRange.reject(fn) &rarr; <code>Array.&lt;(number\|string\|Date)&gt;</code>
Returns an array of all elements in the range for which `fn` returns a falsy value.
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-reject  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).reject((x) => x % 2 === 0); // => [1, 3, 5]
```
<a name="RubyNice.Range+toS"></a>

### rubyNiceRange.toS() &rarr; <code>string</code>
Returns the string representation of the range (`"begin..end"` or `"begin...end"`).
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-to_s  

**Example**
```js
RubyNice.Range.new(1, 5).toS(); // => '1..5'
RubyNice.Range.new(1, 5, true).toS(); // => '1...5'
RubyNice.Range.new(1, null).toS(); // => '1..'
```
<a name="RubyNice.Range+toSet"></a>

### rubyNiceRange.toSet() &rarr; <code>Set.&lt;(number\|string\|Date)&gt;</code>
Converts the range into a `Set` containing all its elements.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-to_set  

**Example**
```js
RubyNice.Range.new(1, 3).toSet(); // => Set { 1, 2, 3 }
```
<a name="RubyNice.Range+isEqual"></a>

### rubyNiceRange.isEqual(other) &rarr; <code>boolean</code>
Returns `true` if `other` is a `RubyNice.Range` with equal `begin`, `end`, and `excludeEnd`.
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-i-3D-3D  

| Param | Type |
| --- | --- |
| other | <code>\*</code> | 


**Example**
```js
RubyNice.Range.new(1, 5).isEqual(RubyNice.Range.new(1, 5)); // => true
RubyNice.Range.new(1, 5).isEqual(RubyNice.Range.new(1, 5, true)); // => false
```
<a name="RubyNice.Range.new"></a>

### RubyNice.Range.new(begin, end, [exclude_end]) &rarr; [<code>RubyNice.Range</code>](#RubyNice.Range)
Creates a new `RubyNice.Range` instance (Ruby-idiomatic factory alias for `new RubyNice.Range(...)`).
**See**: https://docs.ruby-lang.org/en/4.0/Range.html#method-c-new  

| Param | Type | Default |
| --- | --- | --- |
| begin | <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>null</code> |  | 
| end | <code>number</code> \| <code>string</code> \| <code>Date</code> \| <code>null</code> |  | 
| [exclude_end] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
RubyNice.Range.new(1, 4).toA(); // => [1, 2, 3, 4]
RubyNice.Range.new('a', 'd', true).toA(); // => ['a', 'b', 'c']
```
