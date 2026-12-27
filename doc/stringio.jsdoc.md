<a name="StringIO"></a>

## StringIO
In-memory pseudo-I/O object mirroring Ruby 4.0 `StringIO`.

Works in both Node.js and browser environments and integrates directly with
`FileUtils.compareStream()` and `FileUtils.copyStream()` via synchronous `read(size)` and `write(chunk)`.
**See**: https://docs.ruby-lang.org/en/4.0/StringIO.html#method-c-new  

* [StringIO](#StringIO)
    * [new StringIO([str], [mode])](#new_StringIO_new)
    * _instance_
        * [.getString()](#StringIO+getString) &rarr; <code>string</code>
        * [.setString(str)](#StringIO+setString)
        * [.getPos()](#StringIO+getPos) &rarr; <code>number</code>
        * [.setPos(p)](#StringIO+setPos)
        * [.tell()](#StringIO+tell) &rarr; <code>number</code>
        * [.getLineno()](#StringIO+getLineno) &rarr; <code>number</code>
        * [.setLineno(n)](#StringIO+setLineno)
        * [.getSize()](#StringIO+getSize) &rarr; <code>number</code>
        * [.getLength()](#StringIO+getLength) &rarr; <code>number</code>
        * [.rewind()](#StringIO+rewind) &rarr; <code>number</code>
        * [.seek(amount, [whence])](#StringIO+seek) &rarr; <code>number</code>
        * [.isEof()](#StringIO+isEof) &rarr; <code>boolean</code>
        * [.eof()](#StringIO+eof) &rarr; <code>boolean</code>
        * [.isClosed()](#StringIO+isClosed) &rarr; <code>boolean</code>
        * [.isClosedRead()](#StringIO+isClosedRead) &rarr; <code>boolean</code>
        * [.isClosedWrite()](#StringIO+isClosedWrite) &rarr; <code>boolean</code>
        * [.close()](#StringIO+close) &rarr; <code>null</code>
        * [.closeRead()](#StringIO+closeRead) &rarr; <code>null</code>
        * [.closeWrite()](#StringIO+closeWrite) &rarr; <code>null</code>
        * [.reopen([other_or_str], [mode])](#StringIO+reopen) &rarr; [<code>StringIO</code>](#StringIO)
        * [.truncate(len)](#StringIO+truncate)
        * [.flush()](#StringIO+flush) &rarr; [<code>StringIO</code>](#StringIO)
        * [.fsync()](#StringIO+fsync) &rarr; <code>number</code>
        * [.binmode()](#StringIO+binmode) &rarr; [<code>StringIO</code>](#StringIO)
        * [.isSync()](#StringIO+isSync) &rarr; <code>boolean</code>
        * [.setSync(flag)](#StringIO+setSync)
        * [.isTty()](#StringIO+isTty) &rarr; <code>boolean</code>
        * [.isIsatty()](#StringIO+isIsatty) &rarr; <code>boolean</code>
        * [.fileno()](#StringIO+fileno) &rarr; <code>null</code>
        * [.pid()](#StringIO+pid) &rarr; <code>null</code>
        * [.read([length])](#StringIO+read) &rarr; <code>string</code> \| <code>null</code>
        * [.pread(maxlen, offset)](#StringIO+pread) &rarr; <code>string</code>
        * [.gets([sep], [limit])](#StringIO+gets) &rarr; <code>string</code> \| <code>null</code>
        * [.getc()](#StringIO+getc) &rarr; <code>string</code> \| <code>null</code>
        * [.getbyte()](#StringIO+getbyte) &rarr; <code>number</code> \| <code>null</code>
        * [.ungetc(ch)](#StringIO+ungetc)
        * [.ungetbyte(byte)](#StringIO+ungetbyte)
        * [.readlines([sep])](#StringIO+readlines)
        * [.each([sep])](#StringIO+each)
        * [.eachLine([sep])](#StringIO+eachLine)
        * [.eachByte([fn])](#StringIO+eachByte)
        * [.eachChar([fn])](#StringIO+eachChar)
        * [.eachCodepoint([fn])](#StringIO+eachCodepoint)
        * [.write(...args)](#StringIO+write) &rarr; <code>number</code>
        * [.puts(...args)](#StringIO+puts) &rarr; <code>null</code>
        * [.print(...args)](#StringIO+print) &rarr; <code>null</code>
        * [.putc(ch)](#StringIO+putc)
    * _static_
        * [.new([str], [mode])](#StringIO.new) &rarr; [<code>StringIO</code>](#StringIO)
        * [.open([str], [mode], [fn])](#StringIO.open) &rarr; [<code>StringIO</code>](#StringIO) \| <code>any</code>

<a name="new_StringIO_new"></a>

### new StringIO([str], [mode])
Creates a new `StringIO` instance backed by `str`.


| Param | Type | Default |
| --- | --- | --- |
| [str] | <code>string</code> \| <code>Uint8Array</code> | <code>&quot;&#x27;&#x27;&quot;</code> | 
| [mode] | <code>string</code> | <code>&quot;&#x27;r+&#x27;&quot;</code> | 


**Example**
```js
const sio = new RubyNice.StringIO('hello\nworld\n');
sio.gets(); // => 'hello\n'
```
<a name="StringIO+getString"></a>

### stringIO.getString() &rarr; <code>string</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>string</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-string  
<a name="StringIO+setString"></a>

### stringIO.setString(str)
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| str | <code>string</code> | @returns {string} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-string-3D |

<a name="StringIO+getPos"></a>

### stringIO.getPos() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pos  
<a name="StringIO+setPos"></a>

### stringIO.setPos(p)
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| p | <code>number</code> | @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pos-3D |

<a name="StringIO+tell"></a>

### stringIO.tell() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-tell  
<a name="StringIO+getLineno"></a>

### stringIO.getLineno() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-lineno  
<a name="StringIO+setLineno"></a>

### stringIO.setLineno(n)
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| n | <code>number</code> | @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-lineno-3D |

<a name="StringIO+getSize"></a>

### stringIO.getSize() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-size  
<a name="StringIO+getLength"></a>

### stringIO.getLength() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-length  
<a name="StringIO+rewind"></a>

### stringIO.rewind() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-rewind  
<a name="StringIO+seek"></a>

### stringIO.seek(amount, [whence]) &rarr; <code>number</code>
Seeks to `amount` relative to `whence` (`SEEK_SET = 0`, `SEEK_CUR = 1`, `SEEK_END = 2`).
**See**: https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-seek  

| Param | Type | Default |
| --- | --- | --- |
| amount | <code>number</code> |  | 
| [whence] | <code>number</code> | <code>0</code> | 

<a name="StringIO+isEof"></a>

### stringIO.isEof() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-eof-3F  
<a name="StringIO+eof"></a>

### stringIO.eof() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-eof  
<a name="StringIO+isClosed"></a>

### stringIO.isClosed() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-closed-3F  
<a name="StringIO+isClosedRead"></a>

### stringIO.isClosedRead() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-closed_read-3F  
<a name="StringIO+isClosedWrite"></a>

### stringIO.isClosedWrite() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-closed_write-3F  
<a name="StringIO+close"></a>

### stringIO.close() &rarr; <code>null</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-close  
<a name="StringIO+closeRead"></a>

### stringIO.closeRead() &rarr; <code>null</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-close_read  
<a name="StringIO+closeWrite"></a>

### stringIO.closeWrite() &rarr; <code>null</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-close_write  
<a name="StringIO+reopen"></a>

### stringIO.reopen([other_or_str], [mode]) &rarr; [<code>StringIO</code>](#StringIO)
Reopens the `StringIO` with a new string or another `StringIO`.
**See**: https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-reopen  

| Param | Type | Default |
| --- | --- | --- |
| [other_or_str] | <code>string</code> \| [<code>StringIO</code>](#StringIO) | <code>&quot;&#x27;&#x27;&quot;</code> | 
| [mode] | <code>string</code> | <code>&quot;&#x27;r+&#x27;&quot;</code> | 

<a name="StringIO+truncate"></a>

### stringIO.truncate(len)
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| len | <code>number</code> | @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-truncate |

<a name="StringIO+flush"></a>

### stringIO.flush() &rarr; [<code>StringIO</code>](#StringIO)
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: [<code>StringIO</code>](#StringIO) - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-flush  
<a name="StringIO+fsync"></a>

### stringIO.fsync() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-fsync  
<a name="StringIO+binmode"></a>

### stringIO.binmode() &rarr; [<code>StringIO</code>](#StringIO)
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: [<code>StringIO</code>](#StringIO) - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-binmode  
<a name="StringIO+isSync"></a>

### stringIO.isSync() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-sync  
<a name="StringIO+setSync"></a>

### stringIO.setSync(flag)
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| flag | <code>boolean</code> | @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-sync-3D |

<a name="StringIO+isTty"></a>

### stringIO.isTty() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-tty-3F  
<a name="StringIO+isIsatty"></a>

### stringIO.isIsatty() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-isatty  
<a name="StringIO+fileno"></a>

### stringIO.fileno() &rarr; <code>null</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-fileno  
<a name="StringIO+pid"></a>

### stringIO.pid() &rarr; <code>null</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pid  
<a name="StringIO+read"></a>

### stringIO.read([length]) &rarr; <code>string</code> \| <code>null</code>
Reads up to `length` characters (or the rest of the stream when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-read  

| Param | Type |
| --- | --- |
| [length] | <code>number</code> \| <code>null</code> | 

<a name="StringIO+pread"></a>

### stringIO.pread(maxlen, offset) &rarr; <code>string</code>
Reads up to `maxlen` characters starting at `offset` without changing `pos`.
**See**: https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pread  

| Param | Type |
| --- | --- |
| maxlen | <code>number</code> | 
| offset | <code>number</code> | 

<a name="StringIO+gets"></a>

### stringIO.gets([sep], [limit]) &rarr; <code>string</code> \| <code>null</code>
Reads the next line up to `sep` (default `'\n'`), incrementing `lineno`.
**See**: https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-gets  

| Param | Type | Default |
| --- | --- | --- |
| [sep] | <code>string</code> \| <code>null</code> | <code>&quot;&#x27;\\n&#x27;&quot;</code> | 
| [limit] | <code>number</code> |  | 

<a name="StringIO+getc"></a>

### stringIO.getc() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>string</code> \| <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-getc  
<a name="StringIO+getbyte"></a>

### stringIO.getbyte() &rarr; <code>number</code> \| <code>null</code>
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

**Returns**: <code>number</code> \| <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-getbyte  
<a name="StringIO+ungetc"></a>

### stringIO.ungetc(ch)
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| ch | <code>string</code> \| <code>number</code> | @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-ungetc |

<a name="StringIO+ungetbyte"></a>

### stringIO.ungetbyte(byte)
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| byte | <code>number</code> \| <code>string</code> | @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-ungetbyte |

<a name="StringIO+readlines"></a>

### stringIO.readlines([sep])
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [sep] | <code>string</code> \| <code>null</code> | <code>&quot;&#x27;\\n&#x27;&quot;</code> | @param {number} [limit] @returns {string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-readlines |

<a name="StringIO+each"></a>

### stringIO.each([sep])
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [sep] | <code>string</code> \| <code>function</code> | <code>&quot;&#x27;\\n&#x27;&quot;</code> | @param {Function} [fn] @returns {StringIO|string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each |

<a name="StringIO+eachLine"></a>

### stringIO.eachLine([sep])
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [sep] | <code>string</code> \| <code>function</code> | <code>&quot;&#x27;\\n&#x27;&quot;</code> | @param {Function} [fn] @returns {StringIO|string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_line |

<a name="StringIO+eachByte"></a>

### stringIO.eachByte([fn])
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| [fn] | <code>function</code> | @returns {StringIO|number[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_byte |

<a name="StringIO+eachChar"></a>

### stringIO.eachChar([fn])
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| [fn] | <code>function</code> | @returns {StringIO|string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_char |

<a name="StringIO+eachCodepoint"></a>

### stringIO.eachCodepoint([fn])
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| [fn] | <code>function</code> | @returns {StringIO|number[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_codepoint |

<a name="StringIO+write"></a>

### stringIO.write(...args) &rarr; <code>number</code>
Writes one or more strings or `Uint8Array` chunks at `pos`, advancing `pos`.
**See**: https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-write  

| Param | Type |
| --- | --- |
| ...args | <code>string</code> \| <code>Uint8Array</code> \| <code>any</code> | 

<a name="StringIO+puts"></a>

### stringIO.puts(...args) &rarr; <code>null</code>
Writes each argument followed by a newline if it does not already end with one.

| Param | Type |
| --- | --- |
| ...args | <code>any</code> | 

<a name="StringIO+print"></a>

### stringIO.print(...args) &rarr; <code>null</code>
Writes arguments without trailing newlines.

| Param | Type |
| --- | --- |
| ...args | <code>any</code> | 

<a name="StringIO+putc"></a>

### stringIO.putc(ch)
**Kind**: instance method of [<code>StringIO</code>](#StringIO)  

| Param | Type | Description |
| --- | --- | --- |
| ch | <code>string</code> \| <code>number</code> | @returns {string|number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-putc |

<a name="StringIO.new"></a>

### StringIO.new([str], [mode]) &rarr; [<code>StringIO</code>](#StringIO)
Ruby-idiomatic factory alias for `new RubyNice.StringIO(...)`.
**See**: https://docs.ruby-lang.org/en/4.0/StringIO.html#method-c-new  

| Param | Type | Default |
| --- | --- | --- |
| [str] | <code>string</code> \| <code>Uint8Array</code> | <code>&quot;&#x27;&#x27;&quot;</code> | 
| [mode] | <code>string</code> | <code>&quot;&#x27;r+&#x27;&quot;</code> | 

<a name="StringIO.open"></a>

### StringIO.open([str], [mode], [fn]) &rarr; [<code>StringIO</code>](#StringIO) \| <code>any</code>
Creates a `StringIO` instance; if `fn` is provided, invokes `fn(sio)`, closes the stream
in a `finally` block, and returns the callback result.
**See**: https://docs.ruby-lang.org/en/4.0/StringIO.html#method-c-open  

| Param | Type | Default |
| --- | --- | --- |
| [str] | <code>string</code> \| <code>Uint8Array</code> | <code>&quot;&#x27;&#x27;&quot;</code> | 
| [mode] | <code>string</code> \| <code>function</code> | <code>&quot;&#x27;r+&#x27;&quot;</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
RubyNice.StringIO.open('abc', 'r', (sio) => sio.read()); // => 'abc'
```
