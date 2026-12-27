//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
    require('./object'); // here we extend array by default object features (each, getSample, ...)
}
//<!-- /MODULE -->//

//<!-- DOC -->//
/**
 * out of scope function only for jsdoc documentation generation purpose
 */
(function () {
    /**
     * RubyNice version to add methods directly to the class by monkey patching
     */
    class Array {

        /**
         * Iterates over all elements of the array
         *
         * Breaks if returning false
         *
         * **Ruby alias:** `rb_each_with_index()`
         *
         * @example
         *      ['one','two','three'].eachWithIndex((elem, index) => {
         *          if(condition) return false;
         *          console.log(elem);
         *      })
         *
         * @param {eachArrayLoopCallback} loop_function
         * @returns {Array<any>} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_with_index
         */
        eachWithIndex(loop_function) {
        }

        /**
         * Returns a new array that is a one dimensional flattening of itself.
         *
         * Different to Javascript flat(), which only flattens one dimension.
         *
         * **Ruby alias:** `rb_flatten()`
         *
         * @example
         *
         * [[1, 2], [3, [4, 5]]].flatten() // => [1, 2, 3, 4, 5]
         *
         * @returns {Array}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-flatten
         */
        flatten() {
        }

        /**
         * Returns the first element of the array
         *
         * **Ruby alias:** `rb_first()`
         *
         * @example
         *      ['one','two','three'].getFirst() // => 'one'
         *
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-first
         */
        getFirst() {
        }

        /**
         * Returns the last element of the array
         *
         * **Ruby alias:** `rb_last()`
         *
         * @example
         *      ['one','two','three'].getLast() // => 'three'
         *
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-last
         */
        getLast() {
        }

        /**
         * Returns the max element of the array. All values must be of type number.
         *
         * **Ruby alias:** `rb_max()`
         *
         * @example
         *      [3,7,2].getMax() // => 7
         *
         * @returns {number|null} returns null if array is empty
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-max
         */
        getMax() {
        }

        /**
         * Returns the min element of the array. All values must be of type number.
         *
         * **Ruby alias:** `rb_min()`
         *
         * @example
         *      [3,7,2,9].getMin() // => 2
         *
         * @returns {number|null} returns null if array is empty
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-min
         */
        getMin() {
        }

        /**
         * Returns a random element of the array
         *
         * **Ruby alias:** `rb_sample()`
         *
         * @example
         *      ['one','two','three'].getSample() // => 'two'
         *
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-sample
         */
        getSample() {
        }

        /**
         * Returns a new array with all null and undefined elements removed.
         *
         * **Difference to Ruby:** Removes both `null` and `undefined` (JavaScript has both nullish values).
         *
         * **Ruby alias:** `rb_compact()`
         *
         * @example
         *      ['a', null, 'b', undefined, 'c'].compact() // => ['a', 'b', 'c']
         *
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-compact
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-compact
         */
        compact() {
        }

        /**
         * Removes all null and undefined elements from the array in place.
         * Returns the array itself if any changes were made, or null otherwise.
         *
         * **Difference to Ruby:** Removes both `null` and `undefined` (JavaScript has both nullish values).
         *
         * **Ruby alias:** `rb_compact__b()`
         *
         * @example
         *      ['a', null, 'b'].compactBang() // => ['a', 'b']
         *      ['a', 'b'].compactBang() // => null
         *
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-compact-21
         */
        compactBang() {
        }

        /**
         * Returns a new array by removing duplicate values.
         * If a key_function is given, uses its return values for comparison.
         *
         * **Difference to Ruby:** Without a callback, uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?` for object or array elements.
         *
         * **Ruby alias:** `rb_uniq()`
         *
         * @example
         *      [1, 2, 1, 3, 2].uniq() // => [1, 2, 3]
         *      ['a', 'aa', 'b'].uniq((s) => s.length) // => ['a', 'aa']
         *
         * @param {function(any): any} [key_function]
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-uniq
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-uniq
         */
        uniq(key_function) {
        }

        /**
         * Removes duplicate elements from the array in place.
         * Returns the array itself if any changes were made, or null otherwise.
         *
         * **Difference to Ruby:** Without a callback, uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?` for object or array elements.
         *
         * **Ruby alias:** `rb_uniq__b()`
         *
         * @example
         *      [1, 2, 1].uniqBang() // => [1, 2]
         *      [1, 2].uniqBang() // => null
         *
         * @param {function(any): any} [key_function]
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-uniq-21
         */
        uniqBang(key_function) {
        }

        /**
         * Returns the sum of elements.
         * Accepts an optional initial value and/or mapping callback.
         *
         * **Ruby alias:** `rb_sum()`
         *
         * @example
         *      [1, 2, 3].sum() // => 6
         *      [1, 2, 3].sum(10, (x) => x * 2) // => 22
         *      ['a', 'b'].sum('') // => 'ab'
         *
         * @param {any|function(any): any} [init_or_fn=0]
         * @param {function(any): any} [map_function]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-sum
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-sum
         */
        sum(init_or_fn, map_function) {
        }

        /**
         * Returns true if the array contains no elements.
         *
         * **Ruby alias:** `rb_empty__q()`
         *
         * @example
         *      [].isEmpty() // => true
         *      [1].isEmpty() // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-empty-3F
         */
        isEmpty() {
        }

        /**
         * Iterates the given callback for each slice of n elements.
         * Breaks if the callback returns false.
         *
         * **Difference to Ruby:** Returns an array of slices when `loop_function` is omitted instead of an Enumerator.
         *
         * **Ruby alias:** `rb_each_slice()`
         *
         * @example
         *      [1, 2, 3, 4, 5].eachSlice(2) // => [[1, 2], [3, 4], [5]]
         *      [1, 2, 3, 4].eachSlice(2, (slice) => { console.log(slice); }) // => [1, 2, 3, 4]
         *
         * @param {number} n
         * @param {function(Array<any>): any} [loop_function]
         * @returns {Array<any>|Array<Array<any>>} returns itself if callback given, or array of slices
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_slice
         */
        eachSlice(n, loop_function) {
        }

        /**
         * Iterates the given callback for each array of consecutive n elements.
         * Breaks if the callback returns false.
         *
         * **Difference to Ruby:** Returns an array of consecutive slices when `loop_function` is omitted instead of an Enumerator.
         *
         * **Ruby alias:** `rb_each_cons()`
         *
         * @example
         *      [1, 2, 3, 4].eachCons(2) // => [[1, 2], [2, 3], [3, 4]]
         *      [1, 2, 3].eachCons(2, (win) => { console.log(win); }) // => [1, 2, 3]
         *
         * @param {number} n
         * @param {function(Array<any>): any} [loop_function]
         * @returns {Array<any>|Array<Array<any>>} returns itself if callback given, or array of windows
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_cons
         */
        eachCons(n, loop_function) {
        }

        /**
         * Groups the collection by result of the callback.
         * Returns a plain object where keys are the evaluated results and values are arrays of elements.
         *
         * **Difference to Ruby:** JavaScript object keys are coerced to strings (e.g., `true` becomes `'true'`).
         *
         * **Ruby alias:** `rb_group_by()`
         *
         * @example
         *      [1, 2, 3, 4].groupBy((n) => n % 2 === 0) // => { false: [1, 3], true: [2, 4] }
         *
         * @param {function(any): any} key_function
         * @returns {Object}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-group_by
         */
        groupBy(key_function) {
        }

        /**
         * Returns two arrays, the first containing the elements for which the predicate evaluates to truthy,
         * and the second containing the rest.
         *
         * **Ruby alias:** `rb_partition()`
         *
         * @example
         *      [1, 2, 3, 4].partition((n) => n % 2 === 0) // => [[2, 4], [1, 3]]
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-partition
         */
        partition(predicate_function) {
        }

        /**
         * Tallies the collection, counting occurrences of each element in a plain object.
         * Optionally increments counts in the given counts_hash object.
         *
         * **Difference to Ruby:** JavaScript object keys are coerced to strings (e.g., `1` becomes `'1'`).
         *
         * **Ruby alias:** `rb_tally()`
         *
         * @example
         *      ['a', 'b', 'a'].tally() // => { a: 2, b: 1 }
         *      ['a'].tally({ a: 2, c: 1 }) // => { a: 3, c: 1 }
         *
         * @param {Object} [counts_hash]
         * @returns {Object}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-tally
         */
        tally(counts_hash) {
        }

        /**
         * Converts any arguments to arrays, then merges elements of self with corresponding elements from each argument.
         * If a trailing callback is given, invokes it for each row (breaking on false) and returns null.
         *
         * **Difference to Ruby:** Other arguments must be `Array` instances rather than arbitrary enumerables.
         *
         * **Ruby alias:** `rb_zip()`
         *
         * @example
         *      [1, 2, 3].zip([4, 5], [6]) // => [[1, 4, 6], [2, 5, null], [3, null, null]]
         *      [1, 2].zip([3, 4], (row) => { console.log(row); }) // => null
         *
         * @param {...(Array<any>|function(Array<any>): any)} others_and_optional_cb
         * @returns {Array<Array<any>>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-zip
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-zip
         */
        zip(...others_and_optional_cb) {
        }

        /**
         * Returns the first n elements from the array.
         *
         * **Ruby alias:** `rb_take()`
         *
         * @example
         *      [1, 2, 3, 4].take(2) // => [1, 2]
         *
         * @param {number} n
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-take
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-take
         */
        take(n) {
        }

        /**
         * Drops first n elements from the array and returns the rest of the elements in an array.
         *
         * **Ruby alias:** `rb_drop()`
         *
         * @example
         *      [1, 2, 3, 4].drop(2) // => [3, 4]
         *
         * @param {number} n
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-drop
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-drop
         */
        drop(n) {
        }

        /**
         * Chunks elements together based on the return value of key_function.
         * Consecutive elements returning the same key (compared with Object.is) are grouped into [key, [elements...]].
         * Elements returning null/undefined are dropped and split the current chunk.
         * Elements returning Symbol.for('_alone') or '_alone' are placed in their own single-element chunk.
         *
         * **Difference to Ruby:** Returns an array of `[key, elements]` pairs instead of an Enumerator, and treats `'_alone'` as well as `Symbol.for('_alone')` as the single-element separator.
         *
         * **Ruby alias:** `rb_chunk()`
         *
         * @example
         *      [3, 1, 4, 1, 5].chunk((n) => n % 2 === 0) // => [[false, [3, 1]], [true, [4]], [false, [1, 5]]]
         *
         * @param {function(any): any} key_function
         * @returns {Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-chunk
         */
        chunk(key_function) {
        }

        /**
         * Returns a new array containing the items in self for which the given predicate returns falsy.
         *
         * **Ruby alias:** `rb_reject()`
         *
         * @example
         *      [1, 2, 3, 4].reject((n) => n % 2 === 0) // => [1, 3]
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-reject
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-reject
         */
        reject(predicate_function) {
        }

        /**
         * Returns a new array with elements of self shuffled.
         *
         * **Ruby alias:** `rb_shuffle()`
         *
         * @example
         *      [1, 2, 3].shuffle() // => [2, 3, 1]
         *
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-shuffle
         */
        shuffle() {
        }

        /**
         * Returns a new array by rotating self so that the element at count is the first element.
         *
         * **Ruby alias:** `rb_rotate()`
         *
         * @example
         *      [1, 2, 3, 4].rotate() // => [2, 3, 4, 1]
         *      [1, 2, 3, 4].rotate(-1) // => [4, 1, 2, 3]
         *
         * @param {number} [count=1]
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-rotate
         */
        rotate(count) {
        }
    }
});
//<!-- /DOC -->//

