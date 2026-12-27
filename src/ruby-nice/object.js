//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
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
    class Object {
        /**
         * Iterates over all elements of the object
         *
         * Breaks if returning false
         *
         * **Ruby alias:** `rb_each_with_index()`
         *
         * @example
         *      { a: 'one', b: 'two', c: 'three'}.eachWithIndex((key, value, index) => {
         *          if(condition) return false;
         *          console.log(key, value);
         *      })
         *
         * @param {eachObjectLoopCallback|eachArrayLoopCallback} loop_function
         * @returns {Object<any>} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-each_with_index
         */
        eachWithIndex(loop_function) {
        }

        /**
         * Maps over all first level elements of an object.
         * Nested objects, functions, and symbols are passed by shallow reference.
         *
         * **Ruby alias:** `rb_map()`
         *
         * @example
         *      { a: 'one', b: 'two', c: 'three'}.mapObject((key, value, index) => {
         *          return value;
         *      })
         *      // => ['one','two','three']
         *
         * @param {eachObjectLoopCallback} loop_function
         * @returns {Array<any>} new array of the callback results
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-map
         */
        mapObject(loop_function) {
        }

        /**
         * Filter over all first level elements of an object.
         * Nested objects, functions, and symbols are preserved by shallow reference in the new object.
         *
         * **Ruby aliases:** `rb_filter()`, `rb_select()`
         *
         * @example
         *      { a: 'one', b: 'two', c: 'three'}.filterObject((key, value, index) => {
         *          return value.length === 3;
         *      })
         *      // => {a: 'one', b: 'two'}
         *
         * @param {eachObjectLoopCallback} loop_function
         * @returns {Object} new object with the entries the callback returned truthy for
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-select
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-filter
         */
        filterObject(loop_function) {
        }

        /**
         * Returns the first element of the object
         *
         * **Ruby alias:** `rb_first()`
         *
         * @example
         *      { a: 'one', b: 'two', c: 'three'}.getFirst()
         *      // => { a: 'one' }
         *
         * @returns {Object}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-first
         */
        getFirst() {
        }

        /**
         * Returns the last element of the object
         *
         * @example
         *      { a: 'one', b: 'two', c: 'three'}.getLast()
         *      // => { c: 'three' }
         *
         * @returns {Object}
         */
        getLast() {
        }

        /**
         * Returns a random element of the object
         *
         * @example
         *      { a: 'one', b: 'two', c: 'three'}.getSample() // => { b: 'two' }
         *
         * @returns {Object}
         */
        getSample() {
        }

        /**
         * Returns a new object containing entries for which the callback returns falsy
         *
         * **Ruby alias:** `rb_reject()`
         *
         * @example
         *      { a: 1, b: 2, c: 3 }.rejectObject((key, value) => value > 1)
         *      // => { a: 1 }
         *
         * @param {eachObjectLoopCallback} loop_function
         * @returns {Object} new object without the rejected entries
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-reject
         */
        rejectObject(loop_function) {
        }

        /**
         * Returns a new object with all null and undefined values removed
         *
         * **Difference to Ruby:** Removes both `null` and `undefined` values.
         *
         * **Ruby alias:** `rb_compact()`
         *
         * @example
         *      { a: 1, b: null, c: false, d: undefined }.compactObject()
         *      // => { a: 1, c: false }
         *
         * @returns {Object} new object without nullish values
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-compact
         */
        compactObject() {
        }

        /**
         * Returns true if the object has no own enumerable keys
         *
         * **Ruby alias:** `rb_empty__q()`
         *
         * @example
         *      {}.isEmptyObject() // => true
         *      { a: 1 }.isEmptyObject() // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-empty-3F
         */
        isEmptyObject() {
        }

        /**
         * Returns a new object containing only the given own keys present in the object
         *
         * **Ruby alias:** `rb_slice()`
         *
         * @example
         *      { a: 1, b: 2, c: 3 }.sliceObject('c', 'a', 'missing')
         *      // => { c: 3, a: 1 }
         *
         * @param {...string} keys
         * @returns {Object} new object with only the selected keys
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-slice
         */
        sliceObject(...keys) {
        }

        /**
         * Returns a new object excluding the given keys
         *
         * **Ruby alias:** `rb_except()`
         *
         * @example
         *      { a: 1, b: 2, c: 3 }.exceptObject('b', 'missing')
         *      // => { a: 1, c: 3 }
         *
         * @param {...string} keys
         * @returns {Object} new object without the excluded keys
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-except
         */
        exceptObject(...keys) {
        }

        /**
         * Returns a new object with keys and values swapped
         *
         * **Difference to Ruby:** JavaScript object keys are coerced to strings.
         *
         * **Ruby alias:** `rb_invert()`
         *
         * @example
         *      { a: 1, b: 2, c: 1 }.invertObject()
         *      // => { '1': 'c', '2': 'b' }
         *
         * @returns {Object} new object with values as keys and keys as values
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-invert
         */
        invertObject() {
        }

        /**
         * Extracts the nested value specified by the sequence of keys
         *
         * **Ruby alias:** `rb_dig()`
         *
         * @example
         *      { a: { b: [10, 20, 30] } }.digObject('a', 'b', -1)
         *      // => 30
         *
         * @param {...(string|number)} keys
         * @returns {any} nested value or null if any intermediate key is missing or nullish
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-dig
         */
        digObject(...keys) {
        }

        /**
         * Returns a new object with keys transformed by a mapping object, callback, or both
         *
         * **Difference to Ruby:** JavaScript object keys are coerced to strings.
         *
         * **Ruby alias:** `rb_transform_keys()`
         *
         * @example
         *      { a: 1, b: 2 }.transformKeysObject((key) => key.toUpperCase())
         *      // => { A: 1, B: 2 }
         *      { a: 1, b: 2, c: 3 }.transformKeysObject({ a: 'x' }, (key) => `${key}!`)
         *      // => { x: 1, 'b!': 2, 'c!': 3 }
         *
         * @param {Object|eachObjectLoopCallback} map_or_fn
         * @param {eachObjectLoopCallback} [fallback_fn]
         * @returns {Object} new object with transformed keys
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-transform_keys
         */
        transformKeysObject(map_or_fn, fallback_fn) {
        }

        /**
         * Returns a new object with values transformed by the callback
         *
         * **Ruby alias:** `rb_transform_values()`
         *
         * @example
         *      { a: 1, b: 2 }.transformValuesObject((value) => value * 10)
         *      // => { a: 10, b: 20 }
         *
         * @param {transformValuesObjectCallback} loop_function
         * @returns {Object} new object with transformed values
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-transform_values
         */
        transformValuesObject(loop_function) {
        }

        /**
         * Returns the value for the given key, or a fallback value/callback result if missing, or throws KeyError
         *
         * **Ruby alias:** `rb_fetch()`
         *
         * @example
         *      { a: 1 }.fetchObject('a') // => 1
         *      { a: 1 }.fetchObject('b', 42) // => 42
         *      { a: 1 }.fetchObject('b', (key) => `missing:${key}`) // => 'missing:b'
         *
         * @param {string} key
         * @param {any} [default_or_fn]
         * @param {function} [fallback_fn]
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-fetch
         */
        fetchObject(key, default_or_fn, fallback_fn) {
        }

        /**
         * Returns true if the object has any entry matching an optional predicate or `[key, value]` pattern.
         * Without arguments, returns true if the object has at least one own enumerable key.
         *
         * **Ruby alias:** `rb_any__q()`
         *
         * @example
         *      {}.hasAnyObject() // => false
         *      { a: 1, b: 2 }.hasAnyObject((key, value) => value === 2) // => true
         *      { a: 1, b: 2 }.hasAnyObject(['b', 2]) // => true
         *
         * @param {eachObjectLoopCallback|Array|Function} [pattern_or_fn]
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-any-3F
         */
        hasAnyObject(pattern_or_fn) {
        }

        /**
         * Searches the object for the given own key and returns `[key, value]`, or `null` if not found.
         *
         * **Ruby alias:** `rb_assoc()`
         *
         * @example
         *      { a: 1, b: 2 }.assocObject('b') // => ['b', 2]
         *      { a: 1, b: 2 }.assocObject('z') // => null
         *
         * @param {string|number|symbol} key
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-assoc
         */
        assocObject(key) {
        }

        /**
         * Searches the object for the first entry whose value equals `value` and returns `[key, value]`, or `null`.
         *
         * **Ruby alias:** `rb_rassoc()`
         *
         * @example
         *      { a: 1, b: 2, c: 2 }.rassocObject(2) // => ['b', 2]
         *      { a: 1, b: 2 }.rassocObject(9) // => null
         *
         * @param {any} value
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-rassoc
         */
        rassocObject(value) {
        }

        /**
         * Removes all own enumerable key-value pairs from the object in place and returns the object.
         *
         * **Ruby alias:** `rb_clear()`
         *
         * @example
         *      const obj = { a: 1, b: 2 };
         *      obj.clearObject(); // => {}
         *
         * @returns {Object} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-clear
         */
        clearObject() {
        }

        /**
         * Removes all own entries with `null` or `undefined` values in place.
         * Returns itself if any entry was removed, or `null` if unchanged.
         *
         * **Difference to Ruby:** Removes both `null` and `undefined` values.
         *
         * **Ruby alias:** `rb_compact__b()`
         *
         * @example
         *      const obj = { a: 1, b: null };
         *      obj.compactBangObject(); // => { a: 1 }
         *      ({ a: 1 }).compactBangObject(); // => null
         *
         * @returns {Object|null}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-compact-21
         */
        compactBangObject() {
        }

        /**
         * Deletes every own entry for which the callback returns a Ruby-truthy value and returns the object.
         *
         * **Ruby alias:** `rb_delete_if()`
         *
         * @example
         *      { a: 1, b: 2, c: 3 }.deleteIfObject((key, value) => value >= 2)
         *      // => { a: 1 }
         *
         * @param {eachObjectLoopCallback} loop_function
         * @returns {Object} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-delete_if
         */
        deleteIfObject(loop_function) {
        }

        /**
         * Deletes every own entry for which the callback returns a Ruby-falsy value and returns the object.
         *
         * **Ruby alias:** `rb_keep_if()`
         *
         * @example
         *      { a: 1, b: 2, c: 3 }.keepIfObject((key, value) => value >= 2)
         *      // => { b: 2, c: 3 }
         *
         * @param {eachObjectLoopCallback} loop_function
         * @returns {Object} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-keep_if
         */
        keepIfObject(loop_function) {
        }

        /**
         * Deletes every own entry for which the callback returns a Ruby-falsy value.
         * Returns itself if any entry was removed, or `null` if unchanged.
         *
         * **Ruby aliases:** `rb_filter__b()`, `rb_select__b()`
         *
         * @example
         *      ({ a: 1, b: 2 }).filterBangObject((key, value) => value > 1) // => { b: 2 }
         *      ({ a: 2 }).filterBangObject((key, value) => value > 1) // => null
         *
         * @param {eachObjectLoopCallback} loop_function
         * @returns {Object|null}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-filter-21
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-select-21
         */
        filterBangObject(loop_function) {
        }

        /**
         * Deletes every own entry for which the callback returns a Ruby-truthy value.
         * Returns itself if any entry was removed, or `null` if unchanged.
         *
         * **Ruby alias:** `rb_reject__b()`
         *
         * @example
         *      ({ a: 1, b: 2 }).rejectBangObject((key, value) => value > 1) // => { a: 1 }
         *      ({ a: 1 }).rejectBangObject((key, value) => value > 1) // => null
         *
         * @param {eachObjectLoopCallback} loop_function
         * @returns {Object|null}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-reject-21
         */
        rejectBangObject(loop_function) {
        }

        /**
         * Calls `loop_function(key, value, index)` for each own entry and returns the object.
         * Stops iterating if the callback returns `false`.
         *
         * **Ruby alias:** `rb_each()`
         *
         * @example
         *      { a: 1, b: 2 }.eachObject((key, value) => console.log(key, value))
         *
         * @param {eachObjectLoopCallback} loop_function
         * @returns {Object} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-each
         */
        eachObject(loop_function) {
        }

        /**
         * Calls `loop_function(key, value, index)` for each own entry and returns the object.
         * Stops iterating if the callback returns `false`.
         *
         * **Ruby alias:** `rb_each_pair()`
         *
         * @example
         *      { a: 1, b: 2 }.eachPairObject((key, value) => console.log(key, value))
         *
         * @param {eachObjectLoopCallback} loop_function
         * @returns {Object} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-each_pair
         */
        eachPairObject(loop_function) {
        }

        /**
         * Calls `loop_function(key, index)` for each own key and returns the object.
         * Stops iterating if the callback returns `false`.
         *
         * **Ruby alias:** `rb_each_key()`
         *
         * @example
         *      { a: 1, b: 2 }.eachKeyObject((key) => console.log(key))
         *
         * @param {eachKeyObjectCallback} loop_function
         * @returns {Object} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-each_key
         */
        eachKeyObject(loop_function) {
        }

        /**
         * Calls `loop_function(value, index)` for each own value and returns the object.
         * Stops iterating if the callback returns `false`.
         *
         * **Ruby alias:** `rb_each_value()`
         *
         * @example
         *      { a: 1, b: 2 }.eachValueObject((value) => console.log(value))
         *
         * @param {eachValueObjectCallback} loop_function
         * @returns {Object} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-each_value
         */
        eachValueObject(loop_function) {
        }

        /**
         * Returns an array containing the values associated with the given keys.
         * An optional trailing callback function supplies fallback values for missing keys;
         * otherwise missing keys throw `KeyError`.
         *
         * **Ruby alias:** `rb_fetch_values()`
         *
         * @example
         *      { a: 1, b: 2 }.fetchValuesObject('b', 'a') // => [2, 1]
         *      { a: 1 }.fetchValuesObject('a', 'z', (key) => `missing:${key}`) // => [1, 'missing:z']
         *
         * @param {...any} keys_and_optional_fn
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-fetch_values
         */
        fetchValuesObject(...keys_and_optional_fn) {
        }

        /**
         * Returns a new array that is a one-dimensional flattening of the object's key-value pairs.
         * Only `Array` values are flattened recursively up to `level` (default `1`, negative flattens fully, `0` returns entries).
         *
         * **Ruby alias:** `rb_flatten()`
         *
         * @example
         *      { a: 1, b: [2, [3, 4]] }.flattenObject() // => ['a', 1, 'b', [2, [3, 4]]]
         *      { a: 1, b: [2, [3, 4]] }.flattenObject(2) // => ['a', 1, 'b', 2, [3, 4]]
         *      { a: 1, b: [2, [3, 4]] }.flattenObject(-1) // => ['a', 1, 'b', 2, 3, 4]
         *
         * @param {number} [level=1]
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-flatten
         */
        flattenObject(level) {
        }

        /**
         * Returns true if the given value is present for any own key in the object.
         *
         * **Ruby aliases:** `rb_has_value__q()`, `rb_value__q()`
         *
         * @example
         *      { a: 1, b: 2 }.hasValueObject(2) // => true
         *      { a: 1, b: 2 }.hasValueObject(9) // => false
         *
         * @param {any} value
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-has_value-3F
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-value-3F
         */
        hasValueObject(value) {
        }

        /**
         * Returns the first own key whose value equals `value`, or `null` if not found.
         *
         * **Ruby alias:** `rb_key()`
         *
         * @example
         *      { a: 1, b: 2, c: 2 }.keyObject(2) // => 'b'
         *      { a: 1, b: 2 }.keyObject(9) // => null
         *
         * @param {any} value
         * @returns {string|null}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-key
         */
        keyObject(value) {
        }

        /**
         * Returns the number of own enumerable key-value pairs in the object.
         *
         * **Ruby aliases:** `rb_size()`, `rb_length()`
         *
         * @example
         *      { a: 1, b: 2 }.sizeObject() // => 2
         *      {}.sizeObject() // => 0
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-size
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-length
         */
        sizeObject() {
        }

        /**
         * Replaces the own enumerable contents of the object with those of `other` in place and returns the object.
         *
         * **Ruby alias:** `rb_replace()`
         *
         * @example
         *      const obj = { a: 1 };
         *      obj.replaceObject({ x: 9 }); // => { x: 9 }
         *
         * @param {Object} other
         * @returns {Object} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-replace
         */
        replaceObject(other) {
        }

        /**
         * Removes the first own enumerable key-value pair and returns `[key, value]`, or `null` if empty.
         *
         * **Ruby alias:** `rb_shift()`
         *
         * @example
         *      const obj = { a: 1, b: 2 };
         *      obj.shiftObject(); // => ['a', 1]
         *      ({}).shiftObject(); // => null
         *
         * @returns {Array<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-shift
         */
        shiftObject() {
        }

        /**
         * Associates `value` with `key` on the object using `Object.defineProperty` and returns `value`.
         *
         * **Ruby alias:** `rb_store()`
         *
         * @example
         *      const obj = {};
         *      obj.storeObject('a', 42); // => 42
         *
         * @param {string|number|symbol} key
         * @param {any} value
         * @returns {any}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-store
         */
        storeObject(key, value) {
        }

        /**
         * Returns the object itself when called with no arguments, or a new object constructed from
         * `[new_key, new_value]` pairs returned by `loop_function(key, value, index)`.
         *
         * **Ruby alias:** `rb_to_h()`
         *
         * @example
         *      const obj = { a: 1, b: 2 };
         *      obj.toHObject() === obj // => true
         *      obj.toHObject((key, value) => [key.toUpperCase(), value * 2]) // => { A: 2, B: 4 }
         *
         * @param {eachObjectLoopCallback} [loop_function]
         * @returns {Object}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-to_h
         */
        toHObject(loop_function) {
        }

        /**
         * Returns a Ruby-style hash string representation of the object's own enumerable entries.
         *
         * **Difference to Ruby:** Keys are formatted as JSON-quoted strings with `=>`, and `null`/`undefined`
         * values render literally instead of `nil`.
         *
         * **Ruby alias:** `rb_to_s()`
         *
         * @example
         *      ({}).toSObject() // => '{}'
         *      ({ a: 1, b: 'hi' }).toSObject() // => '{"a" => 1, "b" => "hi"}'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-to_s
         */
        toSObject() {
        }

        /**
         * Transforms the object's own keys in place using a mapping object, callback, or both, and returns the object.
         *
         * **Difference to Ruby:** JavaScript object keys are coerced to strings.
         *
         * **Ruby alias:** `rb_transform_keys__b()`
         *
         * @example
         *      const obj = { a: 1, b: 2 };
         *      obj.transformKeysBangObject((key) => key.toUpperCase()); // => { A: 1, B: 2 }
         *
         * @param {Object|eachObjectLoopCallback} map_or_fn
         * @param {eachObjectLoopCallback} [fallback_fn]
         * @returns {Object} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-transform_keys-21
         */
        transformKeysBangObject(map_or_fn, fallback_fn) {
        }

        /**
         * Transforms the object's own values in place using the callback and returns the object.
         *
         * **Ruby alias:** `rb_transform_values__b()`
         *
         * @example
         *      const obj = { a: 1, b: 2 };
         *      obj.transformValuesBangObject((value) => value * 10); // => { a: 10, b: 20 }
         *
         * @param {transformValuesObjectCallback} loop_function
         * @returns {Object} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-transform_values-21
         */
        transformValuesBangObject(loop_function) {
        }

        /**
         * Returns an array containing the own values associated with the given keys, using `null` for missing keys.
         *
         * **Ruby alias:** `rb_values_at()`
         *
         * @example
         *      { a: 1, b: 2 }.valuesAtObject('b', 'missing', 'a') // => [2, null, 1]
         *
         * @param {...(string|number|symbol)} keys
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-values_at
         */
        valuesAtObject(...keys) {
        }
    }
});
/* v8 ignore stop */
//<!-- /DOC -->//

