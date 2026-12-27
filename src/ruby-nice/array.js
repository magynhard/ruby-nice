//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
    require('./object'); // here we extend array by default object features (each, getSample, ...)
}
//<!-- /MODULE -->//

//<!-- DOC -->//
/* v8 ignore start */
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
         * Accepts an optional recursion depth `level`.
         *
         * Different to Javascript flat(), which only flattens one dimension by default.
         *
         * **Ruby alias:** `rb_flatten()`
         *
         * @example
         *
         * [[1, 2], [3, [4, 5]]].flatten() // => [1, 2, 3, 4, 5]
         * [[1, 2], [3, [4, 5]]].flatten(1) // => [1, 2, 3, [4, 5]]
         *
         * @param {number} [level]
         * @returns {Array}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-flatten
         */
        flatten(level) {
        }

        /**
         * Flattens `this` in place (up to optional `level` dimensions).
         * Returns the array itself if any nested arrays were flattened, or null otherwise.
         *
         * **Ruby alias:** `rb_flatten__b()`
         *
         * @example
         *      [1, [2, [3]]].flattenBang() // => [1, 2, 3]
         *      [1, 2, 3].flattenBang() // => null
         *
         * @param {number} [level]
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-flatten-21
         */
        flattenBang(level) {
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
         * Returns the max element of the array, or the top `n` elements in descending order.
         * Accepts an optional count `n` and/or comparator callback `(a, b) => number`.
         *
         * **Ruby alias:** `rb_max()`
         *
         * @example
         *      [3,7,2].getMax() // => 7
         *      [3,7,2].getMax(2) // => [7, 3]
         *      ['a', 'ccc', 'bb'].getMax((a, b) => a.length - b.length) // => 'ccc'
         *
         * @param {number|null|function(any, any): number} [n_or_cmp] optional element count or comparator
         * @param {function(any, any): number} [comparator] optional comparator returning negative, zero, or positive
         * @returns {any} max element, array of top `n` elements, `null` if empty (without `n`), or `[]` (with `n`)
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-max
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-max
         */
        getMax(n_or_cmp, comparator) {
        }

        /**
         * Returns the min element of the array, or the bottom `n` elements in ascending order.
         * Accepts an optional count `n` and/or comparator callback `(a, b) => number`.
         *
         * **Ruby alias:** `rb_min()`
         *
         * @example
         *      [3,7,2,9].getMin() // => 2
         *      [3,7,2,9].getMin(2) // => [2, 3]
         *      ['a', 'ccc', 'bb'].getMin((a, b) => a.length - b.length) // => 'a'
         *
         * @param {number|null|function(any, any): number} [n_or_cmp] optional element count or comparator
         * @param {function(any, any): number} [comparator] optional comparator returning negative, zero, or positive
         * @returns {any} min element, array of bottom `n` elements, `null` if empty (without `n`), or `[]` (with `n`)
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-min
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-min
         */
        getMin(n_or_cmp, comparator) {
        }

        /**
         * Returns the element (or top `n` elements) that gives the maximum value from the given callback.
         *
         * **Ruby alias:** `rb_max_by()`
         *
         * @example
         *      ['albatross', 'dog', 'horse'].maxBy((s) => s.length) // => 'albatross'
         *      ['albatross', 'dog', 'horse'].maxBy(2, (s) => s.length) // => ['albatross', 'horse']
         *
         * @param {number|function(any): any} n_or_fn
         * @param {function(any): any} [key_function]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-max_by
         */
        maxBy(n_or_fn, key_function) {
        }

        /**
         * Returns the element (or top `n` elements) that gives the minimum value from the given callback.
         *
         * **Ruby alias:** `rb_min_by()`
         *
         * @example
         *      ['albatross', 'dog', 'horse'].minBy((s) => s.length) // => 'dog'
         *      ['albatross', 'dog', 'horse'].minBy(2, (s) => s.length) // => ['dog', 'horse']
         *
         * @param {number|function(any): any} n_or_fn
         * @param {function(any): any} [key_function]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-min_by
         */
        minBy(n_or_fn, key_function) {
        }

        /**
         * Returns a two-element array containing the minimum and maximum values in the array.
         * Throws `ArgumentError` on incomparable mixed types when no comparator is passed.
         *
         * **Ruby alias:** `rb_minmax()`
         *
         * @example
         *      [3, 1, 2].minmax() // => [1, 3]
         *      [].minmax() // => [null, null]
         *
         * @param {function(any, any): number} [comparator]
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-minmax
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-minmax
         */
        minmax(comparator) {
        }

        /**
         * Returns a two-element array containing the elements corresponding to the minimum and maximum
         * values returned by `key_function`.
         *
         * **Ruby alias:** `rb_minmax_by()`
         *
         * @example
         *      ['albatross', 'dog', 'horse'].minmaxBy((s) => s.length) // => ['dog', 'albatross']
         *      [].minmaxBy((s) => s) // => [null, null]
         *
         * @param {function(any): any} key_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-minmax_by
         */
        minmaxBy(key_function) {
        }

        /**
         * Returns a new array sorted by the values returned by `key_function`.
         *
         * **Ruby alias:** `rb_sort_by()`
         *
         * @example
         *      ['apple', 'pear', 'fig'].sortBy((s) => s.length) // => ['fig', 'pear', 'apple']
         *
         * @param {function(any): any} key_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-sort_by
         */
        sortBy(key_function) {
        }

        /**
         * Sorts `this` in place using the values returned by `key_function`, returning `this`.
         *
         * **Ruby alias:** `rb_sort_by__b()`
         *
         * @example
         *      ['apple', 'pear', 'fig'].sortByBang((s) => s.length) // => ['fig', 'pear', 'apple']
         *
         * @param {function(any): any} key_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-sort_by-21
         */
        sortByBang(key_function) {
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
         * Shuffles the elements of `this` in place using Fisher-Yates and returns `this`.
         *
         * **Ruby alias:** `rb_shuffle__b()`
         *
         * @example
         *      [1, 2, 3].shuffleBang() // => [3, 1, 2]
         *
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-shuffle-21
         */
        shuffleBang() {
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

        /**
         * Rotates `this` in place so that the element at `count` becomes first, and returns `this`.
         *
         * **Ruby alias:** `rb_rotate__b()`
         *
         * @example
         *      [1, 2, 3, 4].rotateBang(2) // => [3, 4, 1, 2]
         *
         * @param {number} [count=1]
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-rotate-21
         */
        rotateBang(count) {
        }

        /**
         * Maps elements through `map_function` and returns a new array keeping every result
         * that is neither `false`, `null`, nor `undefined`.
         *
         * **Ruby alias:** `rb_filter_map()`
         *
         * @example
         *      [1, 2, 3, 4].filterMap((n) => n % 2 === 0 ? n * 10 : null) // => [20, 40]
         *
         * @param {function(any): any} map_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-filter_map
         */
        filterMap(map_function) {
        }

        /**
         * Returns the number of elements in the array, the number equal to `item_or_fn`,
         * or the number for which `item_or_fn` returns truthy.
         *
         * **Ruby alias:** `rb_count()`
         *
         * @example
         *      [1, 2, 4, 2].count() // => 4
         *      [1, 2, 4, 2].count(2) // => 2
         *      [1, 2, 4, 2].count((n) => n % 2 === 0) // => 3
         *
         * @param {any|function(any): any} [item_or_fn]
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-count
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-count
         */
        count(item_or_fn) {
        }

        /**
         * Returns true if none of the elements match the predicate/pattern (or if none are Ruby-truthy when omitted).
         *
         * **Ruby alias:** `rb_none__q()`
         *
         * @example
         *      [null, false].hasNone() // => true
         *      [1, 2, 3].hasNone((n) => n > 5) // => true
         *
         * @param {any|function(any): any} [arg_or_fn]
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-none-3F
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-none-3F
         */
        hasNone(arg_or_fn) {
        }

        /**
         * Returns true if exactly one element matches the predicate/pattern (or is Ruby-truthy when omitted).
         *
         * **Ruby alias:** `rb_one__q()`
         *
         * @example
         *      [null, true, false].hasOne() // => true
         *      [1, 2, 3].hasOne((n) => n > 2) // => true
         *
         * @param {any|function(any): any} [arg_or_fn]
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-one-3F
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-one-3F
         */
        hasOne(arg_or_fn) {
        }

        /**
         * Iterates the given callback for each element and an arbitrary object `obj`,
         * returning `obj`. Breaks early if the callback returns `false`.
         *
         * **Ruby alias:** `rb_each_with_object()`
         *
         * @example
         *      [1, 2, 3].eachWithObject({}, (n, acc) => { acc[n] = n * 2; }) // => { '1': 2, '2': 4, '3': 6 }
         *
         * @param {any} obj
         * @param {function(any, any): any} loop_function
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_with_object
         */
        eachWithObject(obj, loop_function) {
        }

        /**
         * Passes elements to `predicate_function` until it returns falsy, and returns an array
         * of all prior elements.
         *
         * **Ruby alias:** `rb_take_while()`
         *
         * @example
         *      [1, 2, 3, 4, 0].takeWhile((n) => n < 3) // => [1, 2]
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-take_while
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-take_while
         */
        takeWhile(predicate_function) {
        }

        /**
         * Drops elements up to, but not including, the first element for which `predicate_function`
         * returns falsy, and returns an array of the remaining elements.
         *
         * **Ruby alias:** `rb_drop_while()`
         *
         * @example
         *      [1, 2, 3, 4, 0].dropWhile((n) => n < 3) // => [3, 4, 0]
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-drop_while
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-drop_while
         */
        dropWhile(predicate_function) {
        }

        /**
         * Traverses the array in reverse order, passing each element to `loop_function`.
         * Breaks early if `loop_function` returns `false`. Returns `this`.
         *
         * **Ruby alias:** `rb_reverse_each()`
         *
         * @example
         *      [1, 2, 3].reverseEach((n) => console.log(n)) // => [1, 2, 3]
         *
         * @param {function(any): any} loop_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-reverse_each
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-reverse_each
         */
        reverseEach(loop_function) {
        }

        /**
         * Extracts the nested value specified by the sequence of integer indices / object keys.
         * Returns `null` if any intermediate index is out of bounds or key is missing.
         *
         * **Ruby alias:** `rb_dig()`
         *
         * @example
         *      [1, [2, { a: 3 }]].dig(1, 1, 'a') // => 3
         *      [1, 2].dig(5) // => null
         *
         * @param {...(number|string)} keys
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-dig
         */
        dig(...keys) {
        }

        /**
         * Tries to return the element at position `index`, throwing `IndexError` if out of bounds
         * unless a default value or fallback function is given. Supports negative indices.
         *
         * **Ruby alias:** `rb_fetch()`
         *
         * @example
         *      [10, 20, 30].fetch(-1) // => 30
         *      [10, 20, 30].fetch(5, 'default') // => 'default'
         *
         * @param {number} index
         * @param {any} [default_or_fn]
         * @param {function(number): any} [fallback_fn]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-fetch
         */
        fetch(index, default_or_fn, fallback_fn) {
        }

        /**
         * Returns an array containing the elements corresponding to the given `indices`.
         * Supports negative indices and returns `null` for out-of-range indices.
         *
         * **Ruby alias:** `rb_values_at()`
         *
         * @example
         *      ['a', 'b', 'c'].valuesAt(0, -1, 5) // => ['a', 'c', null]
         *
         * @param {...number} indices
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-values_at
         */
        valuesAt(...indices) {
        }

        /**
         * Returns an array containing the elements corresponding to the given `indices`.
         * Throws `IndexError` if any index is out of bounds unless a trailing fallback function is provided.
         *
         * **Ruby alias:** `rb_fetch_values()`
         *
         * @example
         *      ['a', 'b', 'c'].fetchValues(0, -1) // => ['a', 'c']
         *      ['a', 'b'].fetchValues(0, 5, (i) => `miss:${i}`) // => ['a', 'miss:5']
         *
         * @param {...(number|function(number): any)} indices_and_optional_fn
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-fetch_values
         */
        fetchValues(...indices_and_optional_fn) {
        }

        /**
         * Deletes the element at the specified `index` in place, returning that element
         * or `null` if the index is out of range. Supports negative indices.
         *
         * **Ruby alias:** `rb_delete_at()`
         *
         * @example
         *      ['a', 'b', 'c'].deleteAt(1) // => 'b'
         *
         * @param {number} index
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-delete_at
         */
        deleteAt(index) {
        }

        /**
         * Deletes all elements equal to `obj` in place.
         * Returns the deleted value, or `null` (or `fallback_fn()` result) if not found.
         *
         * **Difference to Ruby:** Uses JavaScript `SameValueZero` identity rather than `==` for object/array elements.
         *
         * **Ruby alias:** `rb_delete()`
         *
         * @example
         *      [1, 2, 3, 2].delete(2) // => 2
         *      [1, 2].delete(9, () => 'none') // => 'none'
         *
         * @param {any} obj
         * @param {function(): any} [fallback_fn]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-delete
         */
        delete(obj, fallback_fn) {
        }

        /**
         * Deletes every element of `this` for which `predicate_function` evaluates to truthy,
         * modifying the array in place and always returning `this`.
         *
         * **Ruby alias:** `rb_delete_if()`
         *
         * @example
         *      [1, 2, 3, 4].deleteIf((n) => n % 2 === 0) // => [1, 3]
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-delete_if
         */
        deleteIf(predicate_function) {
        }

        /**
         * Deletes every element of `this` for which `predicate_function` evaluates to falsy,
         * modifying the array in place and always returning `this`.
         *
         * **Ruby alias:** `rb_keep_if()`
         *
         * @example
         *      [1, 2, 3, 4].keepIf((n) => n % 2 === 0) // => [2, 4]
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-keep_if
         */
        keepIf(predicate_function) {
        }

        /**
         * Assumes that `this` is an array of arrays and transposes the rows and columns.
         *
         * **Ruby alias:** `rb_transpose()`
         *
         * @example
         *      [[1, 2], [3, 4], [5, 6]].transpose() // => [[1, 3, 5], [2, 4, 6]]
         *
         * @returns {Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-transpose
         */
        transpose() {
        }

        /**
         * Returns a new array by joining `this` with `other_arrays`, preserving order from left to right
         * and removing duplicates.
         *
         * **Difference to Ruby:** Uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?`.
         *
         * **Ruby alias:** `rb_union()`
         *
         * @example
         *      [1, 2, 2].union([2, 3], [4, 1]) // => [1, 2, 3, 4]
         *
         * @param {...Array<any>} other_arrays
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-union
         */
        union(...other_arrays) {
        }

        /**
         * Returns a new array containing unique elements common to `this` and all given `other_arrays`,
         * preserving order from `this`.
         *
         * **Difference to Ruby:** Uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?`.
         *
         * **Ruby alias:** `rb_intersection()`
         *
         * @example
         *      [1, 2, 2, 3].intersection([2, 3, 4], [2, 5]) // => [2]
         *
         * @param {...Array<any>} other_arrays
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-intersection
         */
        intersection(...other_arrays) {
        }

        /**
         * Returns a new array that is a copy of `this`, removing any items that also appear in `other_arrays`.
         * Order and duplicates from `this` are preserved.
         *
         * **Difference to Ruby:** Uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?`.
         *
         * **Ruby alias:** `rb_difference()`
         *
         * @example
         *      [1, 1, 2, 3, 4].difference([2, 4], [3]) // => [1, 1]
         *
         * @param {...Array<any>} other_arrays
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-difference
         */
        difference(...other_arrays) {
        }

        /**
         * Returns true if `this` and `other_array` have at least one element in common.
         *
         * **Difference to Ruby:** Uses JavaScript `SameValueZero` identity (`Set`) rather than deep structural `eql?`.
         *
         * **Ruby alias:** `rb_intersect__q()`
         *
         * @example
         *      [1, 2, 3].isIntersecting([3, 4]) // => true
         *      [1, 2].isIntersecting([3, 4]) // => false
         *
         * @param {Array<any>} other_array
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-intersect-3F
         */
        isIntersecting(other_array) {
        }

        /**
         * Yields or returns all combinations of length `n` of elements from `this`.
         * If `loop_function` is provided, invokes it for each combination (breaking on `false`) and returns `this`.
         *
         * **Difference to Ruby:** Returns an array of arrays when `loop_function` is omitted instead of an Enumerator.
         *
         * **Ruby alias:** `rb_combination()`
         *
         * @example
         *      [1, 2, 3].combination(2) // => [[1, 2], [1, 3], [2, 3]]
         *
         * @param {number} n
         * @param {function(Array<any>): any} [loop_function]
         * @returns {Array<any>|Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-combination
         */
        combination(n, loop_function) {
        }

        /**
         * Yields or returns all repeated combinations of length `n` of elements from `this`.
         * If `loop_function` is provided, invokes it for each combination (breaking on `false`) and returns `this`.
         *
         * **Difference to Ruby:** Returns an array of arrays when `loop_function` is omitted instead of an Enumerator.
         *
         * **Ruby alias:** `rb_repeated_combination()`
         *
         * @example
         *      [1, 2].repeatedCombination(2) // => [[1, 1], [1, 2], [2, 2]]
         *
         * @param {number} n
         * @param {function(Array<any>): any} [loop_function]
         * @returns {Array<any>|Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-repeated_combination
         */
        repeatedCombination(n, loop_function) {
        }

        /**
         * Yields or returns all permutations of length `n` (defaults to `this.length`) of elements from `this`.
         * If `loop_function` is provided, invokes it for each permutation (breaking on `false`) and returns `this`.
         *
         * **Difference to Ruby:** Returns an array of arrays when `loop_function` is omitted instead of an Enumerator.
         *
         * **Ruby alias:** `rb_permutation()`
         *
         * @example
         *      [1, 2, 3].permutation(2) // => [[1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 2]]
         *
         * @param {number|function(Array<any>): any} [n_or_fn]
         * @param {function(Array<any>): any} [loop_function]
         * @returns {Array<any>|Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-permutation
         */
        permutation(n_or_fn, loop_function) {
        }

        /**
         * Yields or returns all repeated permutations of length `n` of elements from `this`.
         * If `loop_function` is provided, invokes it for each permutation (breaking on `false`) and returns `this`.
         *
         * **Difference to Ruby:** Returns an array of arrays when `loop_function` is omitted instead of an Enumerator.
         *
         * **Ruby alias:** `rb_repeated_permutation()`
         *
         * @example
         *      [1, 2].repeatedPermutation(2) // => [[1, 1], [1, 2], [2, 1], [2, 2]]
         *
         * @param {number} n
         * @param {function(Array<any>): any} [loop_function]
         * @returns {Array<any>|Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-repeated_permutation
         */
        repeatedPermutation(n, loop_function) {
        }

        /**
         * Returns an array of all combinations of elements from all arrays.
         * If a trailing callback is given, invokes it for each tuple (breaking on `false`) and returns `this`.
         *
         * **Ruby alias:** `rb_product()`
         *
         * @example
         *      [1, 2].product([3, 4], [5]) // => [[1, 3, 5], [1, 4, 5], [2, 3, 5], [2, 4, 5]]
         *
         * @param {...(Array<any>|function(Array<any>): any)} others_and_optional_cb
         * @returns {Array<any>|Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-product
         */
        product(...others_and_optional_cb) {
        }

        /**
         * Performs binary search on a sorted array in either find-minimum mode (boolean callback)
         * or find-any mode (numeric `<0 / 0 / >0` callback). Returns the found element or `null`.
         *
         * **Ruby alias:** `rb_bsearch()`
         *
         * @example
         *      [0, 4, 7, 10, 12].bsearch((x) => x >= 4) // => 4
         *      [0, 4, 7, 10, 12].bsearch((x) => 7 - x) // => 7
         *
         * @param {function(any): (boolean|number|null|undefined)} predicate_function
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-bsearch
         */
        bsearch(predicate_function) {
        }

        /**
         * Performs binary search on a sorted array in either find-minimum mode (boolean callback)
         * or find-any mode (numeric `<0 / 0 / >0` callback). Returns the matching index or `null`.
         *
         * **Ruby alias:** `rb_bsearch_index()`
         *
         * @example
         *      [0, 4, 7, 10, 12].bsearchIndex((x) => x >= 4) // => 1
         *      [0, 4, 7, 10, 12].bsearchIndex((x) => 7 - x) // => 2
         *
         * @param {function(any): (boolean|number|null|undefined)} predicate_function
         * @returns {number|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-bsearch_index
         */
        bsearchIndex(predicate_function) {
        }

        /**
         * Replaces each element in `this` with the value returned by `map_function` in place,
         * and returns `this`.
         *
         * **Ruby alias:** `rb_map__b()`
         *
         * @example
         *      [1, 2, 3].mapBang((n) => n * 2) // => [2, 4, 6]
         *
         * @param {function(any): any} map_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-map-21
         */
        mapBang(map_function) {
        }

        /**
         * Alias of `mapBang`. Replaces each element in `this` with the value returned by `map_function`
         * in place, and returns `this`.
         *
         * **Ruby alias:** `rb_collect__b()`
         *
         * @example
         *      [1, 2, 3].collectBang((n) => n * 2) // => [2, 4, 6]
         *
         * @param {function(any): any} map_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-collect-21
         */
        collectBang(map_function) {
        }

        /**
         * Keeps only elements for which `predicate_function` returns truthy in place.
         * Returns `this` if any elements were removed, or `null` otherwise.
         *
         * **Ruby alias:** `rb_filter__b()`
         *
         * @example
         *      [1, 2, 3, 4].filterBang((n) => n % 2 === 0) // => [2, 4]
         *      [2, 4].filterBang((n) => n % 2 === 0) // => null
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-filter-21
         */
        filterBang(predicate_function) {
        }

        /**
         * Alias of `filterBang`. Keeps only elements for which `predicate_function` returns truthy in place.
         * Returns `this` if any elements were removed, or `null` otherwise.
         *
         * **Ruby alias:** `rb_select__b()`
         *
         * @example
         *      [1, 2, 3, 4].selectBang((n) => n % 2 === 0) // => [2, 4]
         *      [2, 4].selectBang((n) => n % 2 === 0) // => null
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-select-21
         */
        selectBang(predicate_function) {
        }

        /**
         * Deletes elements for which `predicate_function` returns truthy in place.
         * Returns `this` if any elements were removed, or `null` otherwise.
         *
         * **Ruby alias:** `rb_reject__b()`
         *
         * @example
         *      [1, 2, 3, 4].rejectBang((n) => n % 2 === 0) // => [1, 3]
         *      [1, 3].rejectBang((n) => n % 2 === 0) // => null
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-reject-21
         */
        rejectBang(predicate_function) {
        }

        /**
         * Deletes the element(s) specified by `start` (and optional `length`) from `this` in place.
         * Returns the deleted element/subarray, or `null` if out of range.
         *
         * **Ruby alias:** `rb_slice__b()`
         *
         * @example
         *      const a = [1, 2, 3, 4]; a.sliceBang(1, 2) // => [2, 3], a is [1, 4]
         *
         * @param {number} start
         * @param {number} [length]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-slice-21
         */
        sliceBang(start, length) {
        }

        /**
         * Searches through an array whose elements are also arrays, comparing `obj` with the first
         * element of each contained array. Returns the first contained array that matches or `null`.
         *
         * **Difference to Ruby:** Uses JavaScript `SameValueZero` identity rather than `==` for object/array keys.
         *
         * **Ruby alias:** `rb_assoc()`
         *
         * @example
         *      [['a', 1], ['b', 2]].assoc('b') // => ['b', 2]
         *
         * @param {any} obj
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-assoc
         */
        assoc(obj) {
        }

        /**
         * Searches through the array comparing `obj` with the second element of each contained array.
         * Returns the first contained array that matches or `null`.
         *
         * **Difference to Ruby:** Uses JavaScript `SameValueZero` identity rather than `==` for object/array keys.
         *
         * **Ruby alias:** `rb_rassoc()`
         *
         * @example
         *      [['a', 1], ['b', 2]].rassoc(2) // => ['b', 2]
         *
         * @param {any} obj
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-rassoc
         */
        rassoc(obj) {
        }

        /**
         * Removes all elements from `this` in place and returns `this`.
         *
         * **Ruby alias:** `rb_clear()`
         *
         * @example
         *      [1, 2, 3].clear() // => []
         *
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-clear
         */
        clear() {
        }

        /**
         * Inserts the given values before the element with the given `index` (may be negative).
         * Pads with `null` if positive `index` exceeds current length. Returns `this`.
         *
         * **Ruby alias:** `rb_insert()`
         *
         * @example
         *      ['a', 'b', 'c'].insert(1, 'x', 'y') // => ['a', 'x', 'y', 'b', 'c']
         *      ['a', 'b'].insert(-1, 'z') // => ['a', 'b', 'z']
         *
         * @param {number} index
         * @param {...any} objs
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-insert
         */
        insert(index, ...objs) {
        }

        /**
         * Replaces the contents of `this` with the contents of `other_array` in place, returning `this`.
         *
         * **Ruby alias:** `rb_replace()`
         *
         * @example
         *      [1, 2].replace([3, 4, 5]) // => [3, 4, 5]
         *
         * @param {Array<any>} other_array
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-replace
         */
        replace(other_array) {
        }

        /**
         * Calls `loop_function` for each element repeatedly `n` times (or forever if `n` is omitted/null)
         * until `loop_function` returns `false`. Returns `null`.
         *
         * **Difference to Ruby:** Requires a callback function; does not return an Enumerator.
         *
         * **Ruby alias:** `rb_cycle()`
         *
         * @example
         *      const out = [];
         *      [1, 2].cycle(2, (x) => { out.push(x); }); // out is [1, 2, 1, 2]
         *
         * @param {number|null|function(any): any} n_or_fn
         * @param {function(any): any} [loop_function]
         * @returns {null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-cycle
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-cycle
         */
        cycle(n_or_fn, loop_function) {
        }

        /**
         * Passes the index of each element (instead of the element itself) to `loop_function`.
         * Breaks early on `return false`. Returns `this`.
         *
         * **Ruby alias:** `rb_each_index()`
         *
         * @example
         *      ['a', 'b', 'c'].eachIndex((i) => console.log(i)) // => ['a', 'b', 'c']
         *
         * @param {function(number): any} loop_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-each_index
         */
        eachIndex(loop_function) {
        }

        /**
         * Returns an array of every element matching `pattern` (RegExp or SameValueZero equality),
         * optionally transformed by `map_function`.
         *
         * **Ruby alias:** `rb_grep()`
         *
         * @example
         *      ['foo', 'bar', 'baz'].grep(/^ba/) // => ['bar', 'baz']
         *      ['foo', 'bar'].grep(/^ba/, (s) => s.toUpperCase()) // => ['BAR']
         *
         * @param {RegExp|any} pattern
         * @param {function(any): any} [map_function]
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-grep
         */
        grep(pattern, map_function) {
        }

        /**
         * Returns an array of every element NOT matching `pattern` (RegExp or SameValueZero equality),
         * optionally transformed by `map_function`.
         *
         * **Ruby alias:** `rb_grep_v()`
         *
         * @example
         *      ['foo', 'bar', 'baz'].grepV(/^ba/) // => ['foo']
         *
         * @param {RegExp|any} pattern
         * @param {function(any): any} [map_function]
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-grep_v
         */
        grepV(pattern, map_function) {
        }

        /**
         * Chunks adjacent elements together as long as `predicate_function(prev, curr)` returns truthy.
         *
         * **Difference to Ruby:** Returns an array of chunks instead of an Enumerator.
         *
         * **Ruby alias:** `rb_chunk_while()`
         *
         * @example
         *      [1, 2, 4, 9, 10, 11].chunkWhile((a, b) => a + 1 === b) // => [[1, 2], [4], [9, 10, 11]]
         *
         * @param {function(any, any): any} predicate_function
         * @returns {Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-chunk_while
         */
        chunkWhile(predicate_function) {
        }

        /**
         * Splits the array into chunks before each element matching `pattern_or_fn`.
         *
         * **Difference to Ruby:** Returns an array of chunks instead of an Enumerator.
         *
         * **Ruby alias:** `rb_slice_before()`
         *
         * @example
         *      [1, 2, 3, 4, 5].sliceBefore((n) => n % 2 === 0) // => [[1], [2, 3], [4, 5]]
         *
         * @param {RegExp|any|function(any): any} pattern_or_fn
         * @returns {Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-slice_before
         */
        sliceBefore(pattern_or_fn) {
        }

        /**
         * Splits the array into chunks after each element matching `pattern_or_fn`.
         *
         * **Difference to Ruby:** Returns an array of chunks instead of an Enumerator.
         *
         * **Ruby alias:** `rb_slice_after()`
         *
         * @example
         *      [1, 2, 3, 4, 5].sliceAfter((n) => n % 2 === 0) // => [[1, 2], [3, 4], [5]]
         *
         * @param {RegExp|any|function(any): any} pattern_or_fn
         * @returns {Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-slice_after
         */
        sliceAfter(pattern_or_fn) {
        }

        /**
         * Splits the array into chunks between adjacent elements `(prev, curr)` for which `predicate_function` returns truthy.
         *
         * **Difference to Ruby:** Returns an array of chunks instead of an Enumerator.
         *
         * **Ruby alias:** `rb_slice_when()`
         *
         * @example
         *      [1, 2, 4, 9, 10].sliceWhen((a, b) => a + 1 !== b) // => [[1, 2], [4], [9, 10]]
         *
         * @param {function(any, any): any} predicate_function
         * @returns {Array<Array<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-slice_when
         */
        sliceWhen(predicate_function) {
        }

        /**
         * Returns a new array concatenating `this` and all given `other_arrays`.
         *
         * **Difference to Ruby:** Returns a concatenated Array instead of a lazy `Enumerator::Chain`.
         *
         * **Ruby alias:** `rb_chain()`
         *
         * @example
         *      [1, 2].chain([3, 4], [5]) // => [1, 2, 3, 4, 5]
         *
         * @param {...Array<any>} other_arrays
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-chain
         */
        chain(...other_arrays) {
        }

        /**
         * Calls `loop_function` once for each element, passing the element as a single argument
         * (including nested arrays without splatting). Breaks on `return false`. Returns `this`.
         *
         * **Ruby alias:** `rb_each_entry()`
         *
         * @example
         *      [1, [2, 3]].eachEntry((x) => console.log(x)) // => [1, [2, 3]]
         *
         * @param {function(any): any} loop_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_entry
         */
        eachEntry(loop_function) {
        }

        /**
         * Returns `this`.
         *
         * **Ruby alias:** `rb_to_a()`
         *
         * @example
         *      [1, 2, 3].toA() // => [1, 2, 3]
         *
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-to_a
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-to_a
         */
        toA() {
        }

        /**
         * Converts an array of `[key, value]` pairs (or elements transformed via `map_function` into pairs)
         * into a plain object.
         *
         * **Difference to Ruby:** JavaScript object keys are coerced to strings (or symbols).
         *
         * **Ruby alias:** `rb_to_h()`
         *
         * @example
         *      [['a', 1], ['b', 2]].toH() // => { a: 1, b: 2 }
         *      [1, 2].toH((n) => [String(n), n * 10]) // => { '1': 10, '2': 20 }
         *
         * @param {function(any): Array<any>} [map_function]
         * @returns {Object}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-to_h
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-to_h
         */
        toH(map_function) {
        }

        /**
         * Returns a string representation of the array.
         *
         * **Difference to Ruby:** Formats JavaScript values (e.g., `null` instead of `nil`, `undefined`).
         *
         * **Ruby alias:** `rb_to_s()`
         *
         * @example
         *      [1, 'a', null].toS() // => '[1, "a", null]'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-to_s
         */
        toS() {
        }

        /**
         * Ruby mirror of `Array#reverse`: returns a new array containing `this`'s elements in reverse order
         * without mutating `this`. Native `Array.prototype.reverse()` is left untouched.
         *
         * @example
         *      [1, 2, 3].rb_reverse() // => [3, 2, 1]
         *
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-reverse
         */
        rb_reverse() {
        }

        /**
         * Ruby mirror of `Array#reverse!`: reverses `this` in place and returns `this`.
         *
         * @example
         *      [1, 2, 3].rb_reverse__b() // => [3, 2, 1]
         *
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-reverse-21
         */
        rb_reverse__b() {
        }

        /**
         * Ruby mirror of `Array#sort`: returns a new sorted array using Ruby comparison semantics
         * (numeric order for numbers, UTF-16 code unit order for strings, lexicographical for arrays,
         * or custom comparator). Throws `ArgumentError` on incomparable mixed types without a comparator.
         * Native `Array.prototype.sort()` is left untouched.
         *
         * @example
         *      [10, 2, 1].rb_sort() // => [1, 2, 10]
         *
         * @param {function(any, any): number} [comparator]
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-sort
         */
        rb_sort(comparator) {
        }

        /**
         * Ruby mirror of `Array#sort!`: sorts `this` in place using Ruby comparison semantics and returns `this`.
         * Throws `ArgumentError` on incomparable mixed types without a comparator.
         *
         * @example
         *      [10, 2, 1].rb_sort__b() // => [1, 2, 10]
         *
         * @param {function(any, any): number} [comparator]
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-sort-21
         */
        rb_sort__b(comparator) {
        }

        /**
         * Ruby mirror of `Array#each`: calls `loop_function` once for each element, passing that element.
         * Breaks on `return false`. Returns `this`.
         *
         * @example
         *      [1, 2, 3].rb_each((x) => console.log(x)) // => [1, 2, 3]
         *
         * @param {function(any): any} loop_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-each
         */
        rb_each(loop_function) {
        }

        /**
         * Ruby mirror of `Array#map`: returns a new array containing the results of invoking `map_function`
         * on each element. Native `Array.prototype.map()` is left untouched.
         *
         * @example
         *      [1, 2, 3].rb_map((x) => x * 2) // => [2, 4, 6]
         *
         * @param {function(any): any} map_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-map
         */
        rb_map(map_function) {
        }

        /**
         * Ruby mirror of `Array#collect`: alias of `rb_map()`.
         *
         * @example
         *      [1, 2, 3].rb_collect((x) => x * 2) // => [2, 4, 6]
         *
         * @param {function(any): any} map_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-collect
         */
        rb_collect(map_function) {
        }

        /**
         * Ruby mirror of `Array#filter`: returns a new array containing all elements for which
         * `predicate_function` returns truthy. Native `Array.prototype.filter()` is left untouched.
         *
         * @example
         *      [1, 2, 3, 4].rb_filter((x) => x % 2 === 0) // => [2, 4]
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-filter
         */
        rb_filter(predicate_function) {
        }

        /**
         * Ruby mirror of `Array#select`: alias of `rb_filter()`.
         *
         * @example
         *      [1, 2, 3, 4].rb_select((x) => x % 2 === 0) // => [2, 4]
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-select
         */
        rb_select(predicate_function) {
        }

        /**
         * Ruby mirror of `Enumerable#find_all`: alias of `rb_filter()`.
         *
         * @example
         *      [1, 2, 3, 4].rb_find_all((x) => x % 2 === 0) // => [2, 4]
         *
         * @param {function(any): any} predicate_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-find_all
         */
        rb_find_all(predicate_function) {
        }

        /**
         * Ruby mirror of `Array#find`: returns the first element for which `predicate_function` returns truthy,
         * or calls `ifnone_fn` if provided, or returns `null`. Native `Array.prototype.find()` is left untouched.
         *
         * @example
         *      [1, 2, 3].rb_find((x) => x > 1) // => 2
         *      [1, 2].rb_find(() => 'none', (x) => x > 5) // => 'none'
         *
         * @param {function(): any} ifnone_or_predicate
         * @param {function(any): any} [predicate_function]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-find
         */
        rb_find(ifnone_or_predicate, predicate_function) {
        }

        /**
         * Ruby mirror of `Array#detect`: alias of `rb_find()`.
         *
         * @example
         *      [1, 2, 3].rb_detect((x) => x > 1) // => 2
         *
         * @param {function(): any} ifnone_or_predicate
         * @param {function(any): any} [predicate_function]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-detect
         */
        rb_detect(ifnone_or_predicate, predicate_function) {
        }

        /**
         * Ruby mirror of `Array#find_index`: returns the index of the first element matching `val_or_fn`,
         * or `null` if not found. Native `Array.prototype.findIndex()` is left untouched.
         *
         * @example
         *      [10, 20, 30].rb_find_index(20) // => 1
         *      [10, 20, 30].rb_find_index((x) => x > 15) // => 1
         *
         * @param {any|function(any): any} val_or_fn
         * @returns {number|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-find_index
         */
        rb_find_index(val_or_fn) {
        }

        /**
         * Ruby mirror of `Array#index`: alias of `rb_find_index()`.
         *
         * @example
         *      [10, 20, 30].rb_index(20) // => 1
         *
         * @param {any|function(any): any} val_or_fn
         * @returns {number|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-index
         */
        rb_index(val_or_fn) {
        }

        /**
         * Ruby mirror of `Array#rindex`: returns the index of the last element matching `val_or_fn`,
         * or `null` if not found.
         *
         * @example
         *      [10, 20, 10].rb_rindex(10) // => 2
         *
         * @param {any|function(any): any} val_or_fn
         * @returns {number|null}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-rindex
         */
        rb_rindex(val_or_fn) {
        }

        /**
         * Ruby mirror of `Array#rfind`: returns the last element for which `predicate_function` returns truthy,
         * or calls `ifnone_fn` if provided, or returns `null`.
         *
         * @example
         *      [1, 2, 3, 4].rb_rfind((x) => x % 2 === 0) // => 4
         *
         * @param {function(): any} ifnone_or_predicate
         * @param {function(any): any} [predicate_function]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-rfind
         */
        rb_rfind(ifnone_or_predicate, predicate_function) {
        }

        /**
         * Ruby mirror of `Array#include?`: returns `true` if `obj` is present in `this` (SameValueZero).
         * Native `Array.prototype.includes()` is left untouched.
         *
         * **Difference to Ruby:** Uses JavaScript `SameValueZero` identity rather than `==` for object/array elements.
         *
         * @example
         *      [1, 2, 3].rb_include__q(2) // => true
         *
         * @param {any} obj
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-include-3F
         */
        rb_include__q(obj) {
        }

        /**
         * Ruby mirror of `Enumerable#member?`: alias of `rb_include__q()`.
         *
         * **Difference to Ruby:** Uses JavaScript `SameValueZero` identity rather than `==` for object/array elements.
         *
         * @example
         *      [1, 2, 3].rb_member__q(2) // => true
         *
         * @param {any} obj
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-member-3F
         */
        rb_member__q(obj) {
        }

        /**
         * Ruby mirror of `Array#all?`: returns `true` if all elements match `arg_or_fn`
         * (or are Ruby-truthy when omitted).
         *
         * @example
         *      [1, 2, 3].rb_all__q((x) => x > 0) // => true
         *
         * @param {any|function(any): any} [arg_or_fn]
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-all-3F
         */
        rb_all__q(arg_or_fn) {
        }

        /**
         * Ruby mirror of `Array#any?`: returns `true` if any element matches `arg_or_fn`
         * (or is Ruby-truthy when omitted).
         *
         * @example
         *      [1, 2, 3].rb_any__q((x) => x > 2) // => true
         *
         * @param {any|function(any): any} [arg_or_fn]
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-any-3F
         */
        rb_any__q(arg_or_fn) {
        }

        /**
         * Ruby mirror of `Array#slice`: returns element at `start` (or `null` if out of range),
         * or subarray of `length` elements starting at `start` (supports negative `start`).
         * Native `Array.prototype.slice()` is left untouched.
         *
         * @example
         *      [1, 2, 3, 4].rb_slice(1, 2) // => [2, 3]
         *      [1, 2, 3].rb_slice(10) // => null
         *
         * @param {number} start
         * @param {number} [length]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-slice
         */
        rb_slice(start, length) {
        }

        /**
         * Ruby mirror of `Enumerable#flat_map`: returns a new array with the concatenated results
         * of running `map_function` once for every element. Native `Array.prototype.flatMap()` is left untouched.
         *
         * @example
         *      [1, 2, 3].rb_flat_map((x) => [x, -x]) // => [1, -1, 2, -2, 3, -3]
         *
         * @param {function(any): any} map_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-flat_map
         */
        rb_flat_map(map_function) {
        }

        /**
         * Ruby mirror of `Enumerable#collect_concat`: alias of `rb_flat_map()`.
         *
         * @example
         *      [1, 2, 3].rb_collect_concat((x) => [x, -x]) // => [1, -1, 2, -2, 3, -3]
         *
         * @param {function(any): any} map_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-collect_concat
         */
        rb_collect_concat(map_function) {
        }

        /**
         * Ruby mirror of `Enumerable#reduce`: combines all elements by applying a binary operation
         * specified by a callback or operator string (`'+'`, `'-'`, `'*'`, `'/'`), with optional initial value.
         * Native `Array.prototype.reduce()` is left untouched.
         *
         * @example
         *      [1, 2, 3].rb_reduce((acc, x) => acc + x) // => 6
         *      [1, 2, 3].rb_reduce(10, '+') // => 16
         *
         * @param {any|function(any, any): any|string} initial_or_fn
         * @param {function(any, any): any|string} [fn_or_op]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-reduce
         */
        rb_reduce(initial_or_fn, fn_or_op) {
        }

        /**
         * Ruby mirror of `Enumerable#inject`: alias of `rb_reduce()`.
         *
         * @example
         *      [1, 2, 3].rb_inject(10, (acc, x) => acc + x) // => 16
         *
         * @param {any|function(any, any): any|string} initial_or_fn
         * @param {function(any, any): any|string} [fn_or_op]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-inject
         */
        rb_inject(initial_or_fn, fn_or_op) {
        }

        /**
         * Ruby mirror of `Enumerable#entries`: returns a shallow copy of `this`.
         * Native `Array.prototype.entries()` is left untouched.
         *
         * @example
         *      [1, 2, 3].rb_entries() // => [1, 2, 3]
         *
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-entries
         */
        rb_entries() {
        }

        /**
         * Ruby mirror of `Array#length`: returns the number of elements in `this`.
         *
         * @example
         *      [1, 2, 3].rb_length() // => 3
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-length
         */
        rb_length() {
        }

        /**
         * Ruby mirror of `Array#size`: alias of `rb_length()`.
         *
         * @example
         *      [1, 2, 3].rb_size() // => 3
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-size
         */
        rb_size() {
        }

        /**
         * Ruby mirror of `Array#join`: returns a string created by converting each element to a string,
         * recursively flattening nested arrays, separated by `separator` (defaults to `''`).
         * Native `Array.prototype.join()` is left untouched.
         *
         * @example
         *      [1, [2, 3]].rb_join('-') // => '1-2-3'
         *      [1, 2, 3].rb_join() // => '123'
         *
         * @param {string} [separator='']
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-join
         */
        rb_join(separator) {
        }

        /**
         * Ruby mirror of `Array#concat`: appends the elements of `other_arrays` to `this` in place
         * and returns `this`. Native `Array.prototype.concat()` is left untouched.
         *
         * @example
         *      [1, 2].rb_concat([3, 4], [5]) // => [1, 2, 3, 4, 5]
         *
         * @param {...Array<any>} other_arrays
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-concat
         */
        rb_concat(...other_arrays) {
        }

        /**
         * Ruby mirror of `Array#push`: appends `objs` to `this` in place and returns `this`.
         * Native `Array.prototype.push()` is left untouched.
         *
         * @example
         *      [1, 2].rb_push(3, 4) // => [1, 2, 3, 4]
         *
         * @param {...any} objs
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-push
         */
        rb_push(...objs) {
        }

        /**
         * Ruby mirror of `Array#append`: alias of `rb_push()`.
         *
         * @example
         *      [1, 2].rb_append(3, 4) // => [1, 2, 3, 4]
         *
         * @param {...any} objs
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-append
         */
        rb_append(...objs) {
        }

        /**
         * Ruby mirror of `Array#pop`: removes and returns the last element (or `null` if empty),
         * or the last `n` elements as an array if `n` is given. Native `Array.prototype.pop()` is left untouched.
         *
         * @example
         *      [1, 2, 3].rb_pop() // => 3
         *      [1, 2, 3].rb_pop(2) // => [2, 3]
         *
         * @param {number} [n]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-pop
         */
        rb_pop(n) {
        }

        /**
         * Ruby mirror of `Array#shift`: removes and returns the first element (or `null` if empty),
         * or the first `n` elements as an array if `n` is given. Native `Array.prototype.shift()` is left untouched.
         *
         * @example
         *      [1, 2, 3].rb_shift() // => 1
         *      [1, 2, 3].rb_shift(2) // => [1, 2]
         *
         * @param {number} [n]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-shift
         */
        rb_shift(n) {
        }

        /**
         * Ruby mirror of `Array#unshift`: prepends `objs` to the front of `this` in place and returns `this`.
         * Native `Array.prototype.unshift()` is left untouched.
         *
         * @example
         *      [1, 2].rb_unshift(-1, 0) // => [-1, 0, 1, 2]
         *
         * @param {...any} objs
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-unshift
         */
        rb_unshift(...objs) {
        }

        /**
         * Ruby mirror of `Array#prepend`: alias of `rb_unshift()`.
         *
         * @example
         *      [1, 2].rb_prepend(-1, 0) // => [-1, 0, 1, 2]
         *
         * @param {...any} objs
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-prepend
         */
        rb_prepend(...objs) {
        }

        /**
         * Ruby mirror of `Array#fill`: fills selected elements of `this` in place with `obj` or
         * callback results and returns `this`. Native `Array.prototype.fill()` is left untouched.
         *
         * @example
         *      [1, 2, 3].rb_fill('x', 1, 2) // => [1, 'x', 'x']
         *      [1, 2, 3].rb_fill((i) => i * 10) // => [0, 10, 20]
         *
         * @param {any} arg1
         * @param {any} [arg2]
         * @param {any} [arg3]
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-fill
         */
        rb_fill(arg1, arg2, arg3) {
        }

        /**
         * Ruby mirror of `Array#at`: returns the element at `index` (supports negative indices)
         * or `null` if out of bounds. Native `Array.prototype.at()` is left untouched.
         *
         * @example
         *      [1, 2, 3].rb_at(-1) // => 3
         *      [1, 2, 3].rb_at(5) // => null
         *
         * @param {number} index
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Array.html#method-i-at
         */
        rb_at(index) {
        }
    }
});
/* v8 ignore stop */
//<!-- /DOC -->//

