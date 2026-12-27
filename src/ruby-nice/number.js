//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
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
    class Number {
        /**
         * Loops n times
         *
         * Breaks if returning false
         *
         * **Ruby alias:** `rb_times()`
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
         * Returns `true` if the integer is even, `false` otherwise.
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         *
         * **Ruby alias:** `rb_even__q()`
         *
         * @example
         *      (4).isEven()
         *      // => true
         *
         *      (-3).isEven()
         *      // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-even-3F
         */
        isEven() {
        }

        /**
         * Returns `true` if the integer is odd, `false` otherwise.
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         *
         * **Ruby alias:** `rb_odd__q()`
         *
         * @example
         *      (3).isOdd()
         *      // => true
         *
         *      (0).isOdd()
         *      // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-odd-3F
         */
        isOdd() {
        }

        /**
         * Returns `true` if the number is zero (`0` or `-0`), `false` otherwise.
         *
         * **Ruby alias:** `rb_zero__q()`
         *
         * @example
         *      (0).isZero()
         *      // => true
         *
         *      (-0).isZero()
         *      // => true
         *
         *      (0.5).isZero()
         *      // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-zero-3F
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-zero-3F
         */
        isZero() {
        }

        /**
         * Returns `true` if the number is strictly greater than `0`, `false` otherwise.
         *
         * **Ruby alias:** `rb_positive__q()`
         *
         * @example
         *      (1).isPositive()
         *      // => true
         *
         *      (0).isPositive()
         *      // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-positive-3F
         */
        isPositive() {
        }

        /**
         * Returns `true` if the number is strictly less than `0`, `false` otherwise.
         *
         * **Ruby alias:** `rb_negative__q()`
         *
         * @example
         *      (-1).isNegative()
         *      // => true
         *
         *      (-0).isNegative()
         *      // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-negative-3F
         */
        isNegative() {
        }

        /**
         * Iterates from `this` up to `limit` (inclusive), calling `loop_function` with each integer.
         *
         * Breaks if `loop_function` returns `false`.
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         *
         * **Difference to Ruby:** Requires `loop_function` (no Enumerator return) and always returns the starting integer even when breaking via `return false`.
         *
         * **Ruby alias:** `rb_upto()`
         *
         * @example
         *      (3).upto(5, (i) => {
         *          console.log(i);
         *      })
         *      // => 3
         *
         * @param {number} limit
         * @param {eachIndexLoopCallback} loop_function
         * @returns {number} returns starting integer
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-upto
         */
        upto(limit, loop_function) {
        }

        /**
         * Iterates from `this` down to `limit` (inclusive), calling `loop_function` with each integer.
         *
         * Breaks if `loop_function` returns `false`.
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         *
         * **Difference to Ruby:** Requires `loop_function` (no Enumerator return) and always returns the starting integer even when breaking via `return false`.
         *
         * **Ruby alias:** `rb_downto()`
         *
         * @example
         *      (5).downto(3, (i) => {
         *          console.log(i);
         *      })
         *      // => 5
         *
         * @param {number} limit
         * @param {eachIndexLoopCallback} loop_function
         * @returns {number} returns starting integer
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-downto
         */
        downto(limit, loop_function) {
        }

        /**
         * Returns an array of digits of the integer in the given `base` (default `10`),
         * ordered from least-significant digit to most-significant digit.
         *
         * Throws `NoMethodError` for non-integers, `Math::DomainError` for negative integers,
         * and `ArgumentError` if `base < 2`.
         *
         * **Ruby alias:** `rb_digits()`
         *
         * @example
         *      (12345).digits()
         *      // => [5, 4, 3, 2, 1]
         *
         *      (255).digits(16)
         *      // => [15, 15]
         *
         * @param {number} [base=10]
         * @returns {Array<number>}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-digits
         */
        digits(base = 10) {
        }

        /**
         * Rounds the number to a given precision in decimal digits (default `0`), rounding half away from zero.
         *
         * Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity` when `ndigits <= 0`
         * (returns the special float unchanged when `ndigits > 0`).
         * Normalizes `-0` to `0`.
         *
         * **Difference to Ruby:** `half` keyword option is not supported (always rounds half away from zero); `-0` is normalized to `0`.
         *
         * **Ruby alias:** `rb_round()`
         *
         * @example
         *      (5.6).round()
         *      // => 6
         *
         *      (-2.5).round()
         *      // => -3
         *
         *      (1.005).round(2)
         *      // => 1.01
         *
         *      (1234.5).round(-2)
         *      // => 1200
         *
         * @param {number} [ndigits=0]
         * @returns {Number}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-round
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-round
         */
        round(ndigits = 0) {
        }

        /**
         * Returns the smallest number greater than or equal to `this` with a precision of `ndigits` decimal digits (default `0`).
         *
         * Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity` when `ndigits <= 0`
         * (returns the special float unchanged when `ndigits > 0`).
         * Normalizes `-0` to `0`.
         *
         * **Ruby alias:** `rb_ceil()`
         *
         * @example
         *      (5.1).ceil()
         *      // => 6
         *
         *      (-0.5).ceil()
         *      // => 0
         *
         *      (1.2345).ceil(2)
         *      // => 1.24
         *
         * @param {number} [ndigits=0]
         * @returns {Number}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-ceil
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-ceil
         */
        ceil(ndigits = 0) {
        }

        /**
         * Returns the largest number less than or equal to `this` with a precision of `ndigits` decimal digits (default `0`).
         *
         * Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity` when `ndigits <= 0`
         * (returns the special float unchanged when `ndigits > 0`).
         * Normalizes `-0` to `0`.
         *
         * **Ruby alias:** `rb_floor()`
         *
         * @example
         *      (5.7).floor()
         *      // => 5
         *
         *      (-0.5).floor()
         *      // => -1
         *
         *      (-1.2345).floor(2)
         *      // => -1.24
         *
         * @param {number} [ndigits=0]
         * @returns {Number}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-floor
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-floor
         */
        floor(ndigits = 0) {
        }

        /**
         * Returns `1` if `this` is `+Infinity`, `-1` if `this` is `-Infinity`, or `null` otherwise (including finite numbers and `NaN`).
         *
         * **Ruby alias:** `rb_infinite__q()`
         *
         * @example
         *      (Infinity).isInfinite()
         *      // => 1
         *
         *      (-Infinity).isInfinite()
         *      // => -1
         *
         *      (1.0).isInfinite()
         *      // => null
         *
         *      (NaN).isInfinite()
         *      // => null
         *
         * @returns {number|null}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-infinite-3F
         */
        isInfinite() {
        }

        /**
         * Returns an array `[quotient, modulus]` obtained by dividing `this` by `divisor` using floor division.
         *
         * Throws `ZeroDivisionError` when `divisor` is `0` or `-0`.
         * Throws `FloatDomainError` when `this` is `±Infinity` or `NaN`, or when `divisor` is `NaN`.
         * Normalizes `-0` in the result to `0`.
         *
         * **Ruby alias:** `rb_divmod()`
         *
         * @example
         *      (13).divmod(4)
         *      // => [3, 1]
         *
         *      (-13).divmod(4)
         *      // => [-4, 3]
         *
         *      (13.5).divmod(4)
         *      // => [3, 1.5]
         *
         * @param {number} divisor
         * @returns {Array<number>}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-divmod
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-divmod
         */
        divmod(divisor) {
        }

        /**
         * Returns the modulus after floor division (`this - divisor * Math.floor(this / divisor)`).
         *
         * Throws `ZeroDivisionError` when `divisor` is `0` or `-0`.
         * Returns `NaN` when `this` is `±Infinity` or `NaN`, or when `divisor` is `NaN`.
         * Normalizes `-0` to `0`.
         *
         * **Ruby alias:** `rb_modulo()`
         *
         * @example
         *      (13).modulo(4)
         *      // => 1
         *
         *      (-13).modulo(4)
         *      // => 3
         *
         *      (11.5).modulo(3.5)
         *      // => 1
         *
         * @param {number} divisor
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-modulo
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-modulo
         */
        modulo(divisor) {
        }

        /**
         * Returns `this` as a JavaScript `number` (float).
         *
         * **Ruby alias:** `rb_to_f()`
         *
         * @example
         *      (5).toF()
         *      // => 5
         *
         *      (1.5).toF()
         *      // => 1.5
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-to_f
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-to_f
         */
        toF() {
        }

        /**
         * Returns `this` truncated toward zero as an integer.
         *
         * Throws `FloatDomainError` for `NaN`, `Infinity`, and `-Infinity`.
         * Normalizes `-0` to `0`.
         *
         * **Ruby alias:** `rb_to_i()`
         *
         * @example
         *      (1.9).toI()
         *      // => 1
         *
         *      (-1.9).toI()
         *      // => -1
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Float.html#method-i-to_i
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-to_i
         */
        toI() {
        }

        /**
         * Performs integer floor division (`Math.floor(this / divisor)`).
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         * Throws `ZeroDivisionError` when `divisor` is `0` or `-0`, and `FloatDomainError` when `divisor` is `NaN`.
         * Normalizes `-0` to `0`.
         *
         * **Ruby alias:** `rb_div()`
         *
         * @example
         *      (13).div(4)
         *      // => 3
         *
         *      (-13).div(4)
         *      // => -4
         *
         * @param {number} divisor
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-div
         */
        div(divisor) {
        }

        /**
         * Performs integer ceiling division (`Math.ceil(this / divisor)`).
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         * Throws `ZeroDivisionError` when `divisor` is `0` or `-0`, and `FloatDomainError` when `divisor` is `NaN`.
         * Normalizes `-0` to `0`.
         *
         * **Ruby alias:** `rb_ceildiv()`
         *
         * @example
         *      (13).ceildiv(4)
         *      // => 4
         *
         *      (-13).ceildiv(4)
         *      // => -3
         *
         * @param {number} divisor
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-ceildiv
         */
        ceildiv(divisor) {
        }

        /**
         * Returns the remainder after truncated division (`this % divisor`), keeping the sign of `this`.
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         * Throws `ZeroDivisionError` when `divisor` is `0` or `-0`.
         * Normalizes `-0` to `0`.
         *
         * **Ruby alias:** `rb_remainder()`
         *
         * @example
         *      (13).remainder(-4)
         *      // => 1
         *
         *      (-13).remainder(4)
         *      // => -1
         *
         * @param {number} divisor
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-remainder
         */
        remainder(divisor) {
        }

        /**
         * Returns the greatest common divisor of `this` and `other` (always `>= 0`).
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         * Throws `TypeError` if `other` is not an integer.
         *
         * **Ruby alias:** `rb_gcd()`
         *
         * @example
         *      (12).gcd(18)
         *      // => 6
         *
         *      (-12).gcd(18)
         *      // => 6
         *
         *      (0).gcd(0)
         *      // => 0
         *
         * @param {number} other
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-gcd
         */
        gcd(other) {
        }

        /**
         * Returns the least common multiple of `this` and `other` (always `>= 0`).
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         * Throws `TypeError` if `other` is not an integer.
         *
         * **Ruby alias:** `rb_lcm()`
         *
         * @example
         *      (12).lcm(18)
         *      // => 36
         *
         *      (0).lcm(5)
         *      // => 0
         *
         * @param {number} other
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-lcm
         */
        lcm(other) {
        }

        /**
         * Returns `[this.gcd(other), this.lcm(other)]`.
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         * Throws `TypeError` if `other` is not an integer.
         *
         * **Ruby alias:** `rb_gcdlcm()`
         *
         * @example
         *      (12).gcdlcm(18)
         *      // => [6, 36]
         *
         * @param {number} other
         * @returns {Array<number>}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-gcdlcm
         */
        gcdlcm(other) {
        }

        /**
         * Returns a one-character string corresponding to the code point of `this`.
         *
         * Without `encoding`, accepts `0..255` and throws `RangeError` otherwise.
         * With `'UTF-8'` / `'utf-8'` / `'utf8'`, accepts `0..0x10FFFF` (excluding UTF-16 surrogates `0xD800..0xDFFF`).
         * Also supports `'ASCII-8BIT'` / `'BINARY'` (`0..255`) and `'US-ASCII'` / `'ASCII'` (`0..127`).
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         *
         * **Difference to Ruby:** JavaScript strings are UTF-16 rather than ASCII-8BIT raw byte strings for code points `128..255`, and `'utf8'` is accepted as an alias for `'UTF-8'`.
         *
         * **Ruby alias:** `rb_chr()`
         *
         * @example
         *      (65).chr()
         *      // => 'A'
         *
         *      (0x1F600).chr('UTF-8')
         *      // => '😀'
         *
         * @param {string} [encoding]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-chr
         */
        chr(encoding) {
        }

        /**
         * Returns the integer itself (its ordinal code point).
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         *
         * **Ruby alias:** `rb_ord()`
         *
         * @example
         *      (65).ord()
         *      // => 65
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-ord
         */
        ord() {
        }

        /**
         * Returns the successor of the integer (`this + 1`).
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         *
         * **Ruby alias:** `rb_next()`
         *
         * @example
         *      (1).next()
         *      // => 2
         *
         *      (-1).next()
         *      // => 0
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-next
         */
        next() {
        }

        /**
         * Returns the successor of the integer (`this + 1`).
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         *
         * **Ruby alias:** `rb_succ()`
         *
         * @example
         *      (1).succ()
         *      // => 2
         *
         *      (-1).succ()
         *      // => 0
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-succ
         */
        succ() {
        }

        /**
         * Returns the predecessor of the integer (`this - 1`).
         *
         * Throws `NoMethodError` if called on a non-integer float, `NaN`, or `Infinity`.
         *
         * **Ruby alias:** `rb_pred()`
         *
         * @example
         *      (1).pred()
         *      // => 0
         *
         *      (0).pred()
         *      // => -1
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Integer.html#method-i-pred
         */
        pred() {
        }
    }
});
/* v8 ignore stop */
//<!-- /DOC -->//

