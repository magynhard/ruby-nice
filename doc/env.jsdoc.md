<a name="Env"></a>

## Env
ENV class port of ruby.

As JavaScript does not support bracket methods, we have a getter and setter instead.

For Node.js only, does not work inside a browser.

* [Env](#Env)
    * [.get(name)](#Env.get) &rarr; <code>string</code>
    * [.set(name, value)](#Env.set) &rarr; <code>string</code>
    * [.fetch(name, [default_or_fn], [fallback_fn])](#Env.fetch) &rarr; <code>any</code>
    * [.hasKey(name)](#Env.hasKey) &rarr; <code>boolean</code>
    * [.hasValue(value)](#Env.hasValue) &rarr; <code>boolean</code>
    * [.delete(name, [fallback_fn])](#Env.delete) &rarr; <code>any</code>
    * [.getKeys()](#Env.getKeys) &rarr; <code>Array.&lt;string&gt;</code>
    * [.getValues()](#Env.getValues) &rarr; <code>Array.&lt;string&gt;</code>
    * [.isEmpty()](#Env.isEmpty) &rarr; <code>boolean</code>
    * [.getSize()](#Env.getSize) &rarr; <code>number</code>
    * [.toH([transform_fn])](#Env.toH) &rarr; <code>Object</code>
    * [.toA()](#Env.toA) &rarr; <code>Array.&lt;Array.&lt;string&gt;&gt;</code>
    * [.toS()](#Env.toS) &rarr; <code>string</code>
    * [.slice(...names)](#Env.slice) &rarr; <code>Object</code>
    * [.except(...names)](#Env.except) &rarr; <code>Object</code>
    * [.select(predicate_fn)](#Env.select) &rarr; <code>Object</code>
    * [.filter(predicate_fn)](#Env.filter) &rarr; <code>Object</code>
    * [.reject(predicate_fn)](#Env.reject) &rarr; <code>Object</code>
    * [.each(loop_function)](#Env.each) &rarr; [<code>Env</code>](#Env)
    * [.eachKey(loop_function)](#Env.eachKey) &rarr; [<code>Env</code>](#Env)
    * [.eachValue(loop_function)](#Env.eachValue) &rarr; [<code>Env</code>](#Env)
    * [.store(name, value)](#Env.store) &rarr; <code>string</code> \| <code>null</code>
    * [.selectBang(predicate_fn)](#Env.selectBang) &rarr; [<code>Env</code>](#Env) \| <code>null</code>
    * [.filterBang(predicate_fn)](#Env.filterBang) &rarr; [<code>Env</code>](#Env) \| <code>null</code>
    * [.rejectBang(predicate_fn)](#Env.rejectBang) &rarr; [<code>Env</code>](#Env) \| <code>null</code>
    * [.deleteIf(predicate_fn)](#Env.deleteIf) &rarr; [<code>Env</code>](#Env)
    * [.keepIf(predicate_fn)](#Env.keepIf) &rarr; [<code>Env</code>](#Env)
    * [.clear()](#Env.clear) &rarr; [<code>Env</code>](#Env)
    * [.replace(obj)](#Env.replace) &rarr; [<code>Env</code>](#Env)
    * [.update(...args)](#Env.update) &rarr; [<code>Env</code>](#Env)
    * [.mergeBang(...args)](#Env.mergeBang) &rarr; [<code>Env</code>](#Env)
    * [.shift()](#Env.shift) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.invert()](#Env.invert) &rarr; <code>Object</code>
    * [.key(value)](#Env.key) &rarr; <code>string</code> \| <code>null</code>
    * [.assoc(name)](#Env.assoc) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.rassoc(value)](#Env.rassoc) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.valuesAt(...names)](#Env.valuesAt) &rarr; <code>Array.&lt;(string\|null)&gt;</code>

<a name="Env.get"></a>

### Env.get(name) &rarr; <code>string</code>
Get value of given environment variable name in current process
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-5B-5D  

| Param | Type |
| --- | --- |
| name | <code>string</code> | 


**Example**
```js
// get environment variable PATH
 const path_value = Env.get('PATH');
```
<a name="Env.set"></a>

### Env.set(name, value) &rarr; <code>string</code>
Set value of given environment variable name in current process
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-5B-5D-3D  

| Param | Type |
| --- | --- |
| name | <code>string</code> | 
| value | <code>string</code> | 


**Example**
```js
// set environment variable MY_VAR to 'my_value'
Env.set('MY_VAR', 'my_value');
```
<a name="Env.fetch"></a>

### Env.fetch(name, [default_or_fn], [fallback_fn]) &rarr; <code>any</code>
Returns the value for the given environment variable `name` if found.

If not found: returns `fallback_fn(name)` if a trailing callback is given,
calls `default_or_fn(name)` or returns `default_or_fn` if a second argument is given,
or throws `KeyError` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-fetch  

| Param | Type |
| --- | --- |
| name | <code>string</code> | 
| [default_or_fn] | <code>any</code> | 
| [fallback_fn] | <code>function</code> | 


**Example**
```js
Env.fetch('PATH');
Env.fetch('MISSING_VAR', 'default'); // => 'default'
Env.fetch('MISSING_VAR', (name) => `missing:${name}`); // => 'missing:MISSING_VAR'
```
<a name="Env.hasKey"></a>

### Env.hasKey(name) &rarr; <code>boolean</code>
Returns `true` if there is an environment variable with the given `name`, `false` otherwise.
**See**

- https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-has_key-3F
- https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-key-3F
- https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-include-3F
- https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-member-3F


| Param | Type |
| --- | --- |
| name | <code>string</code> | 


**Example**
```js
Env.set('MY_VAR', '1');
Env.hasKey('MY_VAR'); // => true
Env.hasKey('NO_SUCH_VAR'); // => false
```
<a name="Env.hasValue"></a>

### Env.hasValue(value) &rarr; <code>boolean</code>
Returns `true` if there is an environment variable whose value equals `value`, `false` otherwise.

**Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
instead of returning `false`.
**See**

- https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-has_value-3F
- https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-value-3F


| Param | Type |
| --- | --- |
| value | <code>string</code> | 


**Example**
```js
Env.store('MY_VAR', 'hello');
Env.hasValue('hello'); // => true
Env.hasValue('nope'); // => false
```
<a name="Env.delete"></a>

### Env.delete(name, [fallback_fn]) &rarr; <code>any</code>
Deletes the environment variable with the given `name` if it exists and returns its previous value.

If `name` does not exist, calls `fallback_fn(name)` if provided, or returns `null`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-delete  

| Param | Type |
| --- | --- |
| name | <code>string</code> | 
| [fallback_fn] | <code>function</code> | 


**Example**
```js
Env.store('MY_VAR', 'abc');
Env.delete('MY_VAR'); // => 'abc'
Env.delete('MISSING'); // => null
Env.delete('MISSING', (name) => `none:${name}`); // => 'none:MISSING'
```
<a name="Env.getKeys"></a>

### Env.getKeys() &rarr; <code>Array.&lt;string&gt;</code>
Returns an array containing all environment variable names.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-keys  

**Example**
```js
Env.getKeys(); // => ['PATH', 'HOME', ...]
```
<a name="Env.getValues"></a>

### Env.getValues() &rarr; <code>Array.&lt;string&gt;</code>
Returns an array containing all environment variable values.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-values  

**Example**
```js
Env.getValues(); // => ['/usr/bin:...', '/home/user', ...]
```
<a name="Env.isEmpty"></a>

### Env.isEmpty() &rarr; <code>boolean</code>
Returns `true` when there are no environment variables, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-empty-3F  

**Example**
```js
Env.isEmpty(); // => false
```
<a name="Env.getSize"></a>

### Env.getSize() &rarr; <code>number</code>
Returns the count of environment variables.
**See**

- https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-size
- https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-length


**Example**
```js
Env.getSize(); // => 42
```
<a name="Env.toH"></a>

### Env.toH([transform_fn]) &rarr; <code>Object</code>
Returns a shallow plain object containing all environment variable name-value pairs.

If `transform_fn` is given, calls `transform_fn(key, value)` for each entry and uses
the returned `[new_key, new_value]` pair to build the resulting object.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-to_h  

| Param | Type |
| --- | --- |
| [transform_fn] | <code>function</code> | 


**Example**
```js
Env.toH(); // => { PATH: '...', HOME: '...' }
Env.toH((k, v) => [k.toLowerCase(), v]); // => { path: '...', home: '...' }
```
<a name="Env.toA"></a>

### Env.toA() &rarr; <code>Array.&lt;Array.&lt;string&gt;&gt;</code>
Returns the contents of `Env` as an array of `[name, value]` pairs.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-to_a  

**Example**
```js
Env.toA(); // => [['PATH', '...'], ['HOME', '...']]
```
<a name="Env.toS"></a>

### Env.toS() &rarr; <code>string</code>
Returns `'ENV'`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-to_s  

**Example**
```js
Env.toS(); // => 'ENV'
```
<a name="Env.slice"></a>

### Env.slice(...names) &rarr; <code>Object</code>
Returns a plain object containing only the entries for the given `names` that exist in `Env`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-slice  

| Param | Type |
| --- | --- |
| ...names | <code>string</code> | 


**Example**
```js
Env.store('A', '1');
Env.store('B', '2');
Env.slice('B', 'A', 'MISSING'); // => { B: '2', A: '1' }
```
<a name="Env.except"></a>

### Env.except(...names) &rarr; <code>Object</code>
Returns a plain object containing all entries from `Env` except those with keys in `names`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-except  

| Param | Type |
| --- | --- |
| ...names | <code>string</code> | 


**Example**
```js
Env.except('SECRET', 'TOKEN');
```
<a name="Env.select"></a>

### Env.select(predicate_fn) &rarr; <code>Object</code>
Returns a plain object containing entries for which `predicate_fn(key, value)` returns truthy.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-select  

| Param | Type |
| --- | --- |
| predicate_fn | <code>function</code> | 


**Example**
```js
Env.select((key, value) => key.startsWith('APP_'));
```
<a name="Env.filter"></a>

### Env.filter(predicate_fn) &rarr; <code>Object</code>
Alias for `Env.select`. Returns a plain object containing entries for which `predicate_fn(key, value)` returns truthy.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-filter  

| Param | Type |
| --- | --- |
| predicate_fn | <code>function</code> | 


**Example**
```js
Env.filter((key, value) => key.startsWith('APP_'));
```
<a name="Env.reject"></a>

### Env.reject(predicate_fn) &rarr; <code>Object</code>
Returns a plain object containing entries for which `predicate_fn(key, value)` returns falsy.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-reject  

| Param | Type |
| --- | --- |
| predicate_fn | <code>function</code> | 


**Example**
```js
Env.reject((key, value) => key.startsWith('TMP_'));
```
<a name="Env.each"></a>

### Env.each(loop_function) &rarr; [<code>Env</code>](#Env)
Iterates over each `[key, value]` pair in `Env`, passing `(key, value)` to `loop_function`.

Stops iteration early if `loop_function` returns `false`.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**

- https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-each
- https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-each_pair


| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
Env.each((key, value) => {
    if (key === 'STOP') return false;
    console.log(key, value);
});
```
<a name="Env.eachKey"></a>

### Env.eachKey(loop_function) &rarr; [<code>Env</code>](#Env)
Iterates over each environment variable name in `Env`, passing `key` to `loop_function`.

Stops iteration early if `loop_function` returns `false`.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-each_key  

| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
Env.eachKey((key) => {
    if (key === 'STOP') return false;
    console.log(key);
});
```
<a name="Env.eachValue"></a>

### Env.eachValue(loop_function) &rarr; [<code>Env</code>](#Env)
Iterates over each environment variable value in `Env`, passing `value` to `loop_function`.

Stops iteration early if `loop_function` returns `false`.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-each_value  

| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
Env.eachValue((value) => {
    if (value === 'stop') return false;
    console.log(value);
});
```
<a name="Env.store"></a>

### Env.store(name, value) &rarr; <code>string</code> \| <code>null</code>
Sets the environment variable `name` to `String(value)` and returns the stored string value.

If `value` is `null` or `undefined`, deletes the variable `name` and returns `null`.

**Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
instead of throwing `TypeError`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-store  

| Param | Type |
| --- | --- |
| name | <code>string</code> | 
| value | <code>any</code> | 


**Example**
```js
Env.store('MY_VAR', 'hello'); // => 'hello'
Env.store('MY_VAR', null); // => null (deletes MY_VAR)
```
<a name="Env.selectBang"></a>

### Env.selectBang(predicate_fn) &rarr; [<code>Env</code>](#Env) \| <code>null</code>
Deletes every environment variable for which `predicate_fn(key, value)` returns falsy.

Returns `Env` if any variables were deleted, or `null` if no changes were made.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-select-21  

| Param | Type |
| --- | --- |
| predicate_fn | <code>function</code> | 


**Example**
```js
Env.selectBang((key) => key.startsWith('KEEP_'));
```
<a name="Env.filterBang"></a>

### Env.filterBang(predicate_fn) &rarr; [<code>Env</code>](#Env) \| <code>null</code>
Alias for `Env.selectBang`. Deletes every environment variable for which `predicate_fn(key, value)` returns falsy.

Returns `Env` if any variables were deleted, or `null` if no changes were made.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-filter-21  

| Param | Type |
| --- | --- |
| predicate_fn | <code>function</code> | 


**Example**
```js
Env.filterBang((key) => key.startsWith('KEEP_'));
```
<a name="Env.rejectBang"></a>

### Env.rejectBang(predicate_fn) &rarr; [<code>Env</code>](#Env) \| <code>null</code>
Deletes every environment variable for which `predicate_fn(key, value)` returns truthy.

Returns `Env` if any variables were deleted, or `null` if no changes were made.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-reject-21  

| Param | Type |
| --- | --- |
| predicate_fn | <code>function</code> | 


**Example**
```js
Env.rejectBang((key) => key.startsWith('DROP_'));
```
<a name="Env.deleteIf"></a>

### Env.deleteIf(predicate_fn) &rarr; [<code>Env</code>](#Env)
Deletes every environment variable for which `predicate_fn(key, value)` returns truthy and returns `Env`.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-delete_if  

| Param | Type |
| --- | --- |
| predicate_fn | <code>function</code> | 


**Example**
```js
Env.deleteIf((key) => key.startsWith('DROP_'));
```
<a name="Env.keepIf"></a>

### Env.keepIf(predicate_fn) &rarr; [<code>Env</code>](#Env)
Deletes every environment variable for which `predicate_fn(key, value)` returns falsy and returns `Env`.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-keep_if  

| Param | Type |
| --- | --- |
| predicate_fn | <code>function</code> | 


**Example**
```js
Env.keepIf((key) => key.startsWith('KEEP_'));
```
<a name="Env.clear"></a>

### Env.clear() &rarr; [<code>Env</code>](#Env)
Removes all environment variables from `process.env` and returns `Env`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-clear  

**Example**
```js
Env.clear(); // => Env
```
<a name="Env.replace"></a>

### Env.replace(obj) &rarr; [<code>Env</code>](#Env)
Replaces the contents of `process.env` with the entries of `obj` and returns `Env`.

Entries whose value is `null` or `undefined` are omitted.

**Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
instead of throwing `TypeError`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-replace  

| Param | Type |
| --- | --- |
| obj | <code>Object</code> | 


**Example**
```js
Env.replace({ FOO: 'bar', BAZ: 'qux' }); // => Env
```
<a name="Env.update"></a>

### Env.update(...args) &rarr; [<code>Env</code>](#Env)
Merges entries from one or more plain objects into `process.env` and returns `Env`.

If a trailing `conflict_fn(key, old_val, new_val)` callback is provided, it is called
for keys that already exist in `process.env`, and its return value replaces the value
(deleting the variable if `null` or `undefined` is returned).

**Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
instead of throwing `TypeError`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-update  

| Param | Type |
| --- | --- |
| ...args | <code>Object</code> \| <code>function</code> | 


**Example**
```js
Env.update({ A: '1', B: '2' });
Env.update({ B: '20' }, (key, old_val, new_val) => `${old_val}:${new_val}`);
```
<a name="Env.mergeBang"></a>

### Env.mergeBang(...args) &rarr; [<code>Env</code>](#Env)
Alias for `Env.update`. Merges entries from one or more plain objects into `process.env` and returns `Env`.

**Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
instead of throwing `TypeError`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-merge-21  

| Param | Type |
| --- | --- |
| ...args | <code>Object</code> \| <code>function</code> | 


**Example**
```js
Env.mergeBang({ A: '1' });
```
<a name="Env.shift"></a>

### Env.shift() &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Removes and returns the first `[key, value]` pair from `Env`, or returns `null` if `Env` is empty.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-shift  

**Example**
```js
Env.clear();
Env.store('A', '1');
Env.shift(); // => ['A', '1']
Env.shift(); // => null
```
<a name="Env.invert"></a>

### Env.invert() &rarr; <code>Object</code>
Returns a new plain object created by using `Env` values as keys and keys as values.

If multiple keys have the same value, the later entry overwrites earlier ones.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-invert  

**Example**
```js
Env.replace({ A: '1', B: '2' });
Env.invert(); // => { '1': 'A', '2': 'B' }
```
<a name="Env.key"></a>

### Env.key(value) &rarr; <code>string</code> \| <code>null</code>
Returns the first variable name whose value equals `value`, or `null` if not found.

**Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
instead of throwing `TypeError`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-key  

| Param | Type |
| --- | --- |
| value | <code>string</code> | 


**Example**
```js
Env.replace({ A: '1', B: '2' });
Env.key('2'); // => 'B'
Env.key('9'); // => null
```
<a name="Env.assoc"></a>

### Env.assoc(name) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Searches through `Env` comparing `name` with each key. Returns `[name, value]` if found, or `null` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-assoc  

| Param | Type |
| --- | --- |
| name | <code>string</code> | 


**Example**
```js
Env.replace({ A: '1' });
Env.assoc('A'); // => ['A', '1']
Env.assoc('MISSING'); // => null
```
<a name="Env.rassoc"></a>

### Env.rassoc(value) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Searches through `Env` comparing `value` with each value. Returns `[key, value]` for the first match, or `null` otherwise.

**Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
instead of returning `null`.
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-rassoc  

| Param | Type |
| --- | --- |
| value | <code>string</code> | 


**Example**
```js
Env.replace({ A: '1', B: '2' });
Env.rassoc('2'); // => ['B', '2']
Env.rassoc('9'); // => null
```
<a name="Env.valuesAt"></a>

### Env.valuesAt(...names) &rarr; <code>Array.&lt;(string\|null)&gt;</code>
Returns an array containing the values associated with the given `names` (`null` for missing keys).
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-values_at  

| Param | Type |
| --- | --- |
| ...names | <code>string</code> | 


**Example**
```js
Env.replace({ A: '1', B: '2' });
Env.valuesAt('B', 'MISSING', 'A'); // => ['2', null, '1']
```
