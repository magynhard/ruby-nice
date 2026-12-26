//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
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
    class Number {
        /**
         * Loops n times
         *
         * Breaks if returning false
         *
         * @example
         *      (5).timesWithIndex((index) => {
         *          if(condition) return false;
         *          console.log(index);
         *      })
         *
         * @param {eachIndexLoopCallback} loop_function
         * @returns {Number} returns itself
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-times
         */
        timesWithIndex(loop_function) {
        }

        /**
         * Rounds the number to the nearest integer, rounding half away from zero.
         *
         * Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.
         *
         * **Difference to Ruby:** `ndigits` argument not supported yet.
         *
         * @example
         *      (5.6).round()
         *      // => 6
         *
         *      (-2.5).round()
         *      // => -3
         *
         * @returns {Number}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-round
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-round
         */
        round() {
        }

        /**
         * Returns the largest integer less than or equal to the number.
         *
         * Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.
         *
         * **Difference to Ruby:** `ndigits` argument not supported yet.
         *
         * @example
         *      (5.7).floor()
         *      // => 5
         *
         *      (-0.5).floor()
         *      // => -1
         *
         * @returns {Number}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-floor
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-floor
         */
        floor() {
        }

        /**
         * Returns the smallest integer greater than or equal to the number.
         *
         * Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.
         *
         * **Difference to Ruby:** `ndigits` argument not supported yet.
         *
         * @example
         *      (5.1).ceil()
         *      // => 6
         *
         *      (-0.5).ceil()
         *      // => 0
         *
         * @returns {Number}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-ceil
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-ceil
         */
        ceil() {
        }
    }
});
//<!-- /DOC -->//

/**
 * @callback eachIndexLoopCallback
 * @param {number} index
 */

Object.defineProperty(Number.prototype, 'timesWithIndex', {
    /**
     * Loops n times
     *
     * Breaks if returning false
     *
     * @example
     *      (5).timesWithIndex((index) => {
     *          if(condition) return false;
     *          console.log(index);
     *      })
     *
     * @param {eachIndexLoopCallback} loop_function
     * @returns {Number} returns itself
     * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-times
     */
    value: function timesWithIndex(loop_function) {
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        for (let i = 0; i < this; ++i) {
            if (loop_function(i) === false) {
                break;
            }
        }
        return this;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Number.prototype, 'round', {
    /**
     * Rounds the number to the nearest integer, rounding half away from zero.
     *
     * Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.
     *
     * **Difference to Ruby:** `ndigits` argument not supported yet.
     *
     * @example
     *      (5.6).round()
     *      // => 6
     *
     *      (-2.5).round()
     *      // => -3
     *
     * @returns {Number}
     * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-round
     * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-round
     */
    value: function round() {
        const num = Number(this);
        if (Number.isNaN(num)) {
            throw new Error('FloatDomainError (NaN)');
        }
        if (num === Infinity) {
            throw new Error('FloatDomainError (Infinity)');
        }
        if (num === -Infinity) {
            throw new Error('FloatDomainError (-Infinity)');
        }
        const result = Math.sign(num) * Math.round(Math.abs(num));
        return result === 0 ? 0 : result;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Number.prototype, 'ceil', {
    /**
     * Returns the smallest integer greater than or equal to the number.
     *
     * Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.
     *
     * **Difference to Ruby:** `ndigits` argument not supported yet.
     *
     * @example
     *      (5.1).ceil()
     *      // => 6
     *
     *      (-0.5).ceil()
     *      // => 0
     *
     * @returns {Number}
     * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-ceil
     * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-ceil
     */
    value: function ceil() {
        const num = Number(this);
        if (Number.isNaN(num)) {
            throw new Error('FloatDomainError (NaN)');
        }
        if (num === Infinity) {
            throw new Error('FloatDomainError (Infinity)');
        }
        if (num === -Infinity) {
            throw new Error('FloatDomainError (-Infinity)');
        }
        const result = Math.ceil(num);
        return result === 0 ? 0 : result;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

Object.defineProperty(Number.prototype, 'floor', {
    /**
     * Returns the largest integer less than or equal to the number.
     *
     * Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.
     *
     * **Difference to Ruby:** `ndigits` argument not supported yet.
     *
     * @example
     *      (5.7).floor()
     *      // => 5
     *
     *      (-0.5).floor()
     *      // => -1
     *
     * @returns {Number}
     * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-floor
     * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-floor
     */
    value: function floor() {
        const num = Number(this);
        if (Number.isNaN(num)) {
            throw new Error('FloatDomainError (NaN)');
        }
        if (num === Infinity) {
            throw new Error('FloatDomainError (Infinity)');
        }
        if (num === -Infinity) {
            throw new Error('FloatDomainError (-Infinity)');
        }
        const result = Math.floor(num);
        return result === 0 ? 0 : result;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

//<!-- MODULE -->//
if(typeof module !== 'undefined' && module.exports) {
    module.exports = 'Number';
}
//<!-- /MODULE -->//