/**
 * @callback eachIndexLoopCallback
 * @param {number} index
 */

RubyNice.definePatchMethod(Number.prototype, 'timesWithIndex', 'times', function timesWithIndex(loop_function) {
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
    });

RubyNice.definePatchMethod(Number.prototype, 'isEven', 'even?', function isEven() {
        const num = Number(this);
        if (!Number.isInteger(num)) {
            throw new Error("NoMethodError (undefined method 'isEven' for an instance of Float)");
        }
        return num % 2 === 0;
    });

RubyNice.definePatchMethod(Number.prototype, 'isOdd', 'odd?', function isOdd() {
        const num = Number(this);
        if (!Number.isInteger(num)) {
            throw new Error("NoMethodError (undefined method 'isOdd' for an instance of Float)");
        }
        return Math.abs(num % 2) === 1;
    });

RubyNice.definePatchMethod(Number.prototype, 'isZero', 'zero?', function isZero() {
        return Number(this) === 0;
    });

RubyNice.definePatchMethod(Number.prototype, 'isPositive', 'positive?', function isPositive() {
        return Number(this) > 0;
    });

RubyNice.definePatchMethod(Number.prototype, 'isNegative', 'negative?', function isNegative() {
        return Number(this) < 0;
    });

RubyNice.definePatchMethod(Number.prototype, 'upto', 'upto', function upto(limit, loop_function) {
        const num = Number(this);
        if (!Number.isInteger(num)) {
            throw new Error("NoMethodError (undefined method 'upto' for an instance of Float)");
        }
        if (typeof limit === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 2))');
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2))');
        }
        if (typeof limit !== 'number' || Number.isNaN(limit)) {
            throw new Error(`ArgumentError (comparison of Integer with ${Number.isNaN(limit) ? 'NaN' : typeof limit} failed)`);
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        for (let i = num; i <= limit; ++i) {
            if (loop_function(i) === false) {
                break;
            }
        }
        return num;
    });

