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
| [String](string.md) | 134 | 21 | 31 | 13 | 69 | 40.4% |
| [Array](array.md) | 113 | 18 | 48 | 30 | 17 | 27.3% |
| [Hash](hash.md) | 73 | 12 | 29 | 11 | 21 | 29.3% |
| [Enumerable](enumerable.md) | 61 | 16 | 27 | 16 | 2 | 37.2% |
| [Integer](integer.md) | 65 | 10 | 15 | 6 | 34 | 40% |
| [Float](float.md) | 47 | 6 | 5 | 6 | 30 | 54.5% |
| [Math](math.md) | 28 | 28 | 0 | 0 | 0 | 100% |
| [File](file.md) | 68 | 23 | 28 | 0 | 17 | 45.1% |
| [Dir](dir.md) | 20 | 11 | 4 | 0 | 5 | 73.3% |
| [FileUtils](file-utils.md) | 53 | 8 | 39 | 0 | 6 | 17% |
| [ENV](env.md) | 49 | 2 | 41 | 0 | 6 | 4.7% |
| **Total** | **711** | **155** | **267** | **82** | **207** | **36.7%** |