/**
 * @callback eachArrayLoopCallback
 * @param {any} value
 * @param {number} index
 */

RubyNice.definePatchMethod(Array.prototype, 'flatten', 'flatten', function flatten() {
        const recursiveFlat = (array) => {
            if(!array) array = this;
            const is_including_array = array.filter((el) => { return Typifier.isArray(el); }).length > 0;
            if(is_including_array) {
                return recursiveFlat(array.flat());
            }
            return array.flat();
        }
        return recursiveFlat();
    });

RubyNice.definePatchMethod(Array.prototype, 'getMax', 'max', function getMax() {
        if(this.length === 0) return null;
        return Math.max(...this);
    });

RubyNice.definePatchMethod(Array.prototype, 'getMin', 'min', function getMin() {
        if(this.length === 0) return null;
        return Math.min(...this);
    });

RubyNice.definePatchMethod(Array.prototype, 'compact', 'compact', function compact() {
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            const elem = this[i];
            if (elem !== null && elem !== undefined) {
                result.push(elem);
            }
        }
        return result;
    });

RubyNice.definePatchMethod(Array.prototype, 'compactBang', 'compact!', function compactBang() {
        const kept = [];
        let removed = false;
        for (let i = 0; i < this.length; ++i) {
            const elem = this[i];
            if (elem === null || elem === undefined) {
                removed = true;
            } else {
                kept.push(elem);
            }
        }
        if (!removed) {
            return null;
        }
        this.length = 0;
        for (let i = 0; i < kept.length; ++i) {
            this.push(kept[i]);
        }
        return this;
    });

