# Tempfile Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 31 (28 exact, 3 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 5 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Tempfile.create` | `create()` | – | ⚠️ ported (differs) | See `src/ruby-nice/tempfile.js` |
| `Tempfile.open` | `open()` | – | ✅ ported |  |
| `Tempfile#chmod` | `chmod()` | – | ✅ ported |  |
| `Tempfile#close` | `close()` | – | ✅ ported |  |
| `Tempfile#close!` | `closeBang()` | – | ✅ ported |  |
| `Tempfile#closed?` | `isClosed()` | – | ✅ ported |  |
| `Tempfile#delete` | `delete()` | – | ✅ ported |  |
| `Tempfile#each_line` | `eachLine()` | – | ⚠️ ported (differs) | See `src/ruby-nice/tempfile.js` |
| `Tempfile#eof?` | `isEof()` | – | ✅ ported |  |
| `Tempfile#flush` | `flush()` | – | ✅ ported |  |
| `Tempfile#fsync` | `fsync()` | – | ✅ ported |  |
| `Tempfile#gets` | `gets()` | – | ✅ ported |  |
| `Tempfile#inspect` | `inspect()` | – | ✅ ported |  |
| `Tempfile#length` | `getLength()` | – | ✅ ported |  |
| `Tempfile#open` | `open()` | – | ✅ ported |  |
| `Tempfile#path` | `getPath()` | – | ✅ ported |  |
| `Tempfile#pos` | `getPos()` | – | ✅ ported |  |
| `Tempfile#print` | `print()` | – | ✅ ported |  |
| `Tempfile#puts` | `puts()` | – | ✅ ported |  |
| `Tempfile#read` | `read()` | – | ✅ ported |  |
| `Tempfile#readlines` | `readlines()` | – | ✅ ported |  |
| `Tempfile#rewind` | `rewind()` | – | ✅ ported |  |
| `Tempfile#seek` | `seek()` | – | ✅ ported |  |
| `Tempfile#size` | `getSize()` | – | ✅ ported |  |
| `Tempfile#stat` | `stat()` | – | ⚠️ ported (differs) | See `src/ruby-nice/tempfile.js` |
| `Tempfile#tell` | `tell()` | – | ✅ ported |  |
| `Tempfile#to_path` | `toPath()` | – | ✅ ported |  |
| `Tempfile#to_s` | `toS()` | – | ✅ ported |  |
| `Tempfile#truncate` | `truncate()` | – | ✅ ported |  |
| `Tempfile#unlink` | `unlink()` | – | ✅ ported |  |
| `Tempfile#write` | `write()` | – | ✅ ported |  |
| `Tempfile#_close` | – | – | 🚫 not portable | Ruby Tempfile internal implementation helper |
| `Tempfile#finalizer_manager` | – | – | 🚫 not portable | Ruby Tempfile internal implementation helper |
| `Tempfile#mode` | – | – | 🚫 not portable | Ruby Tempfile internal implementation helper |
| `Tempfile#opts` | – | – | 🚫 not portable | Ruby Tempfile internal implementation helper |
| `Tempfile#unlinked` | – | – | 🚫 not portable | Ruby Tempfile internal implementation helper |
