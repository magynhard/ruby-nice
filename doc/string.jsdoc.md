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
    * [.gsub(pattern, replacement_or_fn)](#String+gsub) &rarr; <code>string</code>
    * [.partition(sep_or_regex)](#String+partition) &rarr; <code>Array.&lt;string&gt;</code>
    * [.rpartition(sep_or_regex)](#String+rpartition) &rarr; <code>Array.&lt;string&gt;</code>
    * [.count(...selectors)](#String+count) &rarr; <code>number</code>
    * [.delete(...selectors)](#String+delete) &rarr; <code>string</code>
    * [.trS(from_str, to_str)](#String+trS) &rarr; <code>string</code>
    * [.casecmp(other)](#String+casecmp) &rarr; <code>number</code> \| <code>null</code>
    * [.equalsIgnoreCase(other)](#String+equalsIgnoreCase) &rarr; <code>boolean</code> \| <code>null</code>
    * [.ord()](#String+ord) &rarr; <code>number</code>
    * [.chr()](#String+chr) &rarr; <code>string</code>
    * [.codepoints([loop_function])](#String+codepoints) &rarr; <code>Array.&lt;number&gt;</code> \| <code>string</code>
    * [.eachCodepoint(loop_function)](#String+eachCodepoint) &rarr; <code>string</code>
    * [.graphemeClusters([loop_function])](#String+graphemeClusters) &rarr; <code>Array.&lt;string&gt;</code> \| <code>string</code>
    * [.eachGraphemeCluster(loop_function)](#String+eachGraphemeCluster) &rarr; <code>string</code>
    * [.eachChar(loop_function)](#String+eachChar) &rarr; <code>string</code>
    * [.eachLine([separator_or_options_or_fn], [options_or_fn], [loop_function])](#String+eachLine) &rarr; <code>string</code>
    * [.toI([base])](#String+toI) &rarr; <code>number</code>
    * [.toF()](#String+toF) &rarr; <code>number</code>
    * [.hex()](#String+hex) &rarr; <code>number</code>
    * [.oct()](#String+oct) &rarr; <code>number</code>
    * [.insert(index, other_str)](#String+insert) &rarr; <code>string</code>
    * [.prepend(...other_strs)](#String+prepend) &rarr; <code>string</code>
    * [.succ()](#String+succ) &rarr; <code>string</code>
    * [.next()](#String+next) &rarr; <code>string</code>
    * [.upto(max_str, [exclusive_or_fn], [loop_function])](#String+upto) &rarr; <code>Array.&lt;string&gt;</code> \| <code>string</code>
    * [.toS()](#String+toS) &rarr; <code>string</code>
    * [.sum([n])](#String+sum) &rarr; <code>number</code>
    * [.scrub([replacement_or_fn], [fn])](#String+scrub) &rarr; <code>string</code>
    * [.clear()](#String+clear) &rarr; <code>string</code>
    * [.rb_sub(pattern, replacement_or_fn)](#String+rb_sub) &rarr; <code>string</code>
    * [.rb_split([pattern], [limit])](#String+rb_split) &rarr; <code>Array.&lt;string&gt;</code>
    * [.rb_slice(arg1, [arg2])](#String+rb_slice) &rarr; <code>string</code> \| <code>null</code>
    * [.rb_include__q(other_str)](#String+rb_include__q) &rarr; <code>boolean</code>
    * [.rb_start_with__q(...prefixes)](#String+rb_start_with__q) &rarr; <code>boolean</code>
    * [.rb_end_with__q(...suffixes)](#String+rb_end_with__q) &rarr; <code>boolean</code>
    * [.rb_index(substr_or_regexp, [offset])](#String+rb_index) &rarr; <code>number</code> \| <code>null</code>
    * [.rb_rindex(substr_or_regexp, [offset])](#String+rb_rindex) &rarr; <code>number</code> \| <code>null</code>
    * [.rb_match(pattern, [pos_or_fn], [fn])](#String+rb_match) &rarr; <code>Array.&lt;string&gt;</code> \| <code>any</code> \| <code>null</code>
    * [.rb_match__q(pattern, [pos])](#String+rb_match__q) &rarr; <code>boolean</code>
    * [.rb_length()](#String+rb_length) &rarr; <code>number</code>
    * [.rb_size()](#String+rb_size) &rarr; <code>number</code>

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
<a name="String+gsub"></a>

### string.gsub(pattern, replacement_or_fn) &rarr; <code>string</code>
Returns a copy of the string with all occurrences of `pattern` replaced
using `replacement_or_fn` (string, plain hash map, or callback function).

Supports Ruby backslash sequences in string replacements (`\1`–`\9`, `\k<name>`, `\&`, `\0`, `` \` ``, `\'`, `\+`, `\\`).

**Ruby alias:** `rb_gsub()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-gsub  

| Param | Type |
| --- | --- |
| pattern | <code>string</code> \| <code>RegExp</code> | 
| replacement_or_fn | <code>string</code> \| <code>Object</code> \| <code>function</code> | 


**Example**
```js
"hello".gsub(/[aeiou]/, "*")
     // => "h*ll*"

     "hello".gsub(/([aeiou])/, "<\\1>")
     // => "h<e>ll<o>"

     "hello".gsub(/[eo]/, { e: "E", o: "O" })
     // => "hEllO"
```
<a name="String+partition"></a>

### string.partition(sep_or_regex) &rarr; <code>Array.&lt;string&gt;</code>
Searches `sep_or_regex` in the string and returns `[head, match, tail]`.
If not found, returns `[this, "", ""]`.

**Ruby alias:** `rb_partition()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-partition  

| Param | Type |
| --- | --- |
| sep_or_regex | <code>string</code> \| <code>RegExp</code> | 


**Example**
```js
"hello".partition("l")
     // => ["he", "l", "lo"]

     "hello".partition("x")
     // => ["hello", "", ""]
```
<a name="String+rpartition"></a>

### string.rpartition(sep_or_regex) &rarr; <code>Array.&lt;string&gt;</code>
Searches `sep_or_regex` from the end of the string and returns `[head, match, tail]`.
If not found, returns `["", "", this]`.

**Ruby alias:** `rb_rpartition()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-rpartition  

| Param | Type |
| --- | --- |
| sep_or_regex | <code>string</code> \| <code>RegExp</code> | 


**Example**
```js
"hello".rpartition("l")
     // => ["hel", "l", "o"]

     "hello".rpartition("x")
     // => ["", "", "hello"]
```
<a name="String+count"></a>

### string.count(...selectors) &rarr; <code>number</code>
Counts characters in the string matching the intersection of all given Ruby character selectors
(supporting ranges `a-z`, leading `^` negation, and `\` escapes).

**Ruby alias:** `rb_count()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-count  

| Param | Type |
| --- | --- |
| ...selectors | <code>string</code> | 


**Example**
```js
"hello world".count("lo")
     // => 5

     "hello world".count("lo", "o")
     // => 2

     "hello world".count("hello", "^l")
     // => 4
```
<a name="String+delete"></a>

### string.delete(...selectors) &rarr; <code>string</code>
Returns a copy of the string with all characters removed that match the intersection
of all given Ruby character selectors.

**Ruby alias:** `rb_delete()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-delete  

| Param | Type |
| --- | --- |
| ...selectors | <code>string</code> | 


**Example**
```js
"hello".delete("l", "lo")
     // => "heo"

     "hello".delete("aeiou", "^e")
     // => "hell"
```
<a name="String+trS"></a>

### string.trS(from_str, to_str) &rarr; <code>string</code>
Processes a copy of the string as `tr(from_str, to_str)`, then squeezes consecutive
runs of characters that were replaced into a single character.

**Ruby alias:** `rb_tr_s()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-tr_s  

| Param | Type |
| --- | --- |
| from_str | <code>string</code> | 
| to_str | <code>string</code> | 


**Example**
```js
"hello".trS("l", "r")
     // => "hero"

     "hello".trS("el", "*")
     // => "h*o"

     "hello".trS("el", "hx")
     // => "hhxo"
```
<a name="String+casecmp"></a>

### string.casecmp(other) &rarr; <code>number</code> \| <code>null</code>
ASCII case-insensitive comparison. Returns `-1`, `0`, or `1` when `other` is a string,
or `null` if `other` is not a string.

**Ruby alias:** `rb_casecmp()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-casecmp  

| Param | Type |
| --- | --- |
| other | <code>any</code> | 


**Example**
```js
"aBcDeF".casecmp("abcdef")
     // => 0

     "abc".casecmp(123)
     // => null
```
<a name="String+equalsIgnoreCase"></a>

### string.equalsIgnoreCase(other) &rarr; <code>boolean</code> \| <code>null</code>
Case-insensitive equality check (locale-independent). Returns `true` or `false`
when `other` is a string, or `null` if `other` is not a string.

**Difference to Ruby:** Uses JS locale-independent `toLowerCase()` comparison rather than full Unicode case-folding for ligatures such as `"ß"` vs `"SS"`.

**Ruby alias:** `rb_casecmp__q()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-casecmp-3F  

| Param | Type |
| --- | --- |
| other | <code>any</code> | 


**Example**
```js
"aBcDeF".equalsIgnoreCase("abcdef")
     // => true

     "abc".equalsIgnoreCase(123)
     // => null
```
<a name="String+ord"></a>

### string.ord() &rarr; <code>number</code>
Returns the Unicode code point of the first character of the string.
Throws `ArgumentError` on an empty string.

**Ruby alias:** `rb_ord()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-ord  

**Example**
```js
"a".ord()
     // => 97

     "🚀".ord()
     // => 128640
```
<a name="String+chr"></a>

### string.chr() &rarr; <code>string</code>
Returns a one-character string containing the first Unicode character of the string,
or `""` if the string is empty.

**Ruby alias:** `rb_chr()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-chr  

**Example**
```js
"abc".chr()
     // => "a"

     "🚀b".chr()
     // => "🚀"
```
<a name="String+codepoints"></a>

### string.codepoints([loop_function]) &rarr; <code>Array.&lt;number&gt;</code> \| <code>string</code>
Returns an array of integer Unicode code points in the string, or iterates each code point
with `loop_function` (breaking on `return false` and returning `String(this)`).

**Ruby alias:** `rb_codepoints()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-codepoints  

| Param | Type |
| --- | --- |
| [loop_function] | <code>function</code> | 


**Example**
```js
"a🚀b".codepoints()
     // => [97, 128640, 98]
```
<a name="String+eachCodepoint"></a>

### string.eachCodepoint(loop_function) &rarr; <code>string</code>
Iterates over each integer Unicode code point in the string, calling `loop_function(cp)`.
Breaks if `loop_function` returns `false`, and returns `String(this)`.

**Difference to Ruby:** Requires `loop_function` (no Enumerator return).

**Ruby alias:** `rb_each_codepoint()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-each_codepoint  

| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
"ab".eachCodepoint((cp) => console.log(cp))
     // => "ab"
```
<a name="String+graphemeClusters"></a>

### string.graphemeClusters([loop_function]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>string</code>
Returns an array of grapheme clusters in the string using `Intl.Segmenter`,
or iterates each grapheme cluster with `loop_function` (breaking on `return false` and returning `String(this)`).

**Ruby alias:** `rb_grapheme_clusters()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-grapheme_clusters  

| Param | Type |
| --- | --- |
| [loop_function] | <code>function</code> | 


**Example**
```js
"a🇺🇸b".graphemeClusters()
     // => ["a", "🇺🇸", "b"]
```
<a name="String+eachGraphemeCluster"></a>

### string.eachGraphemeCluster(loop_function) &rarr; <code>string</code>
Iterates over each grapheme cluster in the string, calling `loop_function(cluster)`.
Breaks if `loop_function` returns `false`, and returns `String(this)`.

**Difference to Ruby:** Requires `loop_function` (no Enumerator return).

**Ruby alias:** `rb_each_grapheme_cluster()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-each_grapheme_cluster  

| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
"a🇺🇸b".eachGraphemeCluster((g) => console.log(g))
     // => "a🇺🇸b"
```
<a name="String+eachChar"></a>

### string.eachChar(loop_function) &rarr; <code>string</code>
Iterates over each Unicode character (code point) in the string, calling `loop_function(char)`.
Breaks if `loop_function` returns `false`, and returns `String(this)`.

**Difference to Ruby:** Requires `loop_function` (no Enumerator return).

**Ruby alias:** `rb_each_char()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-each_char  

| Param | Type |
| --- | --- |
| loop_function | <code>function</code> | 


**Example**
```js
"abc".eachChar((ch) => console.log(ch))
     // => "abc"
```
<a name="String+eachLine"></a>

### string.eachLine([separator_or_options_or_fn], [options_or_fn], [loop_function]) &rarr; <code>string</code>
Iterates over each line in the string (using the same separator and `{ chomp }` options as `lines()`),
calling `loop_function(line)`. Breaks if `loop_function` returns `false`, and returns `String(this)`.

**Difference to Ruby:** Requires `loop_function` (no Enumerator return).

**Ruby alias:** `rb_each_line()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-each_line  

| Param | Type |
| --- | --- |
| [separator_or_options_or_fn] | <code>string</code> \| <code>null</code> \| <code>Object</code> \| <code>function</code> | 
| [options_or_fn] | <code>Object</code> \| <code>function</code> | 
| [loop_function] | <code>function</code> | 


**Example**
```js
"a\nb\n".eachLine((line) => console.log(line))
     // => "a\nb\n"
```
<a name="String+toI"></a>

### string.toI([base]) &rarr; <code>number</code>
Parses leading characters in the string as an integer in `base` (default `10`; `0` auto-detects `0x`, `0b`, `0o`, `0d`, or leading `0` octal).
Returns `0` if no valid digits are found. Throws `ArgumentError` if `base` is invalid (`!= 0` and outside `2..36`).

**Ruby alias:** `rb_to_i()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-to_i  

| Param | Type | Default |
| --- | --- | --- |
| [base] | <code>number</code> | <code>10</code> | 


**Example**
```js
"  -42abc".toI()
     // => -42

     "0x10".toI(0)
     // => 16

     "abc".toI()
     // => 0
```
<a name="String+toF"></a>

### string.toF() &rarr; <code>number</code>
Parses leading characters in the string as a floating-point number.
Returns `0` if no valid number prefix is found.

**Ruby alias:** `rb_to_f()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-to_f  

**Example**
```js
"  -42.5abc".toF()
     // => -42.5

     "abc".toF()
     // => 0
```
<a name="String+hex"></a>

### string.hex() &rarr; <code>number</code>
Treats leading characters as a string of hexadecimal digits (with optional sign and `0x` prefix)
and returns the corresponding integer, or `0` on failure.

**Ruby alias:** `rb_hex()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-hex  

**Example**
```js
"0x0a".hex()
     // => 10

     "-1234".hex()
     // => -4660
```
<a name="String+oct"></a>

### string.oct() &rarr; <code>number</code>
Treats leading characters as a string of octal digits (with optional sign and `0x`/`0b`/`0d`/`0o` prefix)
and returns the corresponding integer, or `0` on failure.

**Ruby alias:** `rb_oct()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-oct  

**Example**
```js
"123".oct()
     // => 83

     "-377".oct()
     // => -255

     "0x10".oct()
     // => 16
```
<a name="String+insert"></a>

### string.insert(index, other_str) &rarr; <code>string</code>
Inserts `other_str` before the Unicode character at `index` (negative indices count from the end; `-1` inserts at the end).
Throws `IndexError` if `index` is out of range.

**Difference to Ruby:** Returns a new string instead of mutating in place (JS strings are immutable).

**Ruby alias:** `rb_insert()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-insert  

| Param | Type |
| --- | --- |
| index | <code>number</code> | 
| other_str | <code>string</code> | 


**Example**
```js
"abcd".insert(0, "X")
     // => "Xabcd"

     "abcd".insert(-1, "X")
     // => "abcdX"
```
<a name="String+prepend"></a>

### string.prepend(...other_strs) &rarr; <code>string</code>
Prepends the given strings to this string in order.

**Difference to Ruby:** Returns a new string instead of mutating in place (JS strings are immutable).

**Ruby alias:** `rb_prepend()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-prepend  

| Param | Type |
| --- | --- |
| ...other_strs | <code>string</code> | 


**Example**
```js
"world".prepend("hello ")
     // => "hello world"

     "world".prepend("a", "b")
     // => "abworld"
```
<a name="String+succ"></a>

### string.succ() &rarr; <code>string</code>
Returns the successor to the string using Ruby's alphanumeric carry rules.

**Ruby alias:** `rb_succ()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-succ  

**Example**
```js
"abcd".succ()
     // => "abce"

     "1999zzz".succ()
     // => "2000aaa"

     "ZZZ9999".succ()
     // => "AAAA0000"
```
<a name="String+next"></a>

### string.next() &rarr; <code>string</code>
Alias of `succ()`. Returns the successor to the string.

**Ruby alias:** `rb_next()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-next  

**Example**
```js
"THX1138".next()
     // => "THX1139"
```
<a name="String+upto"></a>

### string.upto(max_str, [exclusive_or_fn], [loop_function]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>string</code>
Iterates through successive values starting at `this` up to `max_str` using `succ()`.
If `loop_function` is omitted, returns an array of generated strings; otherwise calls `loop_function(val)`
(breaking on `return false`) and returns `String(this)`.

**Ruby alias:** `rb_upto()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-upto  

| Param | Type | Default |
| --- | --- | --- |
| max_str | <code>string</code> |  | 
| [exclusive_or_fn] | <code>boolean</code> \| <code>function</code> | <code>false</code> | 
| [loop_function] | <code>function</code> |  | 


**Example**
```js
"a".upto("d")
     // => ["a", "b", "c", "d"]

     "a".upto("d", true)
     // => ["a", "b", "c"]
```
<a name="String+toS"></a>

### string.toS() &rarr; <code>string</code>
Returns `String(this)`.

**Ruby alias:** `rb_to_s()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-to_s  

**Example**
```js
"hello".toS()
     // => "hello"
```
<a name="String+sum"></a>

### string.sum([n]) &rarr; <code>number</code>
Returns a basic `n`-bit checksum (default `16`) of the UTF-8 bytes in the string.
When `n <= 0`, returns the untruncated sum.

**Ruby alias:** `rb_sum()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-sum  

| Param | Type | Default |
| --- | --- | --- |
| [n] | <code>number</code> | <code>16</code> | 


**Example**
```js
"now is the time".sum()
     // => 1408

     "now is the time".sum(8)
     // => 128
```
<a name="String+scrub"></a>

### string.scrub([replacement_or_fn], [fn]) &rarr; <code>string</code>
Replaces ill-formed UTF-16 lone surrogates in the string with `replacement` (default `"\uFFFD"`)
or the result of calling `fn(bad_unit)`.

**Difference to Ruby:** Checks UTF-16 surrogate well-formedness rather than Ruby byte encodings.

**Ruby alias:** `rb_scrub()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-scrub  

| Param | Type | Default |
| --- | --- | --- |
| [replacement_or_fn] | <code>string</code> \| <code>function</code> | <code>&quot;\&quot;\\uFFFD\&quot;&quot;</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
"abc".scrub()
     // => "abc"

     "a\uD800b".scrub("?")
     // => "a?b"
```
<a name="String+clear"></a>

### string.clear() &rarr; <code>string</code>
Returns an empty string `""`.

**Difference to Ruby:** Returns `""` without mutating the receiver because JS strings are immutable.

**Ruby alias:** `rb_clear()`
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-clear  

**Example**
```js
"abc".clear()
     // => ""
```
<a name="String+rb_sub"></a>

### string.rb\_sub(pattern, replacement_or_fn) &rarr; <code>string</code>
Ruby `String#sub` mirror. Returns a copy of the string with the first occurrence of `pattern`
replaced using `replacement_or_fn`. Native `String.prototype.sub` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-sub  

| Param | Type |
| --- | --- |
| pattern | <code>string</code> \| <code>RegExp</code> | 
| replacement_or_fn | <code>string</code> \| <code>Object</code> \| <code>function</code> | 


**Example**
```js
"hello".rb_sub(/[aeiou]/, "*")
     // => "h*llo"
```
<a name="String+rb_split"></a>

### string.rb\_split([pattern], [limit]) &rarr; <code>Array.&lt;string&gt;</code>
Ruby `String#split` mirror. Splits the string into substrings using Ruby whitespace default
(`null`/`undefined`/`" "` strips leading whitespace and splits on runs of ASCII whitespace),
string, or `RegExp` pattern with optional `limit`. Native `String.prototype.split` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-split  

| Param | Type | Default |
| --- | --- | --- |
| [pattern] | <code>string</code> \| <code>RegExp</code> \| <code>null</code> | <code>null</code> | 
| [limit] | <code>number</code> | <code>0</code> | 


**Example**
```js
" now's  the time ".rb_split()
     // => ["now's", "the", "time"]

     "1,2,,3,4,,".rb_split(",", -4)
     // => ["1", "2", "", "3", "4", "", ""]
```
<a name="String+rb_slice"></a>

### string.rb\_slice(arg1, [arg2]) &rarr; <code>string</code> \| <code>null</code>
Ruby `String#slice` mirror. Extracts a character/substring by code-point index, `(start, length)`,
substring, or `RegExp` (with optional capture index or group name). Returns `null` if out of range
or not found. Native `String.prototype.slice` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-slice  

| Param | Type |
| --- | --- |
| arg1 | <code>number</code> \| <code>string</code> \| <code>RegExp</code> | 
| [arg2] | <code>number</code> \| <code>string</code> | 


**Example**
```js
"hello there".rb_slice(1)
     // => "e"

     "hello there".rb_slice(2, 3)
     // => "llo"

     "hello there".rb_slice(/(.)(.)/, 2)
     // => "e"
```
<a name="String+rb_include__q"></a>

### string.rb\_include\_\_q(other_str) &rarr; <code>boolean</code>
Ruby `String#include?` mirror. Returns `true` if the string contains `other_str`.
Native `String.prototype.includes` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-include-3F  

| Param | Type |
| --- | --- |
| other_str | <code>string</code> | 


**Example**
```js
"hello".rb_include__q("lo")
     // => true
```
<a name="String+rb_start_with__q"></a>

### string.rb\_start\_with\_\_q(...prefixes) &rarr; <code>boolean</code>
Ruby `String#start_with?` mirror. Returns `true` if the string starts with any of the given
string prefixes or `RegExp` patterns. Native `String.prototype.startsWith` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-start_with-3F  

| Param | Type |
| --- | --- |
| ...prefixes | <code>string</code> \| <code>RegExp</code> | 


**Example**
```js
"hello".rb_start_with__q("heaven", "hell")
     // => true
```
<a name="String+rb_end_with__q"></a>

### string.rb\_end\_with\_\_q(...suffixes) &rarr; <code>boolean</code>
Ruby `String#end_with?` mirror. Returns `true` if the string ends with any of the given
string suffixes. Native `String.prototype.endsWith` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-end_with-3F  

| Param | Type |
| --- | --- |
| ...suffixes | <code>string</code> | 


**Example**
```js
"hello".rb_end_with__q("heaven", "ello")
     // => true
```
<a name="String+rb_index"></a>

### string.rb\_index(substr_or_regexp, [offset]) &rarr; <code>number</code> \| <code>null</code>
Ruby `String#index` mirror. Returns the Unicode code-point index of the first occurrence of
`substr_or_regexp` starting at `offset` (default `0`, negative counts from end), or `null` if not found.
Native `String.prototype.indexOf` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-index  

| Param | Type | Default |
| --- | --- | --- |
| substr_or_regexp | <code>string</code> \| <code>RegExp</code> |  | 
| [offset] | <code>number</code> | <code>0</code> | 


**Example**
```js
"hello".rb_index("e")
     // => 1

     "a🚀b".rb_index("b")
     // => 2
```
<a name="String+rb_rindex"></a>

### string.rb\_rindex(substr_or_regexp, [offset]) &rarr; <code>number</code> \| <code>null</code>
Ruby `String#rindex` mirror. Returns the Unicode code-point index of the last occurrence of
`substr_or_regexp` at or before `offset` (negative counts from end), or `null` if not found.
Native `String.prototype.lastIndexOf` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-rindex  

| Param | Type |
| --- | --- |
| substr_or_regexp | <code>string</code> \| <code>RegExp</code> | 
| [offset] | <code>number</code> | 


**Example**
```js
"hello".rb_rindex("l")
     // => 3

     "a🚀b".rb_rindex("b")
     // => 2
```
<a name="String+rb_match"></a>

### string.rb\_match(pattern, [pos_or_fn], [fn]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>any</code> \| <code>null</code>
Ruby `String#match` mirror. Matches `pattern` starting at code-point `pos` (default `0`),
returning the match array (or passing it to optional `fn`) or `null` if no match.
Native `String.prototype.match` is left untouched.

**Difference to Ruby:** Returns a JavaScript match array instead of Ruby `MatchData`.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-match  

| Param | Type | Default |
| --- | --- | --- |
| pattern | <code>string</code> \| <code>RegExp</code> |  | 
| [pos_or_fn] | <code>number</code> \| <code>function</code> | <code>0</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
"hello".rb_match(/(.)\1/)
     // => ["ll", "l"]
```
<a name="String+rb_match__q"></a>

### string.rb\_match\_\_q(pattern, [pos]) &rarr; <code>boolean</code>
Ruby `String#match?` mirror. Returns `true` if `pattern` matches starting at code-point `pos`
(default `0`), `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-match-3F  

| Param | Type | Default |
| --- | --- | --- |
| pattern | <code>string</code> \| <code>RegExp</code> |  | 
| [pos] | <code>number</code> | <code>0</code> | 


**Example**
```js
"hello".rb_match__q(/ll/)
     // => true

     "hello".rb_match__q(/ll/, 3)
     // => false
```
<a name="String+rb_length"></a>

### string.rb\_length() &rarr; <code>number</code>
Ruby `String#length` mirror. Returns the number of Unicode code points in the string.
Native `String.prototype.length` is left untouched.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-length  

**Example**
```js
"a🚀b".rb_length()
     // => 3
```
<a name="String+rb_size"></a>

### string.rb\_size() &rarr; <code>number</code>
Ruby `String#size` mirror. Returns the number of Unicode code points in the string.
**See**: https://docs.ruby-lang.org/en/4.0/String.html#method-i-size  

**Example**
```js
"a🚀b".rb_size()
     // => 3
```
