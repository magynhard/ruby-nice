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

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = 'Object';
}
//<!-- /MODULE -->//