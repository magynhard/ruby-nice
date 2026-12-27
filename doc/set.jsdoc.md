<a name="Set"></a>

## Set
RubyNice version to add methods directly to the Set class by monkey patching

* [Set](#Set)
    * [.isEmpty()](#Set+isEmpty) &rarr; <code>boolean</code>
    * [.toA()](#Set+toA) &rarr; <code>Array.&lt;any&gt;</code>
    * [.toS()](#Set+toS) &rarr; <code>string</code>
    * [.toSet()](#Set+toSet) &rarr; <code>Set.&lt;any&gt;</code>
    * [.join([separator])](#Set+join) &rarr; <code>string</code>
    * [.classify(key_function)](#Set+classify) &rarr; <code>Object.&lt;string, Set.&lt;any&gt;&gt;</code>
    * [.divide(divide_function)](#Set+divide) &rarr; <code>Set.&lt;Set.&lt;any&gt;&gt;</code>
    * [.flatten()](#Set+flatten) &rarr; <code>Set.&lt;any&gt;</code>
    * [.flattenBang()](#Set+flattenBang) &rarr; <code>Set.&lt;any&gt;</code> \| <code>null</code>
    * [.merge(...enum_objects)](#Set+merge) &rarr; <code>Set.&lt;any&gt;</code>
    * [.subtract(enum_obj)](#Set+subtract) &rarr; <code>Set.&lt;any&gt;</code>
    * [.replace(enum_obj)](#Set+replace) &rarr; <code>Set.&lt;any&gt;</code>
    * [.deleteIf(predicate_function)](#Set+deleteIf) &rarr; <code>Set.&lt;any&gt;</code>
    * [.keepIf(predicate_function)](#Set+keepIf) &rarr; <code>Set.&lt;any&gt;</code>
    * [.filterBang(predicate_function)](#Set+filterBang) &rarr; <code>Set.&lt;any&gt;</code> \| <code>null</code>
    * [.rejectBang(predicate_function)](#Set+rejectBang) &rarr; <code>Set.&lt;any&gt;</code> \| <code>null</code>
    * [.isSubset(other)](#Set+isSubset) &rarr; <code>boolean</code>
    * [.isProperSubset(other)](#Set+isProperSubset) &rarr; <code>boolean</code>
    * [.isSuperset(other)](#Set+isSuperset) &rarr; <code>boolean</code>
    * [.isProperSuperset(other)](#Set+isProperSuperset) &rarr; <code>boolean</code>
    * [.isDisjoint(other)](#Set+isDisjoint) &rarr; <code>boolean</code>
    * [.isIntersect(other)](#Set+isIntersect) &rarr; <code>boolean</code>
    * [.addOrNull(obj)](#Set+addOrNull) &rarr; <code>Set.&lt;any&gt;</code> \| <code>null</code>
    * [.deleteOrNull(obj)](#Set+deleteOrNull) &rarr; <code>Set.&lt;any&gt;</code> \| <code>null</code>
    * [.mapSet(map_function)](#Set+mapSet) &rarr; <code>Array.&lt;any&gt;</code>
    * [.mapBang(map_function)](#Set+mapBang) &rarr; <code>Set.&lt;any&gt;</code>
    * [.rejectSet(predicate_function)](#Set+rejectSet) &rarr; <code>Set.&lt;any&gt;</code>
    * [.reset()](#Set+reset) &rarr; <code>Set.&lt;any&gt;</code>
    * [.compareByIdentity()](#Set+compareByIdentity) &rarr; <code>Set.&lt;any&gt;</code>
    * [.isCompareByIdentity()](#Set+isCompareByIdentity) &rarr; <code>boolean</code>
    * [.rb_union(enum_obj)](#Set+rb_union) &rarr; <code>Set.&lt;any&gt;</code>
    * [.rb_intersection(enum_obj)](#Set+rb_intersection) &rarr; <code>Set.&lt;any&gt;</code>
    * [.rb_difference(enum_obj)](#Set+rb_difference) &rarr; <code>Set.&lt;any&gt;</code>
    * [.rb_include__q(obj)](#Set+rb_include__q) &rarr; <code>boolean</code>
    * [.rb_each(loop_function)](#Set+rb_each) &rarr; <code>Set.&lt;any&gt;</code>
    * [.rb_add(obj)](#Set+rb_add) &rarr; <code>Set.&lt;any&gt;</code>
    * [.rb_delete(obj)](#Set+rb_delete) &rarr; <code>Set.&lt;any&gt;</code>
    * [.rb_clear()](#Set+rb_clear) &rarr; <code>Set.&lt;any&gt;</code>
    * [.rb_size()](#Set+rb_size) &rarr; <code>number</code>

<a name="Set+isEmpty"></a>

### set.isEmpty() &rarr; <code>boolean</code>
Returns `true` if the set contains no elements.

**Ruby alias:** `rb_empty__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-empty-3F  

**Example**
```js
new Set().isEmpty() // => true
     new Set([1]).isEmpty() // => false
```
<a name="Set+toA"></a>

### set.toA() &rarr; <code>Array.&lt;any&gt;</code>
Converts the set to an array. The order of elements follows insertion order.

**Ruby alias:** `rb_to_a()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-to_a  

**Example**
```js
new Set([1, 2, 3]).toA() // => [1, 2, 3]
```
<a name="Set+toS"></a>

### set.toS() &rarr; <code>string</code>
Returns a string containing a human-readable representation of the set (`Set[...]`).

**Ruby alias:** `rb_to_s()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-to_s  

**Example**
```js
new Set([1, 'a']).toS() // => 'Set[1, "a"]'
     new Set().toS() // => 'Set[]'
```
<a name="Set+toSet"></a>

### set.toSet() &rarr; <code>Set.&lt;any&gt;</code>
Returns `this` (`self`).

**Ruby alias:** `rb_to_set()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-to_set  

**Example**
```js
const s = new Set([1, 2]);
     s.toSet() === s // => true
```
<a name="Set+join"></a>

### set.join([separator]) &rarr; <code>string</code>
Returns a string created by converting each element of the set to a string,
separated by `separator` (defaults to `''`).

**Ruby alias:** `rb_join()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-join  

| Param | Type | Default |
| --- | --- | --- |
| [separator] | <code>string</code> \| <code>null</code> | <code>null</code> | 


**Example**
```js
new Set([1, 2, 3]).join('-') // => '1-2-3'
     new Set([1, 2, 3]).join() // => '123'
```
<a name="Set+classify"></a>

### set.classify(key_function) &rarr; <code>Object.&lt;string, Set.&lt;any&gt;&gt;</code>
Classifies the set by the return value of `key_function` and returns a plain
object mapping each stringified key to a `Set` of matching elements.

**Difference to Ruby:** Returns a plain JS object whose keys are coerced to strings.

**Ruby alias:** `rb_classify()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-classify  

| Param | Type |
| --- | --- |
| key_function | <code>function</code> | 


**Example**
```js
new Set([1, 2, 3, 4]).classify((n) => n % 2)
     // => { '1': Set([1, 3]), '0': Set([2, 4]) }
```
<a name="Set+divide"></a>

### set.divide(divide_function) &rarr; <code>Set.&lt;Set.&lt;any&gt;&gt;</code>
Divides the set into a set of subsets according to `divide_function`.

Supports both 1-argument equivalence key callbacks (elements with the same return
value are grouped together) and 2-argument symmetric relation callbacks (elements
`a` and `b` are placed in the same subset when `fn(a, b) && fn(b, a)` is truthy,
extended transitively into connected components).

**Ruby alias:** `rb_divide()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-divide  

| Param | Type |
| --- | --- |
| divide_function | <code>function</code> | 


**Example**
```js
new Set([1, 2, 3, 4]).divide((n) => n % 2)
     // => Set([Set([1, 3]), Set([2, 4])])

     new Set([1, 2, 3, 5, 6]).divide((a, b) => Math.abs(a - b) === 1)
     // => Set([Set([1, 2, 3]), Set([5, 6])])
```
<a name="Set+flatten"></a>

### set.flatten() &rarr; <code>Set.&lt;any&gt;</code>
Returns a new set that is a copy of the set, flattening each nested `Set` recursively.
Throws `ArgumentError` if a cyclic/recursive `Set` reference is detected.

**Ruby alias:** `rb_flatten()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-flatten  

**Example**
```js
new Set([1, new Set([2, new Set([3])])]).flatten()
     // => Set([1, 2, 3])
```
<a name="Set+flattenBang"></a>

### set.flattenBang() &rarr; <code>Set.&lt;any&gt;</code> \| <code>null</code>
Equivalent to `flatten()`, but modifies the receiver in place.
Returns `this` if any nested `Set` was flattened, or `null` if no changes were made.
Throws `ArgumentError` if a cyclic/recursive `Set` reference is detected.

**Ruby alias:** `rb_flatten__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-flatten-21  

**Example**
```js
new Set([1, new Set([2])]).flattenBang() // => Set([1, 2])
     new Set([1, 2]).flattenBang() // => null
```
<a name="Set+merge"></a>

### set.merge(...enum_objects) &rarr; <code>Set.&lt;any&gt;</code>
Merges the elements of one or more iterable objects into the set and returns `this`.

**Ruby alias:** `rb_merge()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-merge  

| Param | Type |
| --- | --- |
| ...enum_objects | <code>Iterable.&lt;any&gt;</code> | 


**Example**
```js
new Set([1]).merge([2, 3], new Set([3, 4])) // => Set([1, 2, 3, 4])
```
<a name="Set+subtract"></a>

### set.subtract(enum_obj) &rarr; <code>Set.&lt;any&gt;</code>
Deletes every element that appears in the given iterable from the set and returns `this`.

**Ruby alias:** `rb_subtract()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-subtract  

| Param | Type |
| --- | --- |
| enum_obj | <code>Iterable.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2, 3]).subtract([2, 4]) // => Set([1, 3])
```
<a name="Set+replace"></a>

### set.replace(enum_obj) &rarr; <code>Set.&lt;any&gt;</code>
Replaces the contents of the set with the contents of the given iterable and returns `this`.

**Ruby alias:** `rb_replace()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-replace  

| Param | Type |
| --- | --- |
| enum_obj | <code>Iterable.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2]).replace([3, 4]) // => Set([3, 4])
```
<a name="Set+deleteIf"></a>

### set.deleteIf(predicate_function) &rarr; <code>Set.&lt;any&gt;</code>
Deletes every element of the set for which `predicate_function` returns truthy, and returns `this`.

**Ruby alias:** `rb_delete_if()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-delete_if  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
new Set([1, 2, 3]).deleteIf((n) => n > 1) // => Set([1])
```
<a name="Set+keepIf"></a>

### set.keepIf(predicate_function) &rarr; <code>Set.&lt;any&gt;</code>
Deletes every element of the set for which `predicate_function` returns falsy, and returns `this`.

**Ruby alias:** `rb_keep_if()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-keep_if  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
new Set([1, 2, 3]).keepIf((n) => n > 1) // => Set([2, 3])
```
<a name="Set+filterBang"></a>

### set.filterBang(predicate_function) &rarr; <code>Set.&lt;any&gt;</code> \| <code>null</code>
Equivalent to `keepIf()`, but returns `null` if no changes were made.

**Ruby aliases:** `rb_filter__b()`, `rb_select__b()`
**See**

- https://docs.ruby-lang.org/en/4.0/Set.html#method-i-filter-21
- https://docs.ruby-lang.org/en/4.0/Set.html#method-i-select-21


| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
new Set([1, 2, 3]).filterBang((n) => n > 1) // => Set([2, 3])
     new Set([1, 2, 3]).filterBang((n) => n > 0) // => null
```
<a name="Set+rejectBang"></a>

### set.rejectBang(predicate_function) &rarr; <code>Set.&lt;any&gt;</code> \| <code>null</code>
Equivalent to `deleteIf()`, but returns `null` if no changes were made.

**Ruby alias:** `rb_reject__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-reject-21  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
new Set([1, 2, 3]).rejectBang((n) => n > 1) // => Set([1])
     new Set([1, 2, 3]).rejectBang((n) => n > 5) // => null
```
<a name="Set+isSubset"></a>

### set.isSubset(other) &rarr; <code>boolean</code>
Returns `true` if the set is a subset of `other` (every element of `this` is in `other`).
Throws `ArgumentError` if `other` is not a `Set`.

**Ruby alias:** `rb_subset__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-subset-3F  

| Param | Type |
| --- | --- |
| other | <code>Set.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2]).isSubset(new Set([1, 2, 3])) // => true
```
<a name="Set+isProperSubset"></a>

### set.isProperSubset(other) &rarr; <code>boolean</code>
Returns `true` if the set is a proper subset of `other`.
Throws `ArgumentError` if `other` is not a `Set`.

**Ruby alias:** `rb_proper_subset__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-proper_subset-3F  

| Param | Type |
| --- | --- |
| other | <code>Set.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2]).isProperSubset(new Set([1, 2, 3])) // => true
     new Set([1, 2]).isProperSubset(new Set([1, 2])) // => false
```
<a name="Set+isSuperset"></a>

### set.isSuperset(other) &rarr; <code>boolean</code>
Returns `true` if the set is a superset of `other`.
Throws `ArgumentError` if `other` is not a `Set`.

**Ruby alias:** `rb_superset__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-superset-3F  

| Param | Type |
| --- | --- |
| other | <code>Set.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2, 3]).isSuperset(new Set([1, 2])) // => true
```
<a name="Set+isProperSuperset"></a>

### set.isProperSuperset(other) &rarr; <code>boolean</code>
Returns `true` if the set is a proper superset of `other`.
Throws `ArgumentError` if `other` is not a `Set`.

**Ruby alias:** `rb_proper_superset__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-proper_superset-3F  

| Param | Type |
| --- | --- |
| other | <code>Set.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2, 3]).isProperSuperset(new Set([1, 2])) // => true
     new Set([1, 2]).isProperSuperset(new Set([1, 2])) // => false
```
<a name="Set+isDisjoint"></a>

### set.isDisjoint(other) &rarr; <code>boolean</code>
Returns `true` if the set and `other` have no elements in common.
Throws `ArgumentError` if `other` is not a `Set`.

**Ruby alias:** `rb_disjoint__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-disjoint-3F  

| Param | Type |
| --- | --- |
| other | <code>Set.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2]).isDisjoint(new Set([3, 4])) // => true
```
<a name="Set+isIntersect"></a>

### set.isIntersect(other) &rarr; <code>boolean</code>
Returns `true` if the set and `other` have at least one element in common.
Throws `ArgumentError` if `other` is not a `Set`.

**Ruby alias:** `rb_intersect__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-intersect-3F  

| Param | Type |
| --- | --- |
| other | <code>Set.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2]).isIntersect(new Set([2, 3])) // => true
```
<a name="Set+addOrNull"></a>

### set.addOrNull(obj) &rarr; <code>Set.&lt;any&gt;</code> \| <code>null</code>
Adds `obj` to the set and returns `this` if `obj` was not already present,
or `null` if it was already in the set.

**Ruby alias:** `rb_add__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-add-3F  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 


**Example**
```js
new Set([1]).addOrNull(2) // => Set([1, 2])
     new Set([1]).addOrNull(1) // => null
```
<a name="Set+deleteOrNull"></a>

### set.deleteOrNull(obj) &rarr; <code>Set.&lt;any&gt;</code> \| <code>null</code>
Deletes `obj` from the set and returns `this` if `obj` was present,
or `null` if it was not in the set.

**Ruby alias:** `rb_delete__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-delete-3F  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 


**Example**
```js
new Set([1, 2]).deleteOrNull(2) // => Set([1])
     new Set([1, 2]).deleteOrNull(3) // => null
```
<a name="Set+mapSet"></a>

### set.mapSet(map_function) &rarr; <code>Array.&lt;any&gt;</code>
Maps each element of the set using `map_function` and returns a new `Array`.

**Ruby alias:** `rb_map()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-map  

| Param | Type |
| --- | --- |
| map_function | <code>function</code> | 


**Example**
```js
new Set([1, 2, 3]).mapSet((n) => n * 2) // => [2, 4, 6]
```
<a name="Set+mapBang"></a>

### set.mapBang(map_function) &rarr; <code>Set.&lt;any&gt;</code>
Replaces each element of the set with the value returned by `map_function` and returns `this`.

**Ruby aliases:** `rb_map__b()`, `rb_collect__b()`
**See**

- https://docs.ruby-lang.org/en/4.0/Set.html#method-i-map-21
- https://docs.ruby-lang.org/en/4.0/Set.html#method-i-collect-21


| Param | Type |
| --- | --- |
| map_function | <code>function</code> | 


**Example**
```js
new Set([1, 2, 3]).mapBang((n) => n * 2) // => Set([2, 4, 6])
```
<a name="Set+rejectSet"></a>

### set.rejectSet(predicate_function) &rarr; <code>Set.&lt;any&gt;</code>
Returns a new `Set` containing elements for which `predicate_function` returns falsy.

**Ruby alias:** `rb_reject()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-reject  

| Param | Type |
| --- | --- |
| predicate_function | <code>function</code> | 


**Example**
```js
new Set([1, 2, 3, 4]).rejectSet((n) => n % 2 === 0) // => Set([1, 3])
```
<a name="Set+reset"></a>

### set.reset() &rarr; <code>Set.&lt;any&gt;</code>
Resets internal state (no-op in JavaScript) and returns `this`.

**Difference to Ruby:** JavaScript `Set` uses `SameValueZero` reference identity directly and requires no hash re-indexing.

**Ruby alias:** `rb_reset()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-reset  

**Example**
```js
const s = new Set([1, 2]);
     s.reset() === s // => true
```
<a name="Set+compareByIdentity"></a>

### set.compareByIdentity() &rarr; <code>Set.&lt;any&gt;</code>
Makes the set compare its elements by identity (no-op in JavaScript) and returns `this`.

**Difference to Ruby:** JavaScript `Set` always compares objects by reference identity (`SameValueZero`) and cannot toggle structural equality.

**Ruby alias:** `rb_compare_by_identity()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-compare_by_identity  

**Example**
```js
const s = new Set([1, 2]);
     s.compareByIdentity() === s // => true
```
<a name="Set+isCompareByIdentity"></a>

### set.isCompareByIdentity() &rarr; <code>boolean</code>
Returns `true` if the set compares its elements by identity.

**Difference to Ruby:** Always returns `true` in JavaScript because `Set` always compares object references by identity (`SameValueZero`).

**Ruby alias:** `rb_compare_by_identity__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-compare_by_identity-3F  

**Example**
```js
new Set([1, 2]).isCompareByIdentity() // => true
```
<a name="Set+rb_union"></a>

### set.rb\_union(enum_obj) &rarr; <code>Set.&lt;any&gt;</code>
Ruby mirror of `Set#union`. Returns a new `Set` built by merging `this` and any iterable `enum_obj`.
Native `Set.prototype.union` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-union  

| Param | Type |
| --- | --- |
| enum_obj | <code>Iterable.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2]).rb_union([2, 3]) // => Set([1, 2, 3])
```
<a name="Set+rb_intersection"></a>

### set.rb\_intersection(enum_obj) &rarr; <code>Set.&lt;any&gt;</code>
Ruby mirror of `Set#intersection`. Returns a new `Set` containing elements common to `this` and any iterable `enum_obj`.
Native `Set.prototype.intersection` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-intersection  

| Param | Type |
| --- | --- |
| enum_obj | <code>Iterable.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2, 3]).rb_intersection([2, 3, 4]) // => Set([2, 3])
```
<a name="Set+rb_difference"></a>

### set.rb\_difference(enum_obj) &rarr; <code>Set.&lt;any&gt;</code>
Ruby mirror of `Set#difference`. Returns a new `Set` containing elements in `this` that are not in any iterable `enum_obj`.
Native `Set.prototype.difference` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-difference  

| Param | Type |
| --- | --- |
| enum_obj | <code>Iterable.&lt;any&gt;</code> | 


**Example**
```js
new Set([1, 2, 3]).rb_difference([2, 4]) // => Set([1, 3])
```
<a name="Set+rb_include__q"></a>

### set.rb\_include\_\_q(obj) &rarr; <code>boolean</code>
Ruby mirror of `Set#include?` / `Set#member?`. Returns `true` if the set contains `obj`.
Native `Set.prototype.has` is left untouched.
**See**

- https://docs.ruby-lang.org/en/4.0/Set.html#method-i-include-3F
- https://docs.ruby-lang.org/en/4.0/Set.html#method-i-member-3F


| Param | Type |
| --- | --- |
| obj | <code>any</code> | 


**Example**
```js
new Set([1, 2]).rb_include__q(2) // => true
```
<a name="Set+rb_each"></a>

### set.rb\_each(loop_function) &rarr; <code>Set.&lt;any&gt;</code>
Ruby mirror of `Set#each`. Calls `loop_function` once for each element, passing the element.
Breaks early if `loop_function` returns `false`. Returns `this`.
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-each  

| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
new Set([1, 2, 3]).rb_each((n) => console.log(n)) // => Set([1, 2, 3])
```
<a name="Set+rb_add"></a>

### set.rb\_add(obj) &rarr; <code>Set.&lt;any&gt;</code>
Ruby mirror of `Set#add`. Adds `obj` to the set and returns `this`.
Native `Set.prototype.add` is left untouched. Also registered as `rb_append`.
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-add  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 


**Example**
```js
new Set([1]).rb_add(2) // => Set([1, 2])
```
<a name="Set+rb_delete"></a>

### set.rb\_delete(obj) &rarr; <code>Set.&lt;any&gt;</code>
Ruby mirror of `Set#delete`. Deletes `obj` from the set and returns `this` (not a boolean).
Native `Set.prototype.delete` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-delete  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 


**Example**
```js
new Set([1, 2]).rb_delete(2) // => Set([1])
```
<a name="Set+rb_clear"></a>

### set.rb\_clear() &rarr; <code>Set.&lt;any&gt;</code>
Ruby mirror of `Set#clear`. Removes all elements from the set and returns `this` (not `undefined`).
Native `Set.prototype.clear` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/Set.html#method-i-clear  

**Example**
```js
new Set([1, 2]).rb_clear() // => Set([])
```
<a name="Set+rb_size"></a>

### set.rb\_size() &rarr; <code>number</code>
Ruby mirror of `Set#size` / `Set#length`. Returns the number of elements in the set.
Native `Set.prototype.size` getter is left untouched.
**See**

- https://docs.ruby-lang.org/en/4.0/Set.html#method-i-size
- https://docs.ruby-lang.org/en/4.0/Set.html#method-i-length


**Example**
```js
new Set([1, 2]).rb_size() // => 2
```
