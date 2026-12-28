<a name="RegExp"></a>

## RegExp
RubyNice version to add methods directly to the RegExp prototype by monkey patching

* [RegExp](#RegExp)
    * [.matches(str, [pos])](#RegExp+matches) &rarr; <code>boolean</code>
    * [.match(str, [pos], [fn])](#RegExp+match) &rarr; <code>RegExpExecArray</code> \| <code>any</code> \| <code>null</code>
    * [.getNamedCaptures()](#RegExp+getNamedCaptures) &rarr; <code>Object.&lt;string, Array.&lt;number&gt;&gt;</code>
    * [.getNames()](#RegExp+getNames) &rarr; <code>Array.&lt;string&gt;</code>
    * [.isCasefold()](#RegExp+isCasefold) &rarr; <code>boolean</code>
    * [.getSource()](#RegExp+getSource) &rarr; <code>string</code>
    * [.getOptions()](#RegExp+getOptions) &rarr; <code>number</code>
    * [.toS()](#RegExp+toS) &rarr; <code>string</code>
    * [.hasFixedEncoding()](#RegExp+hasFixedEncoding) &rarr; <code>boolean</code>
    * [.getEncoding()](#RegExp+getEncoding) &rarr; <code>string</code>

<a name="RegExp+matches"></a>

### regExp.matches(str, [pos]) &rarr; <code>boolean</code>
Returns `true` if `this` matches `str` starting at character index `pos` (without modifying `lastIndex` or `lastMatch`).
Negative `pos` counts backward from the end of `str`. Returns `false` if `str` is `null` or `pos` is out of bounds.

**Ruby alias:** `rb_match__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-match-3F  

| Param | Type | Default |
| --- | --- | --- |
| str | <code>string</code> \| <code>null</code> |  | 
| [pos] | <code>number</code> | <code>0</code> | 


**Example**
```js
/abc/.matches('xabc', 1) // => true
     /abc/.matches('xabc', 2) // => false
     /abc/.matches('xabc', -3) // => true
```
<a name="RegExp+match"></a>

### regExp.match(str, [pos], [fn]) &rarr; <code>RegExpExecArray</code> \| <code>any</code> \| <code>null</code>
Returns a `RegExpExecArray` (MatchData-like result) for the first match of `this` in `str`
starting at `pos` (without mutating `this.lastIndex`), or `null` if no match is found.
Negative `pos` counts backward from `str.length`. If an optional callback `fn` is given and
the match succeeds, invokes `fn(match_result)` and returns its return value.

**Difference to Ruby:** Returns a JS `RegExpExecArray` rather than a Ruby `MatchData` instance.

**Ruby alias:** `rb_match()`
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-match  

| Param | Type | Default |
| --- | --- | --- |
| str | <code>string</code> \| <code>null</code> |  | 
| [pos] | <code>number</code> \| <code>function</code> | <code>0</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
/(\w+)/.match('hello world')[0] // => 'hello'
     /b/.match('abba', 2).index // => 2
     /(\w+)/.match('hello', (m) => m[1].toUpperCase()) // => 'HELLO'
```
<a name="RegExp+getNamedCaptures"></a>

### regExp.getNamedCaptures() &rarr; <code>Object.&lt;string, Array.&lt;number&gt;&gt;</code>
Returns an object mapping each named capture group name to an array of 1-based capture indices.

**Ruby alias:** `rb_named_captures()`
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-named_captures  

**Example**
```js
/(?<word>\w+)\s+(?<num>\d+)/.getNamedCaptures() // => { word: [1], num: [2] }
```
<a name="RegExp+getNames"></a>

### regExp.getNames() &rarr; <code>Array.&lt;string&gt;</code>
Returns an array of unique named capture group names in order of first appearance.

**Ruby alias:** `rb_names()`
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-names  

**Example**
```js
/(?<word>\w+)\s+(?<num>\d+)/.getNames() // => ['word', 'num']
```
<a name="RegExp+isCasefold"></a>

### regExp.isCasefold() &rarr; <code>boolean</code>
Returns `true` if case-insensitive matching (`/i`) is enabled.

**Ruby alias:** `rb_casefold__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-casefold-3F  

**Example**
```js
/abc/i.isCasefold() // => true
     /abc/.isCasefold() // => false
```
<a name="RegExp+getSource"></a>

### regExp.getSource() &rarr; <code>string</code>
Returns the original pattern string of the regular expression.

**Ruby alias:** `rb_source()`
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-source  

**Example**
```js
/abc/i.getSource() // => 'abc'
```
<a name="RegExp+getOptions"></a>

### regExp.getOptions() &rarr; <code>number</code>
Returns an integer bitmask of Ruby-equivalent options (`IGNORECASE = 1`, `MULTILINE = 4` mapped from JS `dotAll` `/s`).

**Difference to Ruby:** Only `IGNORECASE` (`1`, from `/i`) and `MULTILINE` (`4`, from JS `dotAll` `/s`) are reflected because JS RegExp does not retain `EXTENDED` or Ruby encoding flags.

**Ruby alias:** `rb_options()`
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-options  

**Example**
```js
/abc/is.getOptions() // => 5
```
<a name="RegExp+toS"></a>

### regExp.toS() &rarr; <code>string</code>
Returns a Ruby-style string representation `(?on-off:source)` that can be embedded into another pattern.

**Ruby alias:** `rb_to_s()`
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-to_s  

**Example**
```js
/abc/.toS() // => '(?-mix:abc)'
     /abc/is.toS() // => '(?mi-x:abc)'
```
<a name="RegExp+hasFixedEncoding"></a>

### regExp.hasFixedEncoding() &rarr; <code>boolean</code>
Returns `true` if Unicode mode (`/u` or `/v`) is enabled on the regular expression.

**Difference to Ruby:** Reflects JS `/u` or `/v` flags rather than Ruby per-Regexp encoding objects.

**Ruby alias:** `rb_fixed_encoding__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-fixed_encoding-3F  

**Example**
```js
/abc/u.hasFixedEncoding() // => true
     /abc/.hasFixedEncoding() // => false
```
<a name="RegExp+getEncoding"></a>

### regExp.getEncoding() &rarr; <code>string</code>
Returns the string encoding name `'UTF-16'`.

**Difference to Ruby:** JavaScript strings and RegExps always use `'UTF-16'` rather than Ruby `Encoding` objects.

**Ruby alias:** `rb_encoding()`
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-encoding  

**Example**
```js
/abc/.getEncoding() // => 'UTF-16'
```
<a name="RubyNice.Regexp"></a>

## RubyNice.Regexp
Regexp class port of Ruby.

Provides Ruby 4.0 `Regexp` constants and static helper methods in both Node.js
and browser environments, and hybrid-patches `globalThis.RegExp` and `RegExp.prototype`.

* [RubyNice.Regexp](#RubyNice.Regexp)
    * [.IGNORECASE](#RubyNice.Regexp.IGNORECASE) : <code>number</code>
    * [.EXTENDED](#RubyNice.Regexp.EXTENDED) : <code>number</code>
    * [.MULTILINE](#RubyNice.Regexp.MULTILINE) : <code>number</code>
    * [.FIXEDENCODING](#RubyNice.Regexp.FIXEDENCODING) : <code>number</code>
    * [.NOENCODING](#RubyNice.Regexp.NOENCODING) : <code>number</code>
    * [.escape(str)](#RubyNice.Regexp.escape) &rarr; <code>string</code>
    * [.quote(str)](#RubyNice.Regexp.quote) &rarr; <code>string</code>
    * [.union(...patterns)](#RubyNice.Regexp.union) &rarr; [<code>RegExp</code>](#RegExp)
    * [.compile(pattern, [options])](#RubyNice.Regexp.compile) &rarr; [<code>RegExp</code>](#RegExp)
    * [.tryConvert(obj)](#RubyNice.Regexp.tryConvert) &rarr; [<code>RegExp</code>](#RegExp) \| <code>null</code>
    * [.isLinearTime(re, [options])](#RubyNice.Regexp.isLinearTime) &rarr; <code>boolean</code>
    * [.lastMatch([n])](#RubyNice.Regexp.lastMatch) &rarr; <code>RegExpExecArray</code> \| <code>string</code> \| <code>null</code>

<a name="RubyNice.Regexp.IGNORECASE"></a>

### RubyNice.Regexp.IGNORECASE : <code>number</code>
Case-insensitive matching flag (`1`).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#IGNORECASE  
<a name="RubyNice.Regexp.EXTENDED"></a>

### RubyNice.Regexp.EXTENDED : <code>number</code>
Ignore whitespace and comments in pattern flag (`2`).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#EXTENDED  
<a name="RubyNice.Regexp.MULTILINE"></a>

### RubyNice.Regexp.MULTILINE : <code>number</code>
Multiline (dot matches newline) flag (`4`).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#MULTILINE  
<a name="RubyNice.Regexp.FIXEDENCODING"></a>

### RubyNice.Regexp.FIXEDENCODING : <code>number</code>
Fixed encoding flag (`16`).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#FIXEDENCODING  
<a name="RubyNice.Regexp.NOENCODING"></a>

### RubyNice.Regexp.NOENCODING : <code>number</code>
No encoding flag (`32`).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#NOENCODING  
<a name="RubyNice.Regexp.escape"></a>

### RubyNice.Regexp.escape(str) &rarr; <code>string</code>
Escapes any characters that would have special meaning in a regular expression
using Ruby 4.0 rules (`\`, `[`, `]`, `{`, `}`, `(`, `)`, `|`, `-`, `*`, `+`, `?`, `.`, `^`, `$`, `#`, and whitespace).

**Ruby alias:** `RegExp.rb_escape()` (and `RegExp.escape()` where not already natively defined).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-escape  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.Regexp.escape('a.b+c?') // => 'a\\.b\\+c\\?'
     RubyNice.Regexp.escape("a b\tc\n") // => 'a\\ b\\tc\\n'
```
<a name="RubyNice.Regexp.quote"></a>

### RubyNice.Regexp.quote(str) &rarr; <code>string</code>
Alias for `RubyNice.Regexp.escape(str)`.

**Ruby alias:** `RegExp.rb_quote()` (also patched onto `RegExp.quote()`).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-quote  

| Param | Type |
| --- | --- |
| str | <code>string</code> | 


**Example**
```js
RubyNice.Regexp.quote('foo.bar') // => 'foo\\.bar'
```
<a name="RubyNice.Regexp.union"></a>

### RubyNice.Regexp.union(...patterns) &rarr; [<code>RegExp</code>](#RegExp)
Returns a `RegExp` object that is the union of the given `patterns` (strings are escaped,
`RegExp` instances are wrapped in `(?:source)` and their flags merged).
With no arguments or an empty array, returns `/(?!)/`.

**Difference to Ruby:** JavaScript (ES2022/Node 22) does not support scoped inline modifiers like `(?i:...)` across subpatterns, so each `RegExp` subpattern is wrapped in `(?:source)` and flags are unioned across the resulting `RegExp` (stripping stateful `g`/`y` flags).

**Ruby alias:** `RegExp.rb_union()` (also patched onto `RegExp.union()`).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-union  

| Param | Type |
| --- | --- |
| ...patterns | <code>string</code> \| [<code>RegExp</code>](#RegExp) \| <code>Array.&lt;(string\|RegExp)&gt;</code> | 


**Example**
```js
RubyNice.Regexp.union() // => /(?!)/
     RubyNice.Regexp.union('a.b', /c/i) // => /a\.b|(?:c)/i
     RubyNice.Regexp.union(['x', 'y']) // => /x|y/
```
<a name="RubyNice.Regexp.compile"></a>

### RubyNice.Regexp.compile(pattern, [options]) &rarr; [<code>RegExp</code>](#RegExp)
Compiles a `RegExp` from a pattern string or existing `RegExp` and optional flags/bitmask.

**Ruby alias:** `RegExp.rb_compile()` (also patched onto `RegExp.compile()`).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-compile  

| Param | Type |
| --- | --- |
| pattern | <code>string</code> \| [<code>RegExp</code>](#RegExp) | 
| [options] | <code>number</code> \| <code>string</code> \| <code>boolean</code> \| <code>null</code> | 


**Example**
```js
RubyNice.Regexp.compile('abc', RubyNice.Regexp.IGNORECASE) // => /abc/i
     RubyNice.Regexp.compile('a.b', RubyNice.Regexp.IGNORECASE | RubyNice.Regexp.MULTILINE) // => /a.b/is
```
<a name="RubyNice.Regexp.tryConvert"></a>

### RubyNice.Regexp.tryConvert(obj) &rarr; [<code>RegExp</code>](#RegExp) \| <code>null</code>
Converts `obj` to a `RegExp` if it is already a `RegExp`, or returns `null`.

**Ruby alias:** `RegExp.rb_try_convert()` (also patched onto `RegExp.tryConvert()`).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-try_convert  

| Param | Type |
| --- | --- |
| obj | <code>any</code> | 


**Example**
```js
RubyNice.Regexp.tryConvert(/abc/) // => /abc/
     RubyNice.Regexp.tryConvert('abc') // => null
```
<a name="RubyNice.Regexp.isLinearTime"></a>

### RubyNice.Regexp.isLinearTime(re, [options]) &rarr; <code>boolean</code>
Checks whether matching `re` can execute without backreferences (linear-time heuristic).

**Difference to Ruby:** JavaScript V8 uses a backtracking engine rather than Ruby's memoized Onigmo check; this method detects backreferences (`\1`–`\9`, `\k<...>`) outside character classes.

**Ruby alias:** `RegExp.rb_linear_time__q()` (also patched onto `RegExp.isLinearTime()`).
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-linear_time-3F  

| Param | Type |
| --- | --- |
| re | [<code>RegExp</code>](#RegExp) \| <code>string</code> | 
| [options] | <code>number</code> \| <code>string</code> \| <code>boolean</code> | 


**Example**
```js
RubyNice.Regexp.isLinearTime(/abc/) // => true
     RubyNice.Regexp.isLinearTime(/(a)\1/) // => false
```
<a name="RubyNice.Regexp.lastMatch"></a>

### RubyNice.Regexp.lastMatch([n]) &rarr; <code>RegExpExecArray</code> \| <code>string</code> \| <code>null</code>
Returns the match result (or the `n`-th capture / named capture) of the most recent successful match.

**Difference to Ruby:** Uses the last result from `RegExp#match()` when available, or falls back to JS legacy `RegExp.lastMatch` / `$1`–`$9`. Native JS `RegExp.lastMatch` is left untouched.

**Ruby alias:** `RegExp.rb_last_match()`.
**See**: https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-last_match  

| Param | Type |
| --- | --- |
| [n] | <code>number</code> \| <code>string</code> | 


**Example**
```js
/(h\w+) (\w+)/.match('hello world');
     RubyNice.Regexp.lastMatch(1) // => 'hello'
     RubyNice.Regexp.lastMatch(99) // => null
```