/**
 * @callback eachArrayLoopCallback
 * @param {any} value
 * @param {number} index
 */

var _RubyNiceArray = (function () {
    function _assertMinArgs(given, min, expected_str) {
        if (given < min) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${given}, expected ${expected_str}))`);
        }
    }

    function _assertFunction(fn, given_on_missing, expected_on_missing) {
        if (typeof fn === 'undefined') {
            throw new Error(`ArgumentError (wrong number of arguments (given ${given_on_missing || 0}, expected ${expected_on_missing || '1'}))`);
        }
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
    }

    function _assertOptionalFunction(fn) {
        if (typeof fn !== 'undefined' && typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
    }

    function _assertArray(val) {
        if (!Typifier.isArray(val)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(val)} into Array)`);
        }
    }

    function _toInteger(val) {
        if (typeof val !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${val === null ? 'nil' : typeof val} into Integer)`);
        }
        if (!Number.isFinite(val)) {
            throw new Error(`RangeError (float ${val} out of range of integer)`);
        }
        const t = Math.trunc(val);
        return t === 0 ? 0 : t;
    }

    function _sameValueZero(a, b) {
        return a === b || (Number.isNaN(a) && Number.isNaN(b));
    }

    function _isRubyTruthy(val) {
        return val !== false && val !== null && val !== undefined;
    }

    function _matchesPattern(pattern, elem) {
        if (Typifier.isRegExp(pattern)) {
            if (typeof elem !== 'string') {
                return false;
            }
            if (pattern.global || pattern.sticky) {
                pattern.lastIndex = 0;
            }
            return pattern.test(elem);
        }
        return _sameValueZero(pattern, elem);
    }

    function _compareRubyValues(a, b) {
        if (typeof a === 'number' && typeof b === 'number') {
            if (Number.isNaN(a) || Number.isNaN(b)) {
                throw new Error('ArgumentError (comparison of Float with Float failed)');
            }
            return a < b ? -1 : (a > b ? 1 : 0);
        }
        if (typeof a === 'string' && typeof b === 'string') {
            return a < b ? -1 : (a > b ? 1 : 0);
        }
        if (a instanceof Date && b instanceof Date) {
            const ta = a.getTime();
            const tb = b.getTime();
            if (Number.isNaN(ta) || Number.isNaN(tb)) {
                throw new Error('ArgumentError (comparison of Date with Date failed)');
            }
            return ta < tb ? -1 : (ta > tb ? 1 : 0);
        }
        if (Array.isArray(a) && Array.isArray(b)) {
            const min_len = Math.min(a.length, b.length);
            for (let i = 0; i < min_len; ++i) {
                const cmp = _compareRubyValues(a[i], b[i]);
                if (cmp !== 0) {
                    return cmp;
                }
            }
            return a.length < b.length ? -1 : (a.length > b.length ? 1 : 0);
        }
        if (a === b && !Number.isNaN(a)) {
            return 0;
        }
        throw new Error(`ArgumentError (comparison of ${Typifier.getType(a)} with ${Typifier.getType(b)} failed)`);
    }

    function _validateComparatorResult(res) {
        if (typeof res !== 'number' || Number.isNaN(res)) {
            throw new Error(`ArgumentError (comparison failed: comparator returned ${res === null ? 'nil' : typeof res})`);
        }
        return res;
    }

    function _formatToS(val, seen) {
        if (typeof val === 'string') {
            return JSON.stringify(val);
        }
        if (val === null) {
            return 'null';
        }
        if (val === undefined) {
            return 'undefined';
        }
        if (Array.isArray(val)) {
            if (seen.has(val)) {
                return '[...]';
            }
            seen.add(val);
            const inner = val.map((item) => _formatToS(item, seen)).join(', ');
            seen.delete(val);
            return `[${inner}]`;
        }
        if (typeof val === 'object') {
            try {
                return JSON.stringify(val);
            } catch {
                return String(val);
            }
        }
        return String(val);
    }

    function _flattenRecursive(array, max_depth) {
        const result = [];
        for (let i = 0; i < array.length; ++i) {
            const el = array[i];
            if (Typifier.isArray(el) && max_depth !== 0) {
                const next_depth = max_depth < 0 ? -1 : max_depth - 1;
                const inner = _flattenRecursive(el, next_depth);
                for (let j = 0; j < inner.length; ++j) {
                    result.push(inner[j]);
                }
            } else {
                result.push(el);
            }
        }
        return result;
    }

    function _bsearchCore(arr, predicate_function, return_index) {
        _assertFunction(predicate_function);
        let low = 0;
        let high = arr.length;
        let satisfied_index = null;
        let mode = null; // 'min' | 'any'
        while (low < high) {
            const mid = low + Math.floor((high - low) / 2);
            const res = predicate_function(arr[mid]);
            if (typeof res === 'number') {
                if (Number.isNaN(res)) {
                    throw new Error('TypeError (wrong argument type NaN (must be numeric, true, false or nil))');
                }
                if (mode === 'min') {
                    throw new Error('TypeError (wrong argument type Number (expected boolean))');
                }
                mode = 'any';
                if (res === 0) {
                    return return_index ? mid : arr[mid];
                } else if (res < 0) {
                    high = mid;
                } else {
                    low = mid + 1;
                }
            } else if (res === true || res === false || res === null || res === undefined) {
                if (mode === 'any') {
                    throw new Error('TypeError (wrong argument type Boolean (expected numeric))');
                }
                mode = 'min';
                if (res === true) {
                    satisfied_index = mid;
                    high = mid;
                } else {
                    low = mid + 1;
                }
            } else {
                throw new Error(`TypeError (wrong argument type ${Typifier.getType(res)} (must be numeric, true, false or nil))`);
            }
        }
        if (satisfied_index !== null) {
            return return_index ? satisfied_index : arr[satisfied_index];
        }
        return null;
    }

    return {
        _assertMinArgs,
        _assertFunction,
        _assertOptionalFunction,
        _assertArray,
        _toInteger,
        _sameValueZero,
        _isRubyTruthy,
        _matchesPattern,
        _compareRubyValues,
        _validateComparatorResult,
        _formatToS,
        _flattenRecursive,
        _bsearchCore,
    };
})();

var {
    _assertMinArgs,
    _assertFunction,
    _assertOptionalFunction,
    _assertArray,
    _toInteger,
    _sameValueZero,
    _isRubyTruthy,
    _matchesPattern,
    _compareRubyValues,
    _validateComparatorResult,
    _formatToS,
    _flattenRecursive,
    _bsearchCore,
} = _RubyNiceArray;

    RubyNice.definePatchMethod(Array.prototype, 'flatten', 'flatten', function flatten(level) {
        let max_depth = -1;
        if (typeof level !== 'undefined' && level !== null) {
            max_depth = _toInteger(level);
            if (max_depth < 0) {
                max_depth = -1;
            }
        }
        return _flattenRecursive(this, max_depth);
    });

    RubyNice.definePatchMethod(Array.prototype, 'flattenBang', 'flatten!', function flattenBang(level) {
        let max_depth = -1;
        if (typeof level !== 'undefined' && level !== null) {
            max_depth = _toInteger(level);
            if (max_depth === 0) {
                return null;
            }
            if (max_depth < 0) {
                max_depth = -1;
            }
        }
        let has_nested = false;
        for (let i = 0; i < this.length; ++i) {
            if (Typifier.isArray(this[i])) {
                has_nested = true;
                break;
            }
        }
        if (!has_nested) {
            return null;
        } else {
            const flattened = _flattenRecursive(this, max_depth);
            this.length = 0;
            for (let i = 0; i < flattened.length; ++i) {
                this.push(flattened[i]);
            }
            return this;
        }
    });

    function _selectExtreme(arr, direction, args) {
        if (args.length > 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${args.length}, expected 0..2))`);
        }
        const n_or_cmp = args[0];
        let has_count = false;
        let count = 0;
        let cmp = null;

        if (args.length === 1) {
            if (typeof n_or_cmp === 'function') {
                cmp = n_or_cmp;
            } else if (n_or_cmp !== null && n_or_cmp !== undefined) {
                has_count = true;
                count = _toInteger(n_or_cmp);
            }
        } else if (args.length === 2) {
            const comparator = args[1];
            if (typeof comparator !== 'function') {
                throw new Error(`TypeError (expected a function, got ${typeof comparator})`);
            }
            cmp = comparator;
            if (n_or_cmp !== null && n_or_cmp !== undefined) {
                has_count = true;
                count = _toInteger(n_or_cmp);
            }
        }

        if (has_count && count < 0) {
            throw new Error(`ArgumentError (negative size (${count}))`);
        }

        const compare = cmp
            ? (a, b) => _validateComparatorResult(cmp(a, b))
            : _compareRubyValues;

        if (!has_count) {
            if (arr.length === 0) {
                return null;
            } else {
                let best = arr[0];
                for (let i = 1; i < arr.length; ++i) {
                    const candidate = arr[i];
                    const res = compare(candidate, best);
                    if (direction > 0 ? res > 0 : res < 0) {
                        best = candidate;
                    }
                }
                return best;
            }
        } else if (count === 0 || arr.length === 0) {
            return [];
        } else {
            const indexed = arr.map((elem, idx) => ({ elem, idx }));
            indexed.sort((a, b) => {
                const res = direction > 0 ? compare(b.elem, a.elem) : compare(a.elem, b.elem);
                return res !== 0 ? res : (a.idx - b.idx);
            });
            return indexed.slice(0, count).map((entry) => entry.elem);
        }
    }

    RubyNice.definePatchMethod(Array.prototype, 'getMax', 'max', function getMax(n_or_cmp, comparator) {
        return _selectExtreme(this, 1, arguments);
    });

    RubyNice.definePatchMethod(Array.prototype, 'getMin', 'min', function getMin(n_or_cmp, comparator) {
        return _selectExtreme(this, -1, arguments);
    });

    RubyNice.definePatchMethod(Array.prototype, 'maxBy', 'max_by', function maxBy(n_or_fn, key_function) {
        _assertMinArgs(arguments.length, 1, '1..2');
        if (typeof n_or_fn === 'function') {
            if (arguments.length > 1) {
                throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 0..1))`);
            } else if (this.length === 0) {
                return null;
            } else {
                let best_elem = this[0];
                let best_key = n_or_fn(this[0]);
                for (let i = 1; i < this.length; ++i) {
                    const candidate = this[i];
                    const candidate_key = n_or_fn(candidate);
                    if (_compareRubyValues(candidate_key, best_key) > 0) {
                        best_elem = candidate;
                        best_key = candidate_key;
                    }
                }
                return best_elem;
            }
        } else {
            const count = _toInteger(n_or_fn);
            if (count < 0) {
                throw new Error('ArgumentError (negative size)');
            }
            _assertFunction(key_function, 1, '2');
            if (count === 0 || this.length === 0) {
                return [];
            } else {
                const pairs = this.map((elem, idx) => ({ elem, key: key_function(elem), idx }));
                pairs.sort((a, b) => _compareRubyValues(b.key, a.key) || (a.idx - b.idx));
                return pairs.slice(0, count).map((p) => p.elem);
            }
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'minBy', 'min_by', function minBy(n_or_fn, key_function) {
        _assertMinArgs(arguments.length, 1, '1..2');
        if (typeof n_or_fn === 'function') {
            if (arguments.length > 1) {
                throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 0..1))`);
            } else if (this.length === 0) {
                return null;
            } else {
                let best_elem = this[0];
                let best_key = n_or_fn(this[0]);
                for (let i = 1; i < this.length; ++i) {
                    const candidate = this[i];
                    const candidate_key = n_or_fn(candidate);
                    if (_compareRubyValues(candidate_key, best_key) < 0) {
                        best_elem = candidate;
                        best_key = candidate_key;
                    }
                }
                return best_elem;
            }
        } else {
            const count = _toInteger(n_or_fn);
            if (count < 0) {
                throw new Error('ArgumentError (negative size)');
            }
            _assertFunction(key_function, 1, '2');
            if (count === 0 || this.length === 0) {
                return [];
            } else {
                const pairs = this.map((elem, idx) => ({ elem, key: key_function(elem), idx }));
                pairs.sort((a, b) => _compareRubyValues(a.key, b.key) || (a.idx - b.idx));
                return pairs.slice(0, count).map((p) => p.elem);
            }
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'minmax', 'minmax', function minmax(comparator) {
        _assertOptionalFunction(comparator);
        if (this.length === 0) {
            return [null, null];
        } else {
            let min_el = this[0];
            let max_el = this[0];
            for (let i = 1; i < this.length; ++i) {
                const el = this[i];
                const cmp_min = comparator ? _validateComparatorResult(comparator(el, min_el)) : _compareRubyValues(el, min_el);
                if (cmp_min < 0) {
                    min_el = el;
                }
                const cmp_max = comparator ? _validateComparatorResult(comparator(el, max_el)) : _compareRubyValues(el, max_el);
                if (cmp_max > 0) {
                    max_el = el;
                }
            }
            return [min_el, max_el];
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'minmaxBy', 'minmax_by', function minmaxBy(key_function) {
        _assertFunction(key_function);
        if (this.length === 0) {
            return [null, null];
        } else {
            let min_el = this[0];
            let max_el = this[0];
            let min_key = key_function(this[0]);
            let max_key = min_key;
            for (let i = 1; i < this.length; ++i) {
                const el = this[i];
                const key = key_function(el);
                if (_compareRubyValues(key, min_key) < 0) {
                    min_el = el;
                    min_key = key;
                }
                if (_compareRubyValues(key, max_key) > 0) {
                    max_el = el;
                    max_key = key;
                }
            }
            return [min_el, max_el];
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'sortBy', 'sort_by', function sortBy(key_function) {
        _assertFunction(key_function);
        const pairs = this.map((elem, idx) => ({ elem, key: key_function(elem), idx }));
        pairs.sort((a, b) => _compareRubyValues(a.key, b.key) || (a.idx - b.idx));
        return pairs.map((p) => p.elem);
    });

    RubyNice.definePatchMethod(Array.prototype, 'sortByBang', 'sort_by!', function sortByBang(key_function) {
        _assertFunction(key_function);
        const pairs = this.map((elem, idx) => ({ elem, key: key_function(elem), idx }));
        pairs.sort((a, b) => _compareRubyValues(a.key, b.key) || (a.idx - b.idx));
        for (let i = 0; i < pairs.length; ++i) {
            this[i] = pairs[i].elem;
        }
        return this;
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
        } else {
            this.length = 0;
            for (let i = 0; i < kept.length; ++i) {
                this.push(kept[i]);
            }
            return this;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'uniq', 'uniq', function uniq(key_function) {
        _assertOptionalFunction(key_function);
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
        _assertOptionalFunction(key_function);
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
        } else {
            this.length = 0;
            for (let i = 0; i < kept.length; ++i) {
                this.push(kept[i]);
            }
            return this;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'sum', 'sum', function sum(init_or_fn, map_function) {
        _assertOptionalFunction(map_function);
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
        _assertMinArgs(arguments.length, 1, '1');
        const slice_size = _toInteger(n);
        if (slice_size <= 0) {
            throw new Error('ArgumentError (invalid slice size)');
        }
        _assertOptionalFunction(loop_function);
        if (typeof loop_function === 'function') {
            for (let i = 0; i < this.length; i += slice_size) {
                if (loop_function(this.slice(i, i + slice_size)) === false) {
                    break;
                }
            }
            return this;
        } else {
            const result = [];
            for (let i = 0; i < this.length; i += slice_size) {
                result.push(this.slice(i, i + slice_size));
            }
            return result;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'eachCons', 'each_cons', function eachCons(n, loop_function) {
        _assertMinArgs(arguments.length, 1, '1');
        const cons_size = _toInteger(n);
        if (cons_size <= 0) {
            throw new Error('ArgumentError (invalid size)');
        }
        _assertOptionalFunction(loop_function);
        if (typeof loop_function === 'function') {
            for (let i = 0; i <= this.length - cons_size; ++i) {
                if (loop_function(this.slice(i, i + cons_size)) === false) {
                    break;
                }
            }
            return this;
        } else {
            const result = [];
            for (let i = 0; i <= this.length - cons_size; ++i) {
                result.push(this.slice(i, i + cons_size));
            }
            return result;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'groupBy', 'group_by', function groupBy(key_function) {
        _assertFunction(key_function);
        const result = {};
        for (let i = 0; i < this.length; ++i) {
            const elem = this[i];
            const key = String(key_function(elem));
            if (!Object.hasOwn(result, key)) {
                Object.defineProperty(result, key, {
                    value: [elem],
                    writable: true,
                    enumerable: true,
                    configurable: true,
                });
            } else {
                result[key].push(elem);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'partition', 'partition', function partition(predicate_function) {
        _assertFunction(predicate_function);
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
                configurable: true,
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
        } else {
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
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'take', 'take', function take(n) {
        _assertMinArgs(arguments.length, 1, '1');
        const count = _toInteger(n);
        if (count < 0) {
            throw new Error('ArgumentError (attempt to take negative size)');
        }
        return this.slice(0, count);
    });

    RubyNice.definePatchMethod(Array.prototype, 'drop', 'drop', function drop(n) {
        _assertMinArgs(arguments.length, 1, '1');
        const count = _toInteger(n);
        if (count < 0) {
            throw new Error('ArgumentError (attempt to drop negative size)');
        }
        return this.slice(count);
    });

    RubyNice.definePatchMethod(Array.prototype, 'chunk', 'chunk', function chunk(key_function) {
        _assertFunction(key_function);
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
        _assertFunction(predicate_function);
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

    RubyNice.definePatchMethod(Array.prototype, 'shuffleBang', 'shuffle!', function shuffleBang() {
        for (let i = this.length - 1; i > 0; --i) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = this[i];
            this[i] = this[j];
            this[j] = tmp;
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'rotate', 'rotate', function rotate(count) {
        const n = typeof count !== 'undefined' ? _toInteger(count) : 1;
        const len = this.length;
        if (len === 0) {
            return [];
        } else {
            const k = ((n % len) + len) % len;
            return [...this.slice(k), ...this.slice(0, k)];
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'rotateBang', 'rotate!', function rotateBang(count) {
        const n = typeof count !== 'undefined' ? _toInteger(count) : 1;
        const len = this.length;
        if (len > 0) {
            const k = ((n % len) + len) % len;
            if (k !== 0) {
                const rotated = [...this.slice(k), ...this.slice(0, k)];
                for (let i = 0; i < len; ++i) {
                    this[i] = rotated[i];
                }
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'filterMap', 'filter_map', function filterMap(map_function) {
        _assertFunction(map_function);
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            const mapped = map_function(this[i]);
            if (_isRubyTruthy(mapped)) {
                result.push(mapped);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'count', 'count', function count(item_or_fn) {
        if (arguments.length === 0) {
            return this.length;
        } else if (typeof item_or_fn === 'function') {
            let total = 0;
            for (let i = 0; i < this.length; ++i) {
                if (item_or_fn(this[i])) {
                    total += 1;
                }
            }
            return total;
        } else {
            let total = 0;
            for (let i = 0; i < this.length; ++i) {
                if (_sameValueZero(this[i], item_or_fn)) {
                    total += 1;
                }
            }
            return total;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'hasNone', 'none?', function hasNone(arg_or_fn) {
        if (arguments.length === 0) {
            for (let i = 0; i < this.length; ++i) {
                if (_isRubyTruthy(this[i])) {
                    return false;
                }
            }
            return true;
        } else if (typeof arg_or_fn === 'function') {
            for (let i = 0; i < this.length; ++i) {
                if (arg_or_fn(this[i])) {
                    return false;
                }
            }
            return true;
        } else {
            for (let i = 0; i < this.length; ++i) {
                if (_matchesPattern(arg_or_fn, this[i])) {
                    return false;
                }
            }
            return true;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'hasOne', 'one?', function hasOne(arg_or_fn) {
        let matches = 0;
        if (arguments.length === 0) {
            for (let i = 0; i < this.length; ++i) {
                if (_isRubyTruthy(this[i])) {
                    matches += 1;
                    if (matches > 1) return false;
                }
            }
            return matches === 1;
        } else if (typeof arg_or_fn === 'function') {
            for (let i = 0; i < this.length; ++i) {
                if (arg_or_fn(this[i])) {
                    matches += 1;
                    if (matches > 1) return false;
                }
            }
            return matches === 1;
        } else {
            for (let i = 0; i < this.length; ++i) {
                if (_matchesPattern(arg_or_fn, this[i])) {
                    matches += 1;
                    if (matches > 1) return false;
                }
            }
            return matches === 1;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'eachWithObject', 'each_with_object', function eachWithObject(obj, loop_function) {
        _assertMinArgs(arguments.length, 2, '2');
        _assertFunction(loop_function, 1, '2');
        for (let i = 0; i < this.length; ++i) {
            if (loop_function(this[i], obj) === false) {
                break;
            }
        }
        return obj;
    });

    RubyNice.definePatchMethod(Array.prototype, 'takeWhile', 'take_while', function takeWhile(predicate_function) {
        _assertFunction(predicate_function);
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            if (!predicate_function(this[i])) {
                break;
            }
            result.push(this[i]);
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'dropWhile', 'drop_while', function dropWhile(predicate_function) {
        _assertFunction(predicate_function);
        let idx = 0;
        while (idx < this.length && predicate_function(this[idx])) {
            idx += 1;
        }
        return this.slice(idx);
    });

    RubyNice.definePatchMethod(Array.prototype, 'reverseEach', 'reverse_each', function reverseEach(loop_function) {
        _assertFunction(loop_function);
        for (let i = this.length - 1; i >= 0; --i) {
            if (loop_function(this[i]) === false) {
                break;
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'dig', 'dig', function dig(...keys) {
        _assertMinArgs(keys.length, 1, '1+');
        let current_value = this;
        for (let key_index = 0; key_index < keys.length; ++key_index) {
            if (current_value === null || current_value === undefined) {
                return null;
            }
            const key = keys[key_index];
            if (Typifier.isArray(current_value)) {
                let array_index = _toInteger(key);
                if (array_index < 0) {
                    array_index += current_value.length;
                }
                if (array_index < 0 || array_index >= current_value.length) {
                    return null;
                }
                current_value = current_value[array_index];
            } else if (Typifier.isObject(current_value)) {
                const prop_key = typeof key === 'symbol' ? key : String(key);
                if (!Object.hasOwn(current_value, prop_key)) {
                    return null;
                }
                current_value = current_value[prop_key];
            } else {
                throw new Error(`TypeError (${Typifier.getType(current_value)} does not have #dig method)`);
            }
        }
        return current_value === undefined ? null : current_value;
    });

    RubyNice.definePatchMethod(Array.prototype, 'fetch', 'fetch', function fetch(index, default_or_fn, fallback_fn) {
        _assertMinArgs(arguments.length, 1, '1..2');
        if (arguments.length >= 3) {
            _assertFunction(fallback_fn);
        }
        const idx = _toInteger(index);
        const normalized = idx < 0 ? idx + this.length : idx;
        if (normalized >= 0 && normalized < this.length) {
            return this[normalized];
        }
        if (typeof fallback_fn === 'function') {
            return fallback_fn(idx);
        }
        if (arguments.length >= 2) {
            return typeof default_or_fn === 'function' ? default_or_fn(idx) : default_or_fn;
        }
        throw new Error(`IndexError (index ${idx} outside of array bounds: -${this.length}...${this.length})`);
    });

    RubyNice.definePatchMethod(Array.prototype, 'valuesAt', 'values_at', function valuesAt(...indices) {
        const result = [];
        for (let i = 0; i < indices.length; ++i) {
            let idx = _toInteger(indices[i]);
            if (idx < 0) {
                idx += this.length;
            }
            result.push(idx >= 0 && idx < this.length ? this[idx] : null);
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'fetchValues', 'fetch_values', function fetchValues(...indices_and_optional_fn) {
        const indices = indices_and_optional_fn.slice();
        let fallback_fn = null;
        if (indices.length > 0 && typeof indices[indices.length - 1] === 'function') {
            fallback_fn = indices.pop();
        }
        const result = [];
        for (let i = 0; i < indices.length; ++i) {
            const idx = _toInteger(indices[i]);
            const normalized = idx < 0 ? idx + this.length : idx;
            if (normalized >= 0 && normalized < this.length) {
                result.push(this[normalized]);
            } else if (fallback_fn) {
                result.push(fallback_fn(idx));
            } else {
                throw new Error(`IndexError (index ${idx} outside of array bounds: -${this.length}...${this.length})`);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'deleteAt', 'delete_at', function deleteAt(index) {
        _assertMinArgs(arguments.length, 1, '1');
        let idx = _toInteger(index);
        if (idx < 0) {
            idx += this.length;
        }
        return (idx < 0 || idx >= this.length) ? null : this.splice(idx, 1)[0];
    });

    RubyNice.definePatchMethod(Array.prototype, 'delete', 'delete', function rbDelete(obj, fallback_fn) {
        _assertMinArgs(arguments.length, 1, '1');
        _assertOptionalFunction(fallback_fn);
        const kept = [];
        let deleted = false;
        let last_deleted;
        for (let i = 0; i < this.length; ++i) {
            if (_sameValueZero(this[i], obj)) {
                deleted = true;
                last_deleted = this[i];
            } else {
                kept.push(this[i]);
            }
        }
        if (!deleted) {
            return fallback_fn ? fallback_fn(obj) : null;
        } else {
            this.length = 0;
            for (let i = 0; i < kept.length; ++i) {
                this.push(kept[i]);
            }
            return last_deleted;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'deleteIf', 'delete_if', function deleteIf(predicate_function) {
        _assertFunction(predicate_function);
        const kept = [];
        for (let i = 0; i < this.length; ++i) {
            if (!predicate_function(this[i])) {
                kept.push(this[i]);
            }
        }
        this.length = 0;
        for (let i = 0; i < kept.length; ++i) {
            this.push(kept[i]);
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'keepIf', 'keep_if', function keepIf(predicate_function) {
        _assertFunction(predicate_function);
        const kept = [];
        for (let i = 0; i < this.length; ++i) {
            if (predicate_function(this[i])) {
                kept.push(this[i]);
            }
        }
        this.length = 0;
        for (let i = 0; i < kept.length; ++i) {
            this.push(kept[i]);
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'transpose', 'transpose', function transpose() {
        if (this.length === 0) {
            return [];
        }
        for (let i = 0; i < this.length; ++i) {
            _assertArray(this[i]);
        }
        const col_count = this[0].length;
        for (let i = 1; i < this.length; ++i) {
            if (this[i].length !== col_count) {
                throw new Error(`IndexError (element size differs (${this[i].length} should be ${col_count}))`);
            }
        }
        if (col_count === 0) {
            return [];
        }
        const result = [];
        for (let col = 0; col < col_count; ++col) {
            const row = [];
            for (let r = 0; r < this.length; ++r) {
                row.push(this[r][col]);
            }
            result.push(row);
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'union', 'union', function union(...other_arrays) {
        for (let j = 0; j < other_arrays.length; ++j) {
            _assertArray(other_arrays[j]);
        }
        const result = [];
        const seen = new Set();
        const sources = [this, ...other_arrays];
        for (let s = 0; s < sources.length; ++s) {
            const arr = sources[s];
            for (let i = 0; i < arr.length; ++i) {
                const el = arr[i];
                if (!seen.has(el)) {
                    seen.add(el);
                    result.push(el);
                }
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'intersection', 'intersection', function intersection(...other_arrays) {
        const sets = [];
        for (let j = 0; j < other_arrays.length; ++j) {
            _assertArray(other_arrays[j]);
            sets.push(new Set(other_arrays[j]));
        }
        const result = [];
        const seen = new Set();
        for (let i = 0; i < this.length; ++i) {
            const el = this[i];
            if (seen.has(el)) {
                continue;
            }
            let in_all = true;
            for (let j = 0; j < sets.length; ++j) {
                if (!sets[j].has(el)) {
                    in_all = false;
                    break;
                }
            }
            if (in_all) {
                seen.add(el);
                result.push(el);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'difference', 'difference', function difference(...other_arrays) {
        const excluded = new Set();
        for (let j = 0; j < other_arrays.length; ++j) {
            _assertArray(other_arrays[j]);
            const arr = other_arrays[j];
            for (let i = 0; i < arr.length; ++i) {
                excluded.add(arr[i]);
            }
        }
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            if (!excluded.has(this[i])) {
                result.push(this[i]);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'isIntersecting', 'intersect?', function isIntersecting(other_array) {
        _assertMinArgs(arguments.length, 1, '1');
        _assertArray(other_array);
        const [smaller, larger] = this.length <= other_array.length ? [this, other_array] : [other_array, this];
        const set = new Set(smaller);
        for (let i = 0; i < larger.length; ++i) {
            if (set.has(larger[i])) {
                return true;
            }
        }
        return false;
    });

    RubyNice.definePatchMethod(Array.prototype, 'combination', 'combination', function combination(n, loop_function) {
        _assertMinArgs(arguments.length, 1, '1');
        const k = _toInteger(n);
        _assertOptionalFunction(loop_function);
        const has_cb = typeof loop_function === 'function';
        if (k < 0 || k > this.length) {
            return has_cb ? this : [];
        }
        if (k === 0) {
            if (has_cb) {
                loop_function([]);
                return this;
            }
            return [[]];
        }
        const result = [];
        const current = [];
        let stopped = false;
        const backtrack = (start) => {
            if (stopped) return;
            if (current.length === k) {
                if (has_cb) {
                    if (loop_function(current.slice()) === false) {
                        stopped = true;
                    }
                } else {
                    result.push(current.slice());
                }
                return;
            }
            const limit = this.length - (k - current.length);
            for (let i = start; i <= limit; ++i) {
                current.push(this[i]);
                backtrack(i + 1);
                current.pop();
                if (stopped) return;
            }
        };
        backtrack(0);
        return has_cb ? this : result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'repeatedCombination', 'repeated_combination', function repeatedCombination(n, loop_function) {
        _assertMinArgs(arguments.length, 1, '1');
        const k = _toInteger(n);
        _assertOptionalFunction(loop_function);
        const has_cb = typeof loop_function === 'function';
        if (k < 0) {
            return has_cb ? this : [];
        }
        if (k === 0) {
            if (has_cb) {
                loop_function([]);
                return this;
            }
            return [[]];
        }
        if (this.length === 0) {
            return has_cb ? this : [];
        }
        const result = [];
        const current = [];
        let stopped = false;
        const backtrack = (start) => {
            if (stopped) return;
            if (current.length === k) {
                if (has_cb) {
                    if (loop_function(current.slice()) === false) {
                        stopped = true;
                    }
                } else {
                    result.push(current.slice());
                }
                return;
            }
            for (let i = start; i < this.length; ++i) {
                current.push(this[i]);
                backtrack(i);
                current.pop();
                if (stopped) return;
            }
        };
        backtrack(0);
        return has_cb ? this : result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'permutation', 'permutation', function permutation(n_or_fn, loop_function) {
        let k = this.length;
        let cb = null;
        if (typeof n_or_fn === 'function') {
            if (arguments.length > 1) {
                throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 0..1))`);
            }
            cb = n_or_fn;
        } else {
            if (typeof n_or_fn !== 'undefined' && n_or_fn !== null) {
                k = _toInteger(n_or_fn);
            }
            if (typeof loop_function !== 'undefined') {
                if (typeof loop_function !== 'function') {
                    throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
                }
                cb = loop_function;
            }
        }
        if (k < 0 || k > this.length) {
            return cb ? this : [];
        }
        if (k === 0) {
            if (cb) {
                cb([]);
                return this;
            }
            return [[]];
        }
        const result = [];
        const current = [];
        const used = new Array(this.length).fill(false);
        let stopped = false;
        const backtrack = () => {
            if (stopped) return;
            if (current.length === k) {
                if (cb) {
                    if (cb(current.slice()) === false) {
                        stopped = true;
                    }
                } else {
                    result.push(current.slice());
                }
                return;
            }
            for (let i = 0; i < this.length; ++i) {
                if (used[i]) continue;
                used[i] = true;
                current.push(this[i]);
                backtrack();
                current.pop();
                used[i] = false;
                if (stopped) return;
            }
        };
        backtrack();
        return cb ? this : result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'repeatedPermutation', 'repeated_permutation', function repeatedPermutation(n, loop_function) {
        _assertMinArgs(arguments.length, 1, '1');
        const k = _toInteger(n);
        _assertOptionalFunction(loop_function);
        const has_cb = typeof loop_function === 'function';
        if (k < 0) {
            return has_cb ? this : [];
        }
        if (k === 0) {
            if (has_cb) {
                loop_function([]);
                return this;
            }
            return [[]];
        }
        if (this.length === 0) {
            return has_cb ? this : [];
        }
        const result = [];
        const current = [];
        let stopped = false;
        const backtrack = () => {
            if (stopped) return;
            if (current.length === k) {
                if (has_cb) {
                    if (loop_function(current.slice()) === false) {
                        stopped = true;
                    }
                } else {
                    result.push(current.slice());
                }
                return;
            }
            for (let i = 0; i < this.length; ++i) {
                current.push(this[i]);
                backtrack();
                current.pop();
                if (stopped) return;
            }
        };
        backtrack();
        return has_cb ? this : result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'product', 'product', function product(...others_and_optional_cb) {
        const others = others_and_optional_cb.slice();
        let loop_function = null;
        if (others.length > 0 && typeof others[others.length - 1] === 'function') {
            loop_function = others.pop();
        }
        for (let j = 0; j < others.length; ++j) {
            _assertArray(others[j]);
        }
        const arrays = [this, ...others];
        for (let j = 0; j < arrays.length; ++j) {
            if (arrays[j].length === 0) {
                return loop_function ? this : [];
            }
        }
        const result = [];
        const current = new Array(arrays.length);
        let stopped = false;
        const backtrack = (depth) => {
            if (stopped) return;
            if (depth === arrays.length) {
                if (loop_function) {
                    if (loop_function(current.slice()) === false) {
                        stopped = true;
                    }
                } else {
                    result.push(current.slice());
                }
                return;
            }
            const arr = arrays[depth];
            for (let i = 0; i < arr.length; ++i) {
                current[depth] = arr[i];
                backtrack(depth + 1);
                if (stopped) return;
            }
        };
        backtrack(0);
        return loop_function ? this : result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'bsearch', 'bsearch', function bsearch(predicate_function) {
        return _bsearchCore(this, predicate_function, false);
    });

    RubyNice.definePatchMethod(Array.prototype, 'bsearchIndex', 'bsearch_index', function bsearchIndex(predicate_function) {
        return _bsearchCore(this, predicate_function, true);
    });

    const map_bang_fn = function mapBang(map_function) {
        _assertFunction(map_function);
        for (let i = 0; i < this.length; ++i) {
            this[i] = map_function(this[i]);
        }
        return this;
    };
    RubyNice.definePatchMethod(Array.prototype, 'mapBang', 'map!', map_bang_fn);
    RubyNice.definePatchMethod(Array.prototype, 'collectBang', 'collect!', map_bang_fn);

    const filter_bang_fn = function filterBang(predicate_function) {
        _assertFunction(predicate_function);
        const kept = [];
        for (let i = 0; i < this.length; ++i) {
            if (predicate_function(this[i])) {
                kept.push(this[i]);
            }
        }
        if (kept.length === this.length) {
            return null;
        } else {
            this.length = 0;
            for (let i = 0; i < kept.length; ++i) {
                this.push(kept[i]);
            }
            return this;
        }
    };
    RubyNice.definePatchMethod(Array.prototype, 'filterBang', 'filter!', filter_bang_fn);
    RubyNice.definePatchMethod(Array.prototype, 'selectBang', 'select!', filter_bang_fn);

    RubyNice.definePatchMethod(Array.prototype, 'rejectBang', 'reject!', function rejectBang(predicate_function) {
        _assertFunction(predicate_function);
        const kept = [];
        for (let i = 0; i < this.length; ++i) {
            if (!predicate_function(this[i])) {
                kept.push(this[i]);
            }
        }
        if (kept.length === this.length) {
            return null;
        } else {
            this.length = 0;
            for (let i = 0; i < kept.length; ++i) {
                this.push(kept[i]);
            }
            return this;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'sliceBang', 'slice!', function sliceBang(start, length) {
        _assertMinArgs(arguments.length, 1, '1..2');
        const s = _toInteger(start);
        if (arguments.length === 1) {
            const idx = s < 0 ? s + this.length : s;
            return (idx < 0 || idx >= this.length) ? null : this.splice(idx, 1)[0];
        } else {
            const len = _toInteger(length);
            if (len < 0) {
                return null;
            } else {
                const idx = s < 0 ? s + this.length : s;
                return (idx < 0 || idx > this.length) ? null : this.splice(idx, len);
            }
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'assoc', 'assoc', function assoc(obj) {
        _assertMinArgs(arguments.length, 1, '1');
        for (let i = 0; i < this.length; ++i) {
            const el = this[i];
            if (Array.isArray(el) && el.length > 0 && _sameValueZero(el[0], obj)) {
                return el;
            }
        }
        return null;
    });

    RubyNice.definePatchMethod(Array.prototype, 'rassoc', 'rassoc', function rassoc(obj) {
        _assertMinArgs(arguments.length, 1, '1');
        for (let i = 0; i < this.length; ++i) {
            const el = this[i];
            if (Array.isArray(el) && el.length > 1 && _sameValueZero(el[1], obj)) {
                return el;
            }
        }
        return null;
    });

    RubyNice.definePatchMethod(Array.prototype, 'clear', 'clear', function clear() {
        this.length = 0;
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'insert', 'insert', function insert(index, ...objs) {
        _assertMinArgs(arguments.length, 1, '1+');
        const raw_idx = _toInteger(index);
        let idx = raw_idx < 0 ? raw_idx + this.length + 1 : raw_idx;
        if (idx < 0) {
            throw new Error(`IndexError (index ${raw_idx} too small for array; minimum: -${this.length + 1})`);
        }
        if (objs.length === 0) {
            return this;
        }
        while (this.length < idx) {
            this.push(null);
        }
        this.splice(idx, 0, ...objs);
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'replace', 'replace', function replace(other_array) {
        _assertMinArgs(arguments.length, 1, '1');
        _assertArray(other_array);
        const copy = other_array.slice();
        this.length = 0;
        for (let i = 0; i < copy.length; ++i) {
            this.push(copy[i]);
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'cycle', 'cycle', function cycle(n_or_fn, loop_function) {
        let count = null;
        let fn;
        if (typeof n_or_fn === 'function') {
            if (arguments.length > 1) {
                throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 0..1))`);
            }
            fn = n_or_fn;
        } else {
            _assertMinArgs(arguments.length, 2, '1..2');
            if (n_or_fn !== null && typeof n_or_fn !== 'undefined') {
                count = _toInteger(n_or_fn);
            }
            _assertFunction(loop_function, 1, '2');
            fn = loop_function;
        }
        if (this.length === 0) {
            return null;
        }
        if (count !== null) {
            if (count <= 0) {
                return null;
            }
            for (let round = 0; round < count; ++round) {
                for (let i = 0; i < this.length; ++i) {
                    if (fn(this[i]) === false) {
                        return null;
                    }
                }
            }
            return null;
        }
        while (true) {
            for (let i = 0; i < this.length; ++i) {
                if (fn(this[i]) === false) {
                    return null;
                }
            }
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'eachIndex', 'each_index', function eachIndex(loop_function) {
        _assertFunction(loop_function);
        for (let i = 0; i < this.length; ++i) {
            if (loop_function(i) === false) {
                break;
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'grep', 'grep', function grep(pattern, map_function) {
        _assertMinArgs(arguments.length, 1, '1');
        _assertOptionalFunction(map_function);
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            if (_matchesPattern(pattern, this[i])) {
                result.push(map_function ? map_function(this[i]) : this[i]);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'grepV', 'grep_v', function grepV(pattern, map_function) {
        _assertMinArgs(arguments.length, 1, '1');
        _assertOptionalFunction(map_function);
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            if (!_matchesPattern(pattern, this[i])) {
                result.push(map_function ? map_function(this[i]) : this[i]);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'chunkWhile', 'chunk_while', function chunkWhile(predicate_function) {
        _assertFunction(predicate_function);
        if (this.length === 0) {
            return [];
        } else {
            const result = [[this[0]]];
            for (let i = 1; i < this.length; ++i) {
                if (predicate_function(this[i - 1], this[i])) {
                    result[result.length - 1].push(this[i]);
                } else {
                    result.push([this[i]]);
                }
            }
            return result;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'sliceBefore', 'slice_before', function sliceBefore(pattern_or_fn) {
        _assertMinArgs(arguments.length, 1, '1');
        if (this.length === 0) {
            return [];
        } else {
            const is_fn = typeof pattern_or_fn === 'function';
            const result = [];
            let current = null;
            for (let i = 0; i < this.length; ++i) {
                const elem = this[i];
                const matched = is_fn ? Boolean(pattern_or_fn(elem)) : _matchesPattern(pattern_or_fn, elem);
                if (matched || current === null) {
                    current = [elem];
                    result.push(current);
                } else {
                    current.push(elem);
                }
            }
            return result;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'sliceAfter', 'slice_after', function sliceAfter(pattern_or_fn) {
        _assertMinArgs(arguments.length, 1, '1');
        if (this.length === 0) {
            return [];
        } else {
            const is_fn = typeof pattern_or_fn === 'function';
            const result = [];
            let current = null;
            for (let i = 0; i < this.length; ++i) {
                const elem = this[i];
                if (current === null) {
                    current = [];
                    result.push(current);
                }
                current.push(elem);
                const matched = is_fn ? Boolean(pattern_or_fn(elem)) : _matchesPattern(pattern_or_fn, elem);
                if (matched) {
                    current = null;
                }
            }
            return result;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'sliceWhen', 'slice_when', function sliceWhen(predicate_function) {
        _assertFunction(predicate_function);
        if (this.length === 0) {
            return [];
        } else {
            const result = [[this[0]]];
            for (let i = 1; i < this.length; ++i) {
                if (predicate_function(this[i - 1], this[i])) {
                    result.push([this[i]]);
                } else {
                    result[result.length - 1].push(this[i]);
                }
            }
            return result;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, 'chain', 'chain', function chain(...other_arrays) {
        const result = this.slice();
        for (let j = 0; j < other_arrays.length; ++j) {
            _assertArray(other_arrays[j]);
            const arr = other_arrays[j];
            for (let i = 0; i < arr.length; ++i) {
                result.push(arr[i]);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'eachEntry', 'each_entry', function eachEntry(loop_function) {
        _assertFunction(loop_function);
        for (let i = 0; i < this.length; ++i) {
            if (loop_function(this[i]) === false) {
                break;
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'toA', 'to_a', function toA() {
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, 'toH', 'to_h', function toH(map_function) {
        _assertOptionalFunction(map_function);
        const result = {};
        for (let i = 0; i < this.length; ++i) {
            const pair = map_function ? map_function(this[i]) : this[i];
            if (!Typifier.isArray(pair)) {
                throw new Error(`TypeError (wrong element type ${Typifier.getType(pair)} at ${i} (expected array))`);
            }
            if (pair.length !== 2) {
                throw new Error(`ArgumentError (wrong array length at ${i} (expected 2, was ${pair.length}))`);
            }
            const raw_key = pair[0];
            const prop_key = typeof raw_key === 'symbol' ? raw_key : String(raw_key);
            Object.defineProperty(result, prop_key, {
                value: pair[1],
                writable: true,
                enumerable: true,
                configurable: true,
            });
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, 'toS', 'to_s', function toS() {
        return _formatToS(this, new Set());
    });

    // Colliding rb_* mirrors ONLY (js_name = null)

    RubyNice.definePatchMethod(Array.prototype, null, 'reverse', function rb_reverse() {
        return this.slice().reverse();
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'reverse!', function rb_reverse__b() {
        return Array.prototype.reverse.call(this);
    });

    const sort_bang_fn = function rb_sort__b(comparator) {
        _assertOptionalFunction(comparator);
        if (this.length <= 1) {
            return this;
        }
        const cmp = comparator
            ? (a, b) => _validateComparatorResult(comparator(a, b))
            : _compareRubyValues;
        return Array.prototype.sort.call(this, cmp);
    };
    RubyNice.definePatchMethod(Array.prototype, null, 'sort', function rb_sort(comparator) {
        return sort_bang_fn.call(this.slice(), comparator);
    });
    RubyNice.definePatchMethod(Array.prototype, null, 'sort!', sort_bang_fn);

    RubyNice.definePatchMethod(Array.prototype, null, 'each', function rb_each(loop_function) {
        _assertFunction(loop_function);
        for (let i = 0; i < this.length; ++i) {
            if (loop_function(this[i]) === false) {
                break;
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, null, ['map', 'collect'], function rb_map(map_function) {
        _assertFunction(map_function);
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            result.push(map_function(this[i]));
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, null, ['filter', 'select', 'find_all'], function rb_filter(predicate_function) {
        _assertFunction(predicate_function);
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            if (predicate_function(this[i])) {
                result.push(this[i]);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, null, ['find', 'detect'], function rb_find(ifnone_or_predicate, predicate_function) {
        _assertMinArgs(arguments.length, 1, '1..2');
        let ifnone = null;
        let pred;
        if (arguments.length === 1) {
            pred = ifnone_or_predicate;
        } else {
            if (ifnone_or_predicate !== null && typeof ifnone_or_predicate !== 'undefined') {
                _assertFunction(ifnone_or_predicate);
            }
            ifnone = ifnone_or_predicate || null;
            pred = predicate_function;
        }
        _assertFunction(pred);
        for (let i = 0; i < this.length; ++i) {
            if (pred(this[i])) {
                return this[i];
            }
        }
        return ifnone ? ifnone() : null;
    });

    RubyNice.definePatchMethod(Array.prototype, null, ['find_index', 'index'], function rb_find_index(val_or_fn) {
        _assertMinArgs(arguments.length, 1, '1');
        if (typeof val_or_fn === 'function') {
            for (let i = 0; i < this.length; ++i) {
                if (val_or_fn(this[i])) {
                    return i;
                }
            }
            return null;
        } else {
            for (let i = 0; i < this.length; ++i) {
                if (_sameValueZero(this[i], val_or_fn)) {
                    return i;
                }
            }
            return null;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'rindex', function rb_rindex(val_or_fn) {
        _assertMinArgs(arguments.length, 1, '1');
        if (typeof val_or_fn === 'function') {
            for (let i = this.length - 1; i >= 0; --i) {
                if (val_or_fn(this[i])) {
                    return i;
                }
            }
            return null;
        } else {
            for (let i = this.length - 1; i >= 0; --i) {
                if (_sameValueZero(this[i], val_or_fn)) {
                    return i;
                }
            }
            return null;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'rfind', function rb_rfind(ifnone_or_predicate, predicate_function) {
        _assertMinArgs(arguments.length, 1, '1..2');
        let ifnone = null;
        let pred;
        if (arguments.length === 1) {
            pred = ifnone_or_predicate;
        } else {
            if (ifnone_or_predicate !== null && typeof ifnone_or_predicate !== 'undefined') {
                _assertFunction(ifnone_or_predicate);
            }
            ifnone = ifnone_or_predicate || null;
            pred = predicate_function;
        }
        _assertFunction(pred);
        for (let i = this.length - 1; i >= 0; --i) {
            if (pred(this[i])) {
                return this[i];
            }
        }
        return ifnone ? ifnone() : null;
    });

    RubyNice.definePatchMethod(Array.prototype, null, ['include?', 'member?'], function rb_include__q(obj) {
        _assertMinArgs(arguments.length, 1, '1');
        for (let i = 0; i < this.length; ++i) {
            if (_sameValueZero(this[i], obj)) {
                return true;
            }
        }
        return false;
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'all?', function rb_all__q(arg_or_fn) {
        if (arguments.length === 0) {
            for (let i = 0; i < this.length; ++i) {
                if (!_isRubyTruthy(this[i])) {
                    return false;
                }
            }
            return true;
        } else if (typeof arg_or_fn === 'function') {
            for (let i = 0; i < this.length; ++i) {
                if (!arg_or_fn(this[i])) {
                    return false;
                }
            }
            return true;
        } else {
            for (let i = 0; i < this.length; ++i) {
                if (!_matchesPattern(arg_or_fn, this[i])) {
                    return false;
                }
            }
            return true;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'any?', function rb_any__q(arg_or_fn) {
        if (arguments.length === 0) {
            for (let i = 0; i < this.length; ++i) {
                if (_isRubyTruthy(this[i])) {
                    return true;
                }
            }
            return false;
        } else if (typeof arg_or_fn === 'function') {
            for (let i = 0; i < this.length; ++i) {
                if (arg_or_fn(this[i])) {
                    return true;
                }
            }
            return false;
        } else {
            for (let i = 0; i < this.length; ++i) {
                if (_matchesPattern(arg_or_fn, this[i])) {
                    return true;
                }
            }
            return false;
        }
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'slice', function rb_slice(start, length) {
        _assertMinArgs(arguments.length, 1, '1..2');
        const s = _toInteger(start);
        if (arguments.length === 1) {
            const idx = s < 0 ? s + this.length : s;
            return (idx < 0 || idx >= this.length) ? null : this[idx];
        } else {
            const len = _toInteger(length);
            if (len < 0) {
                return null;
            } else {
                const idx = s < 0 ? s + this.length : s;
                return (idx < 0 || idx > this.length) ? null : this.slice(idx, idx + len);
            }
        }
    });

    RubyNice.definePatchMethod(Array.prototype, null, ['flat_map', 'collect_concat'], function rb_flat_map(map_function) {
        _assertFunction(map_function);
        const result = [];
        for (let i = 0; i < this.length; ++i) {
            const mapped = map_function(this[i]);
            if (Typifier.isArray(mapped)) {
                for (let j = 0; j < mapped.length; ++j) {
                    result.push(mapped[j]);
                }
            } else {
                result.push(mapped);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Array.prototype, null, ['reduce', 'inject'], function rb_reduce(initial_or_fn, fn_or_op) {
        _assertMinArgs(arguments.length, 1, '1..2');
        let has_init = false;
        let acc;
        let op_or_fn;
        if (arguments.length === 1) {
            op_or_fn = initial_or_fn;
        } else {
            has_init = true;
            acc = initial_or_fn;
            op_or_fn = fn_or_op;
        }
        let fn;
        if (typeof op_or_fn === 'function') {
            fn = op_or_fn;
        } else if (op_or_fn === '+') {
            fn = (a, b) => a + b;
        } else if (op_or_fn === '-') {
            fn = (a, b) => a - b;
        } else if (op_or_fn === '*') {
            fn = (a, b) => a * b;
        } else if (op_or_fn === '/') {
            fn = (a, b) => a / b;
        } else {
            throw new Error(`TypeError (${op_or_fn === null ? 'nil' : typeof op_or_fn} is not a function or supported operator)`);
        }
        let start_idx = 0;
        if (!has_init) {
            if (this.length === 0) {
                return null;
            }
            acc = this[0];
            start_idx = 1;
        }
        for (let i = start_idx; i < this.length; ++i) {
            acc = fn(acc, this[i]);
        }
        return acc;
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'entries', function rb_entries() {
        return this.slice();
    });

    RubyNice.definePatchMethod(Array.prototype, null, ['length', 'size'], function rb_length() {
        return this.length;
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'join', function rb_join(separator) {
        let sep = '';
        if (typeof separator !== 'undefined' && separator !== null) {
            if (typeof separator !== 'string') {
                throw new Error(`TypeError (no implicit conversion of ${typeof separator} into String)`);
            }
            sep = separator;
        }
        const parts = [];
        const collectParts = (arr, seen) => {
            if (seen.has(arr)) {
                throw new Error('ArgumentError (tried to flatten recursive array)');
            }
            seen.add(arr);
            for (let i = 0; i < arr.length; ++i) {
                const el = arr[i];
                if (Typifier.isArray(el)) {
                    collectParts(el, seen);
                } else if (el === null || typeof el === 'undefined') {
                    parts.push('');
                } else {
                    parts.push(String(el));
                }
            }
            seen.delete(arr);
        };
        collectParts(this, new Set());
        return parts.join(sep);
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'concat', function rb_concat(...other_arrays) {
        const snapshots = [];
        for (let j = 0; j < other_arrays.length; ++j) {
            _assertArray(other_arrays[j]);
            snapshots.push(other_arrays[j].slice());
        }
        for (let j = 0; j < snapshots.length; ++j) {
            const arr = snapshots[j];
            for (let i = 0; i < arr.length; ++i) {
                this.push(arr[i]);
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, null, ['push', 'append'], function rb_push(...objs) {
        for (let i = 0; i < objs.length; ++i) {
            this.push(objs[i]);
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'pop', function rb_pop(n) {
        if (arguments.length === 0) {
            return this.length === 0 ? null : Array.prototype.pop.call(this);
        } else {
            const count = _toInteger(n);
            if (count < 0) {
                throw new Error('ArgumentError (negative array size)');
            } else if (count === 0 || this.length === 0) {
                return [];
            } else {
                const start = Math.max(0, this.length - count);
                return this.splice(start, count);
            }
        }
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'shift', function rb_shift(n) {
        if (arguments.length === 0) {
            return this.length === 0 ? null : Array.prototype.shift.call(this);
        } else {
            const count = _toInteger(n);
            if (count < 0) {
                throw new Error('ArgumentError (negative array size)');
            } else if (count === 0 || this.length === 0) {
                return [];
            } else {
                return this.splice(0, count);
            }
        }
    });

    RubyNice.definePatchMethod(Array.prototype, null, ['unshift', 'prepend'], function rb_unshift(...objs) {
        Array.prototype.unshift.apply(this, objs);
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'fill', function rb_fill(arg1, arg2, arg3) {
        let fn = null;
        let args;
        if (arguments.length > 0 && typeof arguments[arguments.length - 1] === 'function') {
            fn = arguments[arguments.length - 1];
            args = Array.prototype.slice.call(arguments, 0, -1);
        } else {
            if (arguments.length === 0) {
                throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..3))');
            }
            args = Array.prototype.slice.call(arguments);
        }
        let val;
        let start_arg;
        let len_arg;
        if (fn) {
            if (args.length > 2) {
                throw new Error(`ArgumentError (wrong number of arguments (given ${args.length}, expected 0..2))`);
            }
            start_arg = args[0];
            len_arg = args[1];
        } else {
            if (args.length > 3) {
                throw new Error(`ArgumentError (wrong number of arguments (given ${args.length}, expected 1..3))`);
            }
            val = args[0];
            start_arg = args[1];
            len_arg = args[2];
        }
        let start = 0;
        if (typeof start_arg !== 'undefined' && start_arg !== null) {
            start = _toInteger(start_arg);
            if (start < 0) {
                start = Math.max(0, start + this.length);
            }
        }
        let end = this.length;
        if (typeof len_arg !== 'undefined' && len_arg !== null) {
            const len = _toInteger(len_arg);
            if (len <= 0) {
                return this;
            }
            end = start + len;
        }
        for (let i = start; i < end; ++i) {
            this[i] = fn ? fn(i) : val;
        }
        return this;
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'at', function rb_at(index) {
        _assertMinArgs(arguments.length, 1, '1');
        let idx = _toInteger(index);
        if (idx < 0) {
            idx += this.length;
        }
        return (idx < 0 || idx >= this.length) ? null : this[idx];
    });

    RubyNice.definePatchMethod(Array.prototype, null, 'last', Object.prototype.getLast);
    RubyNice.definePatchMethod(Array.prototype, null, 'sample', Object.prototype.getSample);

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = 'Array';
}
//<!-- /MODULE -->//
