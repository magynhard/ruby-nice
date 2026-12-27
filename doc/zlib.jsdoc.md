<a name="Zlib"></a>

## Zlib
Zlib compression and checksum utilities mirroring Ruby 4.0 `Zlib`.

For Node.js only, does not work inside a browser.

* [Zlib](#Zlib)
    * [.deflate(str, [level])](#Zlib.deflate) &rarr; <code>Uint8Array</code>
    * [.inflate(data, [options])](#Zlib.inflate) &rarr; <code>string</code> \| <code>Uint8Array</code>
    * [.gzip(str, [options])](#Zlib.gzip) &rarr; <code>Uint8Array</code>
    * [.gunzip(data, [options])](#Zlib.gunzip) &rarr; <code>string</code> \| <code>Uint8Array</code>
    * [.crc32([data], [crc])](#Zlib.crc32) &rarr; <code>number</code>
    * [.crc32Combine(crc1, crc2, len2)](#Zlib.crc32Combine) &rarr; <code>number</code>
    * [.adler32([data], [adler])](#Zlib.adler32) &rarr; <code>number</code>
    * [.adler32Combine(adler1, adler2, len2)](#Zlib.adler32Combine) &rarr; <code>number</code>
    * [.crcTable()](#Zlib.crcTable) &rarr; <code>Array.&lt;number&gt;</code>
    * [.zlibVersion()](#Zlib.zlibVersion) &rarr; <code>string</code>

<a name="Zlib.deflate"></a>

### Zlib.deflate(str, [level]) &rarr; <code>Uint8Array</code>
Compresses `str` using zlib (deflate) format and returns a `Buffer` (`Uint8Array`).

**Difference to Ruby:** Returns a Node.js `Buffer` (`Uint8Array`) instead of a binary `String`.
**See**

- https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-deflate
- https://docs.ruby-lang.org/en/4.0/Zlib/Deflate.html#method-c-deflate


| Param | Type | Default |
| --- | --- | --- |
| str | <code>string</code> \| <code>Uint8Array</code> |  | 
| [level] | <code>number</code> | <code>Zlib.DEFAULT_COMPRESSION</code> | 


**Example**
```js
const compressed = RubyNice.Zlib.deflate('hello world');
RubyNice.Zlib.inflate(compressed); // => 'hello world'
```
<a name="Zlib.inflate"></a>

### Zlib.inflate(data, [options]) &rarr; <code>string</code> \| <code>Uint8Array</code>
Decompresses zlib-compressed `data`. Returns a UTF-8 `string` by default, or a `Buffer`
(`Uint8Array`) when `{ encoding: 'binary' }` is passed.

**Difference to Ruby:** Returns a UTF-8 `string` by default (pass `{ encoding: 'binary' }`
for raw bytes) instead of a Ruby binary `String`.
**See**

- https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-inflate
- https://docs.ruby-lang.org/en/4.0/Zlib/Inflate.html#method-c-inflate


| Param | Type | Default |
| --- | --- | --- |
| data | <code>string</code> \| <code>Uint8Array</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.encoding] | <code>string</code> | <code>&quot;&#x27;utf8&#x27;&quot;</code> | 


**Example**
```js
const compressed = RubyNice.Zlib.deflate('hello world');
RubyNice.Zlib.inflate(compressed); // => 'hello world'
```
<a name="Zlib.gzip"></a>

### Zlib.gzip(str, [options]) &rarr; <code>Uint8Array</code>
Compresses `str` using the gzip format and returns a `Buffer` (`Uint8Array`).

**Difference to Ruby:** Returns a Node.js `Buffer` (`Uint8Array`) instead of a binary `String`.
**See**: https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-gzip  

| Param | Type | Default |
| --- | --- | --- |
| str | <code>string</code> \| <code>Uint8Array</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.level] | <code>number</code> | <code>Zlib.DEFAULT_COMPRESSION</code> | 
| [options.strategy] | <code>number</code> | <code>Zlib.DEFAULT_STRATEGY</code> | 


**Example**
```js
const gz = RubyNice.Zlib.gzip('hello world');
RubyNice.Zlib.gunzip(gz); // => 'hello world'
```
<a name="Zlib.gunzip"></a>

### Zlib.gunzip(data, [options]) &rarr; <code>string</code> \| <code>Uint8Array</code>
Decompresses gzip-compressed `data`. Returns a UTF-8 `string` by default, or a `Buffer`
(`Uint8Array`) when `{ encoding: 'binary' }` is passed.

**Difference to Ruby:** Returns a UTF-8 `string` by default (pass `{ encoding: 'binary' }`
for raw bytes) instead of a Ruby binary `String`.
**See**: https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-gunzip  

| Param | Type | Default |
| --- | --- | --- |
| data | <code>string</code> \| <code>Uint8Array</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.encoding] | <code>string</code> | <code>&quot;&#x27;utf8&#x27;&quot;</code> | 


**Example**
```js
const gz = RubyNice.Zlib.gzip('hello world');
RubyNice.Zlib.gunzip(gz); // => 'hello world'
```
<a name="Zlib.crc32"></a>

### Zlib.crc32([data], [crc]) &rarr; <code>number</code>
Computes the CRC-32 checksum of `data`, optionally continuing from `crc`.
When called with no arguments (or `null`), returns `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-crc32  

| Param | Type | Default |
| --- | --- | --- |
| [data] | <code>string</code> \| <code>Uint8Array</code> \| <code>null</code> |  | 
| [crc] | <code>number</code> | <code>0</code> | 


**Example**
```js
RubyNice.Zlib.crc32('hello'); // => 907060870
RubyNice.Zlib.crc32('lo', RubyNice.Zlib.crc32('hel')); // => 907060870
```
<a name="Zlib.crc32Combine"></a>

### Zlib.crc32Combine(crc1, crc2, len2) &rarr; <code>number</code>
Combines two CRC-32 checksums `crc1` and `crc2` given the byte length `len2` of the second buffer,
using GF(2) matrix squaring matching zlib / Ruby 4.0.
**See**: https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-crc32_combine  

| Param | Type |
| --- | --- |
| crc1 | <code>number</code> | 
| crc2 | <code>number</code> | 
| len2 | <code>number</code> | 


**Example**
```js
const c1 = RubyNice.Zlib.crc32('hel');
const c2 = RubyNice.Zlib.crc32('lo');
RubyNice.Zlib.crc32Combine(c1, c2, 2); // => 907060870
```
<a name="Zlib.adler32"></a>

### Zlib.adler32([data], [adler]) &rarr; <code>number</code>
Computes the Adler-32 checksum of `data`, optionally continuing from `adler`.
When called with no arguments (or `null`), returns `1`.
**See**: https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-adler32  

| Param | Type | Default |
| --- | --- | --- |
| [data] | <code>string</code> \| <code>Uint8Array</code> \| <code>null</code> |  | 
| [adler] | <code>number</code> | <code>1</code> | 


**Example**
```js
RubyNice.Zlib.adler32('hello'); // => 103547413
RubyNice.Zlib.adler32('lo', RubyNice.Zlib.adler32('hel')); // => 103547413
```
<a name="Zlib.adler32Combine"></a>

### Zlib.adler32Combine(adler1, adler2, len2) &rarr; <code>number</code>
Combines two Adler-32 checksums `adler1` and `adler2` given the byte length `len2` of the second buffer.
**See**: https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-adler32_combine  

| Param | Type |
| --- | --- |
| adler1 | <code>number</code> | 
| adler2 | <code>number</code> | 
| len2 | <code>number</code> | 


**Example**
```js
const a1 = RubyNice.Zlib.adler32('hel');
const a2 = RubyNice.Zlib.adler32('lo');
RubyNice.Zlib.adler32Combine(a1, a2, 2); // => 103547413
```
<a name="Zlib.crcTable"></a>

### Zlib.crcTable() &rarr; <code>Array.&lt;number&gt;</code>
Returns the 256-entry unsigned 32-bit CRC-32 lookup table.
**See**: https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-crc_table  

**Example**
```js
const table = RubyNice.Zlib.crcTable();
table.length; // => 256
table[1]; // => 1996959894
```
<a name="Zlib.zlibVersion"></a>

### Zlib.zlibVersion() &rarr; <code>string</code>
Returns the version string of the underlying zlib library.
**See**: https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-zlib_version  

**Example**
```js
RubyNice.Zlib.zlibVersion(); // => '1.3.1'
```
