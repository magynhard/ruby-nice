# Ruby 4.0 Coverage Matrix

Generated from Ruby **4.0.10** (`doc/coverage/ruby-4.0-methods.json`), JSDoc `@see` tags in `src/ruby-nice/`, and hand-maintained decisions in `doc/coverage/overrides.json`.

Regenerate with:

```bash
yarn coverage:matrix                      # rebuild tables from committed Ruby method list
node scripts/coverage-matrix.js --refresh # refresh Ruby 4.0 method list via Docker first
```

> **Note:** *Portable coverage %* = `Ported / (Ported + Open)`. `Native` and `Not portable` methods are excluded from the denominator.

| Class | Ruby methods | Ported | Open | Native | Not portable | Portable coverage % |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [String](string.md) | 134 | 62 | 0 | 3 | 69 | 100% |
| [Array](array.md) | 113 | 96 | 0 | 0 | 17 | 100% |
| [Hash](hash.md) | 73 | 41 | 0 | 11 | 21 | 100% |
| [Enumerable](enumerable.md) | 61 | 49 | 0 | 10 | 2 | 100% |
| [Integer](integer.md) | 65 | 25 | 0 | 6 | 34 | 100% |
| [Float](float.md) | 47 | 11 | 0 | 6 | 30 | 100% |
| [Math](math.md) | 28 | 28 | 0 | 0 | 0 | 100% |
| [Time](time.md) | 63 | 54 | 0 | 0 | 9 | 100% |
| [Date](date.md) | 70 | 50 | 0 | 0 | 20 | 100% |
| [Set](set.md) | 57 | 41 | 0 | 0 | 16 | 100% |
| [Regexp](regexp.md) | 27 | 17 | 0 | 0 | 10 | 100% |
| [File](file.md) | 68 | 51 | 0 | 0 | 17 | 100% |
| [Dir](dir.md) | 20 | 15 | 0 | 0 | 5 | 100% |
| [FileUtils](file-utils.md) | 53 | 47 | 0 | 0 | 6 | 100% |
| [ENV](env.md) | 49 | 43 | 0 | 0 | 6 | 100% |
| [SecureRandom](secure-random.md) | 12 | 11 | 0 | 0 | 1 | 100% |
| [Shellwords](shellwords.md) | 7 | 7 | 0 | 0 | 0 | 100% |
| [Base64](base64.md) | 6 | 6 | 0 | 0 | 0 | 100% |
| [Digest](digest.md) | 24 | 22 | 0 | 0 | 2 | 100% |
| [Range](range.md) | 28 | 23 | 0 | 0 | 5 | 100% |
| [Pathname](pathname.md) | 101 | 88 | 0 | 0 | 13 | 100% |
| [CSV](csv.md) | 76 | 45 | 0 | 0 | 31 | 100% |
| [Tempfile](tempfile.md) | 36 | 31 | 0 | 0 | 5 | 100% |
| [Process](process.md) | 47 | 31 | 0 | 0 | 16 | 100% |
| [CGI](cgi.md) | 12 | 12 | 0 | 0 | 0 | 100% |
| [URI](uri.md) | 68 | 56 | 0 | 0 | 12 | 100% |
| [IPAddr](ipaddr.md) | 46 | 33 | 0 | 0 | 13 | 100% |
| [Zlib](zlib.md) | 10 | 10 | 0 | 0 | 0 | 100% |
| [StringIO](stringio.md) | 52 | 47 | 0 | 0 | 5 | 100% |
| [Benchmark](benchmark.md) | 23 | 19 | 0 | 0 | 4 | 100% |
| [Logger](logger.md) | 32 | 31 | 0 | 0 | 1 | 100% |
| [StringScanner](string-scanner.md) | 47 | 43 | 0 | 0 | 4 | 100% |
| **Total** | **1555** | **1145** | **0** | **36** | **374** | **100%** |
