<a name="Base64"></a>

## Base64
Base64 module port of Ruby.

Provides RFC 2045 and RFC 4648 Base64 encoding and decoding in both Node.js
and browser environments without `node:buffer`.

**Difference to Ruby:** Accepts UTF-8 `string` or `Uint8Array` inputs and
returns UTF-8 `string` values (instead of Ruby ASCII-8BIT binary strings).

* [Base64](#Base64)
    * [.decode64(str)](#Base64.decode64) &rarr; <code>string</code>
    * [.encode64(bin)](#Base64.encode64) &rarr; <code>string</code>
    * [.strictDecode64(str)](#Base64.strictDecode64) &rarr; <code>string</code>
    * [.strictEncode64(bin)](#Base64.strictEncode64) &rarr; <code>string</code>
    * [.urlsafeDecode64(str)](#Base64.urlsafeDecode64) &rarr; <code>string</code>
    * [.urlsafeEncode64(bin, [options])](#Base64.urlsafeEncode64) &rarr; <code>string</code>

<a name="Base64.decode64"></a>

### Base64.decode64(str) &rarr; <code>string</code>
Returns the RFC-2045-compliant Base64-decoded string for `str`.

Non-Base64 characters and padding errors are ignored.

**Difference to Ruby:** Returns a UTF-8 `string` instead of a Ruby binary `String`.
**See**: https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-decode64  

| Param | Type | Description |
| --- | --- | --- |
| str | <code>string</code> | Base64-encoded string |


**Example**
```js
RubyNice.Base64.decode64("U2VuZCByZWluZm9yY2VtZW50cw==\n")
     // => "Send reinforcements"
```
<a name="Base64.encode64"></a>

### Base64.encode64(bin) &rarr; <code>string</code>
Returns the RFC-2045-compliant Base64 encoding of `bin`.

Line-wraps output at 60 characters and appends a trailing newline `\n`
whenever the input is non-empty.

**Difference to Ruby:** Accepts `string` (UTF-8) or `Uint8Array`.
**See**: https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-encode64  

| Param | Type | Description |
| --- | --- | --- |
| bin | <code>string</code> \| <code>Uint8Array</code> | Input string or byte array |


**Example**
```js
RubyNice.Base64.encode64("Send reinforcements")
     // => "U2VuZCByZWluZm9yY2VtZW50cw==\n"

     RubyNice.Base64.encode64("")
     // => ""
```
<a name="Base64.strictDecode64"></a>

### Base64.strictDecode64(str) &rarr; <code>string</code>
Returns the RFC-4648-compliant Base64-decoded string for `str`.

Strictly rejects non-Base64 characters (including newlines), incorrect
length, and invalid or non-canonical padding with `ArgumentError`.

**Difference to Ruby:** Returns a UTF-8 `string` instead of a Ruby binary `String`.
**See**: https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-strict_decode64  

| Param | Type | Description |
| --- | --- | --- |
| str | <code>string</code> | Strict Base64-encoded string |


**Example**
```js
RubyNice.Base64.strictDecode64("U2VuZCByZWluZm9yY2VtZW50cw==")
     // => "Send reinforcements"
```
<a name="Base64.strictEncode64"></a>

### Base64.strictEncode64(bin) &rarr; <code>string</code>
Returns the strict RFC-4648 Base64 encoding of `bin` without line wraps or
trailing newlines.

**Difference to Ruby:** Accepts `string` (UTF-8) or `Uint8Array`.
**See**: https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-strict_encode64  

| Param | Type | Description |
| --- | --- | --- |
| bin | <code>string</code> \| <code>Uint8Array</code> | Input string or byte array |


**Example**
```js
RubyNice.Base64.strictEncode64("Send reinforcements")
     // => "U2VuZCByZWluZm9yY2VtZW50cw=="
```
<a name="Base64.urlsafeDecode64"></a>

### Base64.urlsafeDecode64(str) &rarr; <code>string</code>
Returns the decoding of an RFC-4648 URL-safe Base64-encoded string `str`.

Accepts both padded and unpadded inputs; rejects non-Base64 characters
and invalid padding with `ArgumentError`.

**Difference to Ruby:** Returns a UTF-8 `string` instead of a Ruby binary `String`.
**See**: https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-urlsafe_decode64  

| Param | Type | Description |
| --- | --- | --- |
| str | <code>string</code> | URL-safe Base64-encoded string |


**Example**
```js
RubyNice.Base64.urlsafeDecode64("MDEyMzQ1Njc")
     // => "01234567"

     RubyNice.Base64.urlsafeDecode64("MDEyMzQ1Njc=")
     // => "01234567"
```
<a name="Base64.urlsafeEncode64"></a>

### Base64.urlsafeEncode64(bin, [options]) &rarr; <code>string</code>
Returns the RFC-4648 URL-safe Base64 encoding of `bin`.

Uses `-` and `_` instead of `+` and `/`, with no newlines. Padding `=` is
included by default; pass `{ padding: false }` to omit it.

**Difference to Ruby:** Accepts `string` (UTF-8) or `Uint8Array`.
**See**: https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-urlsafe_encode64  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| bin | <code>string</code> \| <code>Uint8Array</code> |  | Input string or byte array |
| [options] | <code>Object</code> | <code>{}</code> | Options object |
| [options.padding] | <code>boolean</code> | <code>true</code> | Whether to include `=` padding |


**Example**
```js
RubyNice.Base64.urlsafeEncode64('*')
     // => "Kg=="

     RubyNice.Base64.urlsafeEncode64('*', { padding: false })
     // => "Kg"
```