RubyNice.definePatchMethod(Number.prototype, 'downto', 'downto', function downto(limit, loop_function) {
        const num = Number(this);
        if (!Number.isInteger(num)) {
            throw new Error("NoMethodError (undefined method 'downto' for an instance of Float)");
        }
        if (typeof limit === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 2))');
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2))');
        }
        if (typeof limit !== 'number' || Number.isNaN(limit)) {
            throw new Error(`ArgumentError (comparison of Integer with ${Number.isNaN(limit) ? 'NaN' : typeof limit} failed)`);
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        for (let i = num; i >= limit; --i) {
            if (loop_function(i) === false) {
                break;
            }
        }
        return num;
    });

RubyNice.definePatchMethod(Number.prototype, 'digits', 'digits', function digits(base = 10) {
        const num = Number(this);
        if (!Number.isInteger(num)) {
            throw new Error("NoMethodError (undefined method 'digits' for an instance of Float)");
        }
        if (num < 0) {
            throw new Error('Math::DomainError (out of domain)');
        }
        if (typeof base !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${typeof base} into Integer)`);
        }
        if (!Number.isFinite(base)) {
            const base_label = Number.isNaN(base) ? 'NaN' : (base > 0 ? 'Inf' : '-Inf');
            throw new Error(`RangeError (float ${base_label} out of range of integer)`);
        }
        const radix = Math.trunc(base);
        if (radix < 2) {
            throw new Error(`ArgumentError (invalid radix ${radix})`);
        }
        if (num === 0) {
            return [0];
        }
        const result = [];
        let remaining = num;
        while (remaining > 0) {
            result.push(remaining % radix);
            remaining = Math.floor(remaining / radix);
        }
        return result;
    });

(function () {
    function _incrementDigits(digits_str) {
        const chars = digits_str.split('');
        for (let i = chars.length - 1; i >= 0; --i) {
            if (chars[i] !== '9') {
                chars[i] = String.fromCharCode(chars[i].charCodeAt(0) + 1);
                return chars.join('');
            }
            chars[i] = '0';
        }
        return '1' + chars.join('');
    }

    function _parseNdigits(ndigits) {
        if (typeof ndigits !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${typeof ndigits} into Integer)`);
        }
        if (!Number.isFinite(ndigits)) {
            const ndigits_label = Number.isNaN(ndigits) ? 'NaN' : (ndigits > 0 ? 'Inf' : '-Inf');
            throw new Error(`RangeError (float ${ndigits_label} out of range of integer)`);
        }
        return Math.trunc(ndigits);
    }

    function _applyWithPrecision(num, n, mode) {
        if (!Number.isFinite(num)) {
            if (n <= 0) {
                if (Number.isNaN(num)) {
                    throw new Error('FloatDomainError (NaN)');
                } else if (num === Infinity) {
                    throw new Error('FloatDomainError (Infinity)');
                } else {
                    throw new Error('FloatDomainError (-Infinity)');
                }
            }
            return num;
        } else if (num === 0) {
            return 0;
        } else if (n === 0) {
            let result;
            if (mode === 'round') {
                result = Math.sign(num) * Math.round(Math.abs(num));
            } else if (mode === 'ceil') {
                result = Math.ceil(num);
            } else {
                result = Math.floor(num);
            }
            return result === 0 ? 0 : result;
        }

        const is_neg = num < 0;
        const abs_str = String(Math.abs(num));
        const match = /^(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(abs_str);
        const int_part = match[1];
        const frac_part = match[2] || '';
        const exp = match[3] ? parseInt(match[3], 10) : 0;
        const digits_str = int_part + frac_part;
        const dec_pos = int_part.length + exp;
        const split_pos = dec_pos + n;

        if (split_pos >= digits_str.length) {
            return num;
        }

        if (split_pos < 0) {
            if (mode === 'ceil' && !is_neg) {
                const shifted = Number('1e' + (-n));
                return shifted === 0 ? 0 : shifted;
            }
            if (mode === 'floor' && is_neg) {
                const shifted = -Number('1e' + (-n));
                return shifted === 0 ? 0 : shifted;
            }
            return 0;
        }

        const head = digits_str.slice(0, split_pos);
        const tail = digits_str.slice(split_pos);
        const has_nonzero_tail = /[1-9]/.test(tail);

        let should_increment = false;
        if (mode === 'round') {
            should_increment = tail[0] >= '5';
        } else if (mode === 'ceil') {
            should_increment = !is_neg && has_nonzero_tail;
        } else if (mode === 'floor') {
            should_increment = is_neg && has_nonzero_tail;
        }

        const result_digits = should_increment ? _incrementDigits(head) : (head === '' ? '0' : head);
        if (!/[1-9]/.test(result_digits)) {
            return 0;
        }
        const magnitude = Number(result_digits + 'e' + (-n));
        const final_value = is_neg ? -magnitude : magnitude;
        return final_value === 0 ? 0 : final_value;
    }

    RubyNice.definePatchMethod(Number.prototype, 'round', 'round', function round(ndigits = 0) {
        return _applyWithPrecision(Number(this), _parseNdigits(ndigits), 'round');
    });

    RubyNice.definePatchMethod(Number.prototype, 'ceil', 'ceil', function ceil(ndigits = 0) {
        return _applyWithPrecision(Number(this), _parseNdigits(ndigits), 'ceil');
    });

    RubyNice.definePatchMethod(Number.prototype, 'floor', 'floor', function floor(ndigits = 0) {
        return _applyWithPrecision(Number(this), _parseNdigits(ndigits), 'floor');
    });

    function _normalizeZero(val) {
        return val === 0 ? 0 : val;
    }

    function _assertInteger(num, method_name) {
        if (!Number.isInteger(num)) {
            throw new Error(`NoMethodError (undefined method '${method_name}' for an instance of Float)`);
        }
    }

    function _assertDivisor(num, divisor, reject_nan) {
        if (typeof divisor === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        } else if (typeof divisor !== 'number') {
            const target_type = Number.isInteger(num) ? 'Integer' : 'Float';
            throw new Error(`TypeError (no implicit conversion of ${typeof divisor} into ${target_type})`);
        } else if (divisor === 0) {
            throw new Error('ZeroDivisionError (divided by 0)');
        } else if (reject_nan && Number.isNaN(divisor)) {
            throw new Error('FloatDomainError (NaN)');
        }
    }

    function _assertOtherInteger(other) {
        if (typeof other === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        } else if (typeof other !== 'number' || !Number.isInteger(other)) {
            throw new Error('TypeError (not an integer)');
        }
    }

    function _assertFiniteReceiver(num) {
        if (!Number.isFinite(num)) {
            if (Number.isNaN(num)) {
                throw new Error('FloatDomainError (NaN)');
            } else if (num === Infinity) {
                throw new Error('FloatDomainError (Infinity)');
            } else {
                throw new Error('FloatDomainError (-Infinity)');
            }
        }
    }

    function _gcd(a, b) {
        let x = Math.abs(a);
        let y = Math.abs(b);
        while (y !== 0) {
            const t = y;
            y = x % y;
            x = t;
        }
        return x === 0 ? 0 : x;
    }

    function _lcm(a, b) {
        if (a === 0 || b === 0) {
            return 0;
        }
        const g = _gcd(a, b);
        return Math.abs((a / g) * b);
    }

    RubyNice.definePatchMethod(Number.prototype, 'isInfinite', 'infinite?', function isInfinite() {
        const num = Number(this);
        if (num === Infinity) {
            return 1;
        } else if (num === -Infinity) {
            return -1;
        }
        return null;
    });

    RubyNice.definePatchMethod(Number.prototype, 'divmod', 'divmod', function divmod(divisor) {
        const num = Number(this);
        _assertDivisor(num, divisor, true);
        _assertFiniteReceiver(num);
        if (divisor === Infinity) {
            return num === 0 ? [0, 0] : (num > 0 ? [0, num] : [-1, Infinity]);
        } else if (divisor === -Infinity) {
            return num === 0 ? [0, 0] : (num < 0 ? [0, num] : [-1, -Infinity]);
        }
        const q = _normalizeZero(Math.floor(num / divisor));
        const r = _normalizeZero(num - q * divisor);
        return [q, r];
    });

    RubyNice.definePatchMethod(Number.prototype, 'modulo', 'modulo', function modulo(divisor) {
        const num = Number(this);
        _assertDivisor(num, divisor, false);
        if (!Number.isFinite(num) || Number.isNaN(divisor)) {
            return NaN;
        } else if (divisor === Infinity) {
            return num === 0 ? 0 : (num > 0 ? num : Infinity);
        } else if (divisor === -Infinity) {
            return num === 0 ? 0 : (num < 0 ? num : -Infinity);
        }
        return _normalizeZero(((num % divisor) + divisor) % divisor);
    });

    RubyNice.definePatchMethod(Number.prototype, 'toF', 'to_f', function toF() {
        return Number(this);
    });

    RubyNice.definePatchMethod(Number.prototype, 'toI', 'to_i', function toI() {
        const num = Number(this);
        _assertFiniteReceiver(num);
        return _normalizeZero(Math.trunc(num));
    });

    RubyNice.definePatchMethod(Number.prototype, 'div', 'div', function div(divisor) {
        const num = Number(this);
        _assertInteger(num, 'div');
        _assertDivisor(num, divisor, true);
        return _normalizeZero(Math.floor(num / divisor));
    });

    RubyNice.definePatchMethod(Number.prototype, 'ceildiv', 'ceildiv', function ceildiv(divisor) {
        const num = Number(this);
        _assertInteger(num, 'ceildiv');
        _assertDivisor(num, divisor, true);
        return _normalizeZero(Math.ceil(num / divisor));
    });

    RubyNice.definePatchMethod(Number.prototype, 'remainder', 'remainder', function remainder(divisor) {
        const num = Number(this);
        _assertInteger(num, 'remainder');
        _assertDivisor(num, divisor, false);
        return _normalizeZero(num % divisor);
    });

    RubyNice.definePatchMethod(Number.prototype, 'gcd', 'gcd', function gcd(other) {
        const num = Number(this);
        _assertInteger(num, 'gcd');
        _assertOtherInteger(other);
        return _gcd(num, other);
    });

    RubyNice.definePatchMethod(Number.prototype, 'lcm', 'lcm', function lcm(other) {
        const num = Number(this);
        _assertInteger(num, 'lcm');
        _assertOtherInteger(other);
        return _lcm(num, other);
    });

    RubyNice.definePatchMethod(Number.prototype, 'gcdlcm', 'gcdlcm', function gcdlcm(other) {
        const num = Number(this);
        _assertInteger(num, 'gcdlcm');
        _assertOtherInteger(other);
        return [_gcd(num, other), _lcm(num, other)];
    });

    RubyNice.definePatchMethod(Number.prototype, 'chr', 'chr', function chr(encoding) {
        const num = Number(this);
        _assertInteger(num, 'chr');
        if (typeof encoding === 'undefined') {
            if (num < 0 || num > 255) {
                throw new Error(`RangeError (${num} out of char range)`);
            }
            return String.fromCodePoint(num);
        } else if (typeof encoding !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${typeof encoding} into String)`);
        }
        const enc = encoding.toLowerCase();
        if (enc === 'utf-8' || enc === 'utf8') {
            if (num < 0 || num > 0x10ffff) {
                throw new Error(`RangeError (${num} out of char range)`);
            } else if (num >= 0xd800 && num <= 0xdfff) {
                throw new Error(`RangeError (invalid codepoint 0x${num.toString(16).toUpperCase()} in UTF-8)`);
            }
            return String.fromCodePoint(num);
        } else if (enc === 'ascii-8bit' || enc === 'binary') {
            if (num < 0) {
                throw new Error(`RangeError (${num} out of char range)`);
            } else if (num > 255) {
                throw new Error(`RangeError (invalid codepoint 0x${num.toString(16)} in ASCII-8BIT)`);
            }
            return String.fromCodePoint(num);
        } else if (enc === 'us-ascii' || enc === 'ascii') {
            if (num < 0) {
                throw new Error(`RangeError (${num} out of char range)`);
            } else if (num > 127) {
                throw new Error(`RangeError (invalid codepoint 0x${num.toString(16)} in US-ASCII)`);
            }
            return String.fromCodePoint(num);
        }
        throw new Error(`ArgumentError (unknown encoding name - ${encoding})`);
    });

    RubyNice.definePatchMethod(Number.prototype, 'ord', 'ord', function ord() {
        const num = Number(this);
        _assertInteger(num, 'ord');
        return num === 0 ? 0 : num;
    });

    RubyNice.definePatchMethod(Number.prototype, 'next', 'next', function next() {
        const num = Number(this);
        _assertInteger(num, 'next');
        return num + 1;
    });

    RubyNice.definePatchMethod(Number.prototype, 'succ', 'succ', function succ() {
        const num = Number(this);
        _assertInteger(num, 'succ');
        return num + 1;
    });

    RubyNice.definePatchMethod(Number.prototype, 'pred', 'pred', function pred() {
        const num = Number(this);
        _assertInteger(num, 'pred');
        return num - 1;
    });
}());

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = 'Number';
}
//<!-- /MODULE -->//
