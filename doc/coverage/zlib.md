# Zlib Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 10 (6 exact, 4 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 0 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Zlib.adler32` | `adler32()` | – | ✅ ported |  |
| `Zlib.adler32_combine` | `adler32Combine()` | – | ✅ ported |  |
| `Zlib.crc_table` | `crcTable()` | – | ✅ ported |  |
| `Zlib.crc32` | `crc32()` | – | ✅ ported |  |
| `Zlib.crc32_combine` | `crc32Combine()` | – | ✅ ported |  |
| `Zlib.deflate` | `deflate()` | – | ⚠️ ported (differs) | See `src/ruby-nice/zlib.js` |
| `Zlib.gunzip` | `gunzip()` | – | ⚠️ ported (differs) | See `src/ruby-nice/zlib.js` |
| `Zlib.gzip` | `gzip()` | – | ⚠️ ported (differs) | See `src/ruby-nice/zlib.js` |
| `Zlib.inflate` | `inflate()` | – | ⚠️ ported (differs) | See `src/ruby-nice/zlib.js` |
| `Zlib.zlib_version` | `zlibVersion()` | – | ✅ ported |  |
