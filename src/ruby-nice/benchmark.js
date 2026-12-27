//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

/**
 * Timing data object returned by `Benchmark.measure()` and `Benchmark.bm()`,
 * mirroring Ruby 4.0 `Benchmark::Tms`.
 */
class BenchmarkTms {
    /**
     * @param {number} [utime=0]
     * @param {number} [stime=0]
     * @param {number} [cutime=0]
     * @param {number} [cstime=0]
     * @param {number} [real=0]
     * @param {string} [label='']
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-c-new
     */
    constructor(utime = 0, stime = 0, cutime = 0, cstime = 0, real = 0, label = '') {
        this._utime = Number(utime) || 0;
        this._stime = Number(stime) || 0;
        this._cutime = Number(cutime) || 0;
        this._cstime = Number(cstime) || 0;
        this._real = Number(real) || 0;
        this._label = label !== null && label !== undefined ? String(label) : '';
    }

    /**
     * @param {number} [utime=0]
     * @param {number} [stime=0]
     * @param {number} [cutime=0]
     * @param {number} [cstime=0]
     * @param {number} [real=0]
     * @param {string} [label='']
     * @returns {BenchmarkTms}
     */
    static new(utime = 0, stime = 0, cutime = 0, cstime = 0, real = 0, label = '') {
        return new BenchmarkTms(utime, stime, cutime, cstime, real, label);
    }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-utime */
    getUtime() { return this._utime; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-stime */
    getStime() { return this._stime; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-cutime */
    getCutime() { return this._cutime; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-cstime */
    getCstime() { return this._cstime; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-real */
    getReal() { return this._real; }
    /** @returns {string} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-label */
    getLabel() { return this._label; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-total */
    getTotal() { return this._utime + this._stime + this._cutime + this._cstime; }

    /**
     * Returns a new `BenchmarkTms` summing `this` and the duration of `fn()`.
     *
     * @param {Function} fn
     * @returns {BenchmarkTms}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-add
     */
    add(fn) {
        return this.plus(Benchmark.measure(this._label, fn));
    }

    /**
     * Mutates this `BenchmarkTms` in place by adding the duration of `fn()`.
     *
     * @param {Function} fn
     * @returns {BenchmarkTms}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-add-21
     */
    addBang(fn) {
        const m = Benchmark.measure(this._label, fn);
        this._utime += m._utime;
        this._stime += m._stime;
        this._cutime += m._cutime;
        this._cstime += m._cstime;
        this._real += m._real;
        return this;
    }

    /** @param {BenchmarkTms|number} other @returns {BenchmarkTms} */
    plus(other) {
        const o = BenchmarkTms._coerce(other);
        return new BenchmarkTms(
            this._utime + o._utime,
            this._stime + o._stime,
            this._cutime + o._cutime,
            this._cstime + o._cstime,
            this._real + o._real,
            this._label
        );
    }

    /** @param {BenchmarkTms|number} other @returns {BenchmarkTms} */
    minus(other) {
        const o = BenchmarkTms._coerce(other);
        return new BenchmarkTms(
            this._utime - o._utime,
            this._stime - o._stime,
            this._cutime - o._cutime,
            this._cstime - o._cstime,
            this._real - o._real,
            this._label
        );
    }

    /** @param {number} n @returns {BenchmarkTms} */
    multiply(n) {
        const factor = Number(n);
        return new BenchmarkTms(
            this._utime * factor,
            this._stime * factor,
            this._cutime * factor,
            this._cstime * factor,
            this._real * factor,
            this._label
        );
    }

    /** @param {number} n @returns {BenchmarkTms} */
    divide(n) {
        const divisor = Number(n);
        return new BenchmarkTms(
            this._utime / divisor,
            this._stime / divisor,
            this._cutime / divisor,
            this._cstime / divisor,
            this._real / divisor,
            this._label
        );
    }

    /**
     * Formats this timing record similarly to Ruby `Benchmark::Tms#format`.
     *
     * @param {string} [fmt]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-format
     */
    format(fmt) {
        const template = typeof fmt === 'string'
            ? fmt
            : '%10.6u %10.6y %10.6t %10.6r\n';
        return template
            .replace(/%(\d*)(?:\.(\d+))?([uytcrn])/g, (match, width, prec, code) => {
                const digits = prec !== undefined ? parseInt(prec, 10) : 6;
                let value;
                if (code === 'u') {
                    value = this._utime.toFixed(digits);
                } else if (code === 'y') {
                    value = this._stime.toFixed(digits);
                } else if (code === 't') {
                    value = this.getTotal().toFixed(digits);
                } else if (code === 'r') {
                    value = `(${this._real.toFixed(digits).padStart(width ? parseInt(width, 10) : 0)})`;
                    return value;
                } else if (code === 'n') {
                    value = this._label;
                } else {
                    return match;
                }
                const min_w = width ? parseInt(width, 10) : 0;
                return value.padStart(min_w);
            });
    }

    /** @returns {Array<string|number>} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-to_a */
    toA() {
        return [this._label, this._utime, this._stime, this._cutime, this._cstime, this._real];
    }

    /** @returns {Object<string, string|number>} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-to_h */
    toH() {
        return {
            label: this._label,
            utime: this._utime,
            stime: this._stime,
            cutime: this._cutime,
            cstime: this._cstime,
            real: this._real,
        };
    }

    /** @returns {string} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-to_s */
    toS() {
        return `  ${this._utime.toFixed(6)}   ${this._stime.toFixed(6)}   ${this.getTotal().toFixed(6)} (  ${this._real.toFixed(6)})\n`;
    }

    /** @private */
    static _coerce(other) {
        if (other instanceof BenchmarkTms) {
            return other;
        } else {
            const n = Number(other);
            return new BenchmarkTms(n, n, n, n, n);
        }
    }
}

/**
 * Benchmarking utilities mirroring Ruby 4.0 `Benchmark`.
 *
 * Works in both Node.js and browser environments using `performance.now()` (or `Date.now()` fallback).
 *
 * **Difference to Ruby:** CPU user/system times (`utime`, `stime`) use `process.cpuUsage()` in Node.js
 * and default to `0` in browsers where CPU usage counters are unavailable.
 */
class Benchmark {
    /**
     * Measures execution time of `fn()` and returns a `Benchmark.Tms` object.
     *
     * @example
     *
     * const t = RubyNice.Benchmark.measure('work', () => 1 + 1);
     * t.getReal(); // >= 0
     *
     * @param {string|Function} [label='']
     * @param {Function} [fn]
     * @returns {BenchmarkTms}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-measure
     */
    static measure(label = '', fn) {
        let actual_label = label;
        let callback = fn;
        if (typeof label === 'function') {
            callback = label;
            actual_label = '';
        }
        if (typeof callback !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(callback)})`);
        }
        const cpu_before = Benchmark._cpuUsage();
        const t0 = Benchmark._now();
        callback();
        const t1 = Benchmark._now();
        const cpu_after = Benchmark._cpuUsage(cpu_before);
        const utime = cpu_after ? cpu_after.user / 1e6 : 0;
        const stime = cpu_after ? cpu_after.system / 1e6 : 0;
        return new BenchmarkTms(utime, stime, 0, 0, Math.max(0, t1 - t0), actual_label);
    }

    /**
     * Returns the elapsed wall-clock time of `fn()` in seconds.
     *
     * @example
     *
     * const sec = RubyNice.Benchmark.realtime(() => 1 + 1);
     *
     * @param {Function} fn
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-realtime
     */
    static realtime(fn) {
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        const t0 = Benchmark._now();
        fn();
        return Math.max(0, Benchmark._now() - t0);
    }

    /**
     * Returns the elapsed wall-clock time of `fn()` in milliseconds.
     *
     * @example
     *
     * const millis = RubyNice.Benchmark.ms(() => 1 + 1);
     *
     * @param {Function} fn
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-ms
     */
    static ms(fn) {
        return Benchmark.realtime(fn) * 1000;
    }

    /**
     * Runs a formatted benchmark suite using a report object `{ report(label, fn) }`.
     *
     * @example
     *
     * const results = RubyNice.Benchmark.bm(10, (x) => {
     *     x.report('sum:', () => 1 + 2);
     * }, { silent: true });
     *
     * @param {number|Function} [label_width=0]
     * @param {Function|Object} [fn_or_opts]
     * @param {Object} [options={}]
     * @returns {BenchmarkTms[]}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-bm
     */
    static bm(label_width = 0, fn_or_opts, options = {}) {
        let width = label_width;
        let callback = fn_or_opts;
        let opts = options;
        if (typeof label_width === 'function') {
            opts = fn_or_opts && typeof fn_or_opts === 'object' ? fn_or_opts : {};
            callback = label_width;
            width = 0;
        }
        return Benchmark.benchmark('', width, null, callback, opts);
    }

    /**
     * Runs a rehearsal pass followed by the measured benchmark pass.
     *
     * @example
     *
     * const results = RubyNice.Benchmark.bmbm(10, (x) => {
     *     x.report('work:', () => 1 + 2);
     * }, { silent: true });
     *
     * @param {number|Function} [width=0]
     * @param {Function|Object} [fn_or_opts]
     * @param {Object} [options={}]
     * @returns {BenchmarkTms[]}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-bmbm
     */
    static bmbm(width = 0, fn_or_opts, options = {}) {
        let actual_width = width;
        let callback = fn_or_opts;
        let opts = options;
        if (typeof width === 'function') {
            opts = fn_or_opts && typeof fn_or_opts === 'object' ? fn_or_opts : {};
            callback = width;
            actual_width = 0;
        }
        if (typeof callback !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(callback)})`);
        }
        const jobs = [];
        callback({
            report(label, fn) {
                jobs.push([label, fn]);
            },
        });
        const silent = Boolean(opts && opts.silent);
        const writer = opts && typeof opts.write === 'function' ? opts.write : (msg) => {
            if (!silent && typeof console !== 'undefined' && typeof console.log === 'function') {
                console.log(msg.replace(/\n$/, ''));
            }
        };
        writer('Rehearsal ' + '-'.repeat(40) + '\n');
        for (let i = 0; i < jobs.length; ++i) {
            const [lbl, job_fn] = jobs[i];
            const t = Benchmark.measure(lbl, job_fn);
            writer(`${String(lbl).padEnd(actual_width)} ${t.toS()}`);
        }
        const results = [];
        writer('-'.repeat(50) + '\n');
        for (let i = 0; i < jobs.length; ++i) {
            const [lbl, job_fn] = jobs[i];
            const t = Benchmark.measure(lbl, job_fn);
            results.push(t);
            writer(`${String(lbl).padEnd(actual_width)} ${t.toS()}`);
        }
        return results;
    }

    /**
     * Runs a custom-formatted benchmark suite and returns the array of `Benchmark.Tms` results.
     *
     * @param {string} [caption='']
     * @param {number} [label_width=0]
     * @param {string|null} [format=null]
     * @param {Function} [fn]
     * @param {Object} [options={}]
     * @returns {BenchmarkTms[]}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-benchmark
     */
    static benchmark(caption = '', label_width = 0, format = null, fn, options = {}) {
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        const silent = Boolean(options && options.silent);
        const writer = options && typeof options.write === 'function' ? options.write : (msg) => {
            if (!silent && typeof console !== 'undefined' && typeof console.log === 'function') {
                console.log(msg.replace(/\n$/, ''));
            }
        };
        if (caption) {
            writer(caption);
        }
        const results = [];
        fn({
            report(label, job_fn) {
                let actual_label = label;
                let cb = job_fn;
                if (typeof label === 'function') {
                    cb = label;
                    actual_label = '';
                }
                const t = Benchmark.measure(actual_label, cb);
                results.push(t);
                const formatted = format ? t.format(format) : t.toS();
                writer(`${String(actual_label).padEnd(label_width)} ${formatted}`);
                return t;
            },
        });
        return results;
    }

    /** @private */
    static _now() {
        if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
            return performance.now() / 1000;
        } else {
            return Date.now() / 1000;
        }
    }

    /** @private */
    static _cpuUsage(prev) {
        if (typeof process !== 'undefined' && typeof process.cpuUsage === 'function') {
            return process.cpuUsage(prev);
        } else {
            return null;
        }
    }
}

Benchmark.Tms = BenchmarkTms;
RubyNice.Benchmark = Benchmark;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Benchmark;
}
//<!-- /MODULE -->//
