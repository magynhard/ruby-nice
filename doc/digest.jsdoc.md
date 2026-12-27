<a name="DigestBase"></a>

## DigestBase
Base class for incremental message digest instances (mirroring Ruby `Digest::Class` and `Digest::Instance`).

For Node.js only, does not work inside a browser.

* [DigestBase](#DigestBase)
    * [new DigestBase([algorithm])](#new_DigestBase_new)
    * _instance_
        * [.update(data)](#DigestBase+update) &rarr; <code>this</code>
        * [.digest([data])](#DigestBase+digest) &rarr; <code>Buffer</code>
        * [.hexdigest([data])](#DigestBase+hexdigest) &rarr; <code>string</code>
        * [.base64digest([data])](#DigestBase+base64digest) &rarr; <code>string</code>
        * [.digestBang()](#DigestBase+digestBang) &rarr; <code>Buffer</code>
        * [.hexdigestBang()](#DigestBase+hexdigestBang) &rarr; <code>string</code>
        * [.base64digestBang()](#DigestBase+base64digestBang) &rarr; <code>string</code>
        * [.reset()](#DigestBase+reset) &rarr; <code>this</code>
        * [.new()](#DigestBase+new) &rarr; [<code>DigestBase</code>](#DigestBase)
        * [.file(file_path)](#DigestBase+file) &rarr; <code>this</code>
        * [.getDigestLength()](#DigestBase+getDigestLength) &rarr; <code>number</code>
        * [.getBlockLength()](#DigestBase+getBlockLength) &rarr; <code>number</code>
        * [.getLength()](#DigestBase+getLength) &rarr; <code>number</code>
        * [.getSize()](#DigestBase+getSize) &rarr; <code>number</code>
        * [.toS()](#DigestBase+toS) &rarr; <code>string</code>
        * [.inspect()](#DigestBase+inspect) &rarr; <code>string</code>
        * [.isEqual(other)](#DigestBase+isEqual) &rarr; <code>boolean</code>
    * _static_
        * [.new()](#DigestBase.new) &rarr; [<code>DigestBase</code>](#DigestBase)
        * [.digest(data)](#DigestBase.digest) &rarr; <code>Buffer</code>
        * [.hexdigest(data)](#DigestBase.hexdigest) &rarr; <code>string</code>
        * [.base64digest(data)](#DigestBase.base64digest) &rarr; <code>string</code>
        * [.file(file_path)](#DigestBase.file) &rarr; [<code>DigestBase</code>](#DigestBase)

<a name="new_DigestBase_new"></a>

### new DigestBase([algorithm])
Create a new digest instance for the given algorithm.


| Param | Type | Default |
| --- | --- | --- |
| [algorithm] | <code>string</code> | <code>&quot;&#x27;sha256&#x27;&quot;</code> | 

<a name="DigestBase+update"></a>

### digestBase.update(data) &rarr; <code>this</code>
Append `data` to the running digest calculation and return `this`.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-update  

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
const d = Digest.SHA256.new().update('ab').update('c');
d.hexdigest();
```
<a name="DigestBase+digest"></a>

### digestBase.digest([data]) &rarr; <code>Buffer</code>
Return the current digest as a raw `Buffer` without resetting the state.
If `data` is passed, resets the digest, updates with `data`, resets again, and returns the digest.

**Difference to Ruby:** Returns a Node `Buffer` instead of a binary-encoded `String`.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-digest  

| Param | Type |
| --- | --- |
| [data] | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
const d = Digest.SHA256.new().update('abc');
d.digest();
```
<a name="DigestBase+hexdigest"></a>

### digestBase.hexdigest([data]) &rarr; <code>string</code>
Return the current digest as a lowercase hex string without resetting the state.
If `data` is passed, resets the digest, updates with `data`, resets again, and returns the hex digest.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-hexdigest  

| Param | Type |
| --- | --- |
| [data] | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
const d = Digest.SHA256.new().update('abc');
d.hexdigest();
```
<a name="DigestBase+base64digest"></a>

### digestBase.base64digest([data]) &rarr; <code>string</code>
Return the current digest as a Base64 string without resetting the state.
If `data` is passed, resets the digest, updates with `data`, resets again, and returns the Base64 digest.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-base64digest  

| Param | Type |
| --- | --- |
| [data] | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
const d = Digest.SHA256.new().update('abc');
d.base64digest();
```
<a name="DigestBase+digestBang"></a>

### digestBase.digestBang() &rarr; <code>Buffer</code>
Return the current digest as a raw `Buffer` and reset the instance to its initial state.

**Difference to Ruby:** Returns a Node `Buffer` instead of a binary-encoded `String`.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-digest-21  

**Example**
```js
const d = Digest.SHA256.new().update('abc');
const buf = d.digestBang();
```
<a name="DigestBase+hexdigestBang"></a>

### digestBase.hexdigestBang() &rarr; <code>string</code>
Return the current digest as a lowercase hex string and reset the instance to its initial state.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-hexdigest-21  

**Example**
```js
const d = Digest.SHA256.new().update('abc');
const hex = d.hexdigestBang();
```
<a name="DigestBase+base64digestBang"></a>

### digestBase.base64digestBang() &rarr; <code>string</code>
Return the current digest as a Base64 string and reset the instance to its initial state.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-base64digest-21  

**Example**
```js
const d = Digest.SHA256.new().update('abc');
const b64 = d.base64digestBang();
```
<a name="DigestBase+reset"></a>

### digestBase.reset() &rarr; <code>this</code>
Reset the digest instance to its initial empty state and return `this`.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-reset  

**Example**
```js
d.reset();
```
<a name="DigestBase+new"></a>

### digestBase.new() &rarr; [<code>DigestBase</code>](#DigestBase)
Return a new, uninitialized digest instance of the same algorithm class.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-new  

**Example**
```js
const fresh = d.new();
```
<a name="DigestBase+file"></a>

### digestBase.file(file_path) &rarr; <code>this</code>
Update the digest incrementally with the contents of `file_path` synchronously and return `this`.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-file  

| Param | Type |
| --- | --- |
| file_path | <code>string</code> | 


**Example**
```js
const d = Digest.SHA256.new().file('README.md');
```
<a name="DigestBase+getDigestLength"></a>

### digestBase.getDigestLength() &rarr; <code>number</code>
Return the length of the digest output in bytes.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-digest_length  

**Example**
```js
Digest.SHA256.new().getDigestLength(); // => 32
```
<a name="DigestBase+getBlockLength"></a>

### digestBase.getBlockLength() &rarr; <code>number</code>
Return the internal block length of the digest algorithm in bytes.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-block_length  

**Example**
```js
Digest.SHA256.new().getBlockLength(); // => 64
```
<a name="DigestBase+getLength"></a>

### digestBase.getLength() &rarr; <code>number</code>
Alias for `getDigestLength()`. Return the length of the digest output in bytes.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-length  

**Example**
```js
Digest.SHA256.new().getLength(); // => 32
```
<a name="DigestBase+getSize"></a>

### digestBase.getSize() &rarr; <code>number</code>
Alias for `getDigestLength()`. Return the length of the digest output in bytes.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-size  

**Example**
```js
Digest.SHA256.new().getSize(); // => 32
```
<a name="DigestBase+toS"></a>

### digestBase.toS() &rarr; <code>string</code>
Return the hex-encoded string representation of the current digest (alias for `hexdigest()`).
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-to_s  

**Example**
```js
Digest.SHA256.new().update('abc').toS();
```
<a name="DigestBase+inspect"></a>

### digestBase.inspect() &rarr; <code>string</code>
Return a human-readable Ruby-style inspection string for the digest instance.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-inspect  

**Example**
```js
Digest.SHA256.new().update('abc').inspect();
// => '#<Digest::SHA256: ba7816bf...>'
```
<a name="DigestBase+isEqual"></a>

### digestBase.isEqual(other) &rarr; <code>boolean</code>
Compare this digest against another `DigestBase` instance or a hex string.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-3D-3D  

| Param | Type |
| --- | --- |
| other | <code>\*</code> | 


**Example**
```js
const a = Digest.SHA256.new().update('abc');
const b = Digest.SHA256.new().update('abc');
a.isEqual(b); // => true
```
<a name="DigestBase.new"></a>

### DigestBase.new() &rarr; [<code>DigestBase</code>](#DigestBase)
Create a new digest instance.

**Example**
```js
const sha = Digest.SHA256.new();
```
<a name="DigestBase.digest"></a>

### DigestBase.digest(data) &rarr; <code>Buffer</code>
Compute the raw binary digest Buffer for `data` in a single call.

**Difference to Ruby:** Returns a Node `Buffer` instead of a binary-encoded `String`.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Class.html#method-c-digest  

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.SHA256.digest('abc');
```
<a name="DigestBase.hexdigest"></a>

### DigestBase.hexdigest(data) &rarr; <code>string</code>
Compute the lowercase hex-encoded digest string for `data` in a single call.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Class.html#method-c-hexdigest  

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.SHA256.hexdigest('abc');
// => 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
```
<a name="DigestBase.base64digest"></a>

### DigestBase.base64digest(data) &rarr; <code>string</code>
Compute the Base64-encoded digest string for `data` in a single call.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Class.html#method-c-base64digest  

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.SHA256.base64digest('abc');
// => 'ungWv48Bz+pBQUDeXa4iI7ADYaOWF3qctBD/YfIAFa0='
```
<a name="DigestBase.file"></a>

### DigestBase.file(file_path) &rarr; [<code>DigestBase</code>](#DigestBase)
Create a new digest instance initialized with the contents of `file_path`.
**See**: https://docs.ruby-lang.org/en/4.0/Digest/Class.html#method-c-file  

| Param | Type |
| --- | --- |
| file_path | <code>string</code> | 


**Example**
```js
const d = Digest.SHA256.file('README.md');
d.hexdigest();
```
<a name="DigestSHA256"></a>

## DigestSHA256
SHA-256 digest class (mirroring Ruby `Digest::SHA256`).
<a name="DigestSHA512"></a>

## DigestSHA512
SHA-512 digest class (mirroring Ruby `Digest::SHA512`).
<a name="DigestSHA384"></a>

## DigestSHA384
SHA-384 digest class (mirroring Ruby `Digest::SHA384`).
<a name="DigestSHA1"></a>

## DigestSHA1
SHA-1 digest class (mirroring Ruby `Digest::SHA1`).
<a name="DigestMD5"></a>

## DigestMD5
MD5 digest class (mirroring Ruby `Digest::MD5`).
<a name="Digest"></a>

## Digest
Digest class port of Ruby's `Digest` module and `Digest::*` algorithm classes.

For Node.js only, does not work inside a browser.

* [Digest](#Digest)
    * [.hexencode(data)](#Digest.hexencode) &rarr; <code>string</code>
    * [.sha256(data)](#Digest.sha256) &rarr; <code>string</code>
    * [.sha512(data)](#Digest.sha512) &rarr; <code>string</code>
    * [.sha384(data)](#Digest.sha384) &rarr; <code>string</code>
    * [.sha1(data)](#Digest.sha1) &rarr; <code>string</code>
    * [.md5(data)](#Digest.md5) &rarr; <code>string</code>
    * [.hexdigest(algorithm, data)](#Digest.hexdigest) &rarr; <code>string</code>
    * [.base64digest(algorithm, data)](#Digest.base64digest) &rarr; <code>string</code>
    * [.digest(algorithm, data)](#Digest.digest) &rarr; <code>Buffer</code>
    * [.file(file_path, [algorithm])](#Digest.file) &rarr; <code>string</code>

<a name="Digest.hexencode"></a>

### Digest.hexencode(data) &rarr; <code>string</code>
Encode a string or binary buffer into a lowercase hexadecimal string.
**See**: https://docs.ruby-lang.org/en/4.0/Digest.html#method-c-hexencode  

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.hexencode('abc');
// => '616263'
```
<a name="Digest.sha256"></a>

### Digest.sha256(data) &rarr; <code>string</code>
Compute the SHA-256 lowercase hex digest of `data`.

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.sha256('abc');
// => 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
```
<a name="Digest.sha512"></a>

### Digest.sha512(data) &rarr; <code>string</code>
Compute the SHA-512 lowercase hex digest of `data`.

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.sha512('abc');
```
<a name="Digest.sha384"></a>

### Digest.sha384(data) &rarr; <code>string</code>
Compute the SHA-384 lowercase hex digest of `data`.

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.sha384('abc');
```
<a name="Digest.sha1"></a>

### Digest.sha1(data) &rarr; <code>string</code>
Compute the SHA-1 lowercase hex digest of `data`.

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.sha1('abc');
```
<a name="Digest.md5"></a>

### Digest.md5(data) &rarr; <code>string</code>
Compute the MD5 lowercase hex digest of `data`.

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.md5('abc');
```
<a name="Digest.hexdigest"></a>

### Digest.hexdigest(algorithm, data) &rarr; <code>string</code>
Compute the lowercase hex digest of `data` using the given `algorithm`.

| Param | Type |
| --- | --- |
| algorithm | <code>string</code> | 
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.hexdigest('sha256', 'abc');
```
<a name="Digest.base64digest"></a>

### Digest.base64digest(algorithm, data) &rarr; <code>string</code>
Compute the Base64-encoded digest of `data` using the given `algorithm`.

| Param | Type |
| --- | --- |
| algorithm | <code>string</code> | 
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.base64digest('sha256', 'abc');
```
<a name="Digest.digest"></a>

### Digest.digest(algorithm, data) &rarr; <code>Buffer</code>
Compute the raw binary digest `Buffer` of `data` using the given `algorithm`.

**Difference to Ruby:** Returns a Node `Buffer` instead of a binary-encoded `String`.

| Param | Type |
| --- | --- |
| algorithm | <code>string</code> | 
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>ArrayBufferView</code> \| <code>ArrayBuffer</code> | 


**Example**
```js
Digest.digest('sha256', 'abc');
```
<a name="Digest.file"></a>

### Digest.file(file_path, [algorithm]) &rarr; <code>string</code>
Compute the lowercase hex digest of a file synchronously using the given `algorithm` (default `'sha256'`).

**Difference to Ruby:** `Digest.file(file_path, algorithm)` returns the hex digest string directly,
whereas `Digest.SHA256.file(file_path)` (mirroring `Digest::Class.file`) returns a digest instance.

| Param | Type | Default |
| --- | --- | --- |
| file_path | <code>string</code> |  | 
| [algorithm] | <code>string</code> | <code>&quot;&#x27;sha256&#x27;&quot;</code> | 


**Example**
```js
Digest.file('README.md', 'sha256');
```
