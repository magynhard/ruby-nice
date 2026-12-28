<a name="StringScanner"></a>

## StringScanner
Lexical scanner for strings mirroring Ruby 4.0 `StringScanner`.

Works in both Node.js and browser environments with zero runtime dependencies.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-c-new  

* [StringScanner](#StringScanner)
    * [new StringScanner(str)](#new_StringScanner_new)
    * _instance_
        * [.scan(pattern)](#StringScanner+scan) &rarr; <code>string</code> \| <code>null</code>
        * [.scanUntil(pattern)](#StringScanner+scanUntil) &rarr; <code>string</code> \| <code>null</code>
        * [.skip(pattern)](#StringScanner+skip) &rarr; <code>number</code> \| <code>null</code>
        * [.skipUntil(pattern)](#StringScanner+skipUntil) &rarr; <code>number</code> \| <code>null</code>
        * [.check(pattern)](#StringScanner+check) &rarr; <code>string</code> \| <code>null</code>
        * [.checkUntil(pattern)](#StringScanner+checkUntil) &rarr; <code>string</code> \| <code>null</code>
        * [.exist(pattern)](#StringScanner+exist) &rarr; <code>number</code> \| <code>null</code>
        * [.match(pattern)](#StringScanner+match) &rarr; <code>number</code> \| <code>null</code>
        * [.scanFull(pattern, advance_pointer, return_string)](#StringScanner+scanFull) &rarr; <code>string</code> \| <code>number</code> \| <code>null</code>
        * [.searchFull(pattern, advance_pointer, return_string)](#StringScanner+searchFull) &rarr; <code>string</code> \| <code>number</code> \| <code>null</code>
        * [.getch()](#StringScanner+getch) &rarr; <code>string</code> \| <code>null</code>
        * [.getByte()](#StringScanner+getByte) &rarr; <code>string</code> \| <code>null</code>
        * [.scanByte()](#StringScanner+scanByte) &rarr; <code>number</code> \| <code>null</code>
        * [.scanInteger([options])](#StringScanner+scanInteger) &rarr; <code>number</code> \| <code>null</code>
        * [.peek(len)](#StringScanner+peek) &rarr; <code>string</code>
        * [.peekByte()](#StringScanner+peekByte) &rarr; <code>number</code> \| <code>null</code>
        * [.getString()](#StringScanner+getString) &rarr; <code>string</code>
        * [.setString(str)](#StringScanner+setString)
        * [.concat(str)](#StringScanner+concat)
        * [.getPos()](#StringScanner+getPos) &rarr; <code>number</code>
        * [.setPos(p)](#StringScanner+setPos)
        * [.getPointer()](#StringScanner+getPointer) &rarr; <code>number</code>
        * [.setPointer(p)](#StringScanner+setPointer)
        * [.getCharpos()](#StringScanner+getCharpos) &rarr; <code>number</code>
        * [.getSize()](#StringScanner+getSize) &rarr; <code>number</code>
        * [.isEos()](#StringScanner+isEos) &rarr; <code>boolean</code>
        * [.isBol()](#StringScanner+isBol) &rarr; <code>boolean</code>
        * [.isBeginningOfLine()](#StringScanner+isBeginningOfLine) &rarr; <code>boolean</code>
        * [.hasRest()](#StringScanner+hasRest) &rarr; <code>boolean</code>
        * [.getRest()](#StringScanner+getRest) &rarr; <code>string</code>
        * [.getRestSize()](#StringScanner+getRestSize) &rarr; <code>number</code>
        * [.reset()](#StringScanner+reset) &rarr; [<code>StringScanner</code>](#StringScanner)
        * [.terminate()](#StringScanner+terminate) &rarr; [<code>StringScanner</code>](#StringScanner)
        * [.unscan()](#StringScanner+unscan) &rarr; [<code>StringScanner</code>](#StringScanner)
        * [.isMatched()](#StringScanner+isMatched) &rarr; <code>boolean</code>
        * [.getMatched()](#StringScanner+getMatched) &rarr; <code>string</code> \| <code>null</code>
        * [.getMatchedSize()](#StringScanner+getMatchedSize) &rarr; <code>number</code> \| <code>null</code>
        * [.getPreMatch()](#StringScanner+getPreMatch) &rarr; <code>string</code> \| <code>null</code>
        * [.getPostMatch()](#StringScanner+getPostMatch) &rarr; <code>string</code> \| <code>null</code>
        * [.getCaptures()](#StringScanner+getCaptures) &rarr; <code>Array.&lt;(string\|null)&gt;</code> \| <code>null</code>
        * [.getNamedCaptures()](#StringScanner+getNamedCaptures) &rarr; <code>Object.&lt;string, (string\|null)&gt;</code>
        * [.getCapture(index_or_name)](#StringScanner+getCapture) &rarr; <code>string</code> \| <code>null</code>
        * [.valuesAt(...indices)](#StringScanner+valuesAt) &rarr; <code>Array.&lt;(string\|null)&gt;</code>
        * [.hasFixedAnchor()](#StringScanner+hasFixedAnchor) &rarr; <code>boolean</code>
        * [.inspect()](#StringScanner+inspect) &rarr; <code>string</code>
    * _static_
        * [.new(str)](#StringScanner.new) &rarr; [<code>StringScanner</code>](#StringScanner)

<a name="new_StringScanner_new"></a>

### new StringScanner(str)
Creates a new `StringScanner` positioned at index `0` of `str`.


| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
const sc = new RubyNice.StringScanner('hello 123 world');
sc.scan(/\w+/); // => 'hello'
```
<a name="StringScanner+scan"></a>

### stringScanner.scan(pattern) &rarr; <code>string</code> \| <code>null</code>
Scans `pattern` anchored at the current position, advancing `pos` on match.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-scan  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>string</code> | 

<a name="StringScanner+scanUntil"></a>

### stringScanner.scanUntil(pattern) &rarr; <code>string</code> \| <code>null</code>
Scans forward until `pattern` matches, advancing `pos` past the match.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-scan_until  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>string</code> | 

<a name="StringScanner+skip"></a>

### stringScanner.skip(pattern) &rarr; <code>number</code> \| <code>null</code>
Skips over `pattern` anchored at the current position, returning the match length or `null`.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-skip  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>string</code> | 

<a name="StringScanner+skipUntil"></a>

### stringScanner.skipUntil(pattern) &rarr; <code>number</code> \| <code>null</code>
Skips forward until `pattern` matches, returning bytes/chars advanced or `null`.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-skip_until  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>string</code> | 

<a name="StringScanner+check"></a>

### stringScanner.check(pattern) &rarr; <code>string</code> \| <code>null</code>
Checks `pattern` anchored at `pos` without advancing `pos`, returning the matched string or `null`.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-check  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>string</code> | 

<a name="StringScanner+checkUntil"></a>

### stringScanner.checkUntil(pattern) &rarr; <code>string</code> \| <code>null</code>
Searches forward for `pattern` without advancing `pos`, returning the substring up to and including the match.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-check_until  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>string</code> | 

<a name="StringScanner+exist"></a>

### stringScanner.exist(pattern) &rarr; <code>number</code> \| <code>null</code>
Searches forward for `pattern` without advancing `pos`, returning the distance to the end of the match or `null`.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-exist-3F  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>string</code> | 

<a name="StringScanner+match"></a>

### stringScanner.match(pattern) &rarr; <code>number</code> \| <code>null</code>
Tests `pattern` anchored at `pos` without advancing `pos`, returning the match length or `null`
(matching Ruby `StringScanner#match?`).
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-match-3F  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>string</code> | 

<a name="StringScanner+scanFull"></a>

### stringScanner.scanFull(pattern, advance_pointer, return_string) &rarr; <code>string</code> \| <code>number</code> \| <code>null</code>
Tests `pattern` anchored at `pos` with explicit `advance_pointer` and `return_string` flags.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-scan_full  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>string</code> | 
| advance_pointer | <code>boolean</code> | 
| return_string | <code>boolean</code> | 

<a name="StringScanner+searchFull"></a>

### stringScanner.searchFull(pattern, advance_pointer, return_string) &rarr; <code>string</code> \| <code>number</code> \| <code>null</code>
Searches forward from `pos` for `pattern` with explicit `advance_pointer` and `return_string` flags.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-search_full  

| Param | Type |
| --- | --- |
| pattern | <code>RegExp</code> \| <code>string</code> | 
| advance_pointer | <code>boolean</code> | 
| return_string | <code>boolean</code> | 

<a name="StringScanner+getch"></a>

### stringScanner.getch() &rarr; <code>string</code> \| <code>null</code>
Scans a single character and returns it, or `null` at end-of-string.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-getch  
<a name="StringScanner+getByte"></a>

### stringScanner.getByte() &rarr; <code>string</code> \| <code>null</code>
Scans a single character/byte and returns it, or `null` at end-of-string.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-get_byte  
<a name="StringScanner+scanByte"></a>

### stringScanner.scanByte() &rarr; <code>number</code> \| <code>null</code>
Scans one byte and returns its numeric byte value (`0..255`), or `null` at EOF.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-scan_byte  
<a name="StringScanner+scanInteger"></a>

### stringScanner.scanInteger([options]) &rarr; <code>number</code> \| <code>null</code>
Scans an integer literal at `pos` (with optional `{ base: 10 }` option matching Ruby 4.0).
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-scan_integer  

| Param | Type | Default |
| --- | --- | --- |
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.base] | <code>number</code> | <code>10</code> | 

<a name="StringScanner+peek"></a>

### stringScanner.peek(len) &rarr; <code>string</code>
Returns the next `len` characters without advancing `pos`.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-peek  

| Param | Type |
| --- | --- |
| len | <code>number</code> | 

<a name="StringScanner+peekByte"></a>

### stringScanner.peekByte() &rarr; <code>number</code> \| <code>null</code>
Returns the next byte value (`0..255`) without advancing `pos`, or `null` at EOF.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-peek_byte  
<a name="StringScanner+getString"></a>

### stringScanner.getString() &rarr; <code>string</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>string</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-string  
<a name="StringScanner+setString"></a>

### stringScanner.setString(str)
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

| Param | Type | Description |
| --- | --- | --- |
| str | <code>string</code> | @returns {string} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-string-3D |

<a name="StringScanner+concat"></a>

### stringScanner.concat(str)
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

| Param | Type | Description |
| --- | --- | --- |
| str | <code>string</code> | @returns {StringScanner} |

<a name="StringScanner+getPos"></a>

### stringScanner.getPos() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-pos  
<a name="StringScanner+setPos"></a>

### stringScanner.setPos(p)
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

| Param | Type | Description |
| --- | --- | --- |
| p | <code>number</code> | @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-pos-3D |

<a name="StringScanner+getPointer"></a>

### stringScanner.getPointer() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-pointer  
<a name="StringScanner+setPointer"></a>

### stringScanner.setPointer(p)
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

| Param | Type | Description |
| --- | --- | --- |
| p | <code>number</code> | @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-pointer-3D |

<a name="StringScanner+getCharpos"></a>

### stringScanner.getCharpos() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-charpos  
<a name="StringScanner+getSize"></a>

### stringScanner.getSize() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-size  
<a name="StringScanner+isEos"></a>

### stringScanner.isEos() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-eos-3F  
<a name="StringScanner+isBol"></a>

### stringScanner.isBol() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-bol-3F  
<a name="StringScanner+isBeginningOfLine"></a>

### stringScanner.isBeginningOfLine() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-beginning_of_line-3F  
<a name="StringScanner+hasRest"></a>

### stringScanner.hasRest() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-rest-3F  
<a name="StringScanner+getRest"></a>

### stringScanner.getRest() &rarr; <code>string</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>string</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-rest  
<a name="StringScanner+getRestSize"></a>

### stringScanner.getRestSize() &rarr; <code>number</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>number</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-rest_size  
<a name="StringScanner+reset"></a>

### stringScanner.reset() &rarr; [<code>StringScanner</code>](#StringScanner)
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: [<code>StringScanner</code>](#StringScanner) - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-reset  
<a name="StringScanner+terminate"></a>

### stringScanner.terminate() &rarr; [<code>StringScanner</code>](#StringScanner)
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: [<code>StringScanner</code>](#StringScanner) - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-terminate  
<a name="StringScanner+unscan"></a>

### stringScanner.unscan() &rarr; [<code>StringScanner</code>](#StringScanner)
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: [<code>StringScanner</code>](#StringScanner) - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-unscan  
<a name="StringScanner+isMatched"></a>

### stringScanner.isMatched() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-matched-3F  
<a name="StringScanner+getMatched"></a>

### stringScanner.getMatched() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>string</code> \| <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-matched  
<a name="StringScanner+getMatchedSize"></a>

### stringScanner.getMatchedSize() &rarr; <code>number</code> \| <code>null</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>number</code> \| <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-matched_size  
<a name="StringScanner+getPreMatch"></a>

### stringScanner.getPreMatch() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>string</code> \| <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-pre_match  
<a name="StringScanner+getPostMatch"></a>

### stringScanner.getPostMatch() &rarr; <code>string</code> \| <code>null</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>string</code> \| <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-post_match  
<a name="StringScanner+getCaptures"></a>

### stringScanner.getCaptures() &rarr; <code>Array.&lt;(string\|null)&gt;</code> \| <code>null</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>Array.&lt;(string\|null)&gt;</code> \| <code>null</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-captures  
<a name="StringScanner+getNamedCaptures"></a>

### stringScanner.getNamedCaptures() &rarr; <code>Object.&lt;string, (string\|null)&gt;</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>Object.&lt;string, (string\|null)&gt;</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-named_captures  
<a name="StringScanner+getCapture"></a>

### stringScanner.getCapture(index_or_name) &rarr; <code>string</code> \| <code>null</code>
Returns capture group by numeric index or group name (mirrors `StringScanner#[]`).

| Param | Type |
| --- | --- |
| index_or_name | <code>number</code> \| <code>string</code> | 

<a name="StringScanner+valuesAt"></a>

### stringScanner.valuesAt(...indices) &rarr; <code>Array.&lt;(string\|null)&gt;</code>
Returns an array of captures corresponding to the given indices or names.
**See**: https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-values_at  

| Param | Type |
| --- | --- |
| ...indices | <code>number</code> \| <code>string</code> | 

<a name="StringScanner+hasFixedAnchor"></a>

### stringScanner.hasFixedAnchor() &rarr; <code>boolean</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>boolean</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-fixed_anchor-3F  
<a name="StringScanner+inspect"></a>

### stringScanner.inspect() &rarr; <code>string</code>
**Kind**: instance method of [<code>StringScanner</code>](#StringScanner)  

**Returns**: <code>string</code> - @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-inspect  
<a name="StringScanner.new"></a>

### StringScanner.new(str) &rarr; [<code>StringScanner</code>](#StringScanner)
Ruby-idiomatic factory alias for `new RubyNice.StringScanner(...)`.

| Param | Type |
| --- | --- |
| str | <code>string</code> | 

