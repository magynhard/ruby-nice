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
    * [.isInfinite()](#Number+isInfinite) &rarr; <code>number</code> \| <code>null</code>
    * [.divmod(divisor)](#Number+divmod) &rarr; <code>Array.&lt;number&gt;</code>
    * [.modulo(divisor)](#Number+modulo) &rarr; <code>number</code>
    * [.toF()](#Number+toF) &rarr; <code>number</code>
    * [.toI()](#Number+toI) &rarr; <code>number</code>
    * [.div(divisor)](#Number+div) &rarr; <code>number</code>
    * [.ceildiv(divisor)](#Number+ceildiv) &rarr; <code>number</code>
    * [.remainder(divisor)](#Number+remainder) &rarr; <code>number</code>
    * [.gcd(other)](#Number+gcd) &rarr; <code>number</code>
    * [.lcm(other)](#Number+lcm) &rarr; <code>number</code>
    * [.gcdlcm(other)](#Number+gcdlcm) &rarr; <code>Array.&lt;number&gt;</code>
    * [.chr([encoding])](#Number+chr) &rarr; <code>string</code>
    * [.ord()](#Number+ord) &rarr; <code>number</code>
    * [.next()](#Number+next) &rarr; <code>number</code>
    * [.succ()](#Number+succ) &rarr; <code>number</code>
    * [.pred()](#Number+pred) &rarr; <code>number</code>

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
<a name="Number+isInfinite"></a>

### number.isInfinite() &rarr; <code>number</code> \| <code>null</code>
Returns `1` if `this` is `+Infinity`, `-1` if `this` is `-Infinity`, or `null` otherwise (including finite numbers and `NaN`).

**Ruby alias:** `rb_infinite__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Float.html#method-i-infinite-3F  

**Example**
```js
(Infinity).isInfinite()
     // => 1

     (-Infinity).isInfinite()
     // => -1

     (1.0).isInfinite()
     // => null

     (NaN).isInfinite()
     // => null
```
<a name="Number+divmod"></a>

### number.divmod(divisor) &rarr; <code>Array.&lt;number&gt;</code>
Returns an array `[quotient, modulus]` obtained by dividing `this` by `divisor` using floor division.

Throws `ZeroDivisionError` when `divisor` is `0` or `-0`.
Throws `FloatDomainError` when `this` is `±Infinity` or `NaN`, or when `divisor` is `NaN`.
Normalizes `-0` in the result to `0`.

**Ruby alias:** `rb_divmod()`
**See**

- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-divmod
- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-divmod


| Param | Type |
| --- | --- |
| divisor | <code>number</code> | 


**Example**
```js
(13).divmod(4)
     // => [3, 1]

     (-13).divmod(4)
     // => [-4, 3]

     (13.5).divmod(4)
     // => [3, 1.5]
```
<a name="Number+modulo"></a>

### number.modulo(divisor) &rarr; <code>number</code>
Returns the modulus after floor division (`this - divisor * Math.floor(this / divisor)`).

Throws `ZeroDivisionError` when `divisor` is `0` or `-0`.
Returns `NaN` when `this` is `±Infinity` or `NaN`, or when `divisor` is `NaN`.
Normalizes `-0` to `0`.

**Ruby alias:** `rb_modulo()`
**See**

- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-modulo
- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-modulo


| Param | Type |
| --- | --- |
| divisor | <code>number</code> | 


**Example**
```js
(13).modulo(4)
     // => 1

     (-13).modulo(4)
     // => 3

     (11.5).modulo(3.5)
     // => 1
```
<a name="Number+toF"></a>

### number.toF() &rarr; <code>number</code>
Returns `this` as a JavaScript `number` (float).

**Ruby alias:** `rb_to_f()`
**See**

- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-to_f
- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-to_f


**Example**
```js
(5).toF()
     // => 5

     (1.5).toF()
     // => 1.5
```
<a name="Number+toI"></a>

### number.toI() &rarr; <code>number</code>
Returns `this` truncated toward zero as an integer.

Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.
Normalizes `-0` to `0`.

**Ruby alias:** `rb_to_i()`
**See**

- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-to_i
- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-to_i


**Example**
```js
(1.9).toI()
     // => 1

     (-1.9).toI()
     // => -1
```
<a name="Number+div"></a>

### number.div(divisor) &rarr; <code>number</code>
Performs integer floor division (`Math.floor(this / divisor)`).

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
Throws `ZeroDivisionError` when `divisor` is `0` or `-0`, and `FloatDomainError` when `divisor` is `NaN`.
Normalizes `-0` to `0`.

**Ruby alias:** `rb_div()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-div  

| Param | Type |
| --- | --- |
| divisor | <code>number</code> | 


**Example**
```js
(13).div(4)
     // => 3

     (-13).div(4)
     // => -4
```
<a name="Number+ceildiv"></a>

### number.ceildiv(divisor) &rarr; <code>number</code>
Performs integer ceiling division (`Math.ceil(this / divisor)`).

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
Throws `ZeroDivisionError` when `divisor` is `0` or `-0`, and `FloatDomainError` when `divisor` is `NaN`.
Normalizes `-0` to `0`.

**Ruby alias:** `rb_ceildiv()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-ceildiv  

| Param | Type |
| --- | --- |
| divisor | <code>number</code> | 


**Example**
```js
(13).ceildiv(4)
     // => 4

     (-13).ceildiv(4)
     // => -3
```
<a name="Number+remainder"></a>

### number.remainder(divisor) &rarr; <code>number</code>
Returns the remainder after truncated division (`this % divisor`), keeping the sign of `this`.

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
Throws `ZeroDivisionError` when `divisor` is `0` or `-0`.
Normalizes `-0` to `0`.

**Ruby alias:** `rb_remainder()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-remainder  

| Param | Type |
| --- | --- |
| divisor | <code>number</code> | 


**Example**
```js
(13).remainder(-4)
     // => 1

     (-13).remainder(4)
     // => -1
```
<a name="Number+gcd"></a>

### number.gcd(other) &rarr; <code>number</code>
Returns the greatest common divisor of `this` and `other` (always `>= 0`).

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
Throws `TypeError` if `other` is not an integer.

**Ruby alias:** `rb_gcd()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-gcd  

| Param | Type |
| --- | --- |
| other | <code>number</code> | 


**Example**
```js
(12).gcd(18)
     // => 6

     (-12).gcd(18)
     // => 6

     (0).gcd(0)
     // => 0
```
<a name="Number+lcm"></a>

### number.lcm(other) &rarr; <code>number</code>
Returns the least common multiple of `this` and `other` (always `>= 0`).

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
Throws `TypeError` if `other` is not an integer.

**Ruby alias:** `rb_lcm()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-lcm  

| Param | Type |
| --- | --- |
| other | <code>number</code> | 


**Example**
```js
(12).lcm(18)
     // => 36

     (0).lcm(5)
     // => 0
```
<a name="Number+gcdlcm"></a>

### number.gcdlcm(other) &rarr; <code>Array.&lt;number&gt;</code>
Returns `[this.gcd(other), this.lcm(other)]`.

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
Throws `TypeError` if `other` is not an integer.

**Ruby alias:** `rb_gcdlcm()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-gcdlcm  

| Param | Type |
| --- | --- |
| other | <code>number</code> | 


**Example**
```js
(12).gcdlcm(18)
     // => [6, 36]
```
<a name="Number+chr"></a>

### number.chr([encoding]) &rarr; <code>string</code>
Returns a one-character string corresponding to the code point of `this`.

Without `encoding`, accepts `0..255` and throws `RangeError` otherwise.
With `'UTF-8'` / `'utf-8'` / `'utf8'`, accepts `0..0x10FFFF` (excluding UTF-16 surrogates `0xD800..0xDFFF`).
Also supports `'ASCII-8BIT'` / `'BINARY'` (`0..255`) and `'US-ASCII'` / `'ASCII'` (`0..127`).
Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.

**Difference to Ruby:** JavaScript strings are UTF-16 rather than ASCII-8BIT raw byte strings for code points `128..255`, and `'utf8'` is accepted as an alias for `'UTF-8'`.

**Ruby alias:** `rb_chr()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-chr  

| Param | Type |
| --- | --- |
| [encoding] | <code>string</code> | 


**Example**
```js
(65).chr()
     // => 'A'

     (0x1F600).chr('UTF-8')
     // => '😀'
```
<a name="Number+ord"></a>

### number.ord() &rarr; <code>number</code>
Returns the integer itself (its ordinal code point).

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.

**Ruby alias:** `rb_ord()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-ord  

**Example**
```js
(65).ord()
     // => 65
```
<a name="Number+next"></a>

### number.next() &rarr; <code>number</code>
Returns the successor of the integer (`this + 1`).

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.

**Ruby alias:** `rb_next()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-next  

**Example**
```js
(1).next()
     // => 2

     (-1).next()
     // => 0
```
<a name="Number+succ"></a>

### number.succ() &rarr; <code>number</code>
Returns the successor of the integer (`this + 1`).

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.

**Ruby alias:** `rb_succ()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-succ  

**Example**
```js
(1).succ()
     // => 2

     (-1).succ()
     // => 0
```
<a name="Number+pred"></a>

### number.pred() &rarr; <code>number</code>
Returns the predecessor of the integer (`this - 1`).

Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.

**Ruby alias:** `rb_pred()`
**See**: https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-pred  

**Example**
```js
(1).pred()
     // => 0

     (0).pred()
     // => -1
```
<a name="eachIndexLoopCallback"></a>

## eachIndexLoopCallback : <code>function</code>
**Kind**: global typedef  

| Param | Type |
| --- | --- |
| index | <code>number</code> | 

