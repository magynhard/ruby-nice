<a name="Benchmark"></a>

## Benchmark
Benchmarking utilities mirroring Ruby 4.0 `Benchmark`.

Works in both Node.js and browser environments using `performance.now()` (or `Date.now()` fallback).

**Difference to Ruby:** CPU user/system times (`utime`, `stime`) use `process.cpuUsage()` in Node.js
and default to `0` in browsers where CPU usage counters are unavailable.

* [Benchmark](#Benchmark)
    * [.measure([label], [fn])](#Benchmark.measure) &rarr; [<code>BenchmarkTms</code>](#BenchmarkTms)
    * [.realtime(fn)](#Benchmark.realtime) &rarr; <code>number</code>
    * [.ms(fn)](#Benchmark.ms) &rarr; <code>number</code>
    * [.bm([label_width], [fn_or_opts], [options])](#Benchmark.bm) &rarr; [<code>Array.&lt;BenchmarkTms&gt;</code>](#BenchmarkTms)
    * [.bmbm([width], [fn_or_opts], [options])](#Benchmark.bmbm) &rarr; [<code>Array.&lt;BenchmarkTms&gt;</code>](#BenchmarkTms)
    * [.benchmark([caption], [label_width], [format], [fn], [options])](#Benchmark.benchmark) &rarr; [<code>Array.&lt;BenchmarkTms&gt;</code>](#BenchmarkTms)

<a name="Benchmark.measure"></a>

### Benchmark.measure([label], [fn]) &rarr; [<code>BenchmarkTms</code>](#BenchmarkTms)
Measures execution time of `fn()` and returns a `Benchmark.Tms` object.
**See**: https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-measure  

| Param | Type | Default |
| --- | --- | --- |
| [label] | <code>string</code> \| <code>function</code> | <code>&quot;&#x27;&#x27;&quot;</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
const t = RubyNice.Benchmark.measure('work', () => 1 + 1);
t.getReal(); // >= 0
```
<a name="Benchmark.realtime"></a>

### Benchmark.realtime(fn) &rarr; <code>number</code>
Returns the elapsed wall-clock time of `fn()` in seconds.
**See**: https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-realtime  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
const sec = RubyNice.Benchmark.realtime(() => 1 + 1);
```
<a name="Benchmark.ms"></a>

### Benchmark.ms(fn) &rarr; <code>number</code>
Returns the elapsed wall-clock time of `fn()` in milliseconds.
**See**: https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-ms  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
const millis = RubyNice.Benchmark.ms(() => 1 + 1);
```
<a name="Benchmark.bm"></a>

### Benchmark.bm([label_width], [fn_or_opts], [options]) &rarr; [<code>Array.&lt;BenchmarkTms&gt;</code>](#BenchmarkTms)
Runs a formatted benchmark suite using a report object `{ report(label, fn) }`.
**See**: https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-bm  

| Param | Type | Default |
| --- | --- | --- |
| [label_width] | <code>number</code> \| <code>function</code> | <code>0</code> | 
| [fn_or_opts] | <code>function</code> \| <code>Object</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
const results = RubyNice.Benchmark.bm(10, (x) => {
    x.report('sum:', () => 1 + 2);
}, { silent: true });
```
<a name="Benchmark.bmbm"></a>

### Benchmark.bmbm([width], [fn_or_opts], [options]) &rarr; [<code>Array.&lt;BenchmarkTms&gt;</code>](#BenchmarkTms)
Runs a rehearsal pass followed by the measured benchmark pass.
**See**: https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-bmbm  

| Param | Type | Default |
| --- | --- | --- |
| [width] | <code>number</code> \| <code>function</code> | <code>0</code> | 
| [fn_or_opts] | <code>function</code> \| <code>Object</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 


**Example**
```js
const results = RubyNice.Benchmark.bmbm(10, (x) => {
    x.report('work:', () => 1 + 2);
}, { silent: true });
```
<a name="Benchmark.benchmark"></a>

### Benchmark.benchmark([caption], [label_width], [format], [fn], [options]) &rarr; [<code>Array.&lt;BenchmarkTms&gt;</code>](#BenchmarkTms)
Runs a custom-formatted benchmark suite and returns the array of `Benchmark.Tms` results.
**See**: https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-benchmark  

| Param | Type | Default |
| --- | --- | --- |
| [caption] | <code>string</code> | <code>&quot;&#x27;&#x27;&quot;</code> | 
| [label_width] | <code>number</code> | <code>0</code> | 
| [format] | <code>string</code> \| <code>null</code> | <code>null</code> | 
| [fn] | <code>function</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 

