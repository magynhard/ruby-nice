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
| [Hash](hash.md) | 73 | 12 | 29 | 11 | 21 | 29.3% |
| [Enumerable](enumerable.md) | 61 | 47 | 2 | 10 | 2 | 95.9% |
| [Integer](integer.md) | 65 | 25 | 0 | 6 | 34 | 100% |
| [Float](float.md) | 47 | 11 | 0 | 6 | 30 | 100% |
| [Math](math.md) | 28 | 28 | 0 | 0 | 0 | 100% |
| [File](file.md) | 68 | 51 | 0 | 0 | 17 | 100% |
| [Dir](dir.md) | 20 | 15 | 0 | 0 | 5 | 100% |
| [FileUtils](file-utils.md) | 53 | 45 | 2 | 0 | 6 | 95.7% |
| [ENV](env.md) | 49 | 43 | 0 | 0 | 6 | 100% |
| **Total** | **711** | **435** | **33** | **36** | **207** | **92.9%** |
