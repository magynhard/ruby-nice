# StringIO Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 47 (47 exact, 0 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 5 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `StringIO.new` | `new()` | – | ✅ ported |  |
| `StringIO.open` | `open()` | – | ✅ ported |  |
| `StringIO#binmode` | `binmode()` | – | ✅ ported |  |
| `StringIO#close` | `close()` | – | ✅ ported |  |
| `StringIO#close_read` | `closeRead()` | – | ✅ ported |  |
| `StringIO#close_write` | `closeWrite()` | – | ✅ ported |  |
| `StringIO#closed_read?` | `isClosedRead()` | – | ✅ ported |  |
| `StringIO#closed_write?` | `isClosedWrite()` | – | ✅ ported |  |
| `StringIO#closed?` | `isClosed()` | – | ✅ ported |  |
| `StringIO#each` | `each()` | – | ✅ ported |  |
| `StringIO#each_byte` | `eachByte()` | – | ✅ ported |  |
| `StringIO#each_char` | `eachChar()` | – | ✅ ported |  |
| `StringIO#each_codepoint` | `eachCodepoint()` | – | ✅ ported |  |
| `StringIO#each_line` | `eachLine()` | – | ✅ ported |  |
| `StringIO#eof` | `eof()` | – | ✅ ported |  |
| `StringIO#eof?` | `isEof()` | – | ✅ ported |  |
| `StringIO#fileno` | `fileno()` | – | ✅ ported |  |
| `StringIO#flush` | `flush()` | – | ✅ ported |  |
| `StringIO#fsync` | `fsync()` | – | ✅ ported |  |
| `StringIO#getbyte` | `getbyte()` | – | ✅ ported |  |
| `StringIO#getc` | `getc()` | – | ✅ ported |  |
| `StringIO#gets` | `gets()` | – | ✅ ported |  |
| `StringIO#isatty` | `isIsatty()` | – | ✅ ported |  |
| `StringIO#length` | `getLength()` | – | ✅ ported |  |
| `StringIO#lineno` | `getLineno()` | – | ✅ ported |  |
| `StringIO#lineno=` | `setLineno()` | – | ✅ ported |  |
| `StringIO#pid` | `pid()` | – | ✅ ported |  |
| `StringIO#pos` | `getPos()` | – | ✅ ported |  |
| `StringIO#pos=` | `setPos()` | – | ✅ ported |  |
| `StringIO#pread` | `pread()` | – | ✅ ported |  |
| `StringIO#putc` | `putc()` | – | ✅ ported |  |
| `StringIO#read` | `read()` | – | ✅ ported |  |
| `StringIO#readlines` | `readlines()` | – | ✅ ported |  |
| `StringIO#reopen` | `reopen()` | – | ✅ ported |  |
| `StringIO#rewind` | `rewind()` | – | ✅ ported |  |
| `StringIO#seek` | `seek()` | – | ✅ ported |  |
| `StringIO#size` | `getSize()` | – | ✅ ported |  |
| `StringIO#string` | `getString()` | – | ✅ ported |  |
| `StringIO#string=` | `setString()` | – | ✅ ported |  |
| `StringIO#sync` | `isSync()` | – | ✅ ported |  |
| `StringIO#sync=` | `setSync()` | – | ✅ ported |  |
| `StringIO#tell` | `tell()` | – | ✅ ported |  |
| `StringIO#truncate` | `truncate()` | – | ✅ ported |  |
| `StringIO#tty?` | `isTty()` | – | ✅ ported |  |
| `StringIO#ungetbyte` | `ungetbyte()` | – | ✅ ported |  |
| `StringIO#ungetc` | `ungetc()` | – | ✅ ported |  |
| `StringIO#write` | `write()` | – | ✅ ported |  |
| `StringIO#external_encoding` | – | – | 🚫 not portable | Ruby Encoding model (JS uses UTF-16) |
| `StringIO#fcntl` | – | – | 🚫 not portable | POSIX fcntl(2) syscall |
| `StringIO#internal_encoding` | – | – | 🚫 not portable | Ruby Encoding model (JS uses UTF-16) |
| `StringIO#set_encoding` | – | – | 🚫 not portable | Ruby Encoding model (JS uses UTF-16) |
| `StringIO#set_encoding_by_bom` | – | – | 🚫 not portable | Ruby Encoding model (JS uses UTF-16) |