RubyNice.definePatchMethod(Array.prototype, 'uniq', 'uniq', function uniq(key_function) {
        if (typeof key_function !== 'undefined' && typeof key_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof key_function})`);
        }
        const result = [];
        const seen = new Set();
        for (let i = 0; i < this.length; ++i) {
            const elem = this[i];
            const key = key_function ? key_function(elem) : elem;
            if (!seen.has(key)) {
                seen.add(key);
                result.push(elem);
            }
        }
        return result;
    });

RubyNice.definePatchMethod(Array.prototype, 'uniqBang', 'uniq!', function uniqBang(key_function) {
        if (typeof key_function !== 'undefined' && typeof key_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof key_function})`);
        }
        const kept = [];
        const seen = new Set();
        let removed = false;
        for (let i = 0; i < this.length; ++i) {
            const elem = this[i];
            const key = key_function ? key_function(elem) : elem;
            if (!seen.has(key)) {
                seen.add(key);
                kept.push(elem);
            } else {
                removed = true;
            }
        }
        if (!removed) {
            return null;
        }
        this.length = 0;
        for (let i = 0; i < kept.length; ++i) {
            this.push(kept[i]);
        }
        return this;
    });

RubyNice.definePatchMethod(Array.prototype, 'sum', 'sum', function sum(init_or_fn, map_function) {
        if (typeof map_function !== 'undefined' && typeof map_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof map_function})`);
        }
        let acc = 0;
        let mapper = null;
        if (typeof init_or_fn === 'function') {
            mapper = init_or_fn;
        } else if (typeof init_or_fn !== 'undefined') {
            acc = init_or_fn;
            if (typeof map_function === 'function') {
                mapper = map_function;
            }
        } else if (typeof map_function === 'function') {
            mapper = map_function;
        }
        for (let i = 0; i < this.length; ++i) {
            const val = mapper ? mapper(this[i]) : this[i];
            if (typeof acc === 'number') {
                if (typeof val !== 'number') {
                    throw new Error(`TypeError (${val === null ? 'nil' : typeof val} can't be coerced into Number)`);
                }
                acc += val;
            } else if (typeof acc === 'string') {
                if (typeof val !== 'string') {
                    throw new Error(`TypeError (no implicit conversion of ${val === null ? 'nil' : typeof val} into String)`);
                }
                acc += val;
            } else {
                throw new Error(`TypeError (no implicit conversion for sum accumulator of type ${acc === null ? 'nil' : typeof acc})`);
            }
        }
        return acc;
    });

