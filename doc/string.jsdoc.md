<a name="String"></a>

## String
RubyNice version to add methods directly to the class by monkey patching

* [String](#String)
    * [.capitalize()](#String+capitalize) &rarr; <code>string</code>
    * [.toDownCase()](#String+toDownCase) &rarr; <code>string</code>
    * [.toUpCase()](#String+toUpCase) &rarr; <code>string</code>
    * [.getFirst()](#String+getFirst) &rarr; <code>string</code>
    * [.getLast()](#String+getLast) &rarr; <code>string</code>
    * [.getSample()](#String+getSample) &rarr; <code>Object</code>
    * [.scan(pattern)](#String+scan)
    * [.strip()](#String+strip) &rarr; <code>string</code>
    * [.lstrip()](#String+lstrip) &rarr; <code>string</code>
    * [.rstrip()](#String+rstrip) &rarr; <code>string</code>
    * [.chomp([separator])](#String+chomp) &rarr; <code>string</code>
    * [.chop()](#String+chop) &rarr; <code>string</code>
    * [.swapcase()](#String+swapcase) &rarr; <code>string</code>
    * [.reverse()](#String+reverse) &rarr; <code>string</code>
    * [.chars()](#String+chars) &rarr; <code>Array.&lt;string&gt;</code>
    * [.lines([separator_or_options], [options])](#String+lines) &rarr; <code>Array.&lt;string&gt;</code>
    * [.squeeze([...selectors])](#String+squeeze) &rarr; <code>string</code>
    * [.tr(from_str, to_str)](#String+tr) &rarr; <code>string</code>
    * [.deletePrefix(prefix)](#String+deletePrefix) &rarr; <code>string</code>
    * [.deleteSuffix(suffix)](#String+deleteSuffix) &rarr; <code>string</code>
    * [.isEmpty()](#String+isEmpty) &rarr; <code>boolean</code>
    * [.center(width, [pad_str])](#String+center) &rarr; <code>string</code>
    * [.ljust(width, [pad_str])](#String+ljust) &rarr; <code>string</code>
    * [.rjust(width, [pad_str])](#String+rjust) &rarr; <code>string</code>

<a name="String+capitalize"></a>

### string.capitalize() &rarr; <code>string</code>
Returns a copy of the string with the first character converted to uppercase
and the remainder converted to lowercase.

**Difference to Ruby:** Uses uppercase instead of Unicode titlecase for the first character
(e.g. `"ß".capitalize()` returns `"SS"` instead of `"Ss"`).

**Ruby alias:** `rb_capitalize()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-capitalize  

**Example**
```js
'hELLO'.capitalize()
     // => 'Hello'
```
<a name="String+toDownCase"></a>

### string.toDownCase() &rarr; <code>string</code>
Convert all characters inside the string
into lower case (locale-independent)

**Ruby alias:** `rb_downcase()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-downcase  

**Example**
```js
'this-isAnExample_string'.toDownCase()
     // => 'this-isanexample_string'
```
<a name="String+toUpCase"></a>

### string.toUpCase() &rarr; <code>string</code>
Convert all characters inside the string
into upper case (locale-independent)

**Ruby alias:** `rb_upcase()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-upcase  

**Example**
```js
'this-isAnExample_string'.toUpCase()
 // => 'THIS-ISANEXAMPLE_STRING'
```
<a name="String+getFirst"></a>

### string.getFirst() &rarr; <code>string</code>
Get first character of the current string

**Example**
```js
'Happy'.getFirst()
 // => 'H'
```
<a name="String+getLast"></a>

### string.getLast() &rarr; <code>string</code>
Get last character of the current string

**Example**
```js
'Happy'.getLast()
 // => 'y'
```
<a name="String+getSample"></a>

### string.getSample() &rarr; <code>Object</code>
Returns a random element of the string

**Example**
```js
'Happy'.getSample()
     // => 'H' | 'a' | 'p' | 'y'
```
<a name="String+scan"></a>

### string.scan(pattern)
Matching the pattern (which may be a Regexp or a String).

For each match, a result is generated and either added to the result array. If the pattern contains no groups, each individual result consists of the matched string.
If the pattern contains groups, each individual result is itself an array containing one entry per group.

**Ruby alias:** `rb_scan()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-scan  

| Param | Type |
| --- | --- |
| pattern | <code>string</code> \| <code>RegExp</code> | 


**Example**
```js
let a = "cruel world";

     a.scan(/\w+/)
     // => ["cruel", "world"]

     a.scan(/.../)
     // => ["cru", "el ", "wor"]

     a.scan(/(...)/)
     // => [["cru"], ["el "], ["wor"]]

     a.scan(/(..)(..)/)
     // => [["cr", "ue"], ["l ", "wo"]]
```
<a name="String+strip"></a>

### string.strip() &rarr; <code>string</code>
Returns a copy of the string with leading and trailing ASCII whitespace
(`\0`, `\t`, `\n`, `\v`, `\f`, `\r`, `' '`) removed.

Does not strip Unicode non-breaking space (`\u00a0`), matching Ruby.

**Ruby alias:** `rb_strip()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-strip  

**Example**
```js
"  hello  ".strip()
     // => "hello"

     "\0\t\n\v\f\r hello \0\t\n\v\f\r".strip()
     // => "hello"
```
<a name="String+lstrip"></a>

### string.lstrip() &rarr; <code>string</code>
Returns a copy of the string with leading ASCII whitespace
(`\0`, `\t`, `\n`, `\v`, `\f`, `\r`, `' '`) removed.

**Ruby alias:** `rb_lstrip()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-lstrip  

**Example**
```js
"  hello  ".lstrip()
     // => "hello  "

     "\0  hello".lstrip()
     // => "hello"
```
<a name="String+rstrip"></a>

### string.rstrip() &rarr; <code>string</code>
Returns a copy of the string with trailing ASCII whitespace
(`\0`, `\t`, `\n`, `\v`, `\f`, `\r`, `' '`) removed.

**Ruby alias:** `rb_rstrip()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-rstrip  

**Example**
```js
"  hello  ".rstrip()
     // => "  hello"

     "hello\t\n\r\v\f\0".rstrip()
     // => "hello"
```
<a name="String+chomp"></a>

### string.chomp([separator]) &rarr; <code>string</code>
Returns a new string with the given record separator removed from the end of the string (if present).

If `separator` is omitted or `"\n"`, removes one trailing `\r\n`, `\n`, or `\r`.
If `separator` is `null`, returns the string unchanged.
If `separator` is `""` (paragraph mode), removes all trailing `\n` and `\r\n` sequences.

**Ruby alias:** `rb_chomp()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-chomp  

| Param | Type |
| --- | --- |
| [separator] | <code>string</code> \| <code>null</code> | 


**Example**
```js
"hello\r\n".chomp()
     // => "hello"

     "hello\n\r\n".chomp("")
     // => "hello"

     "hello".chomp("llo")
     // => "he"
```
<a name="String+chop"></a>

### string.chop() &rarr; <code>string</code>
Returns a new string with the last character removed.
If the string ends with `\r\n`, both characters are removed.
Applying `chop` to an empty string returns `""`.

**Ruby alias:** `rb_chop()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-chop  

**Example**
```js
"string\r\n".chop()
     // => "string"

     "string".chop()
     // => "strin"

     "a🚀".chop()
     // => "a"
```
<a name="String+swapcase"></a>

### string.swapcase() &rarr; <code>string</code>
Returns a copy of the string with uppercase characters converted to lowercase
and lowercase characters converted to uppercase (locale-independent).

**Ruby alias:** `rb_swapcase()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-swapcase  

**Example**
```js
"Hello".swapcase()
     // => "hELLO"

     "ÄöÜ".swapcase()
     // => "äÖü"
```
<a name="String+reverse"></a>

### string.reverse() &rarr; <code>string</code>
Returns a new string with the characters from the string in reverse order,
preserving Unicode code points / surrogate pairs.

**Ruby alias:** `rb_reverse()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-reverse  

**Example**
```js
"stressed".reverse()
     // => "desserts"

     "a🚀b".reverse()
     // => "b🚀a"
```
<a name="String+chars"></a>

### string.chars() &rarr; <code>Array.&lt;string&gt;</code>
Returns an array of Unicode characters (code points) in the string.

**Ruby alias:** `rb_chars()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-chars  

**Example**
```js
"a🚀b".chars()
     // => ["a", "🚀", "b"]

     "".chars()
     // => []
```
<a name="String+lines"></a>

### string.lines([separator_or_options], [options]) &rarr; <code>Array.&lt;string&gt;</code>
Returns an array of lines in the string, splitting by `separator` (default `"\n"`).

Supports `separator = ""` (paragraph mode), `separator = null` (single element),
and `{ chomp: true }` to strip trailing separators from each line.

**Ruby alias:** `rb_lines()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-lines  

| Param | Type | Default |
| --- | --- | --- |
| [separator_or_options] | <code>string</code> \| <code>null</code> \| <code>Object</code> | <code>&quot;\&quot;\\n\&quot;&quot;</code> | 
| [options] | <code>Object</code> |  | 


**Example**
```js
"hello\nworld\n".lines()
     // => ["hello\n", "world\n"]

     "hello\r\nworld\r\n".lines({ chomp: true })
     // => ["hello", "world"]

     "a\n\nb\n".lines("", { chomp: true })
     // => ["a", "b\n"]
```
<a name="String+squeeze"></a>

### string.squeeze([...selectors]) &rarr; <code>string</code>
Builds a set of characters from the arguments using Ruby's character selector syntax
(ranges `a-z`, `^` negation, `\` escapes, intersection across multiple arguments)
and collapses runs of the same matching character into a single character.

With no arguments, all runs of identical characters are squeezed.

**Ruby alias:** `rb_squeeze()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-squeeze  

| Param | Type |
| --- | --- |
| [...selectors] | <code>string</code> | 


**Example**
```js
"yellow moon".squeeze()
     // => "yelow mon"

     "putters shoot balls".squeeze("m-z")
     // => "puters shot balls"

     "aabbccdd".squeeze("a-c", "^b")
     // => "abbcdd"
```
<a name="String+tr"></a>

### string.tr(from_str, to_str) &rarr; <code>string</code>
Returns a copy of the string with the characters in `from_str` replaced
by the corresponding characters in `to_str`.

Supports Ruby character selector syntax (`a-z` ranges, leading `^` negation in `from_str`, `\` escapes).
If `to_str` is empty, matching characters are deleted.
If `to_str` is shorter than `from_str`, its last character is repeated.

**Ruby alias:** `rb_tr()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-tr  

| Param | Type |
| --- | --- |
| from_str | <code>string</code> | 
| to_str | <code>string</code> | 


**Example**
```js
"hello".tr("el", "ip")
     // => "hippo"

     "hello".tr("^aeiou", "*")
     // => "*e**o"

     "hello".tr("el", "")
     // => "ho"
```
<a name="String+deletePrefix"></a>

### string.deletePrefix(prefix) &rarr; <code>string</code>
Returns a copy of the string with leading `prefix` deleted if present.

**Ruby alias:** `rb_delete_prefix()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-delete_prefix  

| Param | Type |
| --- | --- |
| prefix | <code>string</code> | 


**Example**
```js
"hello".deletePrefix("hel")
     // => "lo"

     "hello".deletePrefix("lo")
     // => "hello"
```
<a name="String+deleteSuffix"></a>

### string.deleteSuffix(suffix) &rarr; <code>string</code>
Returns a copy of the string with trailing `suffix` deleted if present.

**Ruby alias:** `rb_delete_suffix()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-delete_suffix  

| Param | Type |
| --- | --- |
| suffix | <code>string</code> | 


**Example**
```js
"hello".deleteSuffix("llo")
     // => "he"

     "hello".deleteSuffix("hel")
     // => "hello"
```
<a name="String+isEmpty"></a>

### string.isEmpty() &rarr; <code>boolean</code>
Returns `true` if the string has a length of zero, `false` otherwise.

**Ruby alias:** `rb_empty__q()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-empty-3F  

**Example**
```js
"".isEmpty()
     // => true

     " ".isEmpty()
     // => false
```
<a name="String+center"></a>

### string.center(width, [pad_str]) &rarr; <code>string</code>
Centers the string in `width` (measured in Unicode code points).
If `width` is greater than the string's character length, returns a new string of length `width`
padded on both sides with `pad_str` (default `" "`).

**Ruby alias:** `rb_center()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-center  

| Param | Type | Default |
| --- | --- | --- |
| width | <code>number</code> |  | 
| [pad_str] | <code>string</code> | <code>&quot;\&quot; \&quot;&quot;</code> | 


**Example**
```js
"hello".center(4)
     // => "hello"

     "hello".center(10, "123")
     // => "12hello123"
```
<a name="String+ljust"></a>

### string.ljust(width, [pad_str]) &rarr; <code>string</code>
Left-justifies the string in `width` (measured in Unicode code points).
If `width` is greater than the string's character length, returns a new string of length `width`
padded on the right with `pad_str` (default `" "`).

**Ruby alias:** `rb_ljust()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-ljust  

| Param | Type | Default |
| --- | --- | --- |
| width | <code>number</code> |  | 
| [pad_str] | <code>string</code> | <code>&quot;\&quot; \&quot;&quot;</code> | 


**Example**
```js
"hello".ljust(10, "1234")
     // => "hello12341"
```
<a name="String+rjust"></a>

### string.rjust(width, [pad_str]) &rarr; <code>string</code>
Right-justifies the string in `width` (measured in Unicode code points).
If `width` is greater than the string's character length, returns a new string of length `width`
padded on the left with `pad_str` (default `" "`).

**Ruby alias:** `rb_rjust()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-rjust  

| Param | Type | Default |
| --- | --- | --- |
| width | <code>number</code> |  | 
| [pad_str] | <code>string</code> | <code>&quot;\&quot; \&quot;&quot;</code> | 


**Example**
```js
"hello".rjust(10, "1234")
     // => "12341hello"
```
