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
The object gets deep cloned, to ensure references of sub objects are not preserved.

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
Filter over all first level elements of an object
The object gets deep cloned, to ensure references of sub objects are not preserved.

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