RubyNice.definePatchMethod(Array.prototype, 'isEmpty', 'empty?', function isEmpty() {
        return this.length === 0;
    });

RubyNice.definePatchMethod(Array.prototype, 'eachSlice', 'each_slice', function eachSlice(n, loop_function) {
        if (typeof n === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof n !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${typeof n} into Integer)`);
        }
        if (!Number.isFinite(n)) {
            throw new Error(`RangeError (float ${n} out of range of integer)`);
        }
        const slice_size = Math.trunc(n);
        if (slice_size <= 0) {
            throw new Error('ArgumentError (invalid slice size)');
        }
        if (typeof loop_function !== 'undefined' && typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        if (typeof loop_function === 'function') {
            for (let i = 0; i < this.length; i += slice_size) {
                if (loop_function(this.slice(i, i + slice_size)) === false) {
                    break;
                }
            }
            return this;
        }
        const result = [];
        for (let i = 0; i < this.length; i += slice_size) {
            result.push(this.slice(i, i + slice_size));
        }
        return result;
    });

RubyNice.definePatchMethod(Array.prototype, 'eachCons', 'each_cons', function eachCons(n, loop_function) {
        if (typeof n === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof n !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${typeof n} into Integer)`);
        }
        if (!Number.isFinite(n)) {
            throw new Error(`RangeError (float ${n} out of range of integer)`);
        }
        const cons_size = Math.trunc(n);
        if (cons_size <= 0) {
            throw new Error('ArgumentError (invalid size)');
        }
        if (typeof loop_function !== 'undefined' && typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        if (typeof loop_function === 'function') {
            for (let i = 0; i <= this.length - cons_size; ++i) {
                if (loop_function(this.slice(i, i + cons_size)) === false) {
                    break;
                }
            }
            return this;
        }
        const result = [];
        for (let i = 0; i <= this.length - cons_size; ++i) {
            result.push(this.slice(i, i + cons_size));
        }
        return result;
    });

