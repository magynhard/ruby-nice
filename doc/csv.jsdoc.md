<a name="CSV"></a>

## CSV
CSV class port of Ruby 4.0 `CSV`.

Provides RFC 4180-compliant CSV parsing, generation, filtering, header mapping,
and type converters. String and in-memory APIs work in both Node.js and browser
environments; file-system methods (`read`, `readlines`, `foreach`, `table`, `open`)
are Node.js-only.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-new  

* [CSV](#CSV)
    * [new CSV([data], [options])](#new_CSV_new)
    * _instance_
        * [.read()](#CSV+read) &rarr; <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
        * [.readlines()](#CSV+readlines) &rarr; <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
        * [.shift()](#CSV+shift) &rarr; <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> \| <code>null</code>
        * [.gets()](#CSV+gets) &rarr; <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> \| <code>null</code>
        * [.readline()](#CSV+readline) &rarr; <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> \| <code>null</code>
        * [.each([fn])](#CSV+each) &rarr; [<code>CSV</code>](#CSV) \| <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
        * [.addRow(row)](#CSV+addRow) &rarr; [<code>CSV</code>](#CSV)
        * [.puts(row)](#CSV+puts) &rarr; [<code>CSV</code>](#CSV)
        * [.rewind()](#CSV+rewind) &rarr; <code>number</code>
        * [.close()](#CSV+close) &rarr; <code>null</code>
        * [.isClosed()](#CSV+isClosed) &rarr; <code>boolean</code>
        * [.isEof()](#CSV+isEof) &rarr; <code>boolean</code>
        * [.getHeaders()](#CSV+getHeaders) &rarr; <code>Array.&lt;string&gt;</code> \| <code>boolean</code> \| <code>null</code>
        * [.getLineno()](#CSV+getLineno) &rarr; <code>number</code>
        * [.getLine()](#CSV+getLine) &rarr; <code>string</code> \| <code>null</code>
        * [.string()](#CSV+string) &rarr; <code>string</code>
        * [.toS()](#CSV+toS) &rarr; <code>string</code>
        * [.getColSep()](#CSV+getColSep) &rarr; <code>string</code>
        * [.getRowSep()](#CSV+getRowSep) &rarr; <code>string</code>
        * [.getQuoteChar()](#CSV+getQuoteChar) &rarr; <code>string</code> \| <code>null</code>
        * [.isHeaderRow()](#CSV+isHeaderRow) &rarr; <code>boolean</code>
        * [.isReturnHeaders()](#CSV+isReturnHeaders) &rarr; <code>boolean</code>
        * [.isWriteHeaders()](#CSV+isWriteHeaders) &rarr; <code>boolean</code>
        * [.isSkipBlanks()](#CSV+isSkipBlanks) &rarr; <code>boolean</code>
        * [.isLiberalParsing()](#CSV+isLiberalParsing) &rarr; <code>boolean</code>
        * [.isForceQuotes()](#CSV+isForceQuotes) &rarr; <code>boolean</code>
        * [.isUnconvertedFields()](#CSV+isUnconvertedFields) &rarr; <code>boolean</code>
        * [.getConverters()](#CSV+getConverters) &rarr; <code>Array.&lt;(string\|function())&gt;</code>
        * [.getHeaderConverters()](#CSV+getHeaderConverters) &rarr; <code>Array.&lt;(string\|function())&gt;</code>
        * [.convert(converter)](#CSV+convert) &rarr; <code>Array.&lt;(string\|function())&gt;</code>
        * [.headerConvert(converter)](#CSV+headerConvert) &rarr; <code>Array.&lt;(string\|function())&gt;</code>
        * [.getSkipLines()](#CSV+getSkipLines) &rarr; <code>RegExp</code> \| <code>string</code> \| <code>null</code>
        * [.getMaxFieldSize()](#CSV+getMaxFieldSize) &rarr; <code>number</code> \| <code>null</code>
        * [.getFieldSizeLimit()](#CSV+getFieldSizeLimit) &rarr; <code>number</code> \| <code>null</code>
    * _static_
        * [.new([data], [options])](#CSV.new) &rarr; [<code>CSV</code>](#CSV)
        * [.instance([data], [options])](#CSV.instance) &rarr; [<code>CSV</code>](#CSV)
        * [.parse(str, [options_or_fn], [fn])](#CSV.parse) &rarr; <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code> \| <code>null</code>
        * [.parseLine(str, [options])](#CSV.parseLine) &rarr; <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> \| <code>null</code>
        * [.generate([str_or_opts_or_fn], [options_or_fn], [fn])](#CSV.generate) &rarr; <code>string</code>
        * [.generateLine(row, [options])](#CSV.generateLine) &rarr; <code>string</code>
        * [.generateLines(rows, [options])](#CSV.generateLines) &rarr; <code>string</code>
        * [.filter(input, [output_or_opts_or_fn], [options_or_fn], [fn])](#CSV.filter) &rarr; <code>string</code>
        * [.read(file_path, [options])](#CSV.read) &rarr; <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
        * [.readlines(file_path, [options])](#CSV.readlines) &rarr; <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
        * [.foreach(file_path, [options_or_fn], [fn])](#CSV.foreach) &rarr; <code>null</code> \| <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
        * [.table(file_path, [options])](#CSV.table) &rarr; <code>Array.&lt;Record.&lt;string, \*&gt;&gt;</code>
        * [.open(file_path, [mode_or_opts_or_fn], [options_or_fn], [fn])](#CSV.open) &rarr; [<code>CSV</code>](#CSV) \| <code>\*</code>

<a name="new_CSV_new"></a>

### new CSV([data], [options])
Creates a new `CSV` parser/generator wrapping `data` (a string or writable buffer).


| Param | Type | Default |
| --- | --- | --- |
| [data] | <code>string</code> | <code>&quot;&#x27;&#x27;&quot;</code> | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
const csv = new CSV("a,b\n1,2\n", { headers: true });
csv.read(); // => [{ a: '1', b: '2' }]
```
<a name="CSV+read"></a>

### csV.read() &rarr; <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
Reads all remaining rows from the CSV input and returns them as an array.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-read  

**Example**
```js
const csv = CSV.new("a,b\n1,2");
csv.read(); // => [['a', 'b'], ['1', '2']]
```
<a name="CSV+readlines"></a>

### csV.readlines() &rarr; <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
Alias of [read](#CSV+read).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-readlines  

**Example**
```js
CSV.new("a,b\n1,2").readlines(); // => [['a', 'b'], ['1', '2']]
```
<a name="CSV+shift"></a>

### csV.shift() &rarr; <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> \| <code>null</code>
Reads and returns the next row from the CSV input, or `null` at EOF.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-shift  

**Example**
```js
const csv = CSV.new("a,b\n1,2");
csv.shift(); // => ['a', 'b']
csv.shift(); // => ['1', '2']
csv.shift(); // => null
```
<a name="CSV+gets"></a>

### csV.gets() &rarr; <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> \| <code>null</code>
Alias of [shift](#CSV+shift).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-gets  

**Example**
```js
CSV.new("a,b\n1,2").gets(); // => ['a', 'b']
```
<a name="CSV+readline"></a>

### csV.readline() &rarr; <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> \| <code>null</code>
Alias of [shift](#CSV+shift).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-readline  

**Example**
```js
CSV.new("a,b\n1,2").readline(); // => ['a', 'b']
```
<a name="CSV+each"></a>

### csV.each([fn]) &rarr; [<code>CSV</code>](#CSV) \| <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
Iterates over each remaining row, passing it to `fn`.

Breaks early if `fn` returns `false`. When `fn` is omitted, returns `read()`.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-each  

| Param | Type |
| --- | --- |
| [fn] | <code>function</code> | 


**Example**
```js
const rows = [];
CSV.new("a,b\n1,2").each((row) => { rows.push(row); });
```
<a name="CSV+addRow"></a>

### csV.addRow(row) &rarr; [<code>CSV</code>](#CSV)
Appends a row (array or object) to the CSV output buffer.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-add_row  

| Param | Type |
| --- | --- |
| row | <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> | 


**Example**
```js
const csv = new CSV('');
csv.addRow(['a', 'b']).addRow([1, 2]);
csv.string(); // => "a,b\n1,2\n"
```
<a name="CSV+puts"></a>

### csV.puts(row) &rarr; [<code>CSV</code>](#CSV)
Alias of [addRow](#CSV+addRow).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-puts  

| Param | Type |
| --- | --- |
| row | <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> | 


**Example**
```js
const csv = new CSV('');
csv.puts(['a', 'b']);
csv.string(); // => "a,b\n"
```
<a name="CSV+rewind"></a>

### csV.rewind() &rarr; <code>number</code>
Resets the input cursor, `lineno`, `line`, and header state back to the beginning.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-rewind  

**Example**
```js
const csv = CSV.new("a,b\n1,2");
csv.read();
csv.rewind();
csv.shift(); // => ['a', 'b']
```
<a name="CSV+close"></a>

### csV.close() &rarr; <code>null</code>
Closes the `CSV` instance (flushing output to disk if opened for write/append in Node.js).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-close  

**Example**
```js
const csv = CSV.new("a,b");
csv.close();
csv.isClosed(); // => true
```
<a name="CSV+isClosed"></a>

### csV.isClosed() &rarr; <code>boolean</code>
Returns `true` if `close()` has been called, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-closed-3F  

**Example**
```js
const csv = CSV.new("a,b");
csv.isClosed(); // => false
csv.close();
csv.isClosed(); // => true
```
<a name="CSV+isEof"></a>

### csV.isEof() &rarr; <code>boolean</code>
Returns `true` if the parser has reached the end of input, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-eof-3F  

**Example**
```js
const csv = CSV.new("a,b");
csv.isEof(); // => false
csv.read();
csv.isEof(); // => true
```
<a name="CSV+getHeaders"></a>

### csV.getHeaders() &rarr; <code>Array.&lt;string&gt;</code> \| <code>boolean</code> \| <code>null</code>
Returns the parsed header names, `true` if `headers: true` and not yet parsed, or `null`.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-headers  

**Example**
```js
const csv = CSV.new("a,b\n1,2", { headers: true });
csv.getHeaders(); // => true
csv.shift();
csv.getHeaders(); // => ['a', 'b']
```
<a name="CSV+getLineno"></a>

### csV.getLineno() &rarr; <code>number</code>
Returns the 1-based line/record number of the last parsed or written row (`0` initially).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-lineno  

**Example**
```js
const csv = CSV.new("a,b\n1,2");
csv.getLineno(); // => 0
csv.shift();
csv.getLineno(); // => 1
```
<a name="CSV+getLine"></a>

### csV.getLine() &rarr; <code>string</code> \| <code>null</code>
Returns the raw source line string of the last parsed row, or `null` if none read yet.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-line  

**Example**
```js
const csv = CSV.new("a,b\n1,2");
csv.getLine(); // => null
csv.shift();
csv.getLine(); // => "a,b\n"
```
<a name="CSV+string"></a>

### csV.string() &rarr; <code>string</code>
Returns the generated CSV string (or underlying buffer string).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-string  

**Example**
```js
const csv = new CSV('');
csv.addRow(['x', 'y']);
csv.string(); // => "x,y\n"
```
<a name="CSV+toS"></a>

### csV.toS() &rarr; <code>string</code>
Alias of [string](#CSV+string).

**Example**
```js
CSV.new("a,b\n").toS(); // => "a,b\n"
```
<a name="CSV+getColSep"></a>

### csV.getColSep() &rarr; <code>string</code>
Returns the column separator string (`col_sep`).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-col_sep  

**Example**
```js
CSV.new('', { col_sep: ';' }).getColSep(); // => ';'
```
<a name="CSV+getRowSep"></a>

### csV.getRowSep() &rarr; <code>string</code>
Returns the row separator string (`row_sep`).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-row_sep  

**Example**
```js
CSV.new('').getRowSep(); // => '\n'
```
<a name="CSV+getQuoteChar"></a>

### csV.getQuoteChar() &rarr; <code>string</code> \| <code>null</code>
Returns the quote character (`quote_char`), or `null` if quoting is disabled.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-quote_char  

**Example**
```js
CSV.new('').getQuoteChar(); // => '"'
```
<a name="CSV+isHeaderRow"></a>

### csV.isHeaderRow() &rarr; <code>boolean</code>
Returns `true` if the next row to be read is a header row, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-header_row-3F  

**Example**
```js
const csv = CSV.new("a,b\n1,2", { headers: true });
csv.isHeaderRow(); // => true
csv.shift();
csv.isHeaderRow(); // => false
```
<a name="CSV+isReturnHeaders"></a>

### csV.isReturnHeaders() &rarr; <code>boolean</code>
Returns `true` if `return_headers` is enabled.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-return_headers-3F  

**Example**
```js
CSV.new('', { return_headers: true }).isReturnHeaders(); // => true
```
<a name="CSV+isWriteHeaders"></a>

### csV.isWriteHeaders() &rarr; <code>boolean</code>
Returns `true` if `write_headers` is enabled.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-write_headers-3F  

**Example**
```js
CSV.new('', { write_headers: true }).isWriteHeaders(); // => true
```
<a name="CSV+isSkipBlanks"></a>

### csV.isSkipBlanks() &rarr; <code>boolean</code>
Returns `true` if `skip_blanks` is enabled.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-skip_blanks-3F  

**Example**
```js
CSV.new('', { skip_blanks: true }).isSkipBlanks(); // => true
```
<a name="CSV+isLiberalParsing"></a>

### csV.isLiberalParsing() &rarr; <code>boolean</code>
Returns `true` if `liberal_parsing` is enabled.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-liberal_parsing-3F  

**Example**
```js
CSV.new('', { liberal_parsing: true }).isLiberalParsing(); // => true
```
<a name="CSV+isForceQuotes"></a>

### csV.isForceQuotes() &rarr; <code>boolean</code>
Returns `true` if `force_quotes` is enabled.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-force_quotes-3F  

**Example**
```js
CSV.new('', { force_quotes: true }).isForceQuotes(); // => true
```
<a name="CSV+isUnconvertedFields"></a>

### csV.isUnconvertedFields() &rarr; <code>boolean</code>
Returns `true` if `unconverted_fields` is enabled.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-unconverted_fields-3F  

**Example**
```js
CSV.new('', { unconverted_fields: true }).isUnconvertedFields(); // => true
```
<a name="CSV+getConverters"></a>

### csV.getConverters() &rarr; <code>Array.&lt;(string\|function())&gt;</code>
Returns the configured field converter list.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-converters  

**Example**
```js
CSV.new('', { converters: 'numeric' }).getConverters(); // => ['numeric']
```
<a name="CSV+getHeaderConverters"></a>

### csV.getHeaderConverters() &rarr; <code>Array.&lt;(string\|function())&gt;</code>
Returns the configured header converter list.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-header_converters  

**Example**
```js
CSV.new('', { header_converters: 'downcase' }).getHeaderConverters(); // => ['downcase']
```
<a name="CSV+convert"></a>

### csV.convert(converter) &rarr; <code>Array.&lt;(string\|function())&gt;</code>
Registers a field converter name (`'integer'`, `'float'`, `'numeric'`, `'date'`,
`'date_time'`, `'all'`) or callback function onto this `CSV` instance for subsequent reads.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-convert  

| Param | Type |
| --- | --- |
| converter | <code>string</code> \| <code>function</code> | 


**Example**
```js
const csv = CSV.new("a,b\n1,2");
csv.convert('integer'); // => ['integer']
csv.read(); // => [['a', 'b'], [1, 2]]
```
<a name="CSV+headerConvert"></a>

### csV.headerConvert(converter) &rarr; <code>Array.&lt;(string\|function())&gt;</code>
Registers a header converter name (`'downcase'`, `'symbol'`, `'downcase_underscore'`)
or callback function onto this `CSV` instance for subsequent header parsing (and updates
any already-resolved headers).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-header_convert  

| Param | Type |
| --- | --- |
| converter | <code>string</code> \| <code>function</code> | 


**Example**
```js
const csv = CSV.new("A B,C-D\n1,2", { headers: true });
csv.headerConvert('downcase_underscore'); // => ['downcase_underscore']
csv.read(); // => [{ a_b: '1', cd: '2' }]
```
<a name="CSV+getSkipLines"></a>

### csV.getSkipLines() &rarr; <code>RegExp</code> \| <code>string</code> \| <code>null</code>
Returns the `skip_lines` matcher (`RegExp` or `string`), or `null`.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-skip_lines  

**Example**
```js
CSV.new('', { skip_lines: /^#/ }).getSkipLines(); // => /^#/
```
<a name="CSV+getMaxFieldSize"></a>

### csV.getMaxFieldSize() &rarr; <code>number</code> \| <code>null</code>
Returns the configured maximum field size (`max_field_size` / `field_size_limit`), or `null`.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-max_field_size  

**Example**
```js
CSV.new('', { max_field_size: 1024 }).getMaxFieldSize(); // => 1024
```
<a name="CSV+getFieldSizeLimit"></a>

### csV.getFieldSizeLimit() &rarr; <code>number</code> \| <code>null</code>
Returns the configured `field_size_limit`, or `null`.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-field_size_limit  

**Example**
```js
CSV.new('', { field_size_limit: 512 }).getFieldSizeLimit(); // => 512
```
<a name="CSV.new"></a>

### CSV.new([data], [options]) &rarr; [<code>CSV</code>](#CSV)
Creates a new `CSV` instance (Ruby-idiomatic factory alias for `new CSV(...)`).
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-new  

| Param | Type | Default |
| --- | --- | --- |
| [data] | <code>string</code> \| <code>Object</code> | <code>&quot;&#x27;&#x27;&quot;</code> | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
const csv = CSV.new("a,b\n1,2");
csv.shift(); // => ['a', 'b']
```
<a name="CSV.instance"></a>

### CSV.instance([data], [options]) &rarr; [<code>CSV</code>](#CSV)
Returns a `CSV` instance wrapping `data` with the given `options`.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-instance  

| Param | Type | Default |
| --- | --- | --- |
| [data] | <code>string</code> | <code>&quot;&#x27;&#x27;&quot;</code> | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
const csv = CSV.instance("a,b\n1,2");
csv.read(); // => [['a', 'b'], ['1', '2']]
```
<a name="CSV.parse"></a>

### CSV.parse(str, [options_or_fn], [fn]) &rarr; <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code> \| <code>null</code>
Parses a CSV string into an array of rows, or streams rows into `fn`.

**Difference to Ruby:** When `headers: true` (or a header array) is given, returns
an array of plain objects (`Array<Record<string, any>>`) instead of `CSV::Table`.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-parse  

| Param | Type | Default |
| --- | --- | --- |
| str | <code>string</code> |  | 
| [options_or_fn] | <code>Object</code> \| <code>function</code> | <code>{}</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
CSV.parse("a,b\n1,2"); // => [['a', 'b'], ['1', '2']]
CSV.parse("a,b\n1,2", { headers: true }); // => [{ a: '1', b: '2' }]
```
<a name="CSV.parseLine"></a>

### CSV.parseLine(str, [options]) &rarr; <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> \| <code>null</code>
Parses the first row from `str` and returns it as an array, object, or `null` if empty.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-parse_line  

| Param | Type | Default |
| --- | --- | --- |
| str | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
CSV.parseLine("a,b,c"); // => ['a', 'b', 'c']
CSV.parseLine(""); // => null
```
<a name="CSV.generate"></a>

### CSV.generate([str_or_opts_or_fn], [options_or_fn], [fn]) &rarr; <code>string</code>
Generates a CSV string by passing a writable `CSV` instance to `fn`.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-generate  

| Param | Type |
| --- | --- |
| [str_or_opts_or_fn] | <code>string</code> \| <code>Object</code> \| <code>function</code> | 
| [options_or_fn] | <code>Object</code> \| <code>function</code> | 
| [fn] | <code>function</code> | 


**Example**
```js
CSV.generate((csv) => {
    csv.addRow(['a', 'b']);
    csv.addRow([1, 2]);
}); // => "a,b\n1,2\n"
```
<a name="CSV.generateLine"></a>

### CSV.generateLine(row, [options]) &rarr; <code>string</code>
Converts a single `row` array (or object) into a CSV-formatted line ending with `row_sep`.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-generate_line  

| Param | Type | Default |
| --- | --- | --- |
| row | <code>Array.&lt;\*&gt;</code> \| <code>Record.&lt;string, \*&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
CSV.generateLine(['a', 'b,c', 'd"e', null]); // => 'a,"b,c","d""e",\n'
```
<a name="CSV.generateLines"></a>

### CSV.generateLines(rows, [options]) &rarr; <code>string</code>
Converts an array of rows into a multi-line CSV string.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-generate_lines  

| Param | Type | Default |
| --- | --- | --- |
| rows | <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
CSV.generateLines([['a', 'b'], [1, 2]]); // => "a,b\n1,2\n"
```
<a name="CSV.filter"></a>

### CSV.filter(input, [output_or_opts_or_fn], [options_or_fn], [fn]) &rarr; <code>string</code>
Parses `input` row by row, passes each row to `fn` for in-place mutation or transformation,
and writes resulting rows to `output` (or returns the filtered CSV string).

If `fn` returns `false`, iteration breaks early. If `fn` returns an array or object, that
value is written; otherwise the mutated `row` is written.

**Difference to Ruby:** When `output` is omitted (or a string/options), returns the
generated CSV string directly because JavaScript strings are immutable.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-filter  

| Param | Type |
| --- | --- |
| input | <code>string</code> | 
| [output_or_opts_or_fn] | [<code>CSV</code>](#CSV) \| <code>Array</code> \| <code>Object</code> \| <code>function</code> | 
| [options_or_fn] | <code>Object</code> \| <code>function</code> | 
| [fn] | <code>function</code> | 


**Example**
```js
CSV.filter("1,2\n3,4\n", (row) => {
    row.push(String(Number(row[0]) + Number(row[1])));
}); // => "1,2,3\n3,4,7\n"
```
<a name="CSV.read"></a>

### CSV.read(file_path, [options]) &rarr; <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
Reads an entire CSV file from disk and returns the parsed rows.

For Node.js only, does not work inside a browser.

**Difference to Ruby:** Returns `Array<Record<string, any>>` instead of `CSV::Table` when `headers` is enabled.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-read  

| Param | Type | Default |
| --- | --- | --- |
| file_path | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
const rows = CSV.read('data.csv');
```
<a name="CSV.readlines"></a>

### CSV.readlines(file_path, [options]) &rarr; <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
Alias of [read](#CSV.read).

For Node.js only, does not work inside a browser.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-readlines  

| Param | Type | Default |
| --- | --- | --- |
| file_path | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
const rows = CSV.readlines('data.csv');
```
<a name="CSV.foreach"></a>

### CSV.foreach(file_path, [options_or_fn], [fn]) &rarr; <code>null</code> \| <code>Array.&lt;(Array.&lt;\*&gt;\|Record.&lt;string, \*&gt;)&gt;</code>
Reads a CSV file from disk and yields each parsed row to `fn`.

Breaks early if `fn` returns `false`. For Node.js only, does not work inside a browser.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-foreach  

| Param | Type | Default |
| --- | --- | --- |
| file_path | <code>string</code> |  | 
| [options_or_fn] | <code>Object</code> \| <code>function</code> | <code>{}</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
CSV.foreach('data.csv', { headers: true }, (row) => {
    console.log(row);
});
```
<a name="CSV.table"></a>

### CSV.table(file_path, [options]) &rarr; <code>Array.&lt;Record.&lt;string, \*&gt;&gt;</code>
Reads a CSV file with `{ headers: true, converters: 'numeric', header_converters: 'downcase_underscore' }`
defaults and returns an array of row objects.

For Node.js only, does not work inside a browser.

**Difference to Ruby:** Returns `Array<Record<string, any>>` with string keys instead of
a `CSV::Table` with Symbol keys.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-table  

| Param | Type | Default |
| --- | --- | --- |
| file_path | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
const rows = CSV.table('users.csv');
// => [{ user_name: 'Alice', age: 30 }]
```
<a name="CSV.open"></a>

### CSV.open(file_path, [mode_or_opts_or_fn], [options_or_fn], [fn]) &rarr; [<code>CSV</code>](#CSV) \| <code>\*</code>
Opens a CSV file for reading or writing.

If `fn` is provided, passes the `CSV` instance to `fn`, ensures `close()` is called
in a `finally` block (flushing writes to disk), and returns the callback result.
For Node.js only, does not work inside a browser.
**See**: https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-open  

| Param | Type | Default |
| --- | --- | --- |
| file_path | <code>string</code> |  | 
| [mode_or_opts_or_fn] | <code>string</code> \| <code>Object</code> \| <code>function</code> | <code>&quot;&#x27;r&#x27;&quot;</code> | 
| [options_or_fn] | <code>Object</code> \| <code>function</code> | <code>{}</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
CSV.open('out.csv', 'w', (csv) => {
    csv.addRow(['a', 'b']);
    csv.addRow([1, 2]);
});
```
