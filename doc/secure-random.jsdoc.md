<a name="SecureRandom"></a>

## SecureRandom
SecureRandom module port of Ruby.

Provides cryptographically secure random bytes, formatted strings, UUIDs
(v4 and v7), and random numbers using Web Crypto (`globalThis.crypto`) in
both Node.js and browser environments.

* [SecureRandom](#SecureRandom)
    * [.alphanumeric([n], [options])](#SecureRandom.alphanumeric) &rarr; <code>string</code>
    * [.base64([n])](#SecureRandom.base64) &rarr; <code>string</code>
    * [.bytes([n])](#SecureRandom.bytes) &rarr; <code>Uint8Array</code>
    * [.hex([n])](#SecureRandom.hex) &rarr; <code>string</code>
    * [.rand([limit])](#SecureRandom.rand) &rarr; <code>number</code>
    * [.randomBytes([n])](#SecureRandom.randomBytes) &rarr; <code>Uint8Array</code>
    * [.randomNumber([limit])](#SecureRandom.randomNumber) &rarr; <code>number</code>
    * [.urlsafeBase64([n], [padding_or_opts])](#SecureRandom.urlsafeBase64) &rarr; <code>string</code>
    * [.uuid()](#SecureRandom.uuid) &rarr; <code>string</code>
    * [.uuidV4()](#SecureRandom.uuidV4) &rarr; <code>string</code>
    * [.uuidV7([options])](#SecureRandom.uuidV7) &rarr; <code>string</code>

<a name="SecureRandom.alphanumeric"></a>

### SecureRandom.alphanumeric([n], [options]) &rarr; <code>string</code>
Generates a random alphanumeric string of length `n`.

By default, characters are drawn uniformly from `A-Z`, `a-z`, and `0-9`
using unbiased rejection sampling. Pass `{ chars }` to use a custom
character array.
**See**: https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-alphanumeric  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [n] | <code>number</code> \| <code>null</code> | <code>16</code> | Length of the generated string |
| [options] | <code>Object</code> | <code>{}</code> | Options object |
| [options.chars] | <code>Array.&lt;string&gt;</code> |  | Custom character list to draw from |


**Example**
```js
RubyNice.SecureRandom.alphanumeric()
     // => "2BuBuLf3WfSKyQbR" (16 characters)

     RubyNice.SecureRandom.alphanumeric(6, { chars: ['a', 'b', 'c'] })
     // => "bcabca"
```
<a name="SecureRandom.base64"></a>

### SecureRandom.base64([n]) &rarr; <code>string</code>
Generates a random strict Base64 string from `n` random bytes.

The result has no embedded or trailing newline characters.
**See**: https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-base64  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [n] | <code>number</code> \| <code>null</code> | <code>16</code> | Number of random bytes to encode |


**Example**
```js
RubyNice.SecureRandom.base64()
     // => "6BbW0pxO0YENxn38HMUbcQ=="

     RubyNice.SecureRandom.base64(4)
     // => "bsQ3fQ=="
```
<a name="SecureRandom.bytes"></a>

### SecureRandom.bytes([n]) &rarr; <code>Uint8Array</code>
Generates `n` cryptographically random bytes.

**Difference to Ruby:** Defaults `n` to `16` when omitted (like `randomBytes`),
and returns a `Uint8Array` instead of a Ruby binary `String`.
**See**: https://docs.ruby-lang.org/en/4.0/SecureRandom.html#method-c-bytes  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [n] | <code>number</code> | <code>16</code> | Number of random bytes to generate |


**Example**
```js
RubyNice.SecureRandom.bytes(8)
     // => Uint8Array(8) [...]
```
<a name="SecureRandom.hex"></a>

### SecureRandom.hex([n]) &rarr; <code>string</code>
Generates a random lowercase hexadecimal string from `n` random bytes.

The length of the returned string is `2 * n`.
**See**: https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-hex  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [n] | <code>number</code> \| <code>null</code> | <code>16</code> | Number of random bytes to encode |


**Example**
```js
RubyNice.SecureRandom.hex()
     // => "05b45376a30c67238eb93b16499e50cf"

     RubyNice.SecureRandom.hex(4)
     // => "a1b2c3d4"
```
<a name="SecureRandom.rand"></a>

### SecureRandom.rand([limit]) &rarr; <code>number</code>
Alias for `SecureRandom.randomNumber(limit)`.
**See**: https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-rand  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [limit] | <code>number</code> \| <code>Object</code> \| <code>null</code> | <code>0</code> | Upper bound or Range-like object |


**Example**
```js
RubyNice.SecureRandom.rand()
     // => 0.42...

     RubyNice.SecureRandom.rand(10)
     // => 7
```
<a name="SecureRandom.randomBytes"></a>

### SecureRandom.randomBytes([n]) &rarr; <code>Uint8Array</code>
Generates `n` cryptographically random bytes.

**Difference to Ruby:** Returns a `Uint8Array` instead of a Ruby binary `String`.
**See**: https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-random_bytes  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [n] | <code>number</code> \| <code>null</code> | <code>16</code> | Number of random bytes to generate |


**Example**
```js
RubyNice.SecureRandom.randomBytes()
     // => Uint8Array(16) [...]

     RubyNice.SecureRandom.randomBytes(32)
     // => Uint8Array(32) [...]
```
<a name="SecureRandom.randomNumber"></a>

### SecureRandom.randomNumber([limit]) &rarr; <code>number</code>
Generates a random number.

- When `limit` is omitted, `0`, `0.0`, `null`, or negative, returns a random
  float in `[0, 1)`.
- When `limit` is a positive integer `n`, returns a random integer in `[0, n)`.
- When `limit` is a positive float `f`, returns a random float in `[0, f)`.
- When `limit` is a Range-like object (`{ getBegin, getEnd, isExcludeEnd }` or
  `{ begin, end, excludeEnd }`), returns a random integer or float within the range.
**See**: https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-random_number  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [limit] | <code>number</code> \| <code>Object</code> \| <code>null</code> | <code>0</code> | Upper bound or Range-like object |


**Example**
```js
RubyNice.SecureRandom.randomNumber()
     // => 0.731...

     RubyNice.SecureRandom.randomNumber(10)
     // => 4

     RubyNice.SecureRandom.randomNumber({ begin: 1, end: 6, excludeEnd: false })
     // => 5
```
<a name="SecureRandom.urlsafeBase64"></a>

### SecureRandom.urlsafeBase64([n], [padding_or_opts]) &rarr; <code>string</code>
Generates a random URL-safe Base64 string from `n` random bytes.

Uses `-` and `_` instead of `+` and `/`. By default padding `=` is omitted.
**See**: https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-urlsafe_base64  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [n] | <code>number</code> \| <code>null</code> | <code>16</code> | Number of random bytes to encode |
| [padding_or_opts] | <code>boolean</code> \| <code>Object</code> | <code>false</code> | Whether to include `=` padding (boolean or `{ padding }`) |


**Example**
```js
RubyNice.SecureRandom.urlsafeBase64()
     // => "b4GOKm4pOYU_-BOXcrUGDg"

     RubyNice.SecureRandom.urlsafeBase64(16, true)
     // => "i0XQ-7gglIsHGV2_BNPrdQ=="

     RubyNice.SecureRandom.urlsafeBase64(16, { padding: true })
     // => "i0XQ-7gglIsHGV2_BNPrdQ=="
```
<a name="SecureRandom.uuid"></a>

### SecureRandom.uuid() &rarr; <code>string</code>
Generates a random version 4 UUID (RFC 9562).
**See**: https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-uuid  

**Example**
```js
RubyNice.SecureRandom.uuid()
     // => "2d931510-d99f-494a-8c67-87feb05e1594"
```
<a name="SecureRandom.uuidV4"></a>

### SecureRandom.uuidV4() &rarr; <code>string</code>
Alias for `SecureRandom.uuid()`. Generates a random version 4 UUID.
**See**: https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-uuid_v4  

**Example**
```js
RubyNice.SecureRandom.uuidV4()
     // => "2d931510-d99f-494a-8c67-87feb05e1594"
```
<a name="SecureRandom.uuidV7"></a>

### SecureRandom.uuidV7([options]) &rarr; <code>string</code>
Generates a time-ordered version 7 UUID (RFC 9562).

Starts with a 48-bit Unix millisecond timestamp, optionally followed by up to
12 sub-millisecond timestamp bits via `{ extra_timestamp_bits }`.
**See**: https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-uuid_v7  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [options] | <code>Object</code> | <code>{}</code> | Options object |
| [options.extra_timestamp_bits] | <code>number</code> | <code>0</code> | Additional sub-millisecond bits (`0..12`) |


**Example**
```js
RubyNice.SecureRandom.uuidV7()
     // => "0188d4c3-1311-7f96-85c7-242a7aa58f1e"

     RubyNice.SecureRandom.uuidV7({ extra_timestamp_bits: 12 })
     // => "0188d4c7-13da-74f9-8b53-22a786ffdd5a"
```