RubyNice.definePatchMethod(Array.prototype, 'groupBy', 'group_by', function groupBy(key_function) {
        if (typeof key_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof key_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof key_function})`);
        }
        const result = {};
        for (let i = 0; i < this.length; ++i) {
            const elem = this[i];
            const key = String(key_function(elem));
            if (!Object.hasOwn(result, key)) {
                Object.defineProperty(result, key, {
                    value: [elem],
                    writable: true,
                    enumerable: true,
                    configurable: true
                });
            } else {
                result[key].push(elem);
            }
        }
        return result;
    });

RubyNice.definePatchMethod(Array.prototype, 'partition', 'partition', function partition(predicate_function) {
        if (typeof predicate_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof predicate_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof predicate_function})`);
        }
        const truthy = [];
        const falsy = [];
        for (let i = 0; i < this.length; ++i) {
            const elem = this[i];
            if (predicate_function(elem)) {
                truthy.push(elem);
            } else {
                falsy.push(elem);
            }
        }
        return [truthy, falsy];
    });

RubyNice.definePatchMethod(Array.prototype, 'tally', 'tally', function tally(counts_hash) {
        let acc;
        if (typeof counts_hash !== 'undefined') {
            if (!Typifier.isObject(counts_hash)) {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(counts_hash)} into Object)`);
            }
            acc = counts_hash;
        } else {
            acc = {};
        }
        for (let i = 0; i < this.length; ++i) {
            const key = String(this[i]);
            const next_count = Object.hasOwn(acc, key) ? acc[key] + 1 : 1;
            Object.defineProperty(acc, key, {
                value: next_count,
                writable: true,
                enumerable: true,
                configurable: true
            });
        }
        return acc;
    });

RubyNice.definePatchMethod(Array.prototype, 'zip', 'zip', function zip(...others_and_optional_cb) {
        const others = others_and_optional_cb.slice();
        let loop_function = null;
        if (others.length > 0 && typeof others[others.length - 1] === 'function') {
            loop_function = others.pop();
        }
        for (let j = 0; j < others.length; ++j) {
            if (!Typifier.isArray(others[j])) {
                throw new Error(`TypeError (wrong argument type ${Typifier.getType(others[j])} (must be Array))`);
            }
        }
        if (loop_function) {
            for (let i = 0; i < this.length; ++i) {
                const row = [this[i]];
                for (let j = 0; j < others.length; ++j) {
                    const other = others[j];
                    row.push(i < other.length ? other[i] : null);
                }
                if (loop_function(row) === false) {
                    break;
                }
            }
            return null;
        }
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            const row = [this[i]];
            for (let j = 0; j < others.length; ++j) {
                const other = others[j];
                row.push(i < other.length ? other[i] : null);
            }
            result.push(row);
        }
        return result;
    });

RubyNice.definePatchMethod(Array.prototype, 'take', 'take', function take(n) {
        if (typeof n === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof n !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${typeof n} into Integer)`);
        }
        if (!Number.isFinite(n)) {
            throw new Error(`RangeError (float ${n} out of range of integer)`);
        }
        const count = Math.trunc(n);
        if (count < 0) {
            throw new Error('ArgumentError (attempt to take negative size)');
        }
        return this.slice(0, count);
    });

