<a name="Number"></a>

## Number
RubyNice version to add methods directly to the class by monkey patching

* [Number](#Number)
    * [.timesWithIndex(loop_function)](#Number+timesWithIndex) &rarr; [<code>Number</code>](#Number)
    * [.round()](#Number+round) &rarr; [<code>Number</code>](#Number)
    * [.floor()](#Number+floor) &rarr; [<code>Number</code>](#Number)
    * [.ceil()](#Number+ceil) &rarr; [<code>Number</code>](#Number)

<a name="Number+timesWithIndex"></a>

### number.timesWithIndex(loop_function) &rarr; [<code>Number</code>](#Number)
Loops n times

Breaks if returning false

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
<a name="Number+round"></a>

### number.round() &rarr; [<code>Number</code>](#Number)
Rounds the number to the nearest integer, rounding half away from zero.

Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.

**Difference to Ruby:** `ndigits` argument not supported yet.
**See**

- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-round
- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-round


**Example**
```js
(5.6).round()
     // => 6

     (-2.5).round()
     // => -3
```
<a name="Number+floor"></a>

### number.floor() &rarr; [<code>Number</code>](#Number)
Returns the largest integer less than or equal to the number.

Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.

**Difference to Ruby:** `ndigits` argument not supported yet.
**See**

- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-floor
- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-floor


**Example**
```js
(5.7).floor()
     // => 5

     (-0.5).floor()
     // => -1
```
<a name="Number+ceil"></a>

### number.ceil() &rarr; [<code>Number</code>](#Number)
Returns the smallest integer greater than or equal to the number.

Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.

**Difference to Ruby:** `ndigits` argument not supported yet.
**See**

- https://docs.ruby-lang.org/en/4.0/Float.html#method-i-ceil
- https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-ceil


**Example**
```js
(5.1).ceil()
     // => 6

     (-0.5).ceil()
     // => 0
```
<a name="eachIndexLoopCallback"></a>

## eachIndexLoopCallback : <code>function</code>
**Kind**: global typedef  

| Param | Type |
| --- | --- |
| index | <code>number</code> | 

