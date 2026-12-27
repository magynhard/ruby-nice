<a name="Object"></a>

## Object
RubyNice version to add methods directly to the class by monkey patching

* [Object](#Object)
    * [.eachWithIndex(loop_function)](#Object+eachWithIndex) &rarr; <code>Object.&lt;any&gt;</code>
    * [.mapObject(loop_function)](#Object+mapObject) &rarr; <code>Array.&lt;any&gt;</code>
    * [.filterObject(loop_function)](#Object+filterObject) &rarr; [<code>Object</code>](#Object)
    * [.getFirst()](#Object+getFirst) &rarr; [<code>Object</code>](#Object)
    * [.getLast()](#Object+getLast) &rarr; [<code>Object</code>](#Object)
    * [.getSample()](#Object+getSample) &rarr; [<code>Object</code>](#Object)
    * [.rejectObject(loop_function)](#Object+rejectObject) &rarr; [<code>Object</code>](#Object)
    * [.compactObject()](#Object+compactObject) &rarr; [<code>Object</code>](#Object)
    * [.isEmptyObject()](#Object+isEmptyObject) &rarr; <code>boolean</code>
    * [.sliceObject(...keys)](#Object+sliceObject) &rarr; [<code>Object</code>](#Object)
    * [.exceptObject(...keys)](#Object+exceptObject) &rarr; [<code>Object</code>](#Object)
    * [.invertObject()](#Object+invertObject) &rarr; [<code>Object</code>](#Object)
    * [.digObject(...keys)](#Object+digObject) &rarr; <code>any</code>
    * [.transformKeysObject(map_or_fn, [fallback_fn])](#Object+transformKeysObject) &rarr; [<code>Object</code>](#Object)
    * [.transformValuesObject(loop_function)](#Object+transformValuesObject) &rarr; [<code>Object</code>](#Object)
    * [.fetchObject(key, [default_or_fn], [fallback_fn])](#Object+fetchObject) &rarr; <code>any</code>
    * [.hasAnyObject([pattern_or_fn])](#Object+hasAnyObject) &rarr; <code>boolean</code>
    * [.assocObject(key)](#Object+assocObject) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.rassocObject(value)](#Object+rassocObject) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.clearObject()](#Object+clearObject) &rarr; [<code>Object</code>](#Object)
    * [.compactBangObject()](#Object+compactBangObject) &rarr; [<code>Object</code>](#Object) \| <code>null</code>
    * [.deleteIfObject(loop_function)](#Object+deleteIfObject) &rarr; [<code>Object</code>](#Object)
    * [.keepIfObject(loop_function)](#Object+keepIfObject) &rarr; [<code>Object</code>](#Object)
    * [.filterBangObject(loop_function)](#Object+filterBangObject) &rarr; [<code>Object</code>](#Object) \| <code>null</code>
    * [.rejectBangObject(loop_function)](#Object+rejectBangObject) &rarr; [<code>Object</code>](#Object) \| <code>null</code>
    * [.eachObject(loop_function)](#Object+eachObject) &rarr; [<code>Object</code>](#Object)
    * [.eachPairObject(loop_function)](#Object+eachPairObject) &rarr; [<code>Object</code>](#Object)
    * [.eachKeyObject(loop_function)](#Object+eachKeyObject) &rarr; [<code>Object</code>](#Object)
    * [.eachValueObject(loop_function)](#Object+eachValueObject) &rarr; [<code>Object</code>](#Object)
    * [.fetchValuesObject(...keys_and_optional_fn)](#Object+fetchValuesObject) &rarr; <code>Array.&lt;any&gt;</code>
    * [.flattenObject([level])](#Object+flattenObject) &rarr; <code>Array.&lt;any&gt;</code>
    * [.hasValueObject(value)](#Object+hasValueObject) &rarr; <code>boolean</code>
    * [.keyObject(value)](#Object+keyObject) &rarr; <code>string</code> \| <code>null</code>
    * [.sizeObject()](#Object+sizeObject) &rarr; <code>number</code>
    * [.replaceObject(other)](#Object+replaceObject) &rarr; [<code>Object</code>](#Object)
    * [.shiftObject()](#Object+shiftObject) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
    * [.storeObject(key, value)](#Object+storeObject) &rarr; <code>any</code>
    * [.toHObject([loop_function])](#Object+toHObject) &rarr; [<code>Object</code>](#Object)
    * [.toSObject()](#Object+toSObject) &rarr; <code>string</code>
    * [.transformKeysBangObject(map_or_fn, [fallback_fn])](#Object+transformKeysBangObject) &rarr; [<code>Object</code>](#Object)
    * [.transformValuesBangObject(loop_function)](#Object+transformValuesBangObject) &rarr; [<code>Object</code>](#Object)
    * [.valuesAtObject(...keys)](#Object+valuesAtObject) &rarr; <code>Array.&lt;any&gt;</code>

<a name="Object+eachWithIndex"></a>

### object.eachWithIndex(loop_function) &rarr; <code>Object.&lt;any&gt;</code>
Iterates over all elements of the object

Breaks if returning false

**Ruby alias:** `rb_each_with_index()`

**Returns**: <code>Object.&lt;any&gt;</code> - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_with_index  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) \| <code>eachArrayLoopCallback</code> | 


**Example**
```js
{ a: 'one', b: 'two', c: 'three'}.eachWithIndex((key, value, index) => {
         if(condition) return false;
         console.log(key, value);
     })
```
<a name="Object+mapObject"></a>

### object.mapObject(loop_function) &rarr; <code>Array.&lt;any&gt;</code>
Maps over all first level elements of an object.
Nested objects, functions, and symbols are passed by shallow reference.

**Ruby alias:** `rb_map()`

**Returns**: <code>Array.&lt;any&gt;</code> - new array of the callback results  
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-map  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
{ a: 'one', b: 'two', c: 'three'}.mapObject((key, value, index) => {
         return value;
     })
     // => ['one','two','three']
```
<a name="Object+filterObject"></a>

### object.filterObject(loop_function) &rarr; [<code>Object</code>](#Object)
Filter over all first level elements of an object.
Nested objects, functions, and symbols are preserved by shallow reference in the new object.

**Ruby aliases:** `rb_filter()`, `rb_select()`

**Returns**: [<code>Object</code>](#Object) - new object with the entries the callback returned truthy for  
**See**

- https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-select
- https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-filter


| Param | Type |
| --- | --- |
| loop_function | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
{ a: 'one', b: 'two', c: 'three'}.filterObject((key, value, index) => {
         return value.length === 3;
     })
     // => {a: 'one', b: 'two'}
```
<a name="Object+getFirst"></a>

### object.getFirst() &rarr; [<code>Object</code>](#Object)
Returns the first element of the object

**Ruby alias:** `rb_first()`
**See**: https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-first  

**Example**
```js
{ a: 'one', b: 'two', c: 'three'}.getFirst()
     // => { a: 'one' }
```
<a name="Object+getLast"></a>

### object.getLast() &rarr; [<code>Object</code>](#Object)
Returns the last element of the object

**Example**
```js
{ a: 'one', b: 'two', c: 'three'}.getLast()
     // => { c: 'three' }
```
<a name="Object+getSample"></a>

### object.getSample() &rarr; [<code>Object</code>](#Object)
Returns a random element of the object

**Example**
```js
{ a: 'one', b: 'two', c: 'three'}.getSample() // => { b: 'two' }
```
<a name="Object+rejectObject"></a>

### object.rejectObject(loop_function) &rarr; [<code>Object</code>](#Object)
Returns a new object containing entries for which the callback returns falsy

**Ruby alias:** `rb_reject()`

**Returns**: [<code>Object</code>](#Object) - new object without the rejected entries  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-reject  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
{ a: 1, b: 2, c: 3 }.rejectObject((key, value) => value > 1)
     // => { a: 1 }
```
<a name="Object+compactObject"></a>

### object.compactObject() &rarr; [<code>Object</code>](#Object)
Returns a new object with all null and undefined values removed

**Difference to Ruby:** Removes both `null` and `undefined` values.

**Ruby alias:** `rb_compact()`

**Returns**: [<code>Object</code>](#Object) - new object without nullish values  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-compact  

**Example**
```js
{ a: 1, b: null, c: false, d: undefined }.compactObject()
     // => { a: 1, c: false }
```
<a name="Object+isEmptyObject"></a>

### object.isEmptyObject() &rarr; <code>boolean</code>
Returns true if the object has no own enumerable keys

**Ruby alias:** `rb_empty__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-empty-3F  

**Example**
```js
{}.isEmptyObject() // => true
     { a: 1 }.isEmptyObject() // => false
```
<a name="Object+sliceObject"></a>

### object.sliceObject(...keys) &rarr; [<code>Object</code>](#Object)
Returns a new object containing only the given own keys present in the object

**Ruby alias:** `rb_slice()`

**Returns**: [<code>Object</code>](#Object) - new object with only the selected keys  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-slice  

| Param | Type |
| --- | --- |
| ...keys | <code>string</code> | 


**Example**
```js
{ a: 1, b: 2, c: 3 }.sliceObject('c', 'a', 'missing')
     // => { c: 3, a: 1 }
```
<a name="Object+exceptObject"></a>

### object.exceptObject(...keys) &rarr; [<code>Object</code>](#Object)
Returns a new object excluding the given keys

**Ruby alias:** `rb_except()`

**Returns**: [<code>Object</code>](#Object) - new object without the excluded keys  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-except  

| Param | Type |
| --- | --- |
| ...keys | <code>string</code> | 


**Example**
```js
{ a: 1, b: 2, c: 3 }.exceptObject('b', 'missing')
     // => { a: 1, c: 3 }
```
<a name="Object+invertObject"></a>

### object.invertObject() &rarr; [<code>Object</code>](#Object)
Returns a new object with keys and values swapped

**Difference to Ruby:** JavaScript object keys are coerced to strings.

**Ruby alias:** `rb_invert()`

**Returns**: [<code>Object</code>](#Object) - new object with values as keys and keys as values  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-invert  

**Example**
```js
{ a: 1, b: 2, c: 1 }.invertObject()
     // => { '1': 'c', '2': 'b' }
```
<a name="Object+digObject"></a>

### object.digObject(...keys) &rarr; <code>any</code>
Extracts the nested value specified by the sequence of keys

**Ruby alias:** `rb_dig()`

**Returns**: <code>any</code> - nested value or null if any intermediate key is missing or nullish  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-dig  

| Param | Type |
| --- | --- |
| ...keys | <code>string</code> \| <code>number</code> | 


**Example**
```js
{ a: { b: [10, 20, 30] } }.digObject('a', 'b', -1)
     // => 30
```
<a name="Object+transformKeysObject"></a>

### object.transformKeysObject(map_or_fn, [fallback_fn]) &rarr; [<code>Object</code>](#Object)
Returns a new object with keys transformed by a mapping object, callback, or both

**Difference to Ruby:** JavaScript object keys are coerced to strings.

**Ruby alias:** `rb_transform_keys()`

**Returns**: [<code>Object</code>](#Object) - new object with transformed keys  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-transform_keys  

| Param | Type |
| --- | --- |
| map_or_fn | [<code>Object</code>](#Object) \| [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 
| [fallback_fn] | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
{ a: 1, b: 2 }.transformKeysObject((key) => key.toUpperCase())
     // => { A: 1, B: 2 }
     { a: 1, b: 2, c: 3 }.transformKeysObject({ a: 'x' }, (key) => `${key}!`)
     // => { x: 1, 'b!': 2, 'c!': 3 }
```
<a name="Object+transformValuesObject"></a>

### object.transformValuesObject(loop_function) &rarr; [<code>Object</code>](#Object)
Returns a new object with values transformed by the callback

**Ruby alias:** `rb_transform_values()`

**Returns**: [<code>Object</code>](#Object) - new object with transformed values  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-transform_values  

| Param | Type |
| --- | --- |
| loop_function | [<code>transformValuesObjectCallback</code>](#transformValuesObjectCallback) | 


**Example**
```js
{ a: 1, b: 2 }.transformValuesObject((value) => value * 10)
     // => { a: 10, b: 20 }
```
<a name="Object+fetchObject"></a>

### object.fetchObject(key, [default_or_fn], [fallback_fn]) &rarr; <code>any</code>
Returns the value for the given key, or a fallback value/callback result if missing, or throws KeyError

**Ruby alias:** `rb_fetch()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-fetch  

| Param | Type |
| --- | --- |
| key | <code>string</code> | 
| [default_or_fn] | <code>any</code> | 
| [fallback_fn] | <code>function</code> | 


**Example**
```js
{ a: 1 }.fetchObject('a') // => 1
     { a: 1 }.fetchObject('b', 42) // => 42
     { a: 1 }.fetchObject('b', (key) => `missing:${key}`) // => 'missing:b'
```
<a name="Object+hasAnyObject"></a>

### object.hasAnyObject([pattern_or_fn]) &rarr; <code>boolean</code>
Returns true if the object has any entry matching an optional predicate or `[key, value]` pattern.
Without arguments, returns true if the object has at least one own enumerable key.

**Ruby alias:** `rb_any__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-any-3F  

| Param | Type |
| --- | --- |
| [pattern_or_fn] | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) \| <code>Array</code> \| <code>function</code> | 


**Example**
```js
{}.hasAnyObject() // => false
     { a: 1, b: 2 }.hasAnyObject((key, value) => value === 2) // => true
     { a: 1, b: 2 }.hasAnyObject(['b', 2]) // => true
```
<a name="Object+assocObject"></a>

### object.assocObject(key) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Searches the object for the given own key and returns `[key, value]`, or `null` if not found.

**Ruby alias:** `rb_assoc()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-assoc  

| Param | Type |
| --- | --- |
| key | <code>string</code> \| <code>number</code> \| <code>symbol</code> | 


**Example**
```js
{ a: 1, b: 2 }.assocObject('b') // => ['b', 2]
     { a: 1, b: 2 }.assocObject('z') // => null
```
<a name="Object+rassocObject"></a>

### object.rassocObject(value) &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Searches the object for the first entry whose value equals `value` and returns `[key, value]`, or `null`.

**Ruby alias:** `rb_rassoc()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-rassoc  

| Param | Type |
| --- | --- |
| value | <code>any</code> | 


**Example**
```js
{ a: 1, b: 2, c: 2 }.rassocObject(2) // => ['b', 2]
     { a: 1, b: 2 }.rassocObject(9) // => null
```
<a name="Object+clearObject"></a>

### object.clearObject() &rarr; [<code>Object</code>](#Object)
Removes all own enumerable key-value pairs from the object in place and returns the object.

**Ruby alias:** `rb_clear()`

**Returns**: [<code>Object</code>](#Object) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-clear  

**Example**
```js
const obj = { a: 1, b: 2 };
     obj.clearObject(); // => {}
```
<a name="Object+compactBangObject"></a>

### object.compactBangObject() &rarr; [<code>Object</code>](#Object) \| <code>null</code>
Removes all own entries with `null` or `undefined` values in place.
Returns itself if any entry was removed, or `null` if unchanged.

**Difference to Ruby:** Removes both `null` and `undefined` values.

**Ruby alias:** `rb_compact__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-compact-21  

**Example**
```js
const obj = { a: 1, b: null };
     obj.compactBangObject(); // => { a: 1 }
     ({ a: 1 }).compactBangObject(); // => null
```
<a name="Object+deleteIfObject"></a>

### object.deleteIfObject(loop_function) &rarr; [<code>Object</code>](#Object)
Deletes every own entry for which the callback returns a Ruby-truthy value and returns the object.

**Ruby alias:** `rb_delete_if()`

**Returns**: [<code>Object</code>](#Object) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-delete_if  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
{ a: 1, b: 2, c: 3 }.deleteIfObject((key, value) => value >= 2)
     // => { a: 1 }
```
<a name="Object+keepIfObject"></a>

### object.keepIfObject(loop_function) &rarr; [<code>Object</code>](#Object)
Deletes every own entry for which the callback returns a Ruby-falsy value and returns the object.

**Ruby alias:** `rb_keep_if()`

**Returns**: [<code>Object</code>](#Object) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-keep_if  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
{ a: 1, b: 2, c: 3 }.keepIfObject((key, value) => value >= 2)
     // => { b: 2, c: 3 }
```
<a name="Object+filterBangObject"></a>

### object.filterBangObject(loop_function) &rarr; [<code>Object</code>](#Object) \| <code>null</code>
Deletes every own entry for which the callback returns a Ruby-falsy value.
Returns itself if any entry was removed, or `null` if unchanged.

**Ruby aliases:** `rb_filter__b()`, `rb_select__b()`
**See**

- https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-filter-21
- https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-select-21


| Param | Type |
| --- | --- |
| loop_function | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
({ a: 1, b: 2 }).filterBangObject((key, value) => value > 1) // => { b: 2 }
     ({ a: 2 }).filterBangObject((key, value) => value > 1) // => null
```
<a name="Object+rejectBangObject"></a>

### object.rejectBangObject(loop_function) &rarr; [<code>Object</code>](#Object) \| <code>null</code>
Deletes every own entry for which the callback returns a Ruby-truthy value.
Returns itself if any entry was removed, or `null` if unchanged.

**Ruby alias:** `rb_reject__b()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-reject-21  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
({ a: 1, b: 2 }).rejectBangObject((key, value) => value > 1) // => { a: 1 }
     ({ a: 1 }).rejectBangObject((key, value) => value > 1) // => null
```
<a name="Object+eachObject"></a>

### object.eachObject(loop_function) &rarr; [<code>Object</code>](#Object)
Calls `loop_function(key, value, index)` for each own entry and returns the object.
Stops iterating if the callback returns `false`.

**Ruby alias:** `rb_each()`

**Returns**: [<code>Object</code>](#Object) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-each  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
{ a: 1, b: 2 }.eachObject((key, value) => console.log(key, value))
```
<a name="Object+eachPairObject"></a>

### object.eachPairObject(loop_function) &rarr; [<code>Object</code>](#Object)
Calls `loop_function(key, value, index)` for each own entry and returns the object.
Stops iterating if the callback returns `false`.

**Ruby alias:** `rb_each_pair()`

**Returns**: [<code>Object</code>](#Object) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-each_pair  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
{ a: 1, b: 2 }.eachPairObject((key, value) => console.log(key, value))
```
<a name="Object+eachKeyObject"></a>

### object.eachKeyObject(loop_function) &rarr; [<code>Object</code>](#Object)
Calls `loop_function(key, index)` for each own key and returns the object.
Stops iterating if the callback returns `false`.

**Ruby alias:** `rb_each_key()`

**Returns**: [<code>Object</code>](#Object) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-each_key  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachKeyObjectCallback</code>](#eachKeyObjectCallback) | 


**Example**
```js
{ a: 1, b: 2 }.eachKeyObject((key) => console.log(key))
```
<a name="Object+eachValueObject"></a>

### object.eachValueObject(loop_function) &rarr; [<code>Object</code>](#Object)
Calls `loop_function(value, index)` for each own value and returns the object.
Stops iterating if the callback returns `false`.

**Ruby alias:** `rb_each_value()`

**Returns**: [<code>Object</code>](#Object) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-each_value  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachValueObjectCallback</code>](#eachValueObjectCallback) | 


**Example**
```js
{ a: 1, b: 2 }.eachValueObject((value) => console.log(value))
```
<a name="Object+fetchValuesObject"></a>

### object.fetchValuesObject(...keys_and_optional_fn) &rarr; <code>Array.&lt;any&gt;</code>
Returns an array containing the values associated with the given keys.
An optional trailing callback function supplies fallback values for missing keys;
otherwise missing keys throw `KeyError`.

**Ruby alias:** `rb_fetch_values()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-fetch_values  

| Param | Type |
| --- | --- |
| ...keys_and_optional_fn | <code>any</code> | 


**Example**
```js
{ a: 1, b: 2 }.fetchValuesObject('b', 'a') // => [2, 1]
     { a: 1 }.fetchValuesObject('a', 'z', (key) => `missing:${key}`) // => [1, 'missing:z']
```
<a name="Object+flattenObject"></a>

### object.flattenObject([level]) &rarr; <code>Array.&lt;any&gt;</code>
Returns a new array that is a one-dimensional flattening of the object's key-value pairs.
Only `Array` values are flattened recursively up to `level` (default `1`, negative flattens fully, `0` returns entries).

**Ruby alias:** `rb_flatten()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-flatten  

| Param | Type | Default |
| --- | --- | --- |
| [level] | <code>number</code> | <code>1</code> | 


**Example**
```js
{ a: 1, b: [2, [3, 4]] }.flattenObject() // => ['a', 1, 'b', [2, [3, 4]]]
     { a: 1, b: [2, [3, 4]] }.flattenObject(2) // => ['a', 1, 'b', 2, [3, 4]]
     { a: 1, b: [2, [3, 4]] }.flattenObject(-1) // => ['a', 1, 'b', 2, 3, 4]
```
<a name="Object+hasValueObject"></a>

### object.hasValueObject(value) &rarr; <code>boolean</code>
Returns true if the given value is present for any own key in the object.

**Ruby aliases:** `rb_has_value__q()`, `rb_value__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-has_value-3F
- https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-value-3F


| Param | Type |
| --- | --- |
| value | <code>any</code> | 


**Example**
```js
{ a: 1, b: 2 }.hasValueObject(2) // => true
     { a: 1, b: 2 }.hasValueObject(9) // => false
```
<a name="Object+keyObject"></a>

### object.keyObject(value) &rarr; <code>string</code> \| <code>null</code>
Returns the first own key whose value equals `value`, or `null` if not found.

**Ruby alias:** `rb_key()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-key  

| Param | Type |
| --- | --- |
| value | <code>any</code> | 


**Example**
```js
{ a: 1, b: 2, c: 2 }.keyObject(2) // => 'b'
     { a: 1, b: 2 }.keyObject(9) // => null
```
<a name="Object+sizeObject"></a>

### object.sizeObject() &rarr; <code>number</code>
Returns the number of own enumerable key-value pairs in the object.

**Ruby aliases:** `rb_size()`, `rb_length()`
**See**

- https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-size
- https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-length


**Example**
```js
{ a: 1, b: 2 }.sizeObject() // => 2
     {}.sizeObject() // => 0
```
<a name="Object+replaceObject"></a>

### object.replaceObject(other) &rarr; [<code>Object</code>](#Object)
Replaces the own enumerable contents of the object with those of `other` in place and returns the object.

**Ruby alias:** `rb_replace()`

**Returns**: [<code>Object</code>](#Object) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-replace  

| Param | Type |
| --- | --- |
| other | [<code>Object</code>](#Object) | 


**Example**
```js
const obj = { a: 1 };
     obj.replaceObject({ x: 9 }); // => { x: 9 }
```
<a name="Object+shiftObject"></a>

### object.shiftObject() &rarr; <code>Array.&lt;any&gt;</code> \| <code>null</code>
Removes the first own enumerable key-value pair and returns `[key, value]`, or `null` if empty.

**Ruby alias:** `rb_shift()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-shift  

**Example**
```js
const obj = { a: 1, b: 2 };
     obj.shiftObject(); // => ['a', 1]
     ({}).shiftObject(); // => null
```
<a name="Object+storeObject"></a>

### object.storeObject(key, value) &rarr; <code>any</code>
Associates `value` with `key` on the object using `Object.defineProperty` and returns `value`.

**Ruby alias:** `rb_store()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-store  

| Param | Type |
| --- | --- |
| key | <code>string</code> \| <code>number</code> \| <code>symbol</code> | 
| value | <code>any</code> | 


**Example**
```js
const obj = {};
     obj.storeObject('a', 42); // => 42
```
<a name="Object+toHObject"></a>

### object.toHObject([loop_function]) &rarr; [<code>Object</code>](#Object)
Returns the object itself when called with no arguments, or a new object constructed from
`[new_key, new_value]` pairs returned by `loop_function(key, value, index)`.

**Ruby alias:** `rb_to_h()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-to_h  

| Param | Type |
| --- | --- |
| [loop_function] | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
const obj = { a: 1, b: 2 };
     obj.toHObject() === obj // => true
     obj.toHObject((key, value) => [key.toUpperCase(), value * 2]) // => { A: 2, B: 4 }
```
<a name="Object+toSObject"></a>

### object.toSObject() &rarr; <code>string</code>
Returns a Ruby-style hash string representation of the object's own enumerable entries.

**Difference to Ruby:** Keys are formatted as JSON-quoted strings with `=>`, and `null`/`undefined`
values render literally instead of `nil`.

**Ruby alias:** `rb_to_s()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-to_s  

**Example**
```js
({}).toSObject() // => '{}'
     ({ a: 1, b: 'hi' }).toSObject() // => '{"a" => 1, "b" => "hi"}'
```
<a name="Object+transformKeysBangObject"></a>

### object.transformKeysBangObject(map_or_fn, [fallback_fn]) &rarr; [<code>Object</code>](#Object)
Transforms the object's own keys in place using a mapping object, callback, or both, and returns the object.

**Difference to Ruby:** JavaScript object keys are coerced to strings.

**Ruby alias:** `rb_transform_keys__b()`

**Returns**: [<code>Object</code>](#Object) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-transform_keys-21  

| Param | Type |
| --- | --- |
| map_or_fn | [<code>Object</code>](#Object) \| [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 
| [fallback_fn] | [<code>eachObjectLoopCallback</code>](#eachObjectLoopCallback) | 


**Example**
```js
const obj = { a: 1, b: 2 };
     obj.transformKeysBangObject((key) => key.toUpperCase()); // => { A: 1, B: 2 }
```
<a name="Object+transformValuesBangObject"></a>

### object.transformValuesBangObject(loop_function) &rarr; [<code>Object</code>](#Object)
Transforms the object's own values in place using the callback and returns the object.

**Ruby alias:** `rb_transform_values__b()`

**Returns**: [<code>Object</code>](#Object) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-transform_values-21  

| Param | Type |
| --- | --- |
| loop_function | [<code>transformValuesObjectCallback</code>](#transformValuesObjectCallback) | 


**Example**
```js
const obj = { a: 1, b: 2 };
     obj.transformValuesBangObject((value) => value * 10); // => { a: 10, b: 20 }
```
<a name="Object+valuesAtObject"></a>

### object.valuesAtObject(...keys) &rarr; <code>Array.&lt;any&gt;</code>
Returns an array containing the own values associated with the given keys, using `null` for missing keys.

**Ruby alias:** `rb_values_at()`
**See**: https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-values_at  

| Param | Type |
| --- | --- |
| ...keys | <code>string</code> \| <code>number</code> \| <code>symbol</code> | 


**Example**
```js
{ a: 1, b: 2 }.valuesAtObject('b', 'missing', 'a') // => [2, null, 1]
```
<a name="eachObjectLoopCallback"></a>

## eachObjectLoopCallback : <code>function</code>
**Kind**: global typedef  

| Param | Type |
| --- | --- |
| key | <code>any</code> | 
| value | <code>any</code> | 
| index | <code>number</code> | 

<a name="transformValuesObjectCallback"></a>

## transformValuesObjectCallback : <code>function</code>
**Kind**: global typedef  

| Param | Type |
| --- | --- |
| value | <code>any</code> | 
| key | <code>string</code> | 
| index | <code>number</code> | 

<a name="eachKeyObjectCallback"></a>

## eachKeyObjectCallback : <code>function</code>
**Kind**: global typedef  

| Param | Type |
| --- | --- |
| key | <code>string</code> | 
| index | <code>number</code> | 

<a name="eachValueObjectCallback"></a>

## eachValueObjectCallback : <code>function</code>
**Kind**: global typedef  

| Param | Type |
| --- | --- |
| value | <code>any</code> | 
| index | <code>number</code> | 

