//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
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
    class Object {
        /**
         * Iterates over all elements of the object
         *
         * Breaks if returning false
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
         * Maps over all first level elements of an object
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
         * Filter over all first level elements of an object
         * The object gets deep cloned, to ensure references of sub objects are not preserved.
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
    }
});
//<!-- /DOC -->//

Object.defineProperty(Object.prototype, 'eachWithIndex', {
    /**
     * Iterates over all elements of the object
     *
     * Breaks if returning false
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
    value: function eachWithIndex(loop_function) {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'mapObject', {
    /**
     * Maps over all first level elements of an object.
     * The object gets deep cloned, to ensure references of sub objects are not preserved.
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
    value: function mapObject(loop_function) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'mapObject' for an instance of ${Typifier.getType(this)})`);
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        let result_array = [];
        let index = 0;
        const this_clone = structuredClone(this);
        for (const [key, value] of Object.entries(this_clone)) {
            const result = loop_function(key, value, index);
            result_array.push(result);
            ++index;
        }
        return result_array;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'filterObject', {
    /**
     * Filter over all first level elements of an object
     * The object gets deep cloned, to ensure references of sub objects are not preserved.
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
    value: function filterObject(loop_function) {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'filterObject' for an instance of ${Typifier.getType(this)})`);
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        let result_object = {};
        let index = 0;
        const this_clone = structuredClone(this);
        for (const [key, value] of Object.entries(this_clone)) {
            const result = loop_function(key, value, index);
            if(result) {
                result_object[key] = value;
            }
            ++index;
        }
        return result_object;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

/**
 * @callback eachObjectLoopCallback
 * @param {any} key
 * @param {any} value
 * @param {number} index
 */

Object.defineProperty(Object.prototype, 'getFirst', {
    /**
     * Returns the first element of the object
     *
     * @example
     *      { a: 'one', b: 'two', c: 'three'}.getFirst()
     *      // => { a: 'one' }
     *
     * @returns {Object}
     * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-first
     */
    value: function getFirst() {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'getLast', {
    /**
     * Returns the last element of the object
     *
     * @example
     *      { a: 'one', b: 'two', c: 'three'}.getLast()
     *      // => { c: 'three' }
     *
     * @returns {Object}
     */
    value: function getLast() {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'getSample', {
    /**
     * Returns a random element of the object
     *
     * @example
     *      { a: 'one', b: 'two', c: 'three'}.getSample() // => { b: 'two' }
     *
     * @returns {Object}
     */
    value: function getSample() {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'rejectObject', {
    /**
     * Returns a new object containing entries for which the callback returns falsy
     *
     * @example
     *      { a: 1, b: 2, c: 3 }.rejectObject((key, value) => value > 1)
     *      // => { a: 1 }
     *
     * @param {eachObjectLoopCallback} loop_function
     * @returns {Object} new object without the rejected entries
     * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-reject
     */
    value: function rejectObject(loop_function) {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'compactObject', {
    /**
     * Returns a new object with all null and undefined values removed
     *
     * **Difference to Ruby:** Removes both `null` and `undefined` values.
     *
     * @example
     *      { a: 1, b: null, c: false, d: undefined }.compactObject()
     *      // => { a: 1, c: false }
     *
     * @returns {Object} new object without nullish values
     * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-compact
     */
    value: function compactObject() {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'isEmptyObject', {
    /**
     * Returns true if the object has no own enumerable keys
     *
     * @example
     *      {}.isEmptyObject() // => true
     *      { a: 1 }.isEmptyObject() // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-empty-3F
     */
    value: function isEmptyObject() {
        if (!Typifier.isObject(this)) {
            throw new Error(`NoMethodError (undefined method 'isEmptyObject' for an instance of ${Typifier.getType(this)})`);
        }
        return Object.keys(this).length === 0;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'sliceObject', {
    /**
     * Returns a new object containing only the given own keys present in the object
     *
     * @example
     *      { a: 1, b: 2, c: 3 }.sliceObject('c', 'a', 'missing')
     *      // => { c: 3, a: 1 }
     *
     * @param {...string} keys
     * @returns {Object} new object with only the selected keys
     * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-slice
     */
    value: function sliceObject(...keys) {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'exceptObject', {
    /**
     * Returns a new object excluding the given keys
     *
     * @example
     *      { a: 1, b: 2, c: 3 }.exceptObject('b', 'missing')
     *      // => { a: 1, c: 3 }
     *
     * @param {...string} keys
     * @returns {Object} new object without the excluded keys
     * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-except
     */
    value: function exceptObject(...keys) {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'invertObject', {
    /**
     * Returns a new object with keys and values swapped
     *
     * **Difference to Ruby:** JavaScript object keys are coerced to strings.
     *
     * @example
     *      { a: 1, b: 2, c: 1 }.invertObject()
     *      // => { '1': 'c', '2': 'b' }
     *
     * @returns {Object} new object with values as keys and keys as values
     * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-invert
     */
    value: function invertObject() {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'digObject', {
    /**
     * Extracts the nested value specified by the sequence of keys
     *
     * @example
     *      { a: { b: [10, 20, 30] } }.digObject('a', 'b', -1)
     *      // => 30
     *
     * @param {...(string|number)} keys
     * @returns {any} nested value or null if any intermediate key is missing or nullish
     * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-dig
     */
    value: function digObject(...keys) {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'transformKeysObject', {
    /**
     * Returns a new object with keys transformed by a mapping object, callback, or both
     *
     * **Difference to Ruby:** JavaScript object keys are coerced to strings.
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
    value: function transformKeysObject(map_or_fn, fallback_fn) {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Object.prototype, 'transformValuesObject', {
    /**
     * Returns a new object with values transformed by the callback
     *
     * @example
     *      { a: 1, b: 2 }.transformValuesObject((value) => value * 10)
     *      // => { a: 10, b: 20 }
     *
     * @param {transformValuesObjectCallback} loop_function
     * @returns {Object} new object with transformed values
     * @see https://docs.ruby-lang.org/en/4.0/Hash.html#method-i-transform_values
     */
    value: function transformValuesObject(loop_function) {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

/**
 * @callback transformValuesObjectCallback
 * @param {any} value
 * @param {string} key
 * @param {number} index
 */

Object.defineProperty(Object.prototype, 'fetchObject', {
    /**
     * Returns the value for the given key, or a fallback value/callback result if missing, or throws KeyError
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
    value: function fetchObject(key, default_or_fn, fallback_fn) {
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
    },
    writable: true,
    configurable: true,
    enumerable: false
});

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = 'Object';
}
//<!-- /MODULE -->//