RubyNice.definePatchMethod(Object.prototype, 'eachWithIndex', 'each_with_index', function eachWithIndex(loop_function) {
        if (!Typifier.isArray(this) && !Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'eachWithIndex' for an instance of ${Typifier.getType(this)})`);
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        if (Typifier.isArray(this)) {
            for (let i = 0; i < this.length; ++i) {
                const state = {state: false};
                if (loop_function(this[i], i, state) === false) {
                    break;
                }
            }
        } else {
            let index = 0;
            const keys = Object.keys(this);
            const length = keys.length;
            for (let i = 0; i < length; ++i) {
                const key = keys[i];
                if (loop_function(key, this[key], index) === false) {
                    break;
                }
                ++index;
            }
        }
        return this;
    });

RubyNice.definePatchMethod(Object.prototype, 'mapObject', 'map', function mapObject(loop_function) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'mapObject' for an instance of ${Typifier.getType(this)})`);
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        const result_array = [];
        const own_keys = Object.keys(this);
        for (let key_index = 0; key_index < own_keys.length; ++key_index) {
            const key = own_keys[key_index];
            result_array.push(loop_function(key, this[key], key_index));
        }
        return result_array;
    });

RubyNice.definePatchMethod(Object.prototype, 'filterObject', ['filter', 'select'], function filterObject(loop_function) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'filterObject' for an instance of ${Typifier.getType(this)})`);
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        const result_object = {};
        const own_keys = Object.keys(this);
        for (let key_index = 0; key_index < own_keys.length; ++key_index) {
            const key = own_keys[key_index];
            const value = this[key];
            if (loop_function(key, value, key_index)) {
                Object.defineProperty(result_object, key, {
                    value,
                    writable: true,
                    enumerable: true,
                    configurable: true,
                });
            }
        }
        return result_object;
    });

/**
 * @callback eachObjectLoopCallback
 * @param {any} key
 * @param {any} value
 * @param {number} index
 */

RubyNice.definePatchMethod(Object.prototype, 'getFirst', 'first', function getFirst() {
        if (Typifier.is('Column', this)) return; // compatibility workaround for 'table-layout' package
        if (Typifier.isArray(this)) {
            return this[0];
        } else if (Typifier.isObject(this)) {
            const first = Object.entries(this)[0];
            let a = {};
            a[first[0]] = first[1];
            return a;
        } else {
            throw new Error(`NoMethodError (undefined method 'getFirst' for an instance of ${Typifier.getType(this)})`);
        }
    });

RubyNice.definePatchMethod(Object.prototype, 'getLast', null, function getLast() {
        if (Typifier.is('Column', this)) return; // compatibility workaround for 'table-layout' package
        if (Typifier.isArray(this)) {
            return this[this.length - 1];
        } else if (Typifier.isObject(this)) {
            const last = Object.entries(this)[Object.entries(this).length - 1];
            let a = {};
            a[last[0]] = last[1];
            return a;
        } else {
            throw new Error(`NoMethodError (undefined method 'getLast' for an instance of ${Typifier.getType(this)})`);
        }
    });

RubyNice.definePatchMethod(Object.prototype, 'getSample', null, function getSample() {
        if (Typifier.is('Column', this)) return; // compatibility workaround for 'table-layout' package
        if (Typifier.isArray(this)) {
            const random_index = Math.floor(Math.random() * this.length);
            return this[random_index];
        } else if (Typifier.isObject(this)) {
            const random_index = Math.floor(Math.random() * Object.entries(this).length);
            const random_el = Object.entries(this)[random_index];
            let a = {};
            a[random_el[0]] = random_el[1];
            return a;
        } else {
            throw new Error(`NoMethodError (undefined method 'getSample' for an instance of ${Typifier.getType(this)})`);
        }
    });

RubyNice.definePatchMethod(Object.prototype, 'rejectObject', 'reject', function rejectObject(loop_function) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'rejectObject' for an instance of ${Typifier.getType(this)})`);
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        const result_object = {};
        const own_keys = Object.keys(this);
        for (let key_index = 0; key_index < own_keys.length; ++key_index) {
            const key = own_keys[key_index];
            const value = this[key];
            if (!loop_function(key, value, key_index)) {
                Object.defineProperty(result_object, key, {
                    value,
                    writable: true,
                    enumerable: true,
                    configurable: true,
                });
            }
        }
        return result_object;
    });

RubyNice.definePatchMethod(Object.prototype, 'compactObject', 'compact', function compactObject() {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'compactObject' for an instance of ${Typifier.getType(this)})`);
        }
        const result_object = {};
        const own_keys = Object.keys(this);
        for (let key_index = 0; key_index < own_keys.length; ++key_index) {
            const key = own_keys[key_index];
            const value = this[key];
            if (value !== null && value !== undefined) {
                Object.defineProperty(result_object, key, {
                    value,
                    writable: true,
                    enumerable: true,
                    configurable: true,
                });
            }
        }
        return result_object;
    });

RubyNice.definePatchMethod(Object.prototype, 'isEmptyObject', 'empty?', function isEmptyObject() {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'isEmptyObject' for an instance of ${Typifier.getType(this)})`);
        }
        return Object.keys(this).length === 0;
    });

RubyNice.definePatchMethod(Object.prototype, 'sliceObject', 'slice', function sliceObject(...keys) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'sliceObject' for an instance of ${Typifier.getType(this)})`);
        }
        const result_object = {};
        for (let key_index = 0; key_index < keys.length; ++key_index) {
            const raw_key = keys[key_index];
            const key = typeof raw_key === 'symbol' ? raw_key : String(raw_key);
            if (Object.hasOwn(this, key)) {
                Object.defineProperty(result_object, key, {
                    value: this[key],
                    writable: true,
                    enumerable: true,
                    configurable: true,
                });
            }
        }
        return result_object;
    });

RubyNice.definePatchMethod(Object.prototype, 'exceptObject', 'except', function exceptObject(...keys) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'exceptObject' for an instance of ${Typifier.getType(this)})`);
        }
        const excluded_keys = new Set();
        for (let key_index = 0; key_index < keys.length; ++key_index) {
            const raw_key = keys[key_index];
            excluded_keys.add(typeof raw_key === 'symbol' ? raw_key : String(raw_key));
        }
        const result_object = {};
        const own_keys = Object.keys(this);
        for (let key_index = 0; key_index < own_keys.length; ++key_index) {
            const key = own_keys[key_index];
            if (!excluded_keys.has(key)) {
                Object.defineProperty(result_object, key, {
                    value: this[key],
                    writable: true,
                    enumerable: true,
                    configurable: true,
                });
            }
        }
        return result_object;
    });

RubyNice.definePatchMethod(Object.prototype, 'invertObject', 'invert', function invertObject() {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'invertObject' for an instance of ${Typifier.getType(this)})`);
        }
        const result_object = {};
        const own_keys = Object.keys(this);
        for (let key_index = 0; key_index < own_keys.length; ++key_index) {
            const key = own_keys[key_index];
            const inverted_key = String(this[key]);
            Object.defineProperty(result_object, inverted_key, {
                value: key,
                writable: true,
                enumerable: true,
                configurable: true,
            });
        }
        return result_object;
    });

RubyNice.definePatchMethod(Object.prototype, 'digObject', 'dig', function digObject(...keys) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'digObject' for an instance of ${Typifier.getType(this)})`);
        }
        if (keys.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1+))');
        }
        let current_value = this;
        for (let key_index = 0; key_index < keys.length; ++key_index) {
            if (current_value === null || current_value === undefined) {
                return null;
            }
            const key = keys[key_index];
            if (Typifier.isObject(current_value)) {
                const prop_key = typeof key === 'symbol' ? key : String(key);
                if (!Object.hasOwn(current_value, prop_key)) {
                    return null;
                }
                current_value = current_value[prop_key];
            } else if (Typifier.isArray(current_value)) {
                if (typeof key !== 'number' || Number.isNaN(key)) {
                    throw new Error(`TypeError (no implicit conversion of ${typeof key} into Integer)`);
                }
                if (!Number.isFinite(key)) {
                    throw new Error(`RangeError (float ${key} out of range of integer)`);
                }
                let array_index = Math.trunc(key);
                if (array_index < 0) {
                    array_index += current_value.length;
                }
                if (array_index < 0 || array_index >= current_value.length) {
                    return null;
                }
                current_value = current_value[array_index];
            } else {
                throw new Error(`TypeError (${Typifier.getType(current_value)} does not have #dig method)`);
            }
        }
        return current_value === undefined ? null : current_value;
    });

RubyNice.definePatchMethod(Object.prototype, 'transformKeysObject', 'transform_keys', function transformKeysObject(map_or_fn, fallback_fn) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'transformKeysObject' for an instance of ${Typifier.getType(this)})`);
        }
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        const has_fn = typeof map_or_fn === 'function';
        const has_map = Typifier.isObject(map_or_fn);
        if (!has_fn && !has_map) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(map_or_fn)} into Hash or Function)`);
        }
        if (has_fn && typeof fallback_fn !== 'undefined') {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        if (has_map && typeof fallback_fn !== 'undefined' && typeof fallback_fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fallback_fn})`);
        }
        const result_object = {};
        const own_keys = Object.keys(this);
        for (let key_index = 0; key_index < own_keys.length; ++key_index) {
            const key = own_keys[key_index];
            const value = this[key];
            let raw_key;
            if (has_fn) {
                raw_key = map_or_fn(key, value);
            } else if (Object.hasOwn(map_or_fn, key)) {
                raw_key = map_or_fn[key];
            } else if (typeof fallback_fn === 'function') {
                raw_key = fallback_fn(key, value);
            } else {
                raw_key = key;
            }
            const prop_key = typeof raw_key === 'symbol' ? raw_key : String(raw_key);
            Object.defineProperty(result_object, prop_key, {
                value,
                writable: true,
                enumerable: true,
                configurable: true,
            });
        }
        return result_object;
    });

RubyNice.definePatchMethod(Object.prototype, 'transformValuesObject', 'transform_values', function transformValuesObject(loop_function) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'transformValuesObject' for an instance of ${Typifier.getType(this)})`);
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        const result_object = {};
        const own_keys = Object.keys(this);
        for (let key_index = 0; key_index < own_keys.length; ++key_index) {
            const key = own_keys[key_index];
            const new_value = loop_function(this[key], key, key_index);
            Object.defineProperty(result_object, key, {
                value: new_value,
                writable: true,
                enumerable: true,
                configurable: true,
            });
        }
        return result_object;
    });

/**
 * @callback transformValuesObjectCallback
 * @param {any} value
 * @param {string} key
 * @param {number} index
 */

RubyNice.definePatchMethod(Object.prototype, 'fetchObject', 'fetch', function fetchObject(key, default_or_fn, fallback_fn) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'fetchObject' for an instance of ${Typifier.getType(this)})`);
        }
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (arguments.length >= 3 && typeof fallback_fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fallback_fn})`);
        }
        const prop_key = typeof key === 'symbol' ? key : String(key);
        if (Object.hasOwn(this, prop_key)) {
            return this[prop_key];
        }
        if (typeof fallback_fn === 'function') {
            return fallback_fn(key);
        }
        if (arguments.length >= 2) {
            return typeof default_or_fn === 'function' ? default_or_fn(key) : default_or_fn;
        }
        throw new Error(`KeyError (key not found: "${String(key)}")`);
    });

/**
 * @callback eachKeyObjectCallback
 * @param {string} key
 * @param {number} index
 */

/**
 * @callback eachValueObjectCallback
 * @param {any} value
 * @param {number} index
 */

(function () {
    function _assertPlainObject(receiver, method_name) {
        if (!Typifier.isObject(receiver)) {
            throw new Error(`NoMethodError (undefined method '${method_name}' for an instance of ${Typifier.getType(receiver)})`);
        }
    }

    function _assertCallback(fn) {
        if (typeof fn === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
    }

    function _toPropKey(raw_key) {
        return typeof raw_key === 'symbol' ? raw_key : String(raw_key);
    }

    function _defineOwn(obj, prop_key, value) {
        Object.defineProperty(obj, prop_key, {
            value,
            writable: true,
            enumerable: true,
            configurable: true,
        });
    }

    function _isRubyTruthy(val) {
        return val !== false && val !== null && val !== undefined;
    }

    function _rubyEqual(a, b, seen) {
        if (a === b) {
            return true;
        } else if (typeof a === 'number' && typeof b === 'number') {
            return Number.isNaN(a) && Number.isNaN(b);
        } else if (a instanceof Date && b instanceof Date) {
            return a.getTime() === b.getTime() || (Number.isNaN(a.getTime()) && Number.isNaN(b.getTime()));
        } else if (Array.isArray(a) && Array.isArray(b)) {
            if (a.length !== b.length) {
                return false;
            } else {
                const next_seen = seen || new WeakMap();
                if (next_seen.get(a) === b) {
                    return true;
                } else {
                    next_seen.set(a, b);
                    for (let i = 0; i < a.length; ++i) {
                        if (!_rubyEqual(a[i], b[i], next_seen)) {
                            return false;
                        }
                    }
                    return true;
                }
            }
        } else if (Typifier.isObject(a) && Typifier.isObject(b)) {
            const keys_a = Object.keys(a);
            const keys_b = Object.keys(b);
            if (keys_a.length !== keys_b.length) {
                return false;
            } else {
                const next_seen = seen || new WeakMap();
                if (next_seen.get(a) === b) {
                    return true;
                } else {
                    next_seen.set(a, b);
                    for (let i = 0; i < keys_a.length; ++i) {
                        const key = keys_a[i];
                        if (!Object.hasOwn(b, key) || !_rubyEqual(a[key], b[key], next_seen)) {
                            return false;
                        }
                    }
                    return true;
                }
            }
        } else {
            return false;
        }
    }

    function _flattenArray(arr, depth, out) {
        for (let i = 0; i < arr.length; ++i) {
            const elem = arr[i];
            if (depth !== 0 && Array.isArray(elem)) {
                _flattenArray(elem, depth < 0 ? -1 : depth - 1, out);
            } else {
                out.push(elem);
            }
        }
    }

    function _formatValueToS(val, seen) {
        if (val === null) {
            return 'null';
        } else if (val === undefined) {
            return 'undefined';
        } else if (typeof val === 'string') {
            return JSON.stringify(val);
        } else if (typeof val === 'number' || typeof val === 'boolean' || typeof val === 'bigint') {
            return String(val);
        } else if (typeof val === 'symbol') {
            return val.toString();
        } else if (Array.isArray(val)) {
            if (seen.has(val)) {
                return '[...]';
            } else {
                seen.add(val);
                const parts = val.map((item) => _formatValueToS(item, seen));
                seen.delete(val);
                return `[${parts.join(', ')}]`;
            }
        } else if (Typifier.isObject(val)) {
            if (seen.has(val)) {
                return '{...}';
            } else {
                seen.add(val);
                const keys = Object.keys(val);
                const parts = keys.map((key) => `${JSON.stringify(key)} => ${_formatValueToS(val[key], seen)}`);
                seen.delete(val);
                return `{${parts.join(', ')}}`;
            }
        } else {
            return String(val);
        }
    }

    function _computeTransformedKeyEntries(obj, map_or_fn, fallback_fn, arg_count) {
        if (arg_count === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        const has_fn = typeof map_or_fn === 'function';
        const has_map = Typifier.isObject(map_or_fn);
        if (!has_fn && !has_map) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(map_or_fn)} into Hash or Function)`);
        }
        if (has_fn && typeof fallback_fn !== 'undefined') {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arg_count}, expected 1))`);
        }
        if (has_map && typeof fallback_fn !== 'undefined' && typeof fallback_fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fallback_fn})`);
        }
        const own_keys = Object.keys(obj);
        const entries = [];
        for (let key_index = 0; key_index < own_keys.length; ++key_index) {
            const key = own_keys[key_index];
            const value = obj[key];
            let raw_key;
            if (has_fn) {
                raw_key = map_or_fn(key, value);
            } else if (Object.hasOwn(map_or_fn, key)) {
                raw_key = map_or_fn[key];
            } else if (typeof fallback_fn === 'function') {
                raw_key = fallback_fn(key, value);
            } else {
                raw_key = key;
            }
            entries.push([_toPropKey(raw_key), value]);
        }
        return { own_keys, entries };
    }

    RubyNice.definePatchMethod(Object.prototype, 'hasAnyObject', 'any?', function hasAnyObject(pattern_or_fn) {
        _assertPlainObject(this, 'hasAnyObject');
        if (arguments.length > 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 0..1))`);
        }
        const own_keys = Object.keys(this);
        if (arguments.length === 0 || pattern_or_fn === Array) {
            return own_keys.length > 0;
        }
        if (typeof pattern_or_fn === 'function') {
            for (let i = 0; i < own_keys.length; ++i) {
                const key = own_keys[i];
                if (_isRubyTruthy(pattern_or_fn(key, this[key], i))) {
                    return true;
                }
            }
            return false;
        }
        if (Array.isArray(pattern_or_fn)) {
            for (let i = 0; i < own_keys.length; ++i) {
                const key = own_keys[i];
                if (_rubyEqual([key, this[key]], pattern_or_fn)) {
                    return true;
                }
            }
        }
        return false;
    });

    RubyNice.definePatchMethod(Object.prototype, 'assocObject', 'assoc', function assocObject(key) {
        _assertPlainObject(this, 'assocObject');
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        const prop_key = _toPropKey(key);
        if (Object.hasOwn(this, prop_key)) {
            return [prop_key, this[prop_key]];
        }
        return null;
    });

    RubyNice.definePatchMethod(Object.prototype, 'rassocObject', 'rassoc', function rassocObject(value) {
        _assertPlainObject(this, 'rassocObject');
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            if (_rubyEqual(this[key], value)) {
                return [key, this[key]];
            }
        }
        return null;
    });

    RubyNice.definePatchMethod(Object.prototype, 'clearObject', 'clear', function clearObject() {
        _assertPlainObject(this, 'clearObject');
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            delete this[own_keys[i]];
        }
        return this;
    });

    RubyNice.definePatchMethod(Object.prototype, 'compactBangObject', 'compact!', function compactBangObject() {
        _assertPlainObject(this, 'compactBangObject');
        const own_keys = Object.keys(this);
        let changed = false;
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            if (this[key] === null || this[key] === undefined) {
                delete this[key];
                changed = true;
            }
        }
        return changed ? this : null;
    });

    RubyNice.definePatchMethod(Object.prototype, 'deleteIfObject', 'delete_if', function deleteIfObject(loop_function) {
        _assertPlainObject(this, 'deleteIfObject');
        _assertCallback(loop_function);
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            if (_isRubyTruthy(loop_function(key, this[key], i))) {
                delete this[key];
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Object.prototype, 'keepIfObject', 'keep_if', function keepIfObject(loop_function) {
        _assertPlainObject(this, 'keepIfObject');
        _assertCallback(loop_function);
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            if (!_isRubyTruthy(loop_function(key, this[key], i))) {
                delete this[key];
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Object.prototype, 'filterBangObject', ['filter!', 'select!'], function filterBangObject(loop_function) {
        _assertPlainObject(this, 'filterBangObject');
        _assertCallback(loop_function);
        const own_keys = Object.keys(this);
        let changed = false;
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            if (!_isRubyTruthy(loop_function(key, this[key], i))) {
                delete this[key];
                changed = true;
            }
        }
        return changed ? this : null;
    });

    RubyNice.definePatchMethod(Object.prototype, 'rejectBangObject', 'reject!', function rejectBangObject(loop_function) {
        _assertPlainObject(this, 'rejectBangObject');
        _assertCallback(loop_function);
        const own_keys = Object.keys(this);
        let changed = false;
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            if (_isRubyTruthy(loop_function(key, this[key], i))) {
                delete this[key];
                changed = true;
            }
        }
        return changed ? this : null;
    });

    RubyNice.definePatchMethod(Object.prototype, 'eachObject', 'each', function eachObject(loop_function) {
        _assertPlainObject(this, 'eachObject');
        _assertCallback(loop_function);
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            if (loop_function(key, this[key], i) === false) {
                break;
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Object.prototype, 'eachPairObject', 'each_pair', function eachPairObject(loop_function) {
        _assertPlainObject(this, 'eachPairObject');
        _assertCallback(loop_function);
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            if (loop_function(key, this[key], i) === false) {
                break;
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Object.prototype, 'eachKeyObject', 'each_key', function eachKeyObject(loop_function) {
        _assertPlainObject(this, 'eachKeyObject');
        _assertCallback(loop_function);
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            if (loop_function(own_keys[i], i) === false) {
                break;
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Object.prototype, 'eachValueObject', 'each_value', function eachValueObject(loop_function) {
        _assertPlainObject(this, 'eachValueObject');
        _assertCallback(loop_function);
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            if (loop_function(this[own_keys[i]], i) === false) {
                break;
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Object.prototype, 'fetchValuesObject', 'fetch_values', function fetchValuesObject() {
        _assertPlainObject(this, 'fetchValuesObject');
        let fallback_fn = null;
        let key_count = arguments.length;
        if (key_count > 0 && typeof arguments[key_count - 1] === 'function') {
            fallback_fn = arguments[key_count - 1];
            key_count -= 1;
        }
        const results = [];
        for (let i = 0; i < key_count; ++i) {
            const raw_key = arguments[i];
            const prop_key = _toPropKey(raw_key);
            if (Object.hasOwn(this, prop_key)) {
                results.push(this[prop_key]);
            } else if (fallback_fn !== null) {
                results.push(fallback_fn(raw_key));
            } else {
                throw new Error(`KeyError (key not found: "${String(raw_key)}")`);
            }
        }
        return results;
    });

    RubyNice.definePatchMethod(Object.prototype, 'flattenObject', 'flatten', function flattenObject(level) {
        _assertPlainObject(this, 'flattenObject');
        if (arguments.length > 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 0..1))`);
        }
        let max_level = 1;
        if (arguments.length === 1 && typeof level !== 'undefined') {
            if (typeof level !== 'number' || Number.isNaN(level)) {
                throw new Error(`TypeError (no implicit conversion of ${level === null ? 'nil' : typeof level} into Integer)`);
            }
            if (!Number.isFinite(level)) {
                throw new Error(`RangeError (float ${level} out of range of integer)`);
            }
            max_level = Math.trunc(level);
        }
        const own_keys = Object.keys(this);
        if (max_level === 0) {
            return own_keys.map((key) => [key, this[key]]);
        }
        const out = [];
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            const value = this[key];
            out.push(key);
            if ((max_level < 0 || max_level >= 2) && Array.isArray(value)) {
                _flattenArray(value, max_level < 0 ? -1 : max_level - 2, out);
            } else {
                out.push(value);
            }
        }
        return out;
    });

    RubyNice.definePatchMethod(Object.prototype, 'hasValueObject', ['has_value?', 'value?'], function hasValueObject(value) {
        _assertPlainObject(this, 'hasValueObject');
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            if (_rubyEqual(this[own_keys[i]], value)) {
                return true;
            }
        }
        return false;
    });

    RubyNice.definePatchMethod(Object.prototype, 'keyObject', 'key', function keyObject(value) {
        _assertPlainObject(this, 'keyObject');
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            if (_rubyEqual(this[key], value)) {
                return key;
            }
        }
        return null;
    });

    RubyNice.definePatchMethod(Object.prototype, 'sizeObject', ['size', 'length'], function sizeObject() {
        _assertPlainObject(this, 'sizeObject');
        return Object.keys(this).length;
    });

    RubyNice.definePatchMethod(Object.prototype, 'replaceObject', 'replace', function replaceObject(other) {
        _assertPlainObject(this, 'replaceObject');
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        if (!Typifier.isObject(other)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(other)} into Hash)`);
        }
        if (other === this) {
            return this;
        }
        const snapshot = Object.keys(other).map((key) => [key, other[key]]);
        const old_keys = Object.keys(this);
        for (let i = 0; i < old_keys.length; ++i) {
            delete this[old_keys[i]];
        }
        for (let i = 0; i < snapshot.length; ++i) {
            _defineOwn(this, snapshot[i][0], snapshot[i][1]);
        }
        return this;
    });

    RubyNice.definePatchMethod(Object.prototype, 'shiftObject', 'shift', function shiftObject() {
        _assertPlainObject(this, 'shiftObject');
        const own_keys = Object.keys(this);
        if (own_keys.length === 0) {
            return null;
        }
        const first_key = own_keys[0];
        const first_value = this[first_key];
        delete this[first_key];
        return [first_key, first_value];
    });

    RubyNice.definePatchMethod(Object.prototype, 'storeObject', 'store', function storeObject(key, value) {
        _assertPlainObject(this, 'storeObject');
        if (arguments.length !== 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2))`);
        }
        const prop_key = _toPropKey(key);
        _defineOwn(this, prop_key, value);
        return value;
    });

    RubyNice.definePatchMethod(Object.prototype, 'toHObject', 'to_h', function toHObject(loop_function) {
        _assertPlainObject(this, 'toHObject');
        if (arguments.length > 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 0..1))`);
        }
        if (arguments.length === 0 || typeof loop_function === 'undefined') {
            return this;
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        const result = {};
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            const pair = loop_function(key, this[key], i);
            if (!Array.isArray(pair)) {
                throw new Error(`TypeError (wrong element type ${Typifier.getType(pair)} (expected array))`);
            }
            if (pair.length !== 2) {
                throw new Error(`ArgumentError (element has wrong array length (expected 2, was ${pair.length}))`);
            }
            _defineOwn(result, _toPropKey(pair[0]), pair[1]);
        }
        return result;
    });

    RubyNice.definePatchMethod(Object.prototype, 'toSObject', 'to_s', function toSObject() {
        _assertPlainObject(this, 'toSObject');
        return _formatValueToS(this, new Set());
    });

    RubyNice.definePatchMethod(Object.prototype, 'transformKeysBangObject', 'transform_keys!', function transformKeysBangObject(map_or_fn, fallback_fn) {
        _assertPlainObject(this, 'transformKeysBangObject');
        const { own_keys, entries } = _computeTransformedKeyEntries(this, map_or_fn, fallback_fn, arguments.length);
        for (let i = 0; i < own_keys.length; ++i) {
            delete this[own_keys[i]];
        }
        for (let i = 0; i < entries.length; ++i) {
            _defineOwn(this, entries[i][0], entries[i][1]);
        }
        return this;
    });

    RubyNice.definePatchMethod(Object.prototype, 'transformValuesBangObject', 'transform_values!', function transformValuesBangObject(loop_function) {
        _assertPlainObject(this, 'transformValuesBangObject');
        _assertCallback(loop_function);
        const own_keys = Object.keys(this);
        for (let i = 0; i < own_keys.length; ++i) {
            const key = own_keys[i];
            _defineOwn(this, key, loop_function(this[key], key, i));
        }
        return this;
    });

    RubyNice.definePatchMethod(Object.prototype, 'valuesAtObject', 'values_at', function valuesAtObject() {
        _assertPlainObject(this, 'valuesAtObject');
        const results = [];
        for (let i = 0; i < arguments.length; ++i) {
            const prop_key = _toPropKey(arguments[i]);
            results.push(Object.hasOwn(this, prop_key) ? this[prop_key] : null);
        }
        return results;
    });
})();

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = 'Object';
}
//<!-- /MODULE -->//