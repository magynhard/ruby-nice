//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

/**
 * Math module port of Ruby.
 *
 * Provides Ruby 4.0 `Math` constants and trigonometric, logarithmic, hyperbolic,
 * error, and gamma functions in both Node.js and browser environments.
 *
 * Also hybrid-patches `globalThis.Math`: registers `Math.rb_<name>()` mirrors
 * for all 28 methods and adds the 6 methods missing from native JS `Math`
 * (`erf`, `erfc`, `frexp`, `gamma`, `ldexp`, `lgamma`), leaving all 22 native
 * JS `Math` methods untouched.
 *
 */
class RubyNiceMath {

    /**
     * Computes the arc cosine of `x`. Returns a value in the range `0..PI`.
     *
     * Throws `Math::DomainError` if `x < -1` or `x > 1`.
     *
     * **Ruby alias:** `Math.rb_acos()` (native JS `Math.acos()` is left untouched).
     *
     * @example
     *      RubyNice.Math.acos(0)
     *      // => 1.5707963267948966
     *
     *      RubyNice.Math.acos(1)
     *      // => 0
     *
     * @param {number} x - Value in `[-1, 1]`
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-acos
     */
    static acos(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x < -1 || x > 1) {
            self._domainError('acos');
        }
        if (Number.isNaN(x)) {
            return NaN;
        }
        return self._native.acos(x);
    }

    /**
     * Computes the inverse hyperbolic cosine of `x`.
     *
     * Throws `Math::DomainError` if `x < 1`.
     *
     * **Ruby alias:** `Math.rb_acosh()` (native JS `Math.acosh()` is left untouched).
     *
     * @example
     *      RubyNice.Math.acosh(1)
     *      // => 0
     *
     *      RubyNice.Math.acosh(2)
     *      // => 1.3169578969248166
     *
     * @param {number} x - Value `>= 1`
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-acosh
     */
    static acosh(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x < 1) {
            self._domainError('acosh');
        }
        if (Number.isNaN(x)) {
            return NaN;
        }
        return self._native.acosh(x);
    }

    /**
     * Computes the arc sine of `x`. Returns a value in the range `-PI/2..PI/2`.
     *
     * Throws `Math::DomainError` if `x < -1` or `x > 1`.
     *
     * **Ruby alias:** `Math.rb_asin()` (native JS `Math.asin()` is left untouched).
     *
     * @example
     *      RubyNice.Math.asin(1)
     *      // => 1.5707963267948966
     *
     *      RubyNice.Math.asin(0)
     *      // => 0
     *
     * @param {number} x - Value in `[-1, 1]`
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-asin
     */
    static asin(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x < -1 || x > 1) {
            self._domainError('asin');
        }
        if (Number.isNaN(x)) {
            return NaN;
        }
        return self._native.asin(x);
    }

    /**
     * Computes the inverse hyperbolic sine of `x`.
     *
     * **Ruby alias:** `Math.rb_asinh()` (native JS `Math.asinh()` is left untouched).
     *
     * @example
     *      RubyNice.Math.asinh(1)
     *      // => 0.881373587019543
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-asinh
     */
    static asinh(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.asinh(x);
    }

    /**
     * Computes the arc tangent of `x`. Returns a value in the range `-PI/2..PI/2`.
     *
     * **Ruby alias:** `Math.rb_atan()` (native JS `Math.atan()` is left untouched).
     *
     * @example
     *      RubyNice.Math.atan(0)
     *      // => 0
     *
     *      RubyNice.Math.atan(1)
     *      // => 0.7853981633974483
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-atan
     */
    static atan(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.atan(x);
    }

    /**
     * Computes the arc tangent given `y` and `x`. Returns a value in `-PI..PI`.
     *
     * **Ruby alias:** `Math.rb_atan2()` (native JS `Math.atan2()` is left untouched).
     *
     * @example
     *      RubyNice.Math.atan2(-0.0, -1.0)
     *      // => -3.141592653589793
     *
     *      RubyNice.Math.atan2(1, 1)
     *      // => 0.7853981633974483
     *
     * @param {number} y
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-atan2
     */
    static atan2(y, x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 2);
        self._assertNumber(y);
        self._assertNumber(x);
        return self._native.atan2(y, x);
    }

    /**
     * Computes the inverse hyperbolic tangent of `x`.
     *
     * Throws `Math::DomainError` if `x < -1` or `x > 1`.
     * Returns `Infinity` for `1` and `-Infinity` for `-1`.
     *
     * **Ruby alias:** `Math.rb_atanh()` (native JS `Math.atanh()` is left untouched).
     *
     * @example
     *      RubyNice.Math.atanh(0.5)
     *      // => 0.5493061443340548
     *
     *      RubyNice.Math.atanh(1)
     *      // => Infinity
     *
     * @param {number} x - Value in `[-1, 1]`
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-atanh
     */
    static atanh(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x < -1 || x > 1) {
            self._domainError('atanh');
        }
        if (x === 1) {
            return Infinity;
        }
        if (x === -1) {
            return -Infinity;
        }
        if (Number.isNaN(x)) {
            return NaN;
        }
        return self._native.atanh(x);
    }

    /**
     * Returns the cube root of `x`.
     *
     * **Ruby alias:** `Math.rb_cbrt()` (native JS `Math.cbrt()` is left untouched).
     *
     * @example
     *      RubyNice.Math.cbrt(27)
     *      // => 3
     *
     *      RubyNice.Math.cbrt(-8)
     *      // => -2
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-cbrt
     */
    static cbrt(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.cbrt(x);
    }

    /**
     * Computes the cosine of `x` (expressed in radians). Returns a value in `-1..1`.
     *
     * **Ruby alias:** `Math.rb_cos()` (native JS `Math.cos()` is left untouched).
     *
     * @example
     *      RubyNice.Math.cos(RubyNice.Math.PI)
     *      // => -1
     *
     * @param {number} x - Angle in radians
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-cos
     */
    static cos(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.cos(x);
    }

    /**
     * Computes the hyperbolic cosine of `x` (expressed in radians).
     *
     * **Ruby alias:** `Math.rb_cosh()` (native JS `Math.cosh()` is left untouched).
     *
     * @example
     *      RubyNice.Math.cosh(0)
     *      // => 1
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-cosh
     */
    static cosh(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.cosh(x);
    }

    /**
     * Calculates the error function of `x`.
     *
     * **Ruby alias:** `Math.rb_erf()` (also patched directly onto `Math.erf()`).
     *
     * @example
     *      RubyNice.Math.erf(0)
     *      // => 0
     *
     *      RubyNice.Math.erf(1)
     *      // => 0.8427007929497148
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-erf
     */
    static erf(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x === 0) {
            return x;
        }
        if (Number.isNaN(x)) {
            return NaN;
        }
        if (x === Infinity) {
            return 1;
        }
        if (x === -Infinity) {
            return -1;
        }
        return self._calerf(x, 0);
    }

    /**
     * Calculates the complementary error function of `x` (`1 - erf(x)`).
     *
     * **Ruby alias:** `Math.rb_erfc()` (also patched directly onto `Math.erfc()`).
     *
     * @example
     *      RubyNice.Math.erfc(0)
     *      // => 1
     *
     *      RubyNice.Math.erfc(1)
     *      // => 0.15729920705028516
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-erfc
     */
    static erfc(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x === 0) {
            return 1;
        }
        if (Number.isNaN(x)) {
            return NaN;
        }
        if (x === Infinity) {
            return 0;
        }
        if (x === -Infinity) {
            return 2;
        }
        return self._calerf(x, 1);
    }

    /**
     * Returns `e**x`.
     *
     * **Ruby alias:** `Math.rb_exp()` (native JS `Math.exp()` is left untouched).
     *
     * @example
     *      RubyNice.Math.exp(0)
     *      // => 1
     *
     *      RubyNice.Math.exp(1)
     *      // => 2.718281828459045
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-exp
     */
    static exp(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.exp(x);
    }

    /**
     * Returns `e**x - 1` accurately even for small values of `x`.
     *
     * **Ruby alias:** `Math.rb_expm1()` (native JS `Math.expm1()` is left untouched).
     *
     * @example
     *      RubyNice.Math.expm1(0)
     *      // => 0
     *
     *      RubyNice.Math.expm1(1e-10)
     *      // => 1.00000000005e-10
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-expm1
     */
    static expm1(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.expm1(x);
    }

    /**
     * Returns a two-element array `[fraction, exponent]` containing the normalized
     * fraction (`0.5 <= Math.abs(fraction) < 1`, or `x` for zero/non-finite) and
     * binary exponent of `x` such that `x === fraction * 2**exponent`.
     *
     * **Ruby alias:** `Math.rb_frexp()` (also patched directly onto `Math.frexp()`).
     *
     * @example
     *      RubyNice.Math.frexp(1024)
     *      // => [0.5, 11]
     *
     *      RubyNice.Math.frexp(0)
     *      // => [0, 0]
     *
     * @param {number} x
     * @returns {Array<number>} `[fraction, exponent]`
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-frexp
     */
    static frexp(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x === 0 || !Number.isFinite(x)) {
            return [x, 0];
        }
        const view = self._frexp_view;
        let val = x;
        let exp_offset = 0;
        view.setFloat64(0, val, false);
        let hi = view.getUint32(0, false);
        let exp_bits = (hi >>> 20) & 0x7ff;
        if (exp_bits === 0) {
            val *= 18014398509481984; // 2^54 normalizes subnormals
            exp_offset = -54;
            view.setFloat64(0, val, false);
            hi = view.getUint32(0, false);
            exp_bits = (hi >>> 20) & 0x7ff;
        }
        const exp = exp_bits - 1022 + exp_offset;
        view.setUint32(0, (hi & 0x800fffff) | 0x3fe00000, false);
        return [view.getFloat64(0, false), exp];
    }

    /**
     * Calculates the gamma function of `x`.
     *
     * Note that `gamma(n)` is the same as `fact(n - 1)` for `n > 0`.
     * Throws `Math::DomainError` for negative integers and `-Infinity`.
     *
     * **Ruby alias:** `Math.rb_gamma()` (also patched directly onto `Math.gamma()`).
     *
     * @example
     *      RubyNice.Math.gamma(5)
     *      // => 24
     *
     *      RubyNice.Math.gamma(0.5)
     *      // => 1.7724538509055159
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-gamma
     */
    static gamma(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x === 0) {
            return Object.is(x, -0) ? -Infinity : Infinity;
        }
        if (Number.isNaN(x)) {
            return NaN;
        }
        if (x === Infinity) {
            return Infinity;
        }
        if (x === -Infinity || (x < 0 && Number.isInteger(x))) {
            self._domainError('gamma');
        }
        if (x < 0) {
            if (x > -1e-10) {
                return 1 / (x * self._gammaPos(1 - x));
            }
            const sin_val = self._native.sin(self.PI * x);
            if (1 - x > 170) {
                const sign = sin_val < 0 ? -1 : 1;
                return sign * self._native.exp(
                    self._native.log(self.PI) - self._native.log(self._native.abs(sin_val)) - self._lanczosLgamma(1 - x)
                );
            }
            return self.PI / (sin_val * self._gammaPos(1 - x));
        }
        return self._gammaPos(x);
    }

    /**
     * Returns `Math.sqrt(x*x + y*y)`, the hypotenuse of a right-angled triangle
     * with sides `x` and `y`.
     *
     * Requires strictly 2 arguments matching Ruby `Math.hypot(x, y)`.
     *
     * **Ruby alias:** `Math.rb_hypot()` (native JS `Math.hypot()` is left untouched).
     *
     * @example
     *      RubyNice.Math.hypot(3, 4)
     *      // => 5
     *
     * @param {number} x
     * @param {number} y
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-hypot
     */
    static hypot(x, y) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 2);
        self._assertNumber(x);
        self._assertNumber(y);
        return self._native.hypot(x, y);
    }

    /**
     * Returns a floating-point number corresponding to `fraction * 2**exponent`.
     *
     * Throws `RangeError` if `exponent` is non-finite or outside the signed 32-bit integer range.
     *
     * **Ruby alias:** `Math.rb_ldexp()` (also patched directly onto `Math.ldexp()`).
     *
     * @example
     *      RubyNice.Math.ldexp(0.5, 11)
     *      // => 1024
     *
     * @param {number} fraction
     * @param {number} exponent
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-ldexp
     */
    static ldexp(fraction, exponent) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 2);
        self._assertNumber(fraction);
        self._assertNumber(exponent);
        if (!Number.isFinite(exponent)) {
            const label = Number.isNaN(exponent) ? 'NaN' : (exponent > 0 ? 'Inf' : '-Inf');
            throw new Error(`RangeError (float ${label} out of range of integer)`);
        }
        const int_exp = self._native.trunc(exponent);
        if (int_exp > 2147483647) {
            throw new Error(`RangeError (integer ${int_exp} too big to convert to 'int')`);
        }
        if (int_exp < -2147483648) {
            throw new Error(`RangeError (integer ${int_exp} too small to convert to 'int')`);
        }
        if (fraction === 0 || !Number.isFinite(fraction)) {
            return fraction;
        }
        let result = fraction;
        let rem = int_exp;
        while (rem !== 0 && result !== 0 && Number.isFinite(result)) {
            const step = rem > 1023 ? 1023 : (rem < -1023 ? -1023 : rem);
            result *= self._native.pow(2, step);
            rem -= step;
        }
        return result;
    }

    /**
     * Calculates the logarithmic gamma of `x` and the sign of gamma of `x`.
     *
     * Returns `[Math.log(Math.abs(Math.gamma(x))), sign]` where `sign` is `1` or `-1`.
     * Throws `Math::DomainError` for `-Infinity`.
     *
     * **Ruby alias:** `Math.rb_lgamma()` (also patched directly onto `Math.lgamma()`).
     *
     * @example
     *      RubyNice.Math.lgamma(0)
     *      // => [Infinity, 1]
     *
     *      RubyNice.Math.lgamma(-1.5)
     *      // => [0.8600470153764792, 1]
     *
     * @param {number} x
     * @returns {Array<number>} `[log_gamma, sign]`
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-lgamma
     */
    static lgamma(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x === 0) {
            return [Infinity, Object.is(x, -0) ? -1 : 1];
        }
        if (Number.isNaN(x)) {
            return [NaN, 1];
        }
        if (x === Infinity) {
            return [Infinity, 1];
        }
        if (x === -Infinity) {
            self._domainError('lgamma');
        }
        if (x < 0) {
            if (Number.isInteger(x)) {
                return [Infinity, 1];
            }
            const val = x > -1e-10
                ? -self._native.log(-x) - self._lanczosLgamma(1 - x)
                : self._native.log(self.PI) - self._native.log(self._native.abs(self._native.sin(self.PI * x))) - self._lanczosLgamma(1 - x);
            const sign = self._native.floor(x) % 2 !== 0 ? -1 : 1;
            return [val, sign];
        }
        return [self._lanczosLgamma(x), 1];
    }

    /**
     * Returns the logarithm of `x`. If additional second argument `base` is given,
     * it computes the logarithm of `x` to the given `base`; otherwise it computes the natural logarithm.
     *
     * Throws `Math::DomainError` if `x < 0` or `base < 0`.
     *
     * **Ruby alias:** `Math.rb_log()` (native JS `Math.log()` is left untouched).
     *
     * @example
     *      RubyNice.Math.log(1)
     *      // => 0
     *
     *      RubyNice.Math.log(1000, 10)
     *      // => 3
     *
     *      RubyNice.Math.log(8, 2)
     *      // => 3
     *
     * @param {number} x
     * @param {number} [base=Math.E]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-log
     */
    static log(x, base) {
        const self = RubyNiceMath;
        if (arguments.length < 1 || arguments.length > 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1..2))`);
        }
        self._assertNumber(x);
        if (arguments.length === 2) {
            self._assertNumber(base);
        }
        if (x < 0) {
            self._domainError('log');
        }
        if (arguments.length === 1) {
            return self._native.log(x);
        }
        if (base < 0) {
            self._domainError('log');
        }
        if (base === 0) {
            return x === 0 ? NaN : -0;
        }
        if (x === 0) {
            return -Infinity;
        }
        if (Number.isNaN(x) || Number.isNaN(base)) {
            return NaN;
        }
        if (base === Infinity) {
            return x === Infinity ? NaN : 0;
        }
        if (base === 1) {
            return NaN;
        }
        if (base === 10) {
            return self._native.log10(x);
        }
        if (base === 2) {
            return self._native.log2(x);
        }
        return self._native.log(x) / self._native.log(base);
    }

    /**
     * Returns the base-10 logarithm of `x`.
     *
     * Throws `Math::DomainError` if `x < 0`.
     *
     * **Ruby alias:** `Math.rb_log10()` (native JS `Math.log10()` is left untouched).
     *
     * @example
     *      RubyNice.Math.log10(1000)
     *      // => 3
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-log10
     */
    static log10(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x < 0) {
            self._domainError('log10');
        }
        return self._native.log10(x);
    }

    /**
     * Returns the natural logarithm of `1 + x` accurately even for small `x`.
     *
     * Throws `Math::DomainError` if `x < -1`.
     *
     * **Ruby alias:** `Math.rb_log1p()` (native JS `Math.log1p()` is left untouched).
     *
     * @example
     *      RubyNice.Math.log1p(0)
     *      // => 0
     *
     * @param {number} x - Value `>= -1`
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-log1p
     */
    static log1p(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x < -1) {
            self._domainError('log1p');
        }
        return self._native.log1p(x);
    }

    /**
     * Returns the base-2 logarithm of `x`.
     *
     * Throws `Math::DomainError` if `x < 0`.
     *
     * **Ruby alias:** `Math.rb_log2()` (native JS `Math.log2()` is left untouched).
     *
     * @example
     *      RubyNice.Math.log2(8)
     *      // => 3
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-log2
     */
    static log2(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x < 0) {
            self._domainError('log2');
        }
        return self._native.log2(x);
    }

    /**
     * Computes the sine of `x` (expressed in radians). Returns a value in `-1..1`.
     *
     * **Ruby alias:** `Math.rb_sin()` (native JS `Math.sin()` is left untouched).
     *
     * @example
     *      RubyNice.Math.sin(RubyNice.Math.PI / 2)
     *      // => 1
     *
     * @param {number} x - Angle in radians
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-sin
     */
    static sin(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.sin(x);
    }

    /**
     * Computes the hyperbolic sine of `x` (expressed in radians).
     *
     * **Ruby alias:** `Math.rb_sinh()` (native JS `Math.sinh()` is left untouched).
     *
     * @example
     *      RubyNice.Math.sinh(0)
     *      // => 0
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-sinh
     */
    static sinh(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.sinh(x);
    }

    /**
     * Returns the non-negative square root of `x`.
     *
     * Throws `Math::DomainError` if `x < 0`. Normalizes `-0` to `0` matching Ruby 4.0.
     *
     * **Ruby alias:** `Math.rb_sqrt()` (native JS `Math.sqrt()` is left untouched).
     *
     * @example
     *      RubyNice.Math.sqrt(9)
     *      // => 3
     *
     *      RubyNice.Math.sqrt(-0.0)
     *      // => 0
     *
     * @param {number} x - Non-negative number
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-sqrt
     */
    static sqrt(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        if (x < 0) {
            self._domainError('sqrt');
        }
        if (Object.is(x, -0)) {
            return 0;
        }
        return self._native.sqrt(x);
    }

    /**
     * Computes the tangent of `x` (expressed in radians).
     *
     * **Ruby alias:** `Math.rb_tan()` (native JS `Math.tan()` is left untouched).
     *
     * @example
     *      RubyNice.Math.tan(0)
     *      // => 0
     *
     * @param {number} x - Angle in radians
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-tan
     */
    static tan(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.tan(x);
    }

    /**
     * Computes the hyperbolic tangent of `x` (expressed in radians).
     *
     * **Ruby alias:** `Math.rb_tanh()` (native JS `Math.tanh()` is left untouched).
     *
     * @example
     *      RubyNice.Math.tanh(0)
     *      // => 0
     *
     * @param {number} x
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Math.html#method-c-tanh
     */
    static tanh(x) {
        const self = RubyNiceMath;
        self._assertArity(arguments.length, 1);
        self._assertNumber(x);
        return self._native.tanh(x);
    }

    /**
     * Validate argument count.
     *
     * @param {number} given
     * @param {number} expected
     * @private
     */
    static _assertArity(given, expected) {
        if (given !== expected) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${given}, expected ${expected}))`);
        }
    }

    /**
     * Validate numeric argument type.
     *
     * @param {*} value
     * @private
     */
    static _assertNumber(value) {
        if (typeof value !== 'number') {
            if (value === null) {
                throw new Error("TypeError (can't convert nil into Float)");
            }
            throw new Error(`TypeError (can't convert ${Typifier.getType(value)} into Float)`);
        }
    }

    /**
     * Throw a Ruby-style Math::DomainError.
     *
     * @param {string} method_name
     * @private
     */
    static _domainError(method_name) {
        throw new Error(`Math::DomainError (Numerical argument is out of domain - ${method_name})`);
    }

    /**
     * Rational Chebyshev approximation (Cody's algorithm) for `erf` (`jint = 0`) and `erfc` (`jint = 1`).
     *
     * @param {number} arg
     * @param {number} jint
     * @returns {number}
     * @private
     */
    static _calerf(arg, jint) {
        const self = RubyNiceMath;
        const c = self._cody;
        const y = self._native.abs(arg);
        let result;

        if (y <= c.THRESH) {
            let ysq = 0;
            if (y > 1.1102230246251565e-16) {
                ysq = y * y;
            }
            let xnum = c.A[4] * ysq;
            let xden = ysq;
            for (let i = 0; i < 3; i++) {
                xnum = (xnum + c.A[i]) * ysq;
                xden = (xden + c.B[i]) * ysq;
            }
            result = arg * (xnum + c.A[3]) / (xden + c.B[3]);
            if (jint !== 0) {
                result = 1 - result;
            }
            return result;
        } else if (y <= 4.0) {
            let xnum = c.C[8] * y;
            let xden = y;
            for (let i = 0; i < 7; i++) {
                xnum = (xnum + c.C[i]) * y;
                xden = (xden + c.D[i]) * y;
            }
            result = (xnum + c.C[7]) / (xden + c.D[7]);
            const y_int = self._native.trunc(y * 16) / 16;
            const del = (y - y_int) * (y + y_int);
            result = self._native.exp(-y_int * y_int) * self._native.exp(-del) * result;
        } else if (y >= 27.3) {
            result = 0;
        } else {
            const ysq = 1.0 / (y * y);
            let xnum = c.P[5] * ysq;
            let xden = ysq;
            for (let i = 0; i < 4; i++) {
                xnum = (xnum + c.P[i]) * ysq;
                xden = (xden + c.Q[i]) * ysq;
            }
            result = ysq * (xnum + c.P[4]) / (xden + c.Q[4]);
            result = (c.SQRPI - result) / y;
            const y_int = self._native.trunc(y * 16) / 16;
            const del = (y - y_int) * (y + y_int);
            result = self._native.exp(-y_int * y_int) * self._native.exp(-del) * result;
        }

        if (jint === 0) {
            result = (0.5 - result) + 0.5;
            if (arg < 0) {
                result = -result;
            }
        } else if (arg < 0) {
            result = 2.0 - result;
        }
        return result;
    }

    /**
     * Lanczos approximation sum.
     *
     * @param {number} z
     * @returns {number}
     * @private
     */
    static _lanczosSum(z) {
        const p = RubyNiceMath._lanczos_p;
        let sum = p[0];
        for (let i = 1; i < p.length; i++) {
            sum += p[i] / (z + i);
        }
        return sum;
    }

    /**
     * Log-gamma for positive `x`.
     *
     * @param {number} x
     * @returns {number}
     * @private
     */
    static _lanczosLgamma(x) {
        const self = RubyNiceMath;
        if (x === 1 || x === 2) {
            return 0;
        }
        if (x < 0.5) {
            return self._lanczosLgamma(x + 1) - self._native.log(x);
        }
        const z = x - 1;
        const t = z + 7.5;
        return self._half_ln_2pi + (z + 0.5) * self._native.log(t) - t + self._native.log(self._lanczosSum(z));
    }

    /**
     * Gamma for positive `x`.
     *
     * @param {number} x
     * @returns {number}
     * @private
     */
    static _gammaPos(x) {
        const self = RubyNiceMath;
        if (x < 0.5) {
            return self._gammaPos(x + 1) / x;
        }
        if (Number.isInteger(x) && x <= 23) {
            let fact = 1;
            for (let i = 2; i < x; i++) {
                fact *= i;
            }
            return fact;
        }
        if (x > 172) {
            return Infinity;
        }
        const z = x - 1;
        const t = z + 7.5;
        const half_exp = (z + 0.5) * 0.5;
        const p_half = self._native.pow(t, half_exp);
        return self._sqrt_2pi * self._lanczosSum(z) * p_half * self._native.exp(-t) * p_half;
    }
}

/**
 * Definition of the mathematical constant `e` (Euler's number).
 *
 * @example
 *      RubyNice.Math.E
 *      // => 2.718281828459045
 *
 * @type {number}
 * @see https://docs.ruby-lang.org/en/4.0/Math.html#E
 */
RubyNiceMath.E = globalThis.Math.E;

/**
 * Definition of the mathematical constant `π` (ratio of circumference to diameter).
 *
 * @example
 *      RubyNice.Math.PI
 *      // => 3.141592653589793
 *
 * @type {number}
 * @see https://docs.ruby-lang.org/en/4.0/Math.html#PI
 */
RubyNiceMath.PI = globalThis.Math.PI;

(function () {
    const m = globalThis.Math;

    /**
     * @private
     */
    RubyNiceMath._native = {
        abs: m.abs,
        acos: m.acos,
        acosh: m.acosh,
        asin: m.asin,
        asinh: m.asinh,
        atan: m.atan,
        atan2: m.atan2,
        atanh: m.atanh,
        cbrt: m.cbrt,
        cos: m.cos,
        cosh: m.cosh,
        exp: m.exp,
        expm1: m.expm1,
        floor: m.floor,
        hypot: m.hypot,
        log: m.log,
        log10: m.log10,
        log1p: m.log1p,
        log2: m.log2,
        pow: m.pow,
        sin: m.sin,
        sinh: m.sinh,
        sqrt: m.sqrt,
        tan: m.tan,
        tanh: m.tanh,
        trunc: m.trunc,
    };

    /**
     * @private
     */
    RubyNiceMath._frexp_view = new DataView(new ArrayBuffer(8));

    /**
     * @private
     */
    RubyNiceMath._half_ln_2pi = 0.5 * m.log(2 * m.PI);

    /**
     * @private
     */
    RubyNiceMath._sqrt_2pi = m.sqrt(2 * m.PI);

    /**
     * @private
     */
    RubyNiceMath._lanczos_p = [
        0.99999999999980993,
        676.5203681218851,
        -1259.1392167224028,
        771.32342877765313,
        -176.61502916214059,
        12.507343278686905,
        -0.13857109526572012,
        9.9843695780195716e-6,
        1.5056327351493116e-7,
    ];

    /**
     * @private
     */
    RubyNiceMath._cody = {
        SQRPI: 5.6418958354775628695e-1,
        THRESH: 0.46875,
        A: [
            3.16112374387056560e00,
            1.13864154151050156e02,
            3.77485237685302021e02,
            3.20937758913846947e03,
            1.85777706184603153e-01,
        ],
        B: [
            2.36012909523441209e01,
            2.44024637934444173e02,
            1.28261652607737228e03,
            2.84423683343917062e03,
        ],
        C: [
            5.64188496988670089e-01,
            8.88314979438837594e00,
            6.61191906371416295e01,
            2.98635138197400131e02,
            8.81952221241769090e02,
            1.71204761263407058e03,
            2.05107837782607147e03,
            1.23033935479799725e03,
            2.15311535474403846e-08,
        ],
        D: [
            1.57449261107098347e01,
            1.17693950891312499e02,
            5.37181101862009858e02,
            1.62138957456669019e03,
            3.29079923573345963e03,
            4.36261909014324716e03,
            3.43936767414372164e03,
            1.23033935480374942e03,
        ],
        P: [
            3.05326634961232344e-01,
            3.60344899949804439e-01,
            1.25781726111229246e-01,
            1.60837851487422766e-02,
            6.58749161529837803e-04,
            1.63153871373020978e-02,
        ],
        Q: [
            2.56852019228982231e00,
            1.87295284992346047e00,
            5.27905102951428412e-01,
            6.05183413124413191e-02,
            2.33520497626869185e-03,
        ],
    };

    RubyNice.Math = RubyNiceMath;

    const method_names = [
        'acos', 'acosh', 'asin', 'asinh', 'atan', 'atan2', 'atanh', 'cbrt',
        'cos', 'cosh', 'erf', 'erfc', 'exp', 'expm1', 'frexp', 'gamma',
        'hypot', 'ldexp', 'lgamma', 'log', 'log10', 'log1p', 'log2',
        'sin', 'sinh', 'sqrt', 'tan', 'tanh',
    ];
    for (let i = 0; i < method_names.length; i++) {
        const name = method_names[i];
        RubyNice.definePatchMethod(globalThis.Math, name, name, RubyNiceMath[name]);
    }
}());

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RubyNiceMath;
}
//<!-- /MODULE -->//