RubyNice.definePatchMethod(Array.prototype, 'drop', 'drop', function drop(n) {
        if (typeof n === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof n !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${typeof n} into Integer)`);
        }
        if (!Number.isFinite(n)) {
            throw new Error(`RangeError (float ${n} out of range of integer)`);
        }
        const count = Math.trunc(n);
        if (count < 0) {
            throw new Error('ArgumentError (attempt to drop negative size)');
        }
        return this.slice(count);
    });

RubyNice.definePatchMethod(Array.prototype, 'chunk', 'chunk', function chunk(key_function) {
        if (typeof key_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof key_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof key_function})`);
        }
        const result = [];
        const alone_sym = Symbol.for('_alone');
        let has_active = false;
        let active_key;
        let active_group = null;
        for (let i = 0; i < this.length; ++i) {
            const elem = this[i];
            const key = key_function(elem);
            if (key === null || typeof key === 'undefined') {
                has_active = false;
                active_group = null;
                continue;
            }
            if (key === alone_sym || key === '_alone') {
                has_active = false;
                active_group = null;
                result.push([key, [elem]]);
                continue;
            }
            if (has_active && Object.is(active_key, key)) {
                active_group.push(elem);
            } else {
                active_key = key;
                active_group = [elem];
                has_active = true;
                result.push([key, active_group]);
            }
        }
        return result;
    });

RubyNice.definePatchMethod(Array.prototype, 'reject', 'reject', function reject(predicate_function) {
        if (typeof predicate_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof predicate_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof predicate_function})`);
        }
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            const elem = this[i];
            if (!predicate_function(elem)) {
                result.push(elem);
            }
        }
        return result;
    });

RubyNice.definePatchMethod(Array.prototype, 'shuffle', 'shuffle', function shuffle() {
        const result = this.slice();
        for (let i = result.length - 1; i > 0; --i) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = result[i];
            result[i] = result[j];
            result[j] = tmp;
        }
        return result;
    });

RubyNice.definePatchMethod(Array.prototype, 'rotate', 'rotate', function rotate(count) {
        let n = 1;
        if (typeof count !== 'undefined') {
            if (typeof count !== 'number') {
                throw new Error(`TypeError (no implicit conversion of ${typeof count} into Integer)`);
            }
            if (!Number.isFinite(count)) {
                throw new Error(`RangeError (float ${count} out of range of integer)`);
            }
            n = Math.trunc(count);
        }
        const len = this.length;
        if (len === 0) {
            return [];
        }
        const k = ((n % len) + len) % len;
        return [...this.slice(k), ...this.slice(0, k)];
    });

RubyNice.definePatchMethod(Array.prototype, null, 'last', Object.prototype.getLast);
RubyNice.definePatchMethod(Array.prototype, null, 'sample', Object.prototype.getSample);

//<!-- MODULE -->//
if(typeof module !== 'undefined' && module.exports) {
    module.exports = 'Array';
}
//<!-- /MODULE -->//