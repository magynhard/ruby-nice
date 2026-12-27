<a name="Number"></a>

## Number
RubyNice version to add methods directly to the class by monkey patching

* [Number](#Number)
    * [.timesWithIndex(loop_function)](#Number+timesWithIndex) &rarr; [<code>Number</code>](#Number)
    * [.isEven()](#Number+isEven) &rarr; <code>boolean</code>
    * [.isOdd()](#Number+isOdd) &rarr; <code>boolean</code>
    * [.isZero()](#Number+isZero) &rarr; <code>boolean</code>
    * [.isPositive()](#Number+isPositive) &rarr; <code>boolean</code>
    * [.isNegative()](#Number+isNegative) &rarr; <code>boolean</code>
    * [.upto(limit, loop_function)](#Number+upto) &rarr; <code>number</code>
    * [.downto(limit, loop_function)](#Number+downto) &rarr; <code>number</code>
    * [.digits([base])](#Number+digits) &rarr; <code>Array.&lt;number&gt;</code>
    * [.round([ndigits])](#Number+round) &rarr; [<code>Number</code>](#Number)
    * [.ceil([ndigits])](#Number+ceil) &rarr; [<code>Number</code>](#Number)
    * [.floor([ndigits])](#Number+floor) &rarr; [<code>Number</code>](#Number)

<a name="Number+timesWithIndex"></a>

### number.timesWithIndex(loop_function) &rarr; [<code>Number</code>](#Number)
Loops n times

Breaks if returning false

**Ruby alias:** `rb_times()`

**Returns**: [<code>Number</code>](#Number) - returns itself  
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-times  

| Param | Type |
| --- | --- |
| loop_function | [<code>eachIndexLoopCallback</code>](#eachIndexLoopCallback) | 


**Example**
```js
(5).timesWithIndex((index) => {
         if(condition) return false;
         console.log(index);
     })
```
<a name="Number+isEven"></a>

### number.isEven() &rarr; <code>boolean</code>
Returns `true` if the integer is even, `false` otherwise.

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.

**Ruby alias:** `rb_even__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-even-3F  

**Example**
```js
(4).isEven()
     // => true

     (-3).isEven()
     // => false
```
<a name="Number+isOdd"></a>

### number.isOdd() &rarr; <code>boolean</code>
Returns `true` if the integer is odd, `false` otherwise.

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.

**Ruby alias:** `rb_odd__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-odd-3F  

**Example**
```js
(3).isOdd()
     // => true

     (0).isOdd()
     // => false
```
<a name="Number+isZero"></a>

### number.isZero() &rarr; <code>boolean</code>
Returns `true` if the number is zero (`0` or `-0`), `false` otherwise.

**Ruby alias:** `rb_zero__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-zero-3F
- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-zero-3F


**Example**
```js
(0).isZero()
     // => true

     (-0).isZero()
     // => true

     (0.5).isZero()
     // => false
```
<a name="Number+isPositive"></a>

### number.isPositive() &rarr; <code>boolean</code>
Returns `true` if the number is strictly greater than `0`, `false` otherwise.

**Ruby alias:** `rb_positive__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Float.html#method-i-positive-3F  

**Example**
```js
(1).isPositive()
     // => true

     (0).isPositive()
     // => false
```
<a name="Number+isNegative"></a>

### number.isNegative() &rarr; <code>boolean</code>
Returns `true` if the number is strictly less than `0`, `false` otherwise.

**Ruby alias:** `rb_negative__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Float.html#method-i-negative-3F  

**Example**
```js
(-1).isNegative()
     // => true

     (-0).isNegative()
     // => false
```
<a name="Number+upto"></a>

### number.upto(limit, loop_function) &rarr; <code>number</code>
Iterates from `this` up to `limit` (inclusive), calling `loop_function` with each integer.

Breaks if `loop_function` returns `false`.
Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.

**Difference to Ruby:** Requires `loop_function` (no Enumerator return) and always returns the starting integer even when breaking via `return false`.

**Ruby alias:** `rb_upto()`

**Returns**: <code>number</code> - returns starting integer  
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-upto  

| Param | Type |
| --- | --- |
| limit | <code>number</code> | 
| loop_function | [<code>eachIndexLoopCallback</code>](#eachIndexLoopCallback) | 


**Example**
```js
(3).upto(5, (i) => {
         console.log(i);
     })
     // => 3
```
<a name="Number+downto"></a>

### number.downto(limit, loop_function) &rarr; <code>number</code>
Iterates from `this` down to `limit` (inclusive), calling `loop_function` with each integer.

Breaks if `loop_function` returns `false`.
Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.

**Difference to Ruby:** Requires `loop_function` (no Enumerator return) and always returns the starting integer even when breaking via `return false`.

**Ruby alias:** `rb_downto()`

**Returns**: <code>number</code> - returns starting integer  
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-downto  

| Param | Type |
| --- | --- |
| limit | <code>number</code> | 
| loop_function | [<code>eachIndexLoopCallback</code>](#eachIndexLoopCallback) | 


**Example**
```js
(5).downto(3, (i) => {
         console.log(i);
     })
     // => 5
```
<a name="Number+digits"></a>

### number.digits([base]) &rarr; <code>Array.&lt;number&gt;</code>
Returns an array of digits of the integer in the given `base` (default `10`),
ordered from least-significant digit to most-significant digit.

Throws `NoMethodError` for non-integers, `Math::DomainError` for negative integers,
and `ArgumentError` if `base < 2`.

**Ruby alias:** `rb_digits()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-digits  

| Param | Type | Default |
| --- | --- | --- |
| [base] | <code>number</code> | <code>10</code> | 


**Example**
```js
(12345).digits()
     // => [5, 4, 3, 2, 1]

     (255).digits(16)
     // => [15, 15]
```
<a name="Number+round"></a>

### number.round([ndigits]) &rarr; [<code>Number</code>](#Number)
Rounds the number to a given precision in decimal digits (default `0`), rounding half away from zero.

Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity` when `ndigits <= 0`
(returns the special float unchanged when `ndigits > 0`).
Normalizes `-0` to `0`.

**Difference to Ruby:** `half` keyword option is not supported (always rounds half away from zero); `-0` is normalized to `0`.

**Ruby alias:** `rb_round()`
**See**

- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-round
- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-round


| Param | Type | Default |
| --- | --- | --- |
| [ndigits] | <code>number</code> | <code>0</code> | 


**Example**
```js
(5.6).round()
     // => 6

     (-2.5).round()
     // => -3

     (1.005).round(2)
     // => 1.01

     (1234.5).round(-2)
     // => 1200
```
<a name="Number+ceil"></a>

### number.ceil([ndigits]) &rarr; [<code>Number</code>](#Number)
Returns the smallest number greater than or equal to `this` with a precision of `ndigits` decimal digits (default `0`).

Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity` when `ndigits <= 0`
(returns the special float unchanged when `ndigits > 0`).
Normalizes `-0` to `0`.

**Ruby alias:** `rb_ceil()`
**See**

- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-ceil
- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-ceil


| Param | Type | Default |
| --- | --- | --- |
| [ndigits] | <code>number</code> | <code>0</code> | 


**Example**
```js
(5.1).ceil()
     // => 6

     (-0.5).ceil()
     // => 0

     (1.2345).ceil(2)
     // => 1.24
```
<a name="Number+floor"></a>

### number.floor([ndigits]) &rarr; [<code>Number</code>](#Number)
Returns the largest number less than or equal to `this` with a precision of `ndigits` decimal digits (default `0`).

Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity` when `ndigits <= 0`
(returns the special float unchanged when `ndigits > 0`).
Normalizes `-0` to `0`.

**Ruby alias:** `rb_floor()`
**See**

- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-floor
- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-floor


| Param | Type | Default |
| --- | --- | --- |
| [ndigits] | <code>number</code> | <code>0</code> | 


**Example**
```js
(5.7).floor()
     // => 5

     (-0.5).floor()
     // => -1

     (-1.2345).floor(2)
     // => -1.24
```
<a name="eachIndexLoopCallback"></a>

## eachIndexLoopCallback : <code>function</code>
**Kind**: global typedef  

| Param | Type |
| --- | --- |
| index | <code>number</code> | 

