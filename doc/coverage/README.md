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
| [String](string.md) | 134 | 4 | 48 | 13 | 69 | 7.7% |
| [Array](array.md) | 113 | 6 | 60 | 30 | 17 | 9.1% |
| [Hash](hash.md) | 73 | 2 | 39 | 11 | 21 | 4.9% |
| [Enumerable](enumerable.md) | 61 | 3 | 40 | 16 | 2 | 7% |
| [Integer](integer.md) | 65 | 4 | 21 | 6 | 34 | 16% |
| [Float](float.md) | 47 | 3 | 8 | 6 | 30 | 27.3% |
| [File](file.md) | 68 | 16 | 35 | 0 | 17 | 31.4% |
| [Dir](dir.md) | 20 | 6 | 9 | 0 | 5 | 40% |
| [FileUtils](file-utils.md) | 53 | 8 | 39 | 0 | 6 | 17% |
| [ENV](env.md) | 49 | 2 | 41 | 0 | 6 | 4.7% |
| **Total** | **683** | **54** | **340** | **82** | **207** | **13.7%** |
