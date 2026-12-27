<a name="CGI"></a>

## CGI
CGI escaping and query parsing utilities matching Ruby 4.0 `CGI::Escape` (and `CGI.parse`).

Works in both Node.js and browser environments with zero runtime dependencies.

* [CGI](#CGI)
    * [.escapeHTML(str)](#CGI.escapeHTML) &rarr; <code>string</code>
    * [.escapeHtml(str)](#CGI.escapeHtml) &rarr; <code>string</code>
    * [.h(str)](#CGI.h) &rarr; <code>string</code>
    * [.unescapeHTML(str)](#CGI.unescapeHTML) &rarr; <code>string</code>
    * [.unescapeHtml(str)](#CGI.unescapeHtml) &rarr; <code>string</code>
    * [.escapeElement(str, ...elements)](#CGI.escapeElement) &rarr; <code>string</code>
    * [.unescapeElement(str, ...elements)](#CGI.unescapeElement) &rarr; <code>string</code>
    * [.escape(str)](#CGI.escape) &rarr; <code>string</code>
    * [.unescape(str)](#CGI.unescape) &rarr; <code>string</code>
    * [.escapeURIComponent(str)](#CGI.escapeURIComponent) &rarr; <code>string</code>
    * [.escapeUriComponent(str)](#CGI.escapeUriComponent) &rarr; <code>string</code>
    * [.unescapeURIComponent(str)](#CGI.unescapeURIComponent) &rarr; <code>string</code>
    * [.unescapeUriComponent(str)](#CGI.unescapeUriComponent) &rarr; <code>string</code>
    * [.parse(query_string)](#CGI.parse) &rarr; <code>Object.&lt;string, Array.&lt;string&gt;&gt;</code>

<a name="CGI.escapeHTML"></a>

### CGI.escapeHTML(str) &rarr; <code>string</code>
Escapes special HTML characters (`&`, `"`, `'`, `<`, `>`) into HTML entities.
**See**

- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeHTML
- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape_html


| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.escapeHTML('a<b>c&"d"\'e');
// => 'a&lt;b&gt;c&amp;&quot;d&quot;&#39;e'
```
<a name="CGI.escapeHtml"></a>

### CGI.escapeHtml(str) &rarr; <code>string</code>
CamelCase alias for `CGI.escapeHTML()`.
**See**: https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeHTML  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.escapeHtml('<script>alert(1)</script>');
// => '&lt;script&gt;alert(1)&lt;/script&gt;'
```
<a name="CGI.h"></a>

### CGI.h(str) &rarr; <code>string</code>
Short alias for `CGI.escapeHTML()` (mirrors Ruby `ERB::Util.h` / `CGI.h`).
**See**: https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeHTML  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.h('<b>hi</b>');
// => '&lt;b&gt;hi&lt;/b&gt;'
```
<a name="CGI.unescapeHTML"></a>

### CGI.unescapeHTML(str) &rarr; <code>string</code>
Unescapes HTML entities (`&amp;`, `&quot;`, `&apos;`, `&lt;`, `&gt;`, decimal `&#NNN;`,
and hexadecimal `&#xHHH;`) back into characters.
**See**

- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeHTML
- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape_html


| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.unescapeHTML('&lt;b&gt;&amp;&quot;&#39;&#x27;&#65;');
// => '<b>&"\'\'\'A'
```
<a name="CGI.unescapeHtml"></a>

### CGI.unescapeHtml(str) &rarr; <code>string</code>
CamelCase alias for `CGI.unescapeHTML()`.
**See**: https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeHTML  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.unescapeHtml('&lt;a&gt;');
// => '<a>'
```
<a name="CGI.escapeElement"></a>

### CGI.escapeElement(str, ...elements) &rarr; <code>string</code>
Escapes only the specified HTML elements (tags) case-insensitively.
**See**

- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeElement
- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape_element


| Param | Type |
| --- | --- |
| str | <code>string</code> | 
| ...elements | <code>string</code> | 


**Example**
```js
RubyNice.CGI.escapeElement('<BR><A HREF="url">x</A><IMG>', 'A', 'IMG');
// => '<BR>&lt;A HREF=&quot;url&quot;&gt;x&lt;/A&gt;&lt;IMG&gt;'
```
<a name="CGI.unescapeElement"></a>

### CGI.unescapeElement(str, ...elements) &rarr; <code>string</code>
Unescapes only the specified HTML elements (tags) case-insensitively.
**See**

- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeElement
- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape_element


| Param | Type |
| --- | --- |
| str | <code>string</code> | 
| ...elements | <code>string</code> | 


**Example**
```js
RubyNice.CGI.unescapeElement('<BR>&lt;A HREF=&quot;url&quot;&gt;x&lt;/A&gt;', 'A');
// => '<BR><A HREF="url">x</A>'
```
<a name="CGI.escape"></a>

### CGI.escape(str) &rarr; <code>string</code>
URL-encodes a string using `application/x-www-form-urlencoded` rules (spaces become `+`,
UTF-8 bytes outside `A-Za-z0-9_.-~` are percent-encoded).
**See**: https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.escape('a b+c/d~e-f_g.h!');
// => 'a+b%2Bc%2Fd~e-f_g.h%21'
```
<a name="CGI.unescape"></a>

### CGI.unescape(str) &rarr; <code>string</code>
URL-decodes an `application/x-www-form-urlencoded` string (`+` becomes space,
percent-encoded UTF-8 sequences are decoded).
**See**: https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.unescape('a+b%2Bc%2Fd%C3%A4');
// => 'a b+c/dä'
```
<a name="CGI.escapeURIComponent"></a>

### CGI.escapeURIComponent(str) &rarr; <code>string</code>
Percent-encodes a string according to RFC 3986 (spaces become `%20`).
**See**

- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeURIComponent
- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape_uri_component


| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.escapeURIComponent('a b+c/d~e-f_g.h!');
// => 'a%20b%2Bc%2Fd~e-f_g.h%21'
```
<a name="CGI.escapeUriComponent"></a>

### CGI.escapeUriComponent(str) &rarr; <code>string</code>
CamelCase alias for `CGI.escapeURIComponent()`.
**See**: https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeURIComponent  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.escapeUriComponent('a b/c');
// => 'a%20b%2Fc'
```
<a name="CGI.unescapeURIComponent"></a>

### CGI.unescapeURIComponent(str) &rarr; <code>string</code>
Decodes an RFC 3986 percent-encoded URI component (`+` is preserved literally).
**See**

- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeURIComponent
- https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape_uri_component


| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.unescapeURIComponent('a%20b%2Bc%2Fd+e');
// => 'a b+c/d+e'
```
<a name="CGI.unescapeUriComponent"></a>

### CGI.unescapeUriComponent(str) &rarr; <code>string</code>
CamelCase alias for `CGI.unescapeURIComponent()`.
**See**: https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeURIComponent  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.CGI.unescapeUriComponent('a%20b+c');
// => 'a b+c'
```
<a name="CGI.parse"></a>

### CGI.parse(query_string) &rarr; <code>Object.&lt;string, Array.&lt;string&gt;&gt;</code>
Parses a URL query string into a plain object mapping each key to an array of values,
mirroring Ruby `CGI.parse`.

| Param | Type |
| --- | --- |
| query_string | <code>string</code> | 


**Example**
```js
RubyNice.CGI.parse('a=1&b=2&a=3&flag');
// => { a: ['1', '3'], b: ['2'], flag: [''] }
```
