<a name="Shellwords"></a>

## Shellwords
Shellwords module port of Ruby.

Manipulates strings according to the word parsing and quoting rules of the
UNIX Bourne shell (IEEE Std 1003.1-2008). Works in both Node.js and browser
environments.

* [Shellwords](#Shellwords)
    * [.escape(str)](#Shellwords.escape) &rarr; <code>string</code>
    * [.join(array)](#Shellwords.join) &rarr; <code>string</code>
    * [.shellescape(str)](#Shellwords.shellescape) &rarr; <code>string</code>
    * [.shelljoin(array)](#Shellwords.shelljoin) &rarr; <code>string</code>
    * [.shellsplit(line)](#Shellwords.shellsplit) &rarr; <code>Array.&lt;string&gt;</code>
    * [.shellwords(line)](#Shellwords.shellwords) &rarr; <code>Array.&lt;string&gt;</code>
    * [.split(line)](#Shellwords.split) &rarr; <code>Array.&lt;string&gt;</code>

<a name="Shellwords.escape"></a>

### Shellwords.escape(str) &rarr; <code>string</code>
Escapes a string so that it can be safely used in a Bourne shell command line.

Alias for `Shellwords.shellescape(str)`.
**See**: https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-escape  

| Param | Type | Description |
| --- | --- | --- |
| str | <code>string</code> \| <code>number</code> \| <code>boolean</code> \| <code>null</code> \| <code>undefined</code> \| <code>\*</code> | Value to escape |


**Example**
```js
RubyNice.Shellwords.escape("It's better to give than to receive")
     // => "It\\'s\\ better\\ to\\ give\\ than\\ to\\ receive"

     RubyNice.Shellwords.escape("")
     // => "''"
```
<a name="Shellwords.join"></a>

### Shellwords.join(array) &rarr; <code>string</code>
Builds a command line string from an argument list, escaping each element
and joining with spaces.

Alias for `Shellwords.shelljoin(array)`.
**See**: https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-join  

| Param | Type | Description |
| --- | --- | --- |
| array | <code>Array.&lt;\*&gt;</code> | Array of command line arguments |


**Example**
```js
RubyNice.Shellwords.join(["There's", "a", "time", "and", "place"])
     // => "There\\'s a time and place"
```
<a name="Shellwords.shellescape"></a>

### Shellwords.shellescape(str) &rarr; <code>string</code>
Escapes a string so that it can be safely used in a Bourne shell command line.

Returns `"''"` if the stringified input is empty. Throws `ArgumentError` if
the input contains a NUL (`\0`) character.
**See**: https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shellescape  

| Param | Type | Description |
| --- | --- | --- |
| str | <code>string</code> \| <code>number</code> \| <code>boolean</code> \| <code>null</code> \| <code>undefined</code> \| <code>\*</code> | Value to escape |


**Example**
```js
RubyNice.Shellwords.shellescape("Funny GIFs")
     // => "Funny\\ GIFs"

     RubyNice.Shellwords.shellescape("a\nb")
     // => "a'\n'b"
```
<a name="Shellwords.shelljoin"></a>

### Shellwords.shelljoin(array) &rarr; <code>string</code>
Builds a command line string from an argument list `array`.

All elements are escaped via `shellescape` and joined by a single space.
**See**: https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shelljoin  

| Param | Type | Description |
| --- | --- | --- |
| array | <code>Array.&lt;\*&gt;</code> | Array of command line arguments |


**Example**
```js
RubyNice.Shellwords.shelljoin(["ls", "-l", "Funny GIFs"])
     // => "ls -l Funny\\ GIFs"
```
<a name="Shellwords.shellsplit"></a>

### Shellwords.shellsplit(line) &rarr; <code>Array.&lt;string&gt;</code>
Splits a string into an array of tokens in the same way the UNIX Bourne
shell does.

Throws `ArgumentError` on unmatched quotes or NUL (`\0`) characters.
**See**: https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shellsplit  

| Param | Type | Description |
| --- | --- | --- |
| line | <code>string</code> | Shell command line string |


**Example**
```js
RubyNice.Shellwords.shellsplit('here are "two words"')
     // => ['here', 'are', 'two words']
```
<a name="Shellwords.shellwords"></a>

### Shellwords.shellwords(line) &rarr; <code>Array.&lt;string&gt;</code>
Alias for `Shellwords.shellsplit(line)`.
**See**: https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shellwords  

| Param | Type | Description |
| --- | --- | --- |
| line | <code>string</code> | Shell command line string |


**Example**
```js
RubyNice.Shellwords.shellwords('foo "bar baz"')
     // => ['foo', 'bar baz']
```
<a name="Shellwords.split"></a>

### Shellwords.split(line) &rarr; <code>Array.&lt;string&gt;</code>
Alias for `Shellwords.shellsplit(line)`.
**See**: https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-split  

| Param | Type | Description |
| --- | --- | --- |
| line | <code>string</code> | Shell command line string |


**Example**
```js
RubyNice.Shellwords.split('three blind "mice"')
     // => ['three', 'blind', 'mice']
```
