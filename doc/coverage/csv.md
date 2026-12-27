# CSV Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 45 (41 exact, 4 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 31 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `CSV.filter` | `filter()` | – | ⚠️ ported (differs) | See `src/ruby-nice/csv.js` |
| `CSV.foreach` | `foreach()` | – | ✅ ported |  |
| `CSV.generate` | `generate()` | – | ✅ ported |  |
| `CSV.generate_line` | `generateLine()` | – | ✅ ported |  |
| `CSV.generate_lines` | `generateLines()` | – | ✅ ported |  |
| `CSV.instance` | `instance()` | – | ✅ ported |  |
| `CSV.open` | `open()` | – | ✅ ported |  |
| `CSV.parse` | `parse()` | – | ⚠️ ported (differs) | See `src/ruby-nice/csv.js` |
| `CSV.parse_line` | `parseLine()` | – | ✅ ported |  |
| `CSV.read` | `read()` | – | ⚠️ ported (differs) | See `src/ruby-nice/csv.js` |
| `CSV.readlines` | `readlines()` | – | ✅ ported |  |
| `CSV.table` | `table()` | – | ⚠️ ported (differs) | See `src/ruby-nice/csv.js` |
| `CSV#add_row` | `addRow()` | – | ✅ ported |  |
| `CSV#close` | `close()` | – | ✅ ported |  |
| `CSV#closed?` | `isClosed()` | – | ✅ ported |  |
| `CSV#col_sep` | `getColSep()` | – | ✅ ported |  |
| `CSV#convert` | `convert()` | – | ✅ ported |  |
| `CSV#converters` | `getConverters()` | – | ✅ ported |  |
| `CSV#each` | `each()` | – | ✅ ported |  |
| `CSV#eof?` | `isEof()` | – | ✅ ported |  |
| `CSV#field_size_limit` | `getFieldSizeLimit()` | – | ✅ ported |  |
| `CSV#force_quotes?` | `isForceQuotes()` | – | ✅ ported |  |
| `CSV#gets` | `gets()` | – | ✅ ported |  |
| `CSV#header_convert` | `headerConvert()` | – | ✅ ported |  |
| `CSV#header_converters` | `getHeaderConverters()` | – | ✅ ported |  |
| `CSV#header_row?` | `isHeaderRow()` | – | ✅ ported |  |
| `CSV#headers` | `getHeaders()` | – | ✅ ported |  |
| `CSV#liberal_parsing?` | `isLiberalParsing()` | – | ✅ ported |  |
| `CSV#line` | `getLine()` | – | ✅ ported |  |
| `CSV#lineno` | `getLineno()` | – | ✅ ported |  |
| `CSV#max_field_size` | `getMaxFieldSize()` | – | ✅ ported |  |
| `CSV#puts` | `puts()` | – | ✅ ported |  |
| `CSV#quote_char` | `getQuoteChar()` | – | ✅ ported |  |
| `CSV#read` | `read()` | – | ✅ ported |  |
| `CSV#readline` | `readline()` | – | ✅ ported |  |
| `CSV#readlines` | `readlines()` | – | ✅ ported |  |
| `CSV#return_headers?` | `isReturnHeaders()` | – | ✅ ported |  |
| `CSV#rewind` | `rewind()` | – | ✅ ported |  |
| `CSV#row_sep` | `getRowSep()` | – | ✅ ported |  |
| `CSV#shift` | `shift()` | – | ✅ ported |  |
| `CSV#skip_blanks?` | `isSkipBlanks()` | – | ✅ ported |  |
| `CSV#skip_lines` | `getSkipLines()` | – | ✅ ported |  |
| `CSV#string` | `string()` | – | ✅ ported |  |
| `CSV#unconverted_fields?` | `isUnconvertedFields()` | – | ✅ ported |  |
| `CSV#write_headers?` | `isWriteHeaders()` | – | ✅ ported |  |
| `CSV#<<` | – | – | 🚫 not portable | Ruby operator |
| `CSV#binmode` | – | – | 🚫 not portable | Ruby IO stream delegation method |
| `CSV#binmode?` | – | – | 🚫 not portable | Ruby IO stream delegation method |
| `CSV#close_read` | – | – | 🚫 not portable | Ruby IO stream delegation method |
| `CSV#close_write` | – | – | 🚫 not portable | Ruby IO stream delegation method |
| `CSV#encoding` | – | – | 🚫 not portable | Ruby encoding model (JS uses UTF-16) |
| `CSV#eof` | – | – | 🚫 not portable | Ruby IO stream delegation method (use isEof()) |
| `CSV#external_encoding` | – | – | 🚫 not portable | Ruby encoding model (JS uses UTF-16) |
| `CSV#fcntl` | – | – | 🚫 not portable | POSIX fcntl(2) IO stream syscall |
| `CSV#fileno` | – | – | 🚫 not portable | POSIX file descriptor IO stream delegation |
| `CSV#flock` | – | – | 🚫 not portable | POSIX flock(2) IO stream syscall |
| `CSV#flush` | – | – | 🚫 not portable | Ruby IO stream delegation method |
| `CSV#fsync` | – | – | 🚫 not portable | Ruby IO stream delegation method |
| `CSV#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `CSV#internal_encoding` | – | – | 🚫 not portable | Ruby encoding model (JS uses UTF-16) |
| `CSV#ioctl` | – | – | 🚫 not portable | POSIX ioctl(2) IO stream syscall |
| `CSV#isatty` | – | – | 🚫 not portable | POSIX tty IO stream check |
| `CSV#path` | – | – | 🚫 not portable | Ruby IO stream delegation method |
| `CSV#pid` | – | – | 🚫 not portable | Ruby IO subprocess pid delegation |
| `CSV#pos` | – | – | 🚫 not portable | Ruby IO stream byte offset delegation |
| `CSV#pos=` | – | – | 🚫 not portable | Ruby IO stream byte offset delegation |
| `CSV#reopen` | – | – | 🚫 not portable | Ruby IO stream reopening method |
| `CSV#seek` | – | – | 🚫 not portable | Ruby IO stream seek delegation |
| `CSV#stat` | – | – | 🚫 not portable | Ruby IO stream stat delegation |
| `CSV#sync` | – | – | 🚫 not portable | Ruby IO stream buffering mode |
| `CSV#sync=` | – | – | 🚫 not portable | Ruby IO stream buffering mode |
| `CSV#tell` | – | – | 🚫 not portable | Ruby IO stream byte offset delegation |
| `CSV#to_i` | – | – | 🚫 not portable | POSIX file descriptor IO stream delegation |
| `CSV#to_io` | – | – | 🚫 not portable | Ruby IO coercion protocol |
| `CSV#truncate` | – | – | 🚫 not portable | Ruby IO stream truncation delegation |
| `CSV#tty?` | – | – | 🚫 not portable | POSIX tty IO stream check |
