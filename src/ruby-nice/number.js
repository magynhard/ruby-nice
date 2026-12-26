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
     */
    value: function timesWithIndex(loop_function) {
        if (typeof loop_function === 'function') {
            if (Typifier.isNumber(this) || Typifier.isNumberClass(this)) {
                for (let i = 0; i < this; ++i) {
                    if (loop_function(i) === false) {
                        break;
                    }
                }
            } else {
                console.warn(`${Typifier.getType(this)}.timesWithIndex is not a valid function`);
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
     */
    value: function round() {
        if (Typifier.isNumber(this) || Typifier.isNumberClass(this)) {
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
        } else {
            console.warn(`${Typifier.getType(this)}.round is not a valid function`);
        }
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
     */
    value: function ceil() {
        if (Typifier.isNumber(this) || Typifier.isNumberClass(this)) {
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
        } else {
            console.warn(`${Typifier.getType(this)}.ceil is not a valid function`);
        }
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
     */
    value: function floor() {
        if (Typifier.isNumber(this) || Typifier.isNumberClass(this)) {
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
        } else {
            console.warn(`${Typifier.getType(this)}.floor is not a valid function`);
        }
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