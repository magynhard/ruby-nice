# Benchmark Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 19 (18 exact, 1 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 4 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Benchmark.benchmark` | `benchmark()` | – | ✅ ported |  |
| `Benchmark.bm` | `bm()` | – | ✅ ported |  |
| `Benchmark.bmbm` | `bmbm()` | – | ✅ ported |  |
| `Benchmark.measure` | `measure()` | – | ⚠️ ported (differs) | See `src/ruby-nice/benchmark.js` |
| `Benchmark.ms` | `ms()` | – | ✅ ported |  |
| `Benchmark.realtime` | `realtime()` | – | ✅ ported |  |
| `Benchmark#add` | `add()` | – | ✅ ported |  |
| `Benchmark#add!` | `addBang()` | – | ✅ ported |  |
| `Benchmark#cstime` | `getCstime()` | – | ✅ ported |  |
| `Benchmark#cutime` | `getCutime()` | – | ✅ ported |  |
| `Benchmark#format` | `format()` | – | ✅ ported |  |
| `Benchmark#label` | `getLabel()` | – | ✅ ported |  |
| `Benchmark#real` | `getReal()` | – | ✅ ported |  |
| `Benchmark#stime` | `getStime()` | – | ✅ ported |  |
| `Benchmark#to_a` | `toA()` | – | ✅ ported |  |
| `Benchmark#to_h` | `toH()` | – | ✅ ported |  |
| `Benchmark#to_s` | `toS()` | – | ✅ ported |  |
| `Benchmark#total` | `getTotal()` | – | ✅ ported |  |
| `Benchmark#utime` | `getUtime()` | – | ✅ ported |  |
| `Benchmark#-` | – | – | 🚫 not portable | Ruby operator (use minus()) |
| `Benchmark#*` | – | – | 🚫 not portable | Ruby operator (use multiply()) |
| `Benchmark#/` | – | – | 🚫 not portable | Ruby operator (use divide()) |
| `Benchmark#+` | – | – | 🚫 not portable | Ruby operator (use plus()) |
