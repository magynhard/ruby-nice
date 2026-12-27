<a name="RubyNice.Math"></a>

## RubyNice.Math
Math module port of Ruby.

Provides Ruby 4.0 `Math` constants and trigonometric, logarithmic, hyperbolic,
error, and gamma functions in both Node.js and browser environments.

Also hybrid-patches `globalThis.Math`: registers `Math.rb_<name>()` mirrors
for all 28 methods and adds the 6 methods missing from native JS `Math`
(`erf`, `erfc`, `frexp`, `gamma`, `ldexp`, `lgamma`), leaving all 22 native
JS `Math` methods untouched.

* [RubyNice.Math](#RubyNice.Math)
    * [.E](#RubyNice.Math.E) : <code>number</code>
    * [.PI](#RubyNice.Math.PI) : <code>number</code>
    * [.acos(x)](#RubyNice.Math.acos) &rarr; <code>number</code>
    * [.acosh(x)](#RubyNice.Math.acosh) &rarr; <code>number</code>
    * [.asin(x)](#RubyNice.Math.asin) &rarr; <code>number</code>
    * [.asinh(x)](#RubyNice.Math.asinh) &rarr; <code>number</code>
    * [.atan(x)](#RubyNice.Math.atan) &rarr; <code>number</code>
    * [.atan2(y, x)](#RubyNice.Math.atan2) &rarr; <code>number</code>
    * [.atanh(x)](#RubyNice.Math.atanh) &rarr; <code>number</code>
    * [.cbrt(x)](#RubyNice.Math.cbrt) &rarr; <code>number</code>
    * [.cos(x)](#RubyNice.Math.cos) &rarr; <code>number</code>
    * [.cosh(x)](#RubyNice.Math.cosh) &rarr; <code>number</code>
    * [.erf(x)](#RubyNice.Math.erf) &rarr; <code>number</code>
    * [.erfc(x)](#RubyNice.Math.erfc) &rarr; <code>number</code>
    * [.exp(x)](#RubyNice.Math.exp) &rarr; <code>number</code>
    * [.expm1(x)](#RubyNice.Math.expm1) &rarr; <code>number</code>
    * [.frexp(x)](#RubyNice.Math.frexp) &rarr; <code>Array.&lt;number&gt;</code>
    * [.gamma(x)](#RubyNice.Math.gamma) &rarr; <code>number</code>
    * [.hypot(x, y)](#RubyNice.Math.hypot) &rarr; <code>number</code>
    * [.ldexp(fraction, exponent)](#RubyNice.Math.ldexp) &rarr; <code>number</code>
    * [.lgamma(x)](#RubyNice.Math.lgamma) &rarr; <code>Array.&lt;number&gt;</code>
    * [.log(x, [base])](#RubyNice.Math.log) &rarr; <code>number</code>
    * [.log10(x)](#RubyNice.Math.log10) &rarr; <code>number</code>
    * [.log1p(x)](#RubyNice.Math.log1p) &rarr; <code>number</code>
    * [.log2(x)](#RubyNice.Math.log2) &rarr; <code>number</code>
    * [.sin(x)](#RubyNice.Math.sin) &rarr; <code>number</code>
    * [.sinh(x)](#RubyNice.Math.sinh) &rarr; <code>number</code>
    * [.sqrt(x)](#RubyNice.Math.sqrt) &rarr; <code>number</code>
    * [.tan(x)](#RubyNice.Math.tan) &rarr; <code>number</code>
    * [.tanh(x)](#RubyNice.Math.tanh) &rarr; <code>number</code>

<a name="RubyNice.Math.E"></a>

### RubyNice.Math.E : <code>number</code>
Definition of the mathematical constant `e` (Euler's number).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#E  

**Example**
```js
RubyNice.Math.E
     // => 2.718281828459045
```
<a name="RubyNice.Math.PI"></a>

### RubyNice.Math.PI : <code>number</code>
Definition of the mathematical constant `π` (ratio of circumference to diameter).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#PI  

**Example**
```js
RubyNice.Math.PI
     // => 3.141592653589793
```
<a name="RubyNice.Math.acos"></a>

### RubyNice.Math.acos(x) &rarr; <code>number</code>
Computes the arc cosine of `x`. Returns a value in the range `0..PI`.

Throws `Math::DomainError` if `x < -1` or `x > 1`.

**Ruby alias:** `Math.rb_acos()` (native JS `Math.acos()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-acos  

| Param | Type | Description |
| --- | --- | --- |
| x | <code>number</code> | Value in `[-1, 1]` |


**Example**
```js
RubyNice.Math.acos(0)
     // => 1.5707963267948966

     RubyNice.Math.acos(1)
     // => 0
```
<a name="RubyNice.Math.acosh"></a>

### RubyNice.Math.acosh(x) &rarr; <code>number</code>
Computes the inverse hyperbolic cosine of `x`.

Throws `Math::DomainError` if `x < 1`.

**Ruby alias:** `Math.rb_acosh()` (native JS `Math.acosh()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-acosh  

| Param | Type | Description |
| --- | --- | --- |
| x | <code>number</code> | Value `>= 1` |


**Example**
```js
RubyNice.Math.acosh(1)
     // => 0

     RubyNice.Math.acosh(2)
     // => 1.3169578969248166
```
<a name="RubyNice.Math.asin"></a>

### RubyNice.Math.asin(x) &rarr; <code>number</code>
Computes the arc sine of `x`. Returns a value in the range `-PI/2..PI/2`.

Throws `Math::DomainError` if `x < -1` or `x > 1`.

**Ruby alias:** `Math.rb_asin()` (native JS `Math.asin()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-asin  

| Param | Type | Description |
| --- | --- | --- |
| x | <code>number</code> | Value in `[-1, 1]` |


**Example**
```js
RubyNice.Math.asin(1)
     // => 1.5707963267948966

     RubyNice.Math.asin(0)
     // => 0
```
<a name="RubyNice.Math.asinh"></a>

### RubyNice.Math.asinh(x) &rarr; <code>number</code>
Computes the inverse hyperbolic sine of `x`.

**Ruby alias:** `Math.rb_asinh()` (native JS `Math.asinh()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-asinh  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.asinh(1)
     // => 0.881373587019543
```
<a name="RubyNice.Math.atan"></a>

### RubyNice.Math.atan(x) &rarr; <code>number</code>
Computes the arc tangent of `x`. Returns a value in the range `-PI/2..PI/2`.

**Ruby alias:** `Math.rb_atan()` (native JS `Math.atan()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-atan  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.atan(0)
     // => 0

     RubyNice.Math.atan(1)
     // => 0.7853981633974483
```
<a name="RubyNice.Math.atan2"></a>

### RubyNice.Math.atan2(y, x) &rarr; <code>number</code>
Computes the arc tangent given `y` and `x`. Returns a value in `-PI..PI`.

**Ruby alias:** `Math.rb_atan2()` (native JS `Math.atan2()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-atan2  

| Param | Type |
| --- | --- |
| y | <code>number</code> | 
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.atan2(-0.0, -1.0)
     // => -3.141592653589793

     RubyNice.Math.atan2(1, 1)
     // => 0.7853981633974483
```
<a name="RubyNice.Math.atanh"></a>

### RubyNice.Math.atanh(x) &rarr; <code>number</code>
Computes the inverse hyperbolic tangent of `x`.

Throws `Math::DomainError` if `x < -1` or `x > 1`.
Returns `Infinity` for `1` and `-Infinity` for `-1`.

**Ruby alias:** `Math.rb_atanh()` (native JS `Math.atanh()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-atanh  

| Param | Type | Description |
| --- | --- | --- |
| x | <code>number</code> | Value in `[-1, 1]` |


**Example**
```js
RubyNice.Math.atanh(0.5)
     // => 0.5493061443340548

     RubyNice.Math.atanh(1)
     // => Infinity
```
<a name="RubyNice.Math.cbrt"></a>

### RubyNice.Math.cbrt(x) &rarr; <code>number</code>
Returns the cube root of `x`.

**Ruby alias:** `Math.rb_cbrt()` (native JS `Math.cbrt()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-cbrt  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.cbrt(27)
     // => 3

     RubyNice.Math.cbrt(-8)
     // => -2
```
<a name="RubyNice.Math.cos"></a>

### RubyNice.Math.cos(x) &rarr; <code>number</code>
Computes the cosine of `x` (expressed in radians). Returns a value in `-1..1`.

**Ruby alias:** `Math.rb_cos()` (native JS `Math.cos()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-cos  

| Param | Type | Description |
| --- | --- | --- |
| x | <code>number</code> | Angle in radians |


**Example**
```js
RubyNice.Math.cos(RubyNice.Math.PI)
     // => -1
```
<a name="RubyNice.Math.cosh"></a>

### RubyNice.Math.cosh(x) &rarr; <code>number</code>
Computes the hyperbolic cosine of `x` (expressed in radians).

**Ruby alias:** `Math.rb_cosh()` (native JS `Math.cosh()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-cosh  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.cosh(0)
     // => 1
```
<a name="RubyNice.Math.erf"></a>

### RubyNice.Math.erf(x) &rarr; <code>number</code>
Calculates the error function of `x`.

**Ruby alias:** `Math.rb_erf()` (also patched directly onto `Math.erf()`).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-erf  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.erf(0)
     // => 0

     RubyNice.Math.erf(1)
     // => 0.8427007929497148
```
<a name="RubyNice.Math.erfc"></a>

### RubyNice.Math.erfc(x) &rarr; <code>number</code>
Calculates the complementary error function of `x` (`1 - erf(x)`).

**Ruby alias:** `Math.rb_erfc()` (also patched directly onto `Math.erfc()`).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-erfc  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.erfc(0)
     // => 1

     RubyNice.Math.erfc(1)
     // => 0.15729920705028516
```
<a name="RubyNice.Math.exp"></a>

### RubyNice.Math.exp(x) &rarr; <code>number</code>
Returns `e**x`.

**Ruby alias:** `Math.rb_exp()` (native JS `Math.exp()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-exp  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.exp(0)
     // => 1

     RubyNice.Math.exp(1)
     // => 2.718281828459045
```
<a name="RubyNice.Math.expm1"></a>

### RubyNice.Math.expm1(x) &rarr; <code>number</code>
Returns `e**x - 1` accurately even for small values of `x`.

**Ruby alias:** `Math.rb_expm1()` (native JS `Math.expm1()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-expm1  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.expm1(0)
     // => 0

     RubyNice.Math.expm1(1e-10)
     // => 1.00000000005e-10
```
<a name="RubyNice.Math.frexp"></a>

### RubyNice.Math.frexp(x) &rarr; <code>Array.&lt;number&gt;</code>
Returns a two-element array `[fraction, exponent]` containing the normalized
fraction (`0.5 <= Math.abs(fraction) < 1`, or `x` for zero/non-finite) and
binary exponent of `x` such that `x === fraction * 2**exponent`.

**Ruby alias:** `Math.rb_frexp()` (also patched directly onto `Math.frexp()`).

**Returns**: <code>Array.&lt;number&gt;</code> - `[fraction, exponent]`  
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-frexp  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.frexp(1024)
     // => [0.5, 11]

     RubyNice.Math.frexp(0)
     // => [0, 0]
```
<a name="RubyNice.Math.gamma"></a>

### RubyNice.Math.gamma(x) &rarr; <code>number</code>
Calculates the gamma function of `x`.

Note that `gamma(n)` is the same as `fact(n - 1)` for `n > 0`.
Throws `Math::DomainError` for negative integers and `-Infinity`.

**Ruby alias:** `Math.rb_gamma()` (also patched directly onto `Math.gamma()`).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-gamma  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.gamma(5)
     // => 24

     RubyNice.Math.gamma(0.5)
     // => 1.7724538509055159
```
<a name="RubyNice.Math.hypot"></a>

### RubyNice.Math.hypot(x, y) &rarr; <code>number</code>
Returns `Math.sqrt(x*x + y*y)`, the hypotenuse of a right-angled triangle
with sides `x` and `y`.

Requires strictly 2 arguments matching Ruby `Math.hypot(x, y)`.

**Ruby alias:** `Math.rb_hypot()` (native JS `Math.hypot()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-hypot  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 
| y | <code>number</code> | 


**Example**
```js
RubyNice.Math.hypot(3, 4)
     // => 5
```
<a name="RubyNice.Math.ldexp"></a>

### RubyNice.Math.ldexp(fraction, exponent) &rarr; <code>number</code>
Returns a floating-point number corresponding to `fraction * 2**exponent`.

Throws `RangeError` if `exponent` is non-finite or outside the signed 32-bit integer range.

**Ruby alias:** `Math.rb_ldexp()` (also patched directly onto `Math.ldexp()`).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-ldexp  

| Param | Type |
| --- | --- |
| fraction | <code>number</code> | 
| exponent | <code>number</code> | 


**Example**
```js
RubyNice.Math.ldexp(0.5, 11)
     // => 1024
```
<a name="RubyNice.Math.lgamma"></a>

### RubyNice.Math.lgamma(x) &rarr; <code>Array.&lt;number&gt;</code>
Calculates the logarithmic gamma of `x` and the sign of gamma of `x`.

Returns `[Math.log(Math.abs(Math.gamma(x))), sign]` where `sign` is `1` or `-1`.
Throws `Math::DomainError` for `-Infinity`.

**Ruby alias:** `Math.rb_lgamma()` (also patched directly onto `Math.lgamma()`).

**Returns**: <code>Array.&lt;number&gt;</code> - `[log_gamma, sign]`  
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-lgamma  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.lgamma(0)
     // => [Infinity, 1]

     RubyNice.Math.lgamma(-1.5)
     // => [0.8600470153764792, 1]
```
<a name="RubyNice.Math.log"></a>

### RubyNice.Math.log(x, [base]) &rarr; <code>number</code>
Returns the logarithm of `x`. If additional second argument `base` is given,
it computes the logarithm of `x` to the given `base`; otherwise it computes the natural logarithm.

Throws `Math::DomainError` if `x < 0` or `base < 0`.

**Ruby alias:** `Math.rb_log()` (native JS `Math.log()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-log  

| Param | Type | Default |
| --- | --- | --- |
| x | <code>number</code> |  | 
| [base] | <code>number</code> | <code>Math.E</code> | 


**Example**
```js
RubyNice.Math.log(1)
     // => 0

     RubyNice.Math.log(1000, 10)
     // => 3

     RubyNice.Math.log(8, 2)
     // => 3
```
<a name="RubyNice.Math.log10"></a>

### RubyNice.Math.log10(x) &rarr; <code>number</code>
Returns the base-10 logarithm of `x`.

Throws `Math::DomainError` if `x < 0`.

**Ruby alias:** `Math.rb_log10()` (native JS `Math.log10()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-log10  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.log10(1000)
     // => 3
```
<a name="RubyNice.Math.log1p"></a>

### RubyNice.Math.log1p(x) &rarr; <code>number</code>
Returns the natural logarithm of `1 + x` accurately even for small `x`.

Throws `Math::DomainError` if `x < -1`.

**Ruby alias:** `Math.rb_log1p()` (native JS `Math.log1p()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-log1p  

| Param | Type | Description |
| --- | --- | --- |
| x | <code>number</code> | Value `>= -1` |


**Example**
```js
RubyNice.Math.log1p(0)
     // => 0
```
<a name="RubyNice.Math.log2"></a>

### RubyNice.Math.log2(x) &rarr; <code>number</code>
Returns the base-2 logarithm of `x`.

Throws `Math::DomainError` if `x < 0`.

**Ruby alias:** `Math.rb_log2()` (native JS `Math.log2()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-log2  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.log2(8)
     // => 3
```
<a name="RubyNice.Math.sin"></a>

### RubyNice.Math.sin(x) &rarr; <code>number</code>
Computes the sine of `x` (expressed in radians). Returns a value in `-1..1`.

**Ruby alias:** `Math.rb_sin()` (native JS `Math.sin()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-sin  

| Param | Type | Description |
| --- | --- | --- |
| x | <code>number</code> | Angle in radians |


**Example**
```js
RubyNice.Math.sin(RubyNice.Math.PI / 2)
     // => 1
```
<a name="RubyNice.Math.sinh"></a>

### RubyNice.Math.sinh(x) &rarr; <code>number</code>
Computes the hyperbolic sine of `x` (expressed in radians).

**Ruby alias:** `Math.rb_sinh()` (native JS `Math.sinh()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-sinh  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.sinh(0)
     // => 0
```
<a name="RubyNice.Math.sqrt"></a>

### RubyNice.Math.sqrt(x) &rarr; <code>number</code>
Returns the non-negative square root of `x`.

Throws `Math::DomainError` if `x < 0`. Normalizes `-0` to `0` matching Ruby 4.0.

**Ruby alias:** `Math.rb_sqrt()` (native JS `Math.sqrt()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-sqrt  

| Param | Type | Description |
| --- | --- | --- |
| x | <code>number</code> | Non-negative number |


**Example**
```js
RubyNice.Math.sqrt(9)
     // => 3

     RubyNice.Math.sqrt(-0.0)
     // => 0
```
<a name="RubyNice.Math.tan"></a>

### RubyNice.Math.tan(x) &rarr; <code>number</code>
Computes the tangent of `x` (expressed in radians).

**Ruby alias:** `Math.rb_tan()` (native JS `Math.tan()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-tan  

| Param | Type | Description |
| --- | --- | --- |
| x | <code>number</code> | Angle in radians |


**Example**
```js
RubyNice.Math.tan(0)
     // => 0
```
<a name="RubyNice.Math.tanh"></a>

### RubyNice.Math.tanh(x) &rarr; <code>number</code>
Computes the hyperbolic tangent of `x` (expressed in radians).

**Ruby alias:** `Math.rb_tanh()` (native JS `Math.tanh()` is left untouched).
**See**: https://docs.ruby-lang.org/en/4.0/Math.html#method-c-tanh  

| Param | Type |
| --- | --- |
| x | <code>number</code> | 


**Example**
```js
RubyNice.Math.tanh(0)
     // => 0
```
