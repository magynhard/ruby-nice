# StringScanner Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 43 (43 exact, 0 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 4 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `StringScanner#beginning_of_line?` | `isBeginningOfLine()` | – | ✅ ported |  |
| `StringScanner#bol?` | `isBol()` | – | ✅ ported |  |
| `StringScanner#captures` | `getCaptures()` | – | ✅ ported |  |
| `StringScanner#charpos` | `getCharpos()` | – | ✅ ported |  |
| `StringScanner#check` | `check()` | – | ✅ ported |  |
| `StringScanner#check_until` | `checkUntil()` | – | ✅ ported |  |
| `StringScanner#eos?` | `isEos()` | – | ✅ ported |  |
| `StringScanner#exist?` | `exist()` | – | ✅ ported |  |
| `StringScanner#fixed_anchor?` | `hasFixedAnchor()` | – | ✅ ported |  |
| `StringScanner#get_byte` | `getByte()` | – | ✅ ported |  |
| `StringScanner#getch` | `getch()` | – | ✅ ported |  |
| `StringScanner#inspect` | `inspect()` | – | ✅ ported |  |
| `StringScanner#match?` | `match()` | – | ✅ ported |  |
| `StringScanner#matched` | `getMatched()` | – | ✅ ported |  |
| `StringScanner#matched_size` | `getMatchedSize()` | – | ✅ ported |  |
| `StringScanner#matched?` | `isMatched()` | – | ✅ ported |  |
| `StringScanner#named_captures` | `getNamedCaptures()` | – | ✅ ported |  |
| `StringScanner#peek` | `peek()` | – | ✅ ported |  |
| `StringScanner#peek_byte` | `peekByte()` | – | ✅ ported |  |
| `StringScanner#pointer` | `getPointer()` | – | ✅ ported |  |
| `StringScanner#pointer=` | `setPointer()` | – | ✅ ported |  |
| `StringScanner#pos` | `getPos()` | – | ✅ ported |  |
| `StringScanner#pos=` | `setPos()` | – | ✅ ported |  |
| `StringScanner#post_match` | `getPostMatch()` | – | ✅ ported |  |
| `StringScanner#pre_match` | `getPreMatch()` | – | ✅ ported |  |
| `StringScanner#reset` | `reset()` | – | ✅ ported |  |
| `StringScanner#rest` | `getRest()` | – | ✅ ported |  |
| `StringScanner#rest_size` | `getRestSize()` | – | ✅ ported |  |
| `StringScanner#rest?` | `hasRest()` | – | ✅ ported |  |
| `StringScanner#scan` | `scan()` | – | ✅ ported |  |
| `StringScanner#scan_byte` | `scanByte()` | – | ✅ ported |  |
| `StringScanner#scan_full` | `scanFull()` | – | ✅ ported |  |
| `StringScanner#scan_integer` | `scanInteger()` | – | ✅ ported |  |
| `StringScanner#scan_until` | `scanUntil()` | – | ✅ ported |  |
| `StringScanner#search_full` | `searchFull()` | – | ✅ ported |  |
| `StringScanner#size` | `getSize()` | – | ✅ ported |  |
| `StringScanner#skip` | `skip()` | – | ✅ ported |  |
| `StringScanner#skip_until` | `skipUntil()` | – | ✅ ported |  |
| `StringScanner#string` | `getString()` | – | ✅ ported |  |
| `StringScanner#string=` | `setString()` | – | ✅ ported |  |
| `StringScanner#terminate` | `terminate()` | – | ✅ ported |  |
| `StringScanner#unscan` | `unscan()` | – | ✅ ported |  |
| `StringScanner#values_at` | `valuesAt()` | – | ✅ ported |  |
| `StringScanner.must_C_version` | – | – | 🚫 not portable | Ruby C extension compatibility shim |
| `StringScanner#[]` | – | – | 🚫 not portable | Ruby operator (use getCapture()) |
| `StringScanner#<<` | – | – | 🚫 not portable | Ruby operator (use concat()) |
| `StringScanner#concat` | – | – | 🚫 not portable | Ruby StringScanner mutator (implemented as concat()) |
