<a name="Tempfile"></a>

## Tempfile
Tempfile manages temporary files that are uniquely created with `0o600` permissions
and automatically cleaned up on `closeBang()`, `unlink()`, GC finalization, or process exit.

For Node.js only, does not work inside a browser.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-c-new  

* [Tempfile](#Tempfile)
    * [new Tempfile([basename], [tmpdir], [options])](#new_Tempfile_new)
    * _instance_
        * [.getPath()](#Tempfile+getPath) &rarr; <code>string</code> \| <code>null</code>
        * [.toPath()](#Tempfile+toPath) &rarr; <code>string</code> \| <code>null</code>
        * [.write(data)](#Tempfile+write) &rarr; <code>number</code>
        * [.puts(...args)](#Tempfile+puts) &rarr; <code>null</code>
        * [.print(...args)](#Tempfile+print) &rarr; <code>null</code>
        * [.read([length])](#Tempfile+read) &rarr; <code>string</code> \| <code>Buffer</code> \| <code>null</code>
        * [.gets([sep])](#Tempfile+gets) &rarr; <code>string</code> \| <code>null</code>
        * [.readlines([sep])](#Tempfile+readlines) &rarr; <code>Array.&lt;string&gt;</code>
        * [.eachLine(sep_or_fn, [fn])](#Tempfile+eachLine) &rarr; [<code>Tempfile</code>](#Tempfile)
        * [.rewind()](#Tempfile+rewind) &rarr; <code>number</code>
        * [.seek(offset, [whence])](#Tempfile+seek) &rarr; <code>number</code>
        * [.tell()](#Tempfile+tell) &rarr; <code>number</code>
        * [.getPos()](#Tempfile+getPos) &rarr; <code>number</code>
        * [.flush()](#Tempfile+flush) &rarr; [<code>Tempfile</code>](#Tempfile)
        * [.fsync()](#Tempfile+fsync) &rarr; <code>number</code>
        * [.truncate(length)](#Tempfile+truncate) &rarr; <code>number</code>
        * [.isEof()](#Tempfile+isEof) &rarr; <code>boolean</code>
        * [.getSize()](#Tempfile+getSize) &rarr; <code>number</code>
        * [.getLength()](#Tempfile+getLength) &rarr; <code>number</code>
        * [.isClosed()](#Tempfile+isClosed) &rarr; <code>boolean</code>
        * [.open()](#Tempfile+open) &rarr; [<code>Tempfile</code>](#Tempfile)
        * [.close([unlink_now])](#Tempfile+close) &rarr; <code>null</code>
        * [.closeBang()](#Tempfile+closeBang) &rarr; <code>null</code>
        * [.unlink()](#Tempfile+unlink) &rarr; <code>boolean</code> \| <code>null</code>
        * [.delete()](#Tempfile+delete) &rarr; <code>boolean</code> \| <code>null</code>
        * [.stat()](#Tempfile+stat) &rarr; <code>Fs.Stats</code>
        * [.chmod(mode)](#Tempfile+chmod) &rarr; <code>number</code>
        * [.toS()](#Tempfile+toS) &rarr; <code>string</code>
        * [.inspect()](#Tempfile+inspect) &rarr; <code>string</code>
    * _static_
        * [.new([basename], [tmpdir], [options])](#Tempfile.new) &rarr; [<code>Tempfile</code>](#Tempfile)
        * [.open([basename], [tmpdir], [options], [fn])](#Tempfile.open) &rarr; [<code>Tempfile</code>](#Tempfile) \| <code>\*</code>
        * [.create([basename], [tmpdir], [options], [fn])](#Tempfile.create) &rarr; [<code>Tempfile</code>](#Tempfile) \| <code>\*</code>

<a name="new_Tempfile_new"></a>

### new Tempfile([basename], [tmpdir], [options])
Creates and opens a new temporary file.


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [basename] | <code>string</code> \| <code>Array.&lt;string&gt;</code> | <code>&quot;&#x27;&#x27;&quot;</code> | prefix string or `[prefix, suffix]` pair |
| [tmpdir] | <code>string</code> \| <code>null</code> | <code>null</code> | directory for the tempfile (defaults to `os.tmpdir()`) |
| [options] | <code>Object</code> | <code>{}</code> |  |
| [options.mode] | <code>number</code> | <code>0o600</code> | file permission mode |
| [options.encoding] | <code>string</code> | <code>&quot;&#x27;utf8&#x27;&quot;</code> | text encoding for read/write operations |


**Example**
```js
const tf = new Tempfile(['my', '.txt']);
tf.write('hello');
tf.rewind();
tf.read(); // => 'hello'
tf.closeBang();
```
<a name="Tempfile+getPath"></a>

### tempfile.getPath() &rarr; <code>string</code> \| <code>null</code>
Returns the full path of the temporary file, or `null` if it has been unlinked.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-path  

**Example**
```js
const tf = new Tempfile('sample');
tf.getPath(); // => '/tmp/sample20261227-...'
tf.closeBang();
tf.getPath(); // => null
```
<a name="Tempfile+toPath"></a>

### tempfile.toPath() &rarr; <code>string</code> \| <code>null</code>
Returns the full path of the temporary file, or `null` if unlinked (alias of [getPath](#Tempfile+getPath)).
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-to_path  

**Example**
```js
tf.toPath(); // => '/tmp/sample20261227-...'
```
<a name="Tempfile+write"></a>

### tempfile.write(data) &rarr; <code>number</code>
Writes `data` at the current stream position and returns the number of bytes written.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-write  

| Param | Type |
| --- | --- |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>\*</code> | 


**Example**
```js
tf.write('hello'); // => 5
```
<a name="Tempfile+puts"></a>

### tempfile.puts(...args) &rarr; <code>null</code>
Writes each argument followed by a newline (unless it already ends with `\n`).
Writes a single `\n` if called with no arguments. Returns `null`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-puts  

| Param | Type |
| --- | --- |
| ...args | <code>\*</code> | 


**Example**
```js
tf.puts('line 1', 'line 2'); // => null
```
<a name="Tempfile+print"></a>

### tempfile.print(...args) &rarr; <code>null</code>
Writes each argument sequentially without adding newlines. Returns `null`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-print  

| Param | Type |
| --- | --- |
| ...args | <code>\*</code> | 


**Example**
```js
tf.print('a', 'b'); // => null
```
<a name="Tempfile+read"></a>

### tempfile.read([length]) &rarr; <code>string</code> \| <code>Buffer</code> \| <code>null</code>
Reads `length` bytes (or all remaining bytes when `length` is omitted/`null`) from the current position.

Returns `null` if `length > 0` and the stream is already at EOF; returns `""` when
`length` is `0` or omitted at EOF.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-read  

| Param | Type | Default |
| --- | --- | --- |
| [length] | <code>number</code> \| <code>null</code> | <code></code> | 


**Example**
```js
tf.rewind();
tf.read(); // => 'hello'
```
<a name="Tempfile+gets"></a>

### tempfile.gets([sep]) &rarr; <code>string</code> \| <code>null</code>
Reads the next line (delimited by `sep`, default `"\n"`) from the current position,
or returns `null` at EOF.

Passing `sep = null` reads the entire remaining content; passing `sep = ""` reads in paragraph mode.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-gets  

| Param | Type | Default |
| --- | --- | --- |
| [sep] | <code>string</code> \| <code>null</code> | <code>&quot;&#x27;\\n&#x27;&quot;</code> | 


**Example**
```js
tf.rewind();
tf.gets(); // => 'line 1\n'
```
<a name="Tempfile+readlines"></a>

### tempfile.readlines([sep]) &rarr; <code>Array.&lt;string&gt;</code>
Reads all remaining lines using `sep` and returns them in an array.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-readlines  

| Param | Type | Default |
| --- | --- | --- |
| [sep] | <code>string</code> \| <code>null</code> | <code>&quot;&#x27;\\n&#x27;&quot;</code> | 


**Example**
```js
tf.rewind();
tf.readlines(); // => ['line 1\n', 'line 2\n']
```
<a name="Tempfile+eachLine"></a>

### tempfile.eachLine(sep_or_fn, [fn]) &rarr; [<code>Tempfile</code>](#Tempfile)
Iterates over each line remaining in the stream, calling `fn(line)`.
Returning `false` from `fn` breaks iteration early.

**Difference to Ruby:** Requires a callback function.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-each_line  

| Param | Type |
| --- | --- |
| sep_or_fn | <code>string</code> \| <code>null</code> \| <code>function</code> | 
| [fn] | <code>function</code> | 


**Example**
```js
tf.rewind();
tf.eachLine((line) => { console.log(line); });
```
<a name="Tempfile+rewind"></a>

### tempfile.rewind() &rarr; <code>number</code>
Positions the stream back to offset `0` and returns `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-rewind  

**Example**
```js
tf.rewind(); // => 0
```
<a name="Tempfile+seek"></a>

### tempfile.seek(offset, [whence]) &rarr; <code>number</code>
Seeks to a given byte `offset` according to `whence` (`0`/`'SET'`, `1`/`'CUR'`, `2`/`'END'`).
Returns `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-seek  

| Param | Type | Default |
| --- | --- | --- |
| offset | <code>number</code> |  | 
| [whence] | <code>number</code> \| <code>string</code> | <code>0</code> | 


**Example**
```js
tf.seek(2, 'SET'); // => 0
tf.tell(); // => 2
```
<a name="Tempfile+tell"></a>

### tempfile.tell() &rarr; <code>number</code>
Returns the current byte offset in the temporary file.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-tell  

**Example**
```js
tf.write('abc');
tf.tell(); // => 3
```
<a name="Tempfile+getPos"></a>

### tempfile.getPos() &rarr; <code>number</code>
Returns the current byte offset in the temporary file (alias of [tell](#Tempfile+tell)).
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-pos  

**Example**
```js
tf.getPos(); // => 3
```
<a name="Tempfile+flush"></a>

### tempfile.flush() &rarr; [<code>Tempfile</code>](#Tempfile)
Flushes any buffered data to the OS and returns `this`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-flush  

**Example**
```js
tf.flush();
```
<a name="Tempfile+fsync"></a>

### tempfile.fsync() &rarr; <code>number</code>
Immediately writes all buffered file data to disk via `fsync`, returning `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-fsync  

**Example**
```js
tf.fsync(); // => 0
```
<a name="Tempfile+truncate"></a>

### tempfile.truncate(length) &rarr; <code>number</code>
Truncates (or extends) the temporary file to `length` bytes, returning `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-truncate  

| Param | Type |
| --- | --- |
| length | <code>number</code> | 


**Example**
```js
tf.truncate(5); // => 0
```
<a name="Tempfile+isEof"></a>

### tempfile.isEof() &rarr; <code>boolean</code>
Returns `true` if the current stream position is at or past the end of the file.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-eof-3F  

**Example**
```js
tf.rewind();
tf.read();
tf.isEof(); // => true
```
<a name="Tempfile+getSize"></a>

### tempfile.getSize() &rarr; <code>number</code>
Returns the size of the temporary file in bytes (or `0` if closed and unlinked).
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-size  

**Example**
```js
tf.write('hello');
tf.getSize(); // => 5
```
<a name="Tempfile+getLength"></a>

### tempfile.getLength() &rarr; <code>number</code>
Returns the size of the temporary file in bytes (alias of [getSize](#Tempfile+getSize)).
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-length  

**Example**
```js
tf.getLength(); // => 5
```
<a name="Tempfile+isClosed"></a>

### tempfile.isClosed() &rarr; <code>boolean</code>
Returns `true` if the underlying file descriptor has been closed.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-closed-3F  

**Example**
```js
tf.isClosed(); // => false
tf.close();
tf.isClosed(); // => true
```
<a name="Tempfile+open"></a>

### tempfile.open() &rarr; [<code>Tempfile</code>](#Tempfile)
Reopens the temporary file at its existing path and resets position to `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-open  

**Example**
```js
tf.close();
tf.open();
tf.isClosed(); // => false
```
<a name="Tempfile+close"></a>

### tempfile.close([unlink_now]) &rarr; <code>null</code>
Closes the file descriptor. If `unlink_now` is `true`, also unlinks the file from disk.
Returns `null`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-close  

| Param | Type | Default |
| --- | --- | --- |
| [unlink_now] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
tf.close(); // closes fd, keeps file on disk
tf.close(true); // closes and unlinks
```
<a name="Tempfile+closeBang"></a>

### tempfile.closeBang() &rarr; <code>null</code>
Closes the file descriptor and immediately unlinks the file from disk. Returns `null`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-close-21  

**Example**
```js
tf.closeBang(); // => null
```
<a name="Tempfile+unlink"></a>

### tempfile.unlink() &rarr; <code>boolean</code> \| <code>null</code>
Unlinks (deletes) the temporary file from disk and clears its path.
Returns `true` if unlinked, or `null` if already unlinked.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-unlink  

**Example**
```js
tf.close();
tf.unlink(); // => true
```
<a name="Tempfile+delete"></a>

### tempfile.delete() &rarr; <code>boolean</code> \| <code>null</code>
Unlinks (deletes) the temporary file (alias of [unlink](#Tempfile+unlink)).
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-delete  

**Example**
```js
tf.delete(); // => true
```
<a name="Tempfile+stat"></a>

### tempfile.stat() &rarr; <code>Fs.Stats</code>
Returns an `fs.Stats` object for the open temporary file.

**Difference to Ruby:** Returns a Node.js `fs.Stats` object instead of `File::Stat`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-stat  

**Example**
```js
tf.stat().mode & 0o777; // => 0o600
```
<a name="Tempfile+chmod"></a>

### tempfile.chmod(mode) &rarr; <code>number</code>
Changes permission bits of the open temporary file, returning `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-chmod  

| Param | Type |
| --- | --- |
| mode | <code>number</code> | 


**Example**
```js
tf.chmod(0o640); // => 0
```
<a name="Tempfile+toS"></a>

### tempfile.toS() &rarr; <code>string</code>
Returns a string representation `#<Tempfile:/path>` (or `#<Tempfile: (closed)>` when unlinked).
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-to_s  

**Example**
```js
tf.toS(); // => '#<Tempfile:/tmp/...>'
```
<a name="Tempfile+inspect"></a>

### tempfile.inspect() &rarr; <code>string</code>
Returns a human-readable inspection string (alias of [toS](#Tempfile+toS)).
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-inspect  

**Example**
```js
tf.inspect(); // => '#<Tempfile:/tmp/...>'
```
<a name="Tempfile.new"></a>

### Tempfile.new([basename], [tmpdir], [options]) &rarr; [<code>Tempfile</code>](#Tempfile)
Creates a new `Tempfile` instance (Ruby-idiomatic factory alias for `new Tempfile(...)`).
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-c-new  

| Param | Type | Default |
| --- | --- | --- |
| [basename] | <code>string</code> \| <code>Array.&lt;string&gt;</code> | <code>&quot;&#x27;&#x27;&quot;</code> | 
| [tmpdir] | <code>string</code> \| <code>null</code> | <code>null</code> | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
const tf = Tempfile.new('app');
tf.closeBang();
```
<a name="Tempfile.open"></a>

### Tempfile.open([basename], [tmpdir], [options], [fn]) &rarr; [<code>Tempfile</code>](#Tempfile) \| <code>\*</code>
Creates a new `Tempfile`. If a callback `fn` is provided, yields the `Tempfile` to `fn`,
closes the file descriptor in `finally` **without unlinking** it, and returns `fn`'s result.
Otherwise returns the open `Tempfile` instance.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-c-open  

| Param | Type |
| --- | --- |
| [basename] | <code>string</code> \| <code>Array.&lt;string&gt;</code> \| <code>Object</code> \| <code>function</code> | 
| [tmpdir] | <code>string</code> \| <code>Object</code> \| <code>function</code> \| <code>null</code> | 
| [options] | <code>Object</code> \| <code>function</code> | 
| [fn] | <code>function</code> | 


**Example**
```js
const saved_path = Tempfile.open('notes', (tf) => {
    tf.write('kept on disk');
    return tf.getPath();
});
```
<a name="Tempfile.create"></a>

### Tempfile.create([basename], [tmpdir], [options], [fn]) &rarr; [<code>Tempfile</code>](#Tempfile) \| <code>\*</code>
Creates a new temporary file. If a callback `fn` is provided, yields the `Tempfile` to `fn`,
closes **and unlinks** the file in `finally`, and returns `fn`'s result.

**Difference to Ruby:** When called without a callback, returns a `Tempfile` instance
(without automatic GC/exit unlinking) rather than a raw `File` object.
**See**: https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-c-create  

| Param | Type |
| --- | --- |
| [basename] | <code>string</code> \| <code>Array.&lt;string&gt;</code> \| <code>Object</code> \| <code>function</code> | 
| [tmpdir] | <code>string</code> \| <code>Object</code> \| <code>function</code> \| <code>null</code> | 
| [options] | <code>Object</code> \| <code>function</code> | 
| [fn] | <code>function</code> | 


**Example**
```js
const result = Tempfile.create(['data', '.json'], (tf) => {
    tf.write('{"ok":true}');
    tf.rewind();
    return JSON.parse(tf.read());
}); // => { ok: true }
```
