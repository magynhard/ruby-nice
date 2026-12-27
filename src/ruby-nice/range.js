//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
}
//<!-- /MODULE -->//

/**
 * Range represents an interval - a set of values with a beginning and an end.
 *
 * Pure JavaScript implementation of Ruby 4.0 `Range`, supporting numbers, strings
 * (with Ruby `succ` semantics), `Date` objects, and beginless/endless (`null`) bounds.
 * Works in both Node.js and browser environments.
 */
class RubyNiceRange {
    /**
     * Creates a new `RubyNice.Range` from `begin` to `end`.
     *
     * Pass `null` for `begin` to create a beginless range, or `null` for `end` to
     * create an endless range. Set `exclude_end` to `true` to exclude the end value (`...`).
     *
     * @example
     *
     * const r = new RubyNice.Range(1, 5);
     * r.toA(); // => [1, 2, 3, 4, 5]
     *
     * const exclusive = new RubyNice.Range(1, 5, true);
     * exclusive.toA(); // => [1, 2, 3, 4]
     *
     * @param {number|string|Date|null} begin
     * @param {number|string|Date|null} end
     * @param {boolean} [exclude_end=false]
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-c-new
     */
    constructor(begin, end, exclude_end = false) {
        if (arguments.length < 2 || arguments.length > 3) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2..3))`);
        }
        const norm_begin = typeof begin === 'undefined' ? null : begin;
        const norm_end = typeof end === 'undefined' ? null : end;
        const begin_kind = RubyNiceRange._getValueKind(norm_begin);
        const end_kind = RubyNiceRange._getValueKind(norm_end);
        if (begin_kind === 'invalid' || end_kind === 'invalid') {
            throw new Error('ArgumentError (bad value for range)');
        }
        if (begin_kind !== null && end_kind !== null && begin_kind !== end_kind) {
            throw new Error('ArgumentError (bad value for range)');
        }
        this._begin = norm_begin;
        this._end = norm_end;
        this._exclude_end = Boolean(exclude_end);
        this._kind = begin_kind !== null ? begin_kind : end_kind;
    }

    /**
     * Creates a new `RubyNice.Range` instance (Ruby-idiomatic factory alias for `new RubyNice.Range(...)`).
     *
     * @example
     *
     * RubyNice.Range.new(1, 4).toA(); // => [1, 2, 3, 4]
     * RubyNice.Range.new('a', 'd', true).toA(); // => ['a', 'b', 'c']
     *
     * @param {number|string|Date|null} begin
     * @param {number|string|Date|null} end
     * @param {boolean} [exclude_end=false]
     * @returns {RubyNiceRange}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-c-new
     */
    static new(begin, end, exclude_end = false) {
        const self = RubyNiceRange;
        if (arguments.length < 2 || arguments.length > 3) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2..3))`);
        }
        return new self(begin, end, exclude_end);
    }

    /**
     * Returns the object that defines the beginning of the range, or `null` for a beginless range.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).getBegin(); // => 1
     * RubyNice.Range.new(null, 5).getBegin(); // => null
     *
     * @returns {number|string|Date|null}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-begin
     */
    getBegin() {
        return this._begin;
    }

    /**
     * Returns the object that defines the end of the range, or `null` for an endless range.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).getEnd(); // => 5
     * RubyNice.Range.new(1, null).getEnd(); // => null
     *
     * @returns {number|string|Date|null}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-end
     */
    getEnd() {
        return this._end;
    }

    /**
     * Returns `true` if the range excludes its end value (`...`), `false` otherwise.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).isExcludeEnd(); // => false
     * RubyNice.Range.new(1, 5, true).isExcludeEnd(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-exclude_end-3F
     */
    isExcludeEnd() {
        return this._exclude_end;
    }

    /**
     * Returns an array containing all elements in the range.
     *
     * Throws `RangeError` for endless ranges and `TypeError` for beginless or non-discrete ranges.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).toA(); // => [1, 2, 3, 4, 5]
     * RubyNice.Range.new('a', 'c').toA(); // => ['a', 'b', 'c']
     *
     * @returns {Array<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-to_a
     */
    toA() {
        if (this._begin === null) {
            throw new Error("TypeError (can't iterate from NilClass)");
        }
        if (this._end === null) {
            throw new Error('RangeError (cannot convert endless range to an array)');
        }
        const result = [];
        this.each((item) => {
            result.push(item);
        });
        return result;
    }

    /**
     * Alias of {@link RubyNiceRange#toA}. Returns an array containing all elements in the range.
     *
     * @example
     *
     * RubyNice.Range.new(1, 3).getEntries(); // => [1, 2, 3]
     *
     * @returns {Array<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-entries
     */
    getEntries() {
        return this.toA();
    }

    /**
     * Returns the first element of the range, or an array of the first `n` elements when `n` is given.
     *
     * Throws `RangeError` for beginless ranges and `ArgumentError` if `n < 0`.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).getFirst(); // => 1
     * RubyNice.Range.new(1, 5).getFirst(2); // => [1, 2]
     *
     * @param {number} [n]
     * @returns {number|string|Date|Array<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-first
     */
    getFirst(n) {
        if (this._begin === null) {
            throw new Error('RangeError (cannot get the first element of beginless range)');
        }
        if (arguments.length === 0) {
            return this._begin;
        }
        const count = RubyNiceRange._parseCountArg(n);
        if (count === 0) {
            return [];
        }
        const result = [];
        this.each((item) => {
            result.push(item);
            if (result.length >= count) {
                return false;
            }
            return true;
        });
        return result;
    }

    /**
     * Returns the last element of the range, or an array of the last `n` elements when `n` is given.
     *
     * Throws `RangeError` for endless ranges and `ArgumentError` if `n < 0`.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).getLast(); // => 5
     * RubyNice.Range.new(1, 5, true).getLast(2); // => [3, 4]
     *
     * @param {number} [n]
     * @returns {number|string|Date|Array<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-last
     */
    getLast(n) {
        if (this._end === null) {
            throw new Error('RangeError (cannot get the last element of endless range)');
        }
        if (arguments.length === 0) {
            return this._end;
        }
        const count = RubyNiceRange._parseCountArg(n);
        if (count === 0) {
            return [];
        }
        if (this._kind === 'number') {
            if (!Number.isInteger(this._end) || (this._begin !== null && !Number.isInteger(this._begin))) {
                throw new Error("TypeError (can't iterate from Float)");
            }
            const effective_end = this._exclude_end ? this._end - 1 : this._end;
            if (this._begin !== null && this._begin > effective_end) {
                return [];
            }
            const available = this._begin === null ? count : Math.min(count, effective_end - this._begin + 1);
            const result = [];
            for (let v = effective_end - available + 1; v <= effective_end; v += 1) {
                result.push(v);
            }
            return result;
        }
        if (this._begin === null) {
            throw new Error("TypeError (can't iterate from NilClass)");
        }
        const all = this.toA();
        return all.slice(Math.max(0, all.length - count));
    }

    /**
     * Iterates over the elements of the range, passing each to `fn`.
     *
     * Breaks early if `fn` returns `false`. If `fn` is omitted, returns `toA()`.
     *
     * @example
     *
     * const items = [];
     * RubyNice.Range.new(1, 3).each((x) => { items.push(x); });
     * // items => [1, 2, 3]
     *
     * @param {Function} [fn]
     * @returns {RubyNiceRange|Array<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-each
     */
    each(fn) {
        if (arguments.length === 0 || typeof fn === 'undefined') {
            return this.toA();
        }
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        if (this._begin === null) {
            throw new Error("TypeError (can't iterate from NilClass)");
        }
        if (this._kind === 'number') {
            if (!Number.isInteger(this._begin)) {
                throw new Error("TypeError (can't iterate from Float)");
            }
            let cur = this._begin;
            while (this._end === null || (this._exclude_end ? cur < this._end : cur <= this._end)) {
                if (fn(cur) === false) {
                    break;
                }
                cur += 1;
            }
            return this;
        }
        if (this._kind === 'string') {
            RubyNiceRange._iterateStrings(this._begin, this._end, this._exclude_end, fn);
            return this;
        }
        if (this._kind === 'custom') {
            let cur = this._begin;
            while (this._end === null || (this._exclude_end ? RubyNiceRange._compare(cur, this._end) < 0 : RubyNiceRange._compare(cur, this._end) <= 0)) {
                if (fn(cur) === false) {
                    break;
                }
                const next = cur.succ();
                if (RubyNiceRange._compare(next, cur) <= 0) {
                    break;
                }
                cur = next;
            }
            return this;
        }
        let cur = new Date(this._begin.getTime());
        while (this._end === null || (this._exclude_end ? cur.getTime() < this._end.getTime() : cur.getTime() <= this._end.getTime())) {
            if (fn(cur) === false) {
                break;
            }
            cur = RubyNiceRange._shiftDateDays(cur, 1);
        }
        return this;
    }

    /**
     * Iterates over the range, passing every `n`-th element to `fn`.
     *
     * Supports positive steps, negative steps on numeric/Date ranges, and float steps on numeric ranges.
     * Breaks early if `fn` returns `false`. When `fn` is omitted, returns an array of stepped elements.
     *
     * @example
     *
     * RubyNice.Range.new(1, 10).step(3); // => [1, 4, 7, 10]
     * RubyNice.Range.new(1.0, 2.0).step(0.5); // => [1, 1.5, 2]
     *
     * @param {number|Function} [n=1]
     * @param {Function} [fn]
     * @returns {RubyNiceRange|Array<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-step
     */
    step(n = 1, fn) {
        let step_val = 1;
        let callback = null;
        if (arguments.length === 0) {
            step_val = 1;
        } else if (arguments.length === 1) {
            if (typeof n === 'function') {
                callback = n;
            } else {
                step_val = n;
            }
        } else {
            step_val = n;
            callback = fn;
        }
        if (typeof step_val !== 'number' || Number.isNaN(step_val)) {
            throw new Error(`TypeError (${Typifier.getType(step_val)} can't be coerced into Numeric)`);
        }
        if (step_val === 0) {
            throw new Error("ArgumentError (step can't be 0)");
        }
        if (callback !== null && typeof callback !== 'undefined' && typeof callback !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof callback})`);
        }
        if (this._begin === null) {
            throw new Error("TypeError (can't iterate from NilClass)");
        }
        if ((callback === null || typeof callback === 'undefined') && (this._end === null && step_val > 0)) {
            throw new Error('RangeError (cannot convert endless range to an array)');
        }

        const collect = callback === null || typeof callback === 'undefined';
        const results = [];
        const emit = (val) => {
            if (collect) {
                results.push(val);
                return true;
            }
            return callback(val) !== false;
        };

        if (this._kind === 'number') {
            const start = this._begin;
            let idx = 0;
            while (true) {
                const cur = start + idx * step_val;
                if (this._end !== null) {
                    const past_end = step_val > 0
                        ? (this._exclude_end ? cur >= this._end : cur > this._end)
                        : (this._exclude_end ? cur <= this._end : cur < this._end);
                    if (past_end) {
                        break;
                    }
                }
                if (!emit(cur)) {
                    break;
                }
                idx += 1;
            }
            return collect ? results : this;
        }

        if (this._kind === 'string') {
            if (!Number.isInteger(step_val)) {
                throw new Error(`TypeError (no implicit conversion of Float into Integer)`);
            }
            if (step_val < 0) {
                if (this._end === null || !this._isEmpty()) {
                    emit(this._begin);
                }
                return collect ? results : this;
            }
            let count = 0;
            RubyNiceRange._iterateStrings(this._begin, this._end, this._exclude_end, (s) => {
                if (count % step_val === 0) {
                    if (!emit(s)) {
                        return false;
                    }
                }
                count += 1;
                return true;
            });
            return collect ? results : this;
        }

        if (!Number.isInteger(step_val)) {
            throw new Error('TypeError (no implicit conversion of Float into Integer)');
        }
        const start = this._begin;
        let idx = 0;
        while (true) {
            const cur = idx === 0 ? new Date(start.getTime()) : RubyNiceRange._shiftDateDays(start, idx * step_val);
            if (this._end !== null) {
                const t = cur.getTime();
                const end_t = this._end.getTime();
                if (step_val > 0) {
                    if (this._exclude_end ? t >= end_t : t > end_t) {
                        break;
                    }
                } else if (this._exclude_end ? t <= end_t : t < end_t) {
                    break;
                }
            }
            if (!emit(cur)) {
                break;
            }
            idx += 1;
        }
        return collect ? results : this;
    }

    /**
     * Iterates over the elements of the range in reverse order, passing each to `fn`.
     *
     * Breaks early if `fn` returns `false`. When `fn` is omitted, returns the reversed array.
     *
     * @example
     *
     * RubyNice.Range.new(1, 4).reverseEach(); // => [4, 3, 2, 1]
     * RubyNice.Range.new(1, 4, true).reverseEach(); // => [3, 2, 1]
     *
     * @param {Function} [fn]
     * @returns {RubyNiceRange|Array<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-reverse_each
     */
    reverseEach(fn) {
        const has_fn = arguments.length > 0 && typeof fn !== 'undefined';
        if (has_fn && typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        if (this._end === null || this._begin === null) {
            throw new Error("TypeError (can't iterate from NilClass)");
        }
        if (this._kind === 'number') {
            if (!Number.isInteger(this._begin) || !Number.isInteger(this._end)) {
                throw new Error("TypeError (can't iterate from Float)");
            }
            const effective_end = this._exclude_end ? this._end - 1 : this._end;
            const results = [];
            for (let cur = effective_end; cur >= this._begin; cur -= 1) {
                if (has_fn) {
                    if (fn(cur) === false) {
                        break;
                    }
                } else {
                    results.push(cur);
                }
            }
            return has_fn ? this : results;
        }
        const items = this.toA().reverse();
        if (!has_fn) {
            return items;
        }
        for (let i = 0; i < items.length; i += 1) {
            if (fn(items[i]) === false) {
                break;
            }
        }
        return this;
    }

    /**
     * Returns `true` if `val` is an element of the range, `false` otherwise.
     *
     * For numeric and Date ranges, checks continuous bounds; for bounded string ranges,
     * checks exact `succ` sequence membership (matching Ruby `Range#include?`).
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).isInclude(3); // => true
     * RubyNice.Range.new('a', 'e').isInclude('cc'); // => false
     *
     * @param {*} val
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-include-3F
     */
    isInclude(val) {
        if (this._kind !== 'string') {
            return this._coverSingleValue(val);
        }
        if (typeof val !== 'string') {
            return false;
        }
        if (this._begin === null || this._end === null) {
            return this._coverSingleValue(val);
        }
        if (this._begin.length === 1 && this._end.length === 1) {
            return val.length === 1 && this._coverSingleValue(val);
        }
        const digits_only = /^[0-9]+$/.test(this._begin) && /^[0-9]+$/.test(this._end);
        if (!digits_only && val.length > this._end.length) {
            return false;
        }
        let found = false;
        RubyNiceRange._iterateStrings(this._begin, this._end, this._exclude_end, (s) => {
            if (s === val) {
                found = true;
                return false;
            }
            return true;
        });
        return found;
    }

    /**
     * Alias of {@link RubyNiceRange#isInclude}.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).isMember(3); // => true
     *
     * @param {*} val
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-member-3F
     */
    isMember(val) {
        return this.isInclude(val);
    }

    /**
     * Returns `true` if `val` (a single value or another `RubyNice.Range`) lies within the bounds of this range.
     *
     * @example
     *
     * RubyNice.Range.new('a', 'e').isCover('cc'); // => true
     * RubyNice.Range.new(1, 5).isCover(RubyNice.Range.new(2, 4)); // => true
     *
     * @param {number|string|Date|RubyNiceRange} val
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-cover-3F
     */
    isCover(val) {
        if (val instanceof RubyNiceRange) {
            if (this._isEmpty() || val._isEmpty()) {
                return false;
            }
            if (this._kind !== null && val._kind !== null && this._kind !== val._kind) {
                return false;
            }
            if (this._begin !== null) {
                if (val._begin === null || RubyNiceRange._compare(val._begin, this._begin) < 0) {
                    return false;
                }
            }
            if (this._end !== null) {
                if (val._end === null) {
                    return false;
                }
                const cmp = RubyNiceRange._compare(val._end, this._end);
                if (cmp > 0) {
                    return false;
                }
                if (cmp === 0 && this._exclude_end && !val._exclude_end) {
                    return false;
                }
            }
            return true;
        }
        return this._coverSingleValue(val);
    }

    /**
     * Returns `true` if `other` is a `RubyNice.Range` that overlaps with this range, `false` otherwise.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).isOverlap(RubyNice.Range.new(5, 10)); // => true
     * RubyNice.Range.new(1, 5, true).isOverlap(RubyNice.Range.new(5, 10)); // => false
     *
     * @param {RubyNiceRange} other
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-overlap-3F
     */
    isOverlap(other) {
        if (!(other instanceof RubyNiceRange)) {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(other)} (expected Range))`);
        }
        if (this._isEmpty() || other._isEmpty()) {
            return false;
        }
        if (this._kind !== null && other._kind !== null && this._kind !== other._kind) {
            return false;
        }
        if (this._begin !== null && other._end !== null) {
            const cmp1 = RubyNiceRange._compare(this._begin, other._end);
            if (cmp1 > 0 || (cmp1 === 0 && other._exclude_end)) {
                return false;
            }
        }
        if (other._begin !== null && this._end !== null) {
            const cmp2 = RubyNiceRange._compare(other._begin, this._end);
            if (cmp2 > 0 || (cmp2 === 0 && this._exclude_end)) {
                return false;
            }
        }
        return true;
    }

    /**
     * Returns the minimum value(s) in the range.
     *
     * Accepts an optional count `n` and/or a comparator function `(a, b) => number`.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).getMin(); // => 1
     * RubyNice.Range.new(1, 5).getMin(2); // => [1, 2]
     *
     * @param {number|Function} [n_or_fn]
     * @param {Function} [fn]
     * @returns {number|string|Date|Array<number|string|Date>|null}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-min
     */
    getMin(n_or_fn, fn) {
        let count = null;
        let comparator = null;
        if (arguments.length === 1) {
            if (typeof n_or_fn === 'function') {
                comparator = n_or_fn;
            } else if (typeof n_or_fn !== 'undefined') {
                count = RubyNiceRange._parseCountArg(n_or_fn);
            }
        } else if (arguments.length >= 2) {
            if (typeof n_or_fn !== 'undefined' && n_or_fn !== null) {
                count = RubyNiceRange._parseCountArg(n_or_fn);
            }
            if (typeof fn !== 'undefined') {
                if (typeof fn !== 'function') {
                    throw new Error(`TypeError (expected a function, got ${typeof fn})`);
                }
                comparator = fn;
            }
        }

        if (this._begin === null) {
            throw new Error('RangeError (cannot get the minimum of beginless range)');
        }
        if (this._isEmpty()) {
            return count === null ? null : [];
        }
        if (comparator === null && count === null) {
            return this._begin;
        }
        if (comparator === null && count !== null) {
            return this.getFirst(count);
        }
        const items = this.toA();
        items.sort(comparator);
        return count === null ? items[0] : items.slice(0, count);
    }

    /**
     * Returns the maximum value(s) in the range.
     *
     * Accepts an optional count `n` and/or a comparator function `(a, b) => number`.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).getMax(); // => 5
     * RubyNice.Range.new(1, 5, true).getMax(); // => 4
     * RubyNice.Range.new(1, 5).getMax(2); // => [5, 4]
     *
     * @param {number|Function} [n_or_fn]
     * @param {Function} [fn]
     * @returns {number|string|Date|Array<number|string|Date>|null}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-max
     */
    getMax(n_or_fn, fn) {
        let count = null;
        let comparator = null;
        if (arguments.length === 1) {
            if (typeof n_or_fn === 'function') {
                comparator = n_or_fn;
            } else if (typeof n_or_fn !== 'undefined') {
                count = RubyNiceRange._parseCountArg(n_or_fn);
            }
        } else if (arguments.length >= 2) {
            if (typeof n_or_fn !== 'undefined' && n_or_fn !== null) {
                count = RubyNiceRange._parseCountArg(n_or_fn);
            }
            if (typeof fn !== 'undefined') {
                if (typeof fn !== 'function') {
                    throw new Error(`TypeError (expected a function, got ${typeof fn})`);
                }
                comparator = fn;
            }
        }

        if (this._end === null) {
            throw new Error('RangeError (cannot get the maximum of endless range)');
        }
        if (this._isEmpty()) {
            return count === null ? null : [];
        }
        if (comparator === null) {
            if (count === 0) {
                return [];
            }
            if (!this._exclude_end && count === null) {
                return this._end;
            }
            if (this._kind === 'number') {
                if (this._exclude_end && !Number.isInteger(this._end)) {
                    throw new Error('TypeError (cannot exclude non Integer end value)');
                }
                const effective_end = this._exclude_end ? this._end - 1 : this._end;
                if (count === null) {
                    return effective_end;
                }
                if (this._begin !== null && !Number.isInteger(this._begin)) {
                    throw new Error("TypeError (can't iterate from Float)");
                }
                const available = this._begin === null ? count : Math.min(count, effective_end - this._begin + 1);
                const result = [];
                for (let i = 0; i < available; i += 1) {
                    result.push(effective_end - i);
                }
                return result;
            }
            const items = this.toA();
            return count === null ? items[items.length - 1] : items.slice(-count).reverse();
        }
        const items = this.toA();
        items.sort((a, b) => -comparator(a, b));
        return count === null ? items[0] : items.slice(0, count);
    }

    /**
     * Returns a two-element array `[min, max]` for the range.
     *
     * Accepts an optional comparator function `(a, b) => number`.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).minmax(); // => [1, 5]
     * RubyNice.Range.new(5, 1).minmax(); // => [null, null]
     *
     * @param {Function} [fn]
     * @returns {Array<number|string|Date|null>}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-minmax
     */
    minmax(fn) {
        if (typeof fn !== 'undefined' && fn !== null) {
            if (typeof fn !== 'function') {
                throw new Error(`TypeError (expected a function, got ${typeof fn})`);
            }
            return [this.getMin(fn), this.getMax(fn)];
        }
        return [this.getMin(), this.getMax()];
    }

    /**
     * Returns the number of elements in the range for numeric ranges, or `null` for non-numeric ranges.
     *
     * Throws `TypeError` if the beginning of the range is `null` or a non-integer float (matching Ruby 4.0).
     * Returns `Infinity` for endless integer ranges.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).getSize(); // => 5
     * RubyNice.Range.new(1, 5, true).getSize(); // => 4
     * RubyNice.Range.new(1, null).getSize(); // => Infinity
     * RubyNice.Range.new('a', 'z').getSize(); // => null
     *
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-size
     */
    getSize() {
        if (this._begin === null) {
            throw new Error("TypeError (can't iterate from NilClass)");
        }
        if (this._kind === 'number') {
            if (!Number.isInteger(this._begin)) {
                throw new Error("TypeError (can't iterate from Float)");
            }
            if (this._end === null) {
                return Infinity;
            }
            if (this._end === Infinity) {
                return Infinity;
            }
            if (this._end === -Infinity) {
                return 0;
            }
            if (this._isEmpty()) {
                return 0;
            }
            const diff = this._end - this._begin;
            if (this._exclude_end) {
                return Math.ceil(diff);
            }
            return Math.floor(diff) + 1;
        }
        return null;
    }

    /**
     * Returns the count of elements in the range.
     *
     * With no arguments, returns total element count. With a value argument, counts occurrences
     * equal to `item_or_fn`. With a function argument, counts elements for which `fn(el)` is truthy.
     *
     * @example
     *
     * RubyNice.Range.new('a', 'c').count(); // => 3
     * RubyNice.Range.new(1, 5).count(3); // => 1
     * RubyNice.Range.new(1, 5).count((x) => x % 2 === 0); // => 2
     *
     * @param {*|Function} [item_or_fn]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-count
     */
    count(item_or_fn) {
        if (arguments.length === 0) {
            if (this._kind === 'number') {
                return this.getSize();
            }
            if (this._begin === null) {
                throw new Error("TypeError (can't iterate from NilClass)");
            }
            if (this._end === null) {
                return Infinity;
            }
            let total = 0;
            this.each(() => {
                total += 1;
            });
            return total;
        }
        if (typeof item_or_fn === 'function') {
            let matched = 0;
            this.each((item) => {
                if (item_or_fn(item)) {
                    matched += 1;
                }
            });
            return matched;
        }
        if (this._kind === 'number' && !Number.isInteger(this._begin)) {
            throw new Error("TypeError (can't iterate from Float)");
        }
        if (this._begin === null) {
            throw new Error("TypeError (can't iterate from NilClass)");
        }
        if (this._kind === 'number') {
            if (typeof item_or_fn !== 'number') {
                return 0;
            }
            return (Number.isInteger(item_or_fn) && this._coverSingleValue(item_or_fn)) ? 1 : 0;
        }
        let matched = 0;
        this.each((item) => {
            if (RubyNiceRange._valuesEqual(item, item_or_fn)) {
                matched += 1;
            }
        });
        return matched;
    }

    /**
     * Performs a binary search on a numeric range using `fn`.
     *
     * Supports both find-minimum mode (callback returns `boolean`) and find-any mode
     * (callback returns a number `< 0`, `0`, or `> 0`, e.g., `(x) => target - x`).
     *
     * @example
     *
     * RubyNice.Range.new(1, 10).bsearch((x) => x >= 7); // => 7
     * RubyNice.Range.new(1, 10).bsearch((x) => 7 - x); // => 7
     * RubyNice.Range.new(1.0, 5.0).bsearch((x) => x >= 2.5); // => 2.5
     *
     * @param {Function} fn
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-bsearch
     */
    bsearch(fn) {
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        if (this._kind !== 'number') {
            throw new Error(`TypeError (can't do binary search for ${this._kind || 'NilClass'})`);
        }
        if (this._isEmpty()) {
            return null;
        }

        const evalPredicate = (val) => {
            const res = fn(val);
            if (typeof res === 'boolean') {
                return { mode: 'min', match: res };
            }
            if (typeof res === 'number' && !Number.isNaN(res)) {
                return { mode: 'any', cmp: res };
            }
            if (res === null || typeof res === 'undefined') {
                return { mode: 'min', match: false };
            }
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(res)} (must be numeric, true, false or nil))`);
        };

        const int_mode = (this._begin === null || Number.isInteger(this._begin))
            && (this._end === null || Number.isInteger(this._end));

        if (int_mode) {
            let low = this._begin;
            let high = this._end === null ? null : (this._exclude_end ? this._end - 1 : this._end);
            if (low === null) {
                let step = 1;
                low = high;
                while (true) {
                    const probe = evalPredicate(low);
                    if (probe.mode === 'any') {
                        if (probe.cmp === 0) {
                            return low;
                        }
                        if (probe.cmp > 0) {
                            break;
                        }
                    } else if (!probe.match) {
                        break;
                    }
                    high = low;
                    low -= step;
                    step *= 2;
                    if (!Number.isSafeInteger(low)) {
                        break;
                    }
                }
            } else if (high === null) {
                let step = 1;
                high = low;
                while (true) {
                    const probe = evalPredicate(high);
                    if (probe.mode === 'any') {
                        if (probe.cmp === 0) {
                            return high;
                        }
                        if (probe.cmp < 0) {
                            break;
                        }
                    } else if (probe.match) {
                        break;
                    }
                    low = high + 1;
                    high += step;
                    step *= 2;
                    if (!Number.isSafeInteger(high)) {
                        break;
                    }
                }
            }
            let satisfied = null;
            while (low <= high) {
                const mid = low + Math.floor((high - low) / 2);
                const res = evalPredicate(mid);
                if (res.mode === 'any') {
                    if (res.cmp === 0) {
                        return mid;
                    }
                    if (res.cmp < 0) {
                        high = mid - 1;
                    } else {
                        low = mid + 1;
                    }
                } else {
                    if (res.match) {
                        satisfied = mid;
                        high = mid - 1;
                    } else {
                        low = mid + 1;
                    }
                }
            }
            return satisfied;
        }

        if (this._begin === null || this._end === null) {
            throw new Error("TypeError (can't do binary search on unbounded Float range)");
        }
        let low = this._begin;
        let high = this._end;
        let satisfied = null;
        for (let iter = 0; iter < 80; iter += 1) {
            const mid = low + (high - low) / 2;
            if (mid === low || mid === high) {
                break;
            }
            const res = evalPredicate(mid);
            if (res.mode === 'any') {
                if (res.cmp === 0) {
                    return mid;
                }
                if (res.cmp < 0) {
                    high = mid;
                } else {
                    low = mid;
                }
            } else if (res.match) {
                satisfied = mid;
                high = mid;
            } else {
                low = mid;
            }
        }
        for (const boundary of [low, high]) {
            if (this._exclude_end && boundary === this._end) {
                continue;
            }
            const res = evalPredicate(boundary);
            if (res.mode === 'any' && res.cmp === 0) {
                return boundary;
            }
            if (res.mode === 'min' && res.match) {
                if (satisfied === null || boundary < satisfied) {
                    satisfied = boundary;
                }
            }
        }
        return satisfied;
    }

    /**
     * Maps each element of the range through `fn` and returns a new array.
     *
     * @example
     *
     * RubyNice.Range.new(1, 4).map((x) => x * 2); // => [2, 4, 6, 8]
     *
     * @param {Function} fn
     * @returns {Array<*>}
     * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-map
     */
    map(fn) {
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        const result = [];
        this.each((item) => {
            result.push(fn(item));
        });
        return result;
    }

    /**
     * Returns an array of all elements in the range for which `fn` returns a truthy value.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).select((x) => x % 2 === 0); // => [2, 4]
     *
     * @param {Function} fn
     * @returns {Array<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-select
     */
    select(fn) {
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        const result = [];
        this.each((item) => {
            if (fn(item)) {
                result.push(item);
            }
        });
        return result;
    }

    /**
     * Alias of {@link RubyNiceRange#select}.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).filter((x) => x > 3); // => [4, 5]
     *
     * @param {Function} fn
     * @returns {Array<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-filter
     */
    filter(fn) {
        return this.select(fn);
    }

    /**
     * Returns an array of all elements in the range for which `fn` returns a falsy value.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).reject((x) => x % 2 === 0); // => [1, 3, 5]
     *
     * @param {Function} fn
     * @returns {Array<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-reject
     */
    reject(fn) {
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        const result = [];
        this.each((item) => {
            if (!fn(item)) {
                result.push(item);
            }
        });
        return result;
    }

    /**
     * Returns the string representation of the range (`"begin..end"` or `"begin...end"`).
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).toS(); // => '1..5'
     * RubyNice.Range.new(1, 5, true).toS(); // => '1...5'
     * RubyNice.Range.new(1, null).toS(); // => '1..'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-to_s
     */
    toS() {
        const sep = this._exclude_end ? '...' : '..';
        const fmt = (val) => {
            if (val === null) {
                return '';
            }
            if (val instanceof Date) {
                return typeof val.toS === 'function' ? val.toS() : val.toISOString();
            }
            return String(val);
        };
        return `${fmt(this._begin)}${sep}${fmt(this._end)}`;
    }

    /**
     * Converts the range into a `Set` containing all its elements.
     *
     * @example
     *
     * RubyNice.Range.new(1, 3).toSet(); // => Set { 1, 2, 3 }
     *
     * @returns {Set<number|string|Date>}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-to_set
     */
    toSet() {
        return new Set(this.toA());
    }

    /**
     * Returns `true` if `other` is a `RubyNice.Range` with equal `begin`, `end`, and `excludeEnd`.
     *
     * @example
     *
     * RubyNice.Range.new(1, 5).isEqual(RubyNice.Range.new(1, 5)); // => true
     * RubyNice.Range.new(1, 5).isEqual(RubyNice.Range.new(1, 5, true)); // => false
     *
     * @param {*} other
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Range.html#method-i-3D-3D
     */
    isEqual(other) {
        if (!(other instanceof RubyNiceRange)) {
            return false;
        }
        return this._exclude_end === other._exclude_end
            && RubyNiceRange._valuesEqual(this._begin, other._begin)
            && RubyNiceRange._valuesEqual(this._end, other._end);
    }

    /**
     * Checks whether a single scalar value lies within `[begin, end]` / `[begin, end)`.
     * @private
     */
    _coverSingleValue(val) {
        const val_kind = RubyNiceRange._getValueKind(val);
        if (val_kind === 'invalid' || val_kind === null) {
            return false;
        }
        if (this._kind !== null && val_kind !== this._kind) {
            return false;
        }
        if (this._begin !== null && RubyNiceRange._compare(val, this._begin) < 0) {
            return false;
        }
        if (this._end !== null) {
            const cmp = RubyNiceRange._compare(val, this._end);
            if (cmp > 0 || (cmp === 0 && this._exclude_end)) {
                return false;
            }
        }
        return true;
    }

    /**
     * Returns `true` if the range is provably empty (begin > end, or begin == end with exclude_end).
     * @private
     */
    _isEmpty() {
        if (this._begin === null || this._end === null) {
            return false;
        }
        const cmp = RubyNiceRange._compare(this._begin, this._end);
        return cmp > 0 || (cmp === 0 && this._exclude_end);
    }

    /**
     * @private
     */
    static _getValueKind(val) {
        if (val === null) {
            return null;
        }
        if (typeof val === 'number') {
            return Number.isNaN(val) ? 'invalid' : 'number';
        }
        if (typeof val === 'string') {
            return 'string';
        }
        if (val instanceof Date) {
            return Number.isNaN(val.getTime()) ? 'invalid' : 'date';
        }
        if (typeof val === 'object' && typeof val._compareTo === 'function' && typeof val.succ === 'function') {
            return 'custom';
        }
        return 'invalid';
    }

    /**
     * @private
     */
    static _compare(a, b) {
        if (typeof a === 'number' && typeof b === 'number') {
            return a < b ? -1 : (a > b ? 1 : 0);
        }
        if (typeof a === 'string' && typeof b === 'string') {
            return a < b ? -1 : (a > b ? 1 : 0);
        }
        if (a instanceof Date && b instanceof Date) {
            const ta = a.getTime();
            const tb = b.getTime();
            return ta < tb ? -1 : (ta > tb ? 1 : 0);
        }
        if (a !== null && typeof a === 'object' && typeof a._compareTo === 'function') {
            return a._compareTo(b);
        }
        throw new Error('ArgumentError (comparison failed)');
    }

    /**
     * @private
     */
    static _valuesEqual(a, b) {
        if (a === b) {
            return true;
        }
        if (a instanceof Date && b instanceof Date) {
            return a.getTime() === b.getTime();
        }
        if (a !== null && b !== null && typeof a === 'object' && typeof b === 'object' && typeof a._compareTo === 'function' && typeof b._compareTo === 'function') {
            return a._compareTo(b) === 0;
        }
        return false;
    }

    /**
     * @private
     */
    static _parseCountArg(n) {
        if (typeof n !== 'number' || Number.isNaN(n) || !Number.isFinite(n)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(n)} into Integer)`);
        }
        const int_n = Math.trunc(n);
        if (int_n < 0) {
            throw new Error('ArgumentError (negative array size (or size too big))');
        }
        return int_n;
    }

    /**
     * @private
     */
    static _shiftDateDays(date, days) {
        if (typeof date.nextDay === 'function') {
            return date.nextDay(days);
        }
        const copy = new Date(date.getTime());
        copy.setUTCDate(copy.getUTCDate() + days);
        return copy;
    }

    /**
     * @private
     */
    static _alnumCategory(ch) {
        const code = ch.charCodeAt(0);
        if (code >= 48 && code <= 57) {
            return 'digit';
        }
        if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
            return 'alpha';
        }
        return null;
    }

    /**
     * @private
     */
    static _succString(str) {
        if (str.length === 0) {
            return '';
        }
        const chars = [...str];
        let carry_pos = -1;
        let carry_char = '';
        let carry_cat = null;
        let saw_non_alnum = false;
        for (let i = chars.length - 1; i >= 0; i -= 1) {
            const ch = chars[i];
            const cat = RubyNiceRange._alnumCategory(ch);
            if (cat === null) {
                if (carry_pos !== -1) {
                    saw_non_alnum = true;
                }
                continue;
            }
            if (saw_non_alnum && cat !== carry_cat) {
                break;
            }
            saw_non_alnum = false;
            const code = ch.charCodeAt(0);
            if (ch === '9') {
                chars[i] = '0';
                carry_pos = i;
                carry_char = '1';
                carry_cat = 'digit';
            } else if (ch === 'z') {
                chars[i] = 'a';
                carry_pos = i;
                carry_char = 'a';
                carry_cat = 'alpha';
            } else if (ch === 'Z') {
                chars[i] = 'A';
                carry_pos = i;
                carry_char = 'A';
                carry_cat = 'alpha';
            } else {
                chars[i] = String.fromCharCode(code + 1);
                return chars.join('');
            }
        }
        if (carry_pos !== -1) {
            chars.splice(carry_pos, 0, carry_char);
            return chars.join('');
        }
        const last_cp = chars[chars.length - 1].codePointAt(0);
        const next_cp = last_cp >= 0x10FFFF ? 0 : last_cp + 1;
        chars[chars.length - 1] = String.fromCodePoint(next_cp);
        return chars.join('');
    }

    /**
     * @private
     */
    static _iterateStrings(beg, end, exclusive, fn) {
        if (end !== null && (beg.length === 0 || end.length === 0)) {
            if (beg.length === 0 && end.length > 0 && !exclusive) {
                fn('');
            }
            return;
        }
        if (end !== null && beg.length === 1 && end.length === 1 && beg.charCodeAt(0) < 128 && end.charCodeAt(0) < 128) {
            const start_code = beg.charCodeAt(0);
            const end_code = end.charCodeAt(0);
            for (let code = start_code; exclusive ? code < end_code : code <= end_code; code += 1) {
                if (fn(String.fromCharCode(code)) === false) {
                    break;
                }
            }
            return;
        }
        const digits_only = end !== null && /^[0-9]+$/.test(beg) && /^[0-9]+$/.test(end);
        const cmpNumeric = (a, b) => {
            if (a.length !== b.length) {
                return a.length - b.length;
            }
            return a < b ? -1 : (a > b ? 1 : 0);
        };
        if (end !== null) {
            if (digits_only) {
                const cmp = cmpNumeric(beg, end);
                if (cmp > 0 || (exclusive && cmp === 0)) {
                    return;
                }
            } else if (beg > end || (exclusive && beg === end)) {
                return;
            }
        }
        let current = beg;
        while (true) {
            if (fn(current) === false) {
                break;
            }
            if (end !== null && current === end) {
                break;
            }
            const next_str = RubyNiceRange._succString(current);
            if (next_str === current) {
                break;
            }
            if (end !== null) {
                if (digits_only) {
                    const cmp = cmpNumeric(next_str, end);
                    if (cmp > 0 || (exclusive && cmp === 0)) {
                        break;
                    }
                } else {
                    if (next_str.length > end.length) {
                        break;
                    }
                    if (exclusive && next_str === end) {
                        break;
                    }
                }
            }
            current = next_str;
        }
    }
}

if (typeof RubyNice !== 'undefined') {
    RubyNice.Range = RubyNiceRange;
}

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RubyNiceRange;
}
//<!-- /MODULE -->//
