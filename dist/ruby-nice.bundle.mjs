/**
 * ruby-nice
 *
 * The nice javascript library to rubynize your javascript to be a happy programmer again.
 *
 * @version 0.5.0
 * @date 2026-12-27T19:29:56.509Z
 * @link https://github.com/magynhard/ruby-nice
 * @author Matthäus J. N. Beyrle
 * @copyright Matthäus J. N. Beyrle
 */
/**
 * typifier
 *
 * The javascript library to get or check the type of a given variable.
 *
 * @version 0.1.2
 * @date 2023-07-14T13:09:59.305Z
 * @link https://github.com/magynhard/typifier
 * @author Matthäus J. N. Beyrle
 * @copyright Matthäus J. N. Beyrle
 */


/**
 * Typifier
 *
 * The javascript library to get or check the type of a given variable.
 *
 */
class Typifier {
    /**
     * Get the version of the used library
     * @returns {string}
     */
    static getVersion() {
        const self = Typifier;
        return self._version;
    }

    /**
     * Check if given variable is of type Array
     *
     * @param {any} value
     * @returns {boolean} true if Array, otherwise false
     */
    static isArray(value) {
        return value instanceof Array && value.constructor.name === 'Array';
    }

    /**
     * Check if given variable is of type Object
     *
     * @param {any} value
     * @returns {boolean} true if Object, otherwise false
     */
    static isObject(value) {
        return value instanceof Object && value.constructor.name === 'Object';
    }

    /**
     * Check if given variable is of type string (primitive)
     *
     * @param {any} value
     * @returns {boolean} true if 'string', otherwise false
     */
    static isString(value) {
        return typeof value === 'string';
    }

    /**
     * Check if given variable is of type String (class instance)
     *
     * @param {any} value
     * @returns {boolean} true if instance of class 'String', otherwise false
     */
    static isStringClass(value) {
        return value instanceof Object && value.constructor.name === 'String';
    }

    /**
     * Check if given variable is of type number (primitive)
     *
     * @param {any} value
     * @returns {boolean} true if 'number', otherwise false
     */
    static isNumber(value) {
        const self = Typifier;
        return typeof value === 'number' && !self.isNaN(value) && !self.isInfinity(value);
    }

    /**
     * Check if given variable is of type Number (class instance)
     *
     * @param {any} value
     * @returns {boolean} true if instance of class 'Number', otherwise false
     */
    static isNumberClass(value) {
        return value instanceof Object && value.constructor.name === 'Number';
    }

    /**
     * Check if given variable is a valid number inside a string that evaluates to a number in Javascript.
     *
     * @example
     *      // valid number strings
     *      '200'
     *      '25.75'
     *      '10.'
     *      '.5'
     *      '500_000'
     *      '0x12F'
     *
     * @param {any} value
     * @returns {boolean} true if valid JavaScript number inside string
     */
    static isNumberString(value) {
        const self = Typifier;
        if(!(self.isString(value) || self.isStringClass(value))) return false;
        const number_regex = /^[0-9._]+$/g;
        const hex_regex = /^0[xX][0-9A-Fa-f]+$/g;
        if(value.match(number_regex) || value.match(hex_regex)) {
            try {
                eval(value);
                return true;
            } catch (e) {
                return false;
            }
        } else {
            return false;
        }
    }

    /**
     * Check if given variable is of type Date
     *
     * @param {any} value
     * @returns {boolean} true if Date, otherwise false
     */
    static isDate(value) {
        return value instanceof Date;
    }

    /**
     * Check if given variable is of type RegExp
     *
     * @param {any} value
     * @returns {boolean} true if RegExp, otherwise false
     */
    static isRegExp(value) {
        return value instanceof RegExp;
    }

    /**
     * Check if given variable is of type NaN
     *
     * @param {any} value
     * @returns {boolean} true if NaN, otherwise false
     */
    static isNaN(value) {
        return typeof value === 'number' && (value).toString() === 'NaN';
    }

    /**
     * Check if given variable is of type Infinity
     *
     * @param {any} value
     * @returns {boolean} true if Infinity, otherwise false
     */
    static isInfinity(value) {
        return value === Infinity;
    }

    /**
     * Check if given variable is of type undefined
     *
     * @param {any} value
     * @returns {boolean} true if undefined, otherwise false
     */
    static isUndefined(value) {
        return typeof value === 'undefined';
    }

    /**
     * Check if given variable is of type null
     *
     * @param {any} value
     * @returns {boolean} true if null, otherwise false
     */
    static isNull(value) {
        return typeof value === 'object' && value === null;
    }

    /**
     * Check if given variable is of type boolean (primitive)
     *
     * @param {any} value
     * @returns {boolean} true if 'boolean' or instance of class 'Boolean', otherwise false
     */
    static isBoolean(value) {
        return typeof value === 'boolean' || (value instanceof Object && value.constructor.name === 'Boolean');
    }

    /**
     * Check if given variable is of type Boolean (class instance)
     *
     * @param {any} value
     * @returns {boolean} true if instance of class 'Boolean', otherwise false
     */
    static isBooleanClass(value) {
        return value instanceof Object && value.constructor.name === 'Boolean';
    }

    /**
     * Check if given variable is of type function
     *
     * @param {any} value
     * @returns {boolean} true if function, otherwise false
     */
    static isFunction(value) {
        return typeof value === 'function' && value.constructor.name === 'Function' && (typeof value.prototype === 'undefined' || value.prototype && value.prototype.constructor && ! value.prototype.constructor.name);
    }

    /**
     * Check if given variable is of type class
     *
     * @param {any} value
     * @returns {boolean} true if class, otherwise false
     */
    static isClass(value) {
        return typeof value === 'function' && value.constructor.name === 'Function' && (value.prototype && value.prototype.constructor && value.prototype.constructor.name);
    }

    /**
     * Check if the given value is of the given type.
     *
     * @example
     *  Typifier.is('Array',[1,2,3]) // => true
     *
     * @param {string} type
     * @param {any} value
     * @returns {boolean} true if the value is of the given type
     */
    static is(type, value) {
        const self = Typifier;
        return self.getType(value) === type;
    }

    /**
     * Check if the given variable is set (is not 'undefined' or 'null').
     * Valid values like 'false', a empty string or '0' return true.
     *
     * @example
     *  let a;
     *  let b = 0;
     *  Typifier.isSet(a) // => false
     *  Typifier.isSet(b) // => true
     *
     * @param {any} variable
     * @returns {boolean} true if the value is set
     */
    static isSet(variable) {
        const self = Typifier;
        return !self.isUndefined(variable) && !self.isNull(variable);
    }

    /**
     * Get the type of the given value.
     * Primitive types are lower case.
     *
     * @example
     *  'Object'
     * @example
     *  'string'
     *
     * @param {any} value
     * @returns {string} type in pascal case format
     */
    static getType(value) {
        const self = Typifier;
        if (self.isArray(value)) {
            return 'Array';
        } else if (self.isObject(value)) {
            return 'Object';
        } else if (self.isString(value)) {
            return 'string';
        } else if (self.isStringClass(value)) {
            return 'String';
        } else if (self.isNumber(value)) {
            return 'number';
        } else if (self.isNumberClass(value)) {
            return 'Number';
        } else if (self.isDate(value)) {
            return 'Date';
        } else if (self.isRegExp(value)) {
            return 'RegExp';
        } else if (self.isNaN(value)) {
            return 'NaN';
        } else if (self.isInfinity(value)) {
            return 'Infinity';
        } else if (self.isUndefined(value)) {
            return 'undefined';
        } else if (self.isNull(value)) {
            return 'null';
        } else if (self.isBoolean(value)) {
            return 'boolean';
        } else if (self.isBooleanClass(value)) {
            return 'Boolean';
        } else if (self.isFunction(value)) {
            return 'function';
        } else if (self.isClass(value)) {
            return 'class';
        } else {
            let type = 'Unknown';
            if (value && value.constructor) {
                type = value.constructor.name;
            } else if (value && value.prop && value.prop.constructor) {
                type = value.prop.constructor;
            } else if (value && value.prototype && value.prototype.constructor && value.prototype.constructor.name) {
                type = value.prototype.constructor.name;
            } else {
                type = typeof value;
            }
            return LuckyCase.toPascalCase(type);
        }
    }
}

/**
 * @type {string}
 * @private
 */
Typifier._version = "0.1.2";





/**
 * RubyNiceClass
 *
 * Rubynize Javascript - add ruby methods and functions to Javascript!
 *
 */
class RubyNiceClass {
    /**
     * Prevent using a method inside the browser
     */
    static ensureRunningInNodeJs() {
        const self = RubyNiceClass;
        if (!self.isRunningInNodeJs()) {
            throw new Error(`The used method can only be used when running with node js.`);
        }
    }

    /**
     * Get the current version of ruby-nice
     *
     * @example
     *      RubyNice.getVersion() // => "0.4.0"
     *
     * @returns {string} current ruby-nice version
     */
    static getVersion() {
        const self = RubyNiceClass;
        return self._version;
    }

    /**
     * Check if this javascript is running in node js
     *
     * @returns {boolean} true if running inside node js (not browser)
     */
    static isRunningInNodeJs() {
        return !!(typeof process !== 'undefined' && process.versions && process.versions.node);
    }

    /**
     * Check if this javascript is running in a browser
     *
     * @returns {boolean} true if running inside browser
     */
    static isRunningInBrowser() {
        const self = RubyNiceClass;
        return !self.isRunningInNodeJs();
    }

    /**
     * Convert a Ruby method name to its JavaScript `rb_<snake_case>` mirror name.
     *
     * Trailing `?` is mapped to `__q` and trailing `!` is mapped to `__b`.
     *
     * @example
     *      RubyNice.toRubyMethodName('each_with_index') // => 'rb_each_with_index'
     *      RubyNice.toRubyMethodName('empty?') // => 'rb_empty__q'
     *      RubyNice.toRubyMethodName('compact!') // => 'rb_compact__b'
     *
     * @param {string} ruby_name
     * @returns {string}
     */
    static toRubyMethodName(ruby_name) {
        if (typeof ruby_name !== 'string' || ruby_name.length === 0) {
            throw new Error('ArgumentError (ruby_name must be a non-empty string)');
        }
        if (ruby_name.endsWith('?')) {
            return 'rb_' + ruby_name.slice(0, -1) + '__q';
        }
        if (ruby_name.endsWith('!')) {
            return 'rb_' + ruby_name.slice(0, -1) + '__b';
        }
        return 'rb_' + ruby_name;
    }

    /**
     * Register a Ruby-nice patch method on a built-in prototype or global object.
     *
     * Direct `camelCase` registration (`js_name`) is guarded by `!Object.prototype.hasOwnProperty.call(target, js_name)`
     * so native JS methods and pre-existing own properties are never overridden.
     * Ruby mirror registration (`ruby_names`) registers `rb_<snake_case>` unconditionally with the exact same function reference.
     *
     * @example
     *      RubyNice.definePatchMethod(Array.prototype, 'isEmpty', 'empty?', function isEmpty() {
     *          return this.length === 0;
     *      });
     *
     * @param {Object|Function} target
     * @param {string|null|undefined} js_name
     * @param {string|Array<string>|null|undefined} ruby_names
     * @param {Function} fn
     * @returns {Function}
     */
    static definePatchMethod(target, js_name, ruby_names, fn) {
        const self = RubyNiceClass;
        if (target === null || (typeof target !== 'object' && typeof target !== 'function')) {
            throw new Error('TypeError (target must be an object)');
        }
        if (typeof fn !== 'function') {
            throw new Error('TypeError (fn must be a function)');
        }
        const descriptor = {
            value: fn,
            writable: true,
            configurable: true,
            enumerable: false,
        };
        if (typeof js_name === 'string' && js_name.length > 0) {
            if (!Object.prototype.hasOwnProperty.call(target, js_name)) {
                Object.defineProperty(target, js_name, descriptor);
            }
        }
        const ruby_name_list = (ruby_names === null || typeof ruby_names === 'undefined')
            ? []
            : (Array.isArray(ruby_names) ? ruby_names : [ruby_names]);
        for (let i = 0; i < ruby_name_list.length; ++i) {
            const rb_name = self.toRubyMethodName(ruby_name_list[i]);
            Object.defineProperty(target, rb_name, descriptor);
        }
        return fn;
    }
}

/**
 * @type {string}
 * @private
 */
RubyNiceClass._version = "0.5.0";

// Expose RubyNice as a global in concatenated browser builds
/* eslint-disable-next-line no-unused-vars */
var RubyNice = RubyNiceClass;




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







RubyNice.definePatchMethod(String.prototype, 'capitalize', 'capitalize', function capitalize() {
        const chars = [...this];
        if (chars.length === 0) {
            return '';
        }
        return chars[0].toUpperCase() + chars.slice(1).join('').toLowerCase();
    });

RubyNice.definePatchMethod(String.prototype, 'toDownCase', 'downcase', function toDownCase() {
        return this.toLowerCase();
    });

RubyNice.definePatchMethod(String.prototype, 'toUpCase', 'upcase', function toUpCase() {
        return this.toUpperCase();
    });

RubyNice.definePatchMethod(String.prototype, 'getFirst', null, function getFirst() {
        return this[0];
    });

RubyNice.definePatchMethod(String.prototype, 'getLast', null, function getLast() {
        return this[this.length - 1];
    });

RubyNice.definePatchMethod(String.prototype, 'getSample', null, function getSample() {
        const random_index = Math.floor(Math.random() * this.length);
        return this[random_index];
    });

RubyNice.definePatchMethod(String.prototype, 'scan', 'scan', function scan(pattern) {
        if(typeof pattern === "undefined") {
            throw new Error(`ArgumentError (wrong number of arguments (given 0, expected 1))`);
        }
        const escapeRegExp = (string) => {
            return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
        };
        if(Typifier.isString(pattern)) {
            pattern = new RegExp(escapeRegExp(pattern),'gm');
        } else {
            // add mandatory global option
            let new_flags = pattern.flags;
            if(!new_flags.includes("g")) new_flags += "g";
            pattern = new RegExp(pattern.source, new_flags);
        }
        const contains_groups = !!(pattern.source.match(/(^\(|[^\\]\()/));
        if(!contains_groups) {
            return [...this.matchAll(pattern)].map(e => e[0]);
        }
        const original_index = pattern.lastIndex;
        pattern.lastIndex = 0;
        let results = [];
        let res = null;
        while(res = pattern.exec(this)) {
            results.push(res.slice(1));
            if(pattern.lastIndex === 0) {
                break;
            }
        }
        pattern.lastIndex = original_index;
        return results;
    });

RubyNice.definePatchMethod(String.prototype, 'strip', 'strip', function strip() {
        return this.replace(/^[\0\t\n\v\f\r ]+|[\0\t\n\v\f\r ]+$/g, '');
    });

RubyNice.definePatchMethod(String.prototype, 'lstrip', 'lstrip', function lstrip() {
        return this.replace(/^[\0\t\n\v\f\r ]+/, '');
    });

RubyNice.definePatchMethod(String.prototype, 'rstrip', 'rstrip', function rstrip() {
        return this.replace(/[\0\t\n\v\f\r ]+$/, '');
    });

RubyNice.definePatchMethod(String.prototype, 'chomp', 'chomp', function chomp(separator) {
        if (typeof separator === 'undefined' || separator === '\n') {
            return this.replace(/(?:\r\n|\r|\n)$/, '');
        }
        if (separator === null) {
            return String(this);
        }
        if (typeof separator !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(separator)} into String)`);
        }
        if (separator === '') {
            return this.replace(/(?:\r?\n)+$/, '');
        }
        return this.endsWith(separator) ? this.slice(0, this.length - separator.length) : String(this);
    });

RubyNice.definePatchMethod(String.prototype, 'chop', 'chop', function chop() {
        if (this.length === 0) {
            return '';
        }
        if (this.endsWith('\r\n')) {
            return this.slice(0, -2);
        }
        return [...this].slice(0, -1).join('');
    });

RubyNice.definePatchMethod(String.prototype, 'swapcase', 'swapcase', function swapcase() {
        const str_chars = [...this];
        let result = '';
        for (let i = 0; i < str_chars.length; i++) {
            const ch = str_chars[i];
            const lower = ch.toLowerCase();
            if (lower !== ch) {
                result += lower;
            } else {
                result += ch.toUpperCase();
            }
        }
        return result;
    });

RubyNice.definePatchMethod(String.prototype, 'reverse', 'reverse', function reverse() {
        return [...this].reverse().join('');
    });

RubyNice.definePatchMethod(String.prototype, 'chars', 'chars', function chars() {
        return [...this];
    });

RubyNice.definePatchMethod(String.prototype, 'lines', 'lines', function lines(separator_or_options, options) {
        let separator = '\n';
        let resolved_options = {};
        if (arguments.length === 1) {
            if (Typifier.isObject(separator_or_options)) {
                resolved_options = separator_or_options;
            } else if (typeof separator_or_options !== 'undefined') {
                separator = separator_or_options;
            }
        } else if (arguments.length >= 2) {
            if (typeof separator_or_options !== 'undefined') {
                separator = separator_or_options;
            }
            if (typeof options !== 'undefined' && options !== null) {
                if (!Typifier.isObject(options)) {
                    throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(options)} into Hash)`);
                }
                resolved_options = options;
            }
        }
        if (separator !== null && typeof separator !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(separator)} into String)`);
        }
        if (this.length === 0) {
            return [];
        }
        const chomp = Boolean(resolved_options.chomp);
        if (separator === null) {
            return [String(this)];
        }
        const result = [];
        if (separator === '') {
            const para_regex = /(?:\r?\n){2,}/g;
            let pos = 0;
            let match = null;
            while ((match = para_regex.exec(this)) !== null) {
                const body = this.slice(pos, match.index);
                if (chomp) {
                    result.push(body);
                } else {
                    const nl_tokens = match[0].match(/\r?\n/g);
                    result.push(body + nl_tokens[0] + nl_tokens[1]);
                }
                pos = match.index + match[0].length;
            }
            if (pos < this.length) {
                result.push(this.slice(pos));
            }
            return result;
        }
        let pos = 0;
        let idx = this.indexOf(separator, pos);
        while (idx !== -1) {
            let chunk = this.slice(pos, idx);
            if (chomp) {
                if (separator === '\n' && chunk.endsWith('\r')) {
                    chunk = chunk.slice(0, -1);
                }
                result.push(chunk);
            } else {
                result.push(chunk + separator);
            }
            pos = idx + separator.length;
            idx = this.indexOf(separator, pos);
        }
        if (pos < this.length) {
            result.push(this.slice(pos));
        }
        return result;
    });

(function () {
    function _parseSelector(selector_str, allow_negation) {
        const str_chars = [...selector_str];
        let negated = false;
        let idx = 0;
        if (allow_negation && str_chars[0] === '^' && str_chars.length > 1) {
            negated = true;
            idx = 1;
        }
        const intervals = [];
        let pending_char = null;
        while (idx < str_chars.length) {
            if (pending_char !== null && str_chars[idx] === '-' && idx + 1 < str_chars.length) {
                const end_char = str_chars[idx + 1];
                const start_cp = pending_char.codePointAt(0);
                const end_cp = end_char.codePointAt(0);
                if (start_cp > end_cp) {
                    throw new Error(`ArgumentError (invalid range "${pending_char}-${end_char}" in string transliteration)`);
                }
                intervals.push([start_cp, end_cp]);
                pending_char = null;
                idx += 2;
            } else {
                if (pending_char !== null) {
                    const cp = pending_char.codePointAt(0);
                    intervals.push([cp, cp]);
                }
                let next_char;
                if (str_chars[idx] === '\\' && idx + 1 < str_chars.length) {
                    next_char = str_chars[idx + 1];
                    idx += 2;
                } else {
                    next_char = str_chars[idx];
                    idx += 1;
                }
                pending_char = next_char;
            }
        }
        if (pending_char !== null) {
            const cp = pending_char.codePointAt(0);
            intervals.push([cp, cp]);
        }
        return { negated, intervals };
    }

    function _matchesSelector(parsed, cp) {
        let found = false;
        for (let i = 0; i < parsed.intervals.length; i++) {
            const range = parsed.intervals[i];
            if (cp >= range[0] && cp <= range[1]) {
                found = true;
                break;
            }
        }
        return parsed.negated ? !found : found;
    }

    function _intervalLength(intervals) {
        let total = 0;
        for (let i = 0; i < intervals.length; i++) {
            total += intervals[i][1] - intervals[i][0] + 1;
        }
        return total;
    }

    function _charAtIntervalIndex(intervals, target_index) {
        let offset = target_index;
        for (let i = 0; i < intervals.length; i++) {
            const start_cp = intervals[i][0];
            const len = intervals[i][1] - start_cp + 1;
            if (offset < len) {
                return String.fromCodePoint(start_cp + offset);
            }
            offset -= len;
        }
        return '';
    }

    function _parseSelectors(selectors, require_non_empty) {
        if (require_non_empty && selectors.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1+))');
        }
        const parsed = [];
        for (let i = 0; i < selectors.length; i++) {
            if (typeof selectors[i] !== 'string') {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(selectors[i])} into String)`);
            }
            parsed.push(_parseSelector(selectors[i], true));
        }
        return parsed;
    }

    function _matchesAllSelectors(parsed_selectors, cp) {
        for (let j = 0; j < parsed_selectors.length; j++) {
            if (!_matchesSelector(parsed_selectors[j], cp)) {
                return false;
            }
        }
        return true;
    }

    function _trCore(str, from_str, to_str, squeeze_replaced) {
        if (typeof from_str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(from_str)} into String)`);
        }
        if (typeof to_str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(to_str)} into String)`);
        }
        if (str.length === 0) {
            return '';
        }
        const parsed_from = _parseSelector(from_str, true);
        const parsed_to = _parseSelector(to_str, false);
        const to_len = _intervalLength(parsed_to.intervals);
        const last_to_char = to_len > 0 ? _charAtIntervalIndex(parsed_to.intervals, to_len - 1) : '';
        const str_chars = [...str];
        let result = '';
        let last_was_replaced = false;
        let last_replaced_char = null;
        for (let i = 0; i < str_chars.length; i++) {
            const ch = str_chars[i];
            const cp = ch.codePointAt(0);
            let replaced = false;
            let replacement = ch;
            if (parsed_from.negated) {
                if (_matchesSelector(parsed_from, cp)) {
                    replaced = true;
                    replacement = to_len > 0 ? last_to_char : '';
                }
            } else {
                let matched_index = -1;
                let offset_base = 0;
                for (let j = 0; j < parsed_from.intervals.length; j++) {
                    const range = parsed_from.intervals[j];
                    if (cp >= range[0] && cp <= range[1]) {
                        matched_index = offset_base + (cp - range[0]);
                    }
                    offset_base += range[1] - range[0] + 1;
                }
                if (matched_index !== -1) {
                    replaced = true;
                    replacement = to_len === 0
                        ? ''
                        : (matched_index >= to_len - 1
                            ? last_to_char
                            : _charAtIntervalIndex(parsed_to.intervals, matched_index));
                }
            }
            if (replaced) {
                if (replacement === '' || (squeeze_replaced && last_was_replaced && replacement === last_replaced_char)) {
                    continue;
                }
                result += replacement;
                last_was_replaced = true;
                last_replaced_char = replacement;
            } else {
                result += ch;
                last_was_replaced = false;
                last_replaced_char = null;
            }
        }
        return result;
    }

    RubyNice.definePatchMethod(String.prototype, 'squeeze', 'squeeze', function squeeze(...selectors) {
        const parsed_selectors = _parseSelectors(selectors, false);
        if (this.length === 0) {
            return '';
        }
        const str_chars = [...this];
        let result = '';
        let prev_char = null;
        for (let i = 0; i < str_chars.length; i++) {
            const ch = str_chars[i];
            if (ch === prev_char && (parsed_selectors.length === 0 || _matchesAllSelectors(parsed_selectors, ch.codePointAt(0)))) {
                continue;
            }
            result += ch;
            prev_char = ch;
        }
        return result;
    });

    RubyNice.definePatchMethod(String.prototype, 'tr', 'tr', function tr(from_str, to_str) {
        if (arguments.length < 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2))`);
        }
        return _trCore(String(this), from_str, to_str, false);
    });

    RubyNice.definePatchMethod(String.prototype, 'count', 'count', function count(...selectors) {
        const parsed_selectors = _parseSelectors(selectors, true);
        let matched = 0;
        for (const ch of this) {
            if (_matchesAllSelectors(parsed_selectors, ch.codePointAt(0))) {
                matched += 1;
            }
        }
        return matched;
    });

    RubyNice.definePatchMethod(String.prototype, 'delete', 'delete', function deleteChars(...selectors) {
        const parsed_selectors = _parseSelectors(selectors, true);
        let result = '';
        for (const ch of this) {
            if (!_matchesAllSelectors(parsed_selectors, ch.codePointAt(0))) {
                result += ch;
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(String.prototype, 'trS', 'tr_s', function trS(from_str, to_str) {
        if (arguments.length < 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2))`);
        }
        return _trCore(String(this), from_str, to_str, true);
    });
})();

RubyNice.definePatchMethod(String.prototype, 'deletePrefix', 'delete_prefix', function deletePrefix(prefix) {
        if (typeof prefix === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof prefix !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(prefix)} into String)`);
        }
        return this.startsWith(prefix) ? this.slice(prefix.length) : String(this);
    });

RubyNice.definePatchMethod(String.prototype, 'deleteSuffix', 'delete_suffix', function deleteSuffix(suffix) {
        if (typeof suffix === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof suffix !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(suffix)} into String)`);
        }
        return suffix !== '' && this.endsWith(suffix) ? this.slice(0, this.length - suffix.length) : String(this);
    });

RubyNice.definePatchMethod(String.prototype, 'isEmpty', 'empty?', function isEmpty() {
        return this.length === 0;
    });

(function () {
    function _validatePadArgs(width, pad_str) {
        if (typeof width === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (typeof width !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(width)} into Integer)`);
        }
        if (!Number.isFinite(width)) {
            throw new Error(`RangeError (float ${width} out of range of integer)`);
        }
        const resolved_pad = typeof pad_str === 'undefined' ? ' ' : pad_str;
        if (typeof resolved_pad !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(resolved_pad)} into String)`);
        }
        if (resolved_pad.length === 0) {
            throw new Error('ArgumentError (zero width padding)');
        }
        return {
            target_width: Math.trunc(width),
            pad_chars: [...resolved_pad],
        };
    }

    function _buildPadding(pad_chars, count) {
        let out = '';
        for (let i = 0; i < count; i++) {
            out += pad_chars[i % pad_chars.length];
        }
        return out;
    }

    RubyNice.definePatchMethod(String.prototype, 'center', 'center', function center(width, pad_str) {
            const { target_width, pad_chars } = _validatePadArgs(width, pad_str);
            const char_len = [...this].length;
            if (target_width <= char_len) {
                return String(this);
            }
            const total_pad = target_width - char_len;
            const left_len = Math.floor(total_pad / 2);
            const right_len = total_pad - left_len;
            return _buildPadding(pad_chars, left_len) + this + _buildPadding(pad_chars, right_len);
        });

    RubyNice.definePatchMethod(String.prototype, 'ljust', 'ljust', function ljust(width, pad_str) {
            const { target_width, pad_chars } = _validatePadArgs(width, pad_str);
            const char_len = [...this].length;
            if (target_width <= char_len) {
                return String(this);
            }
            return this + _buildPadding(pad_chars, target_width - char_len);
        });

    RubyNice.definePatchMethod(String.prototype, 'rjust', 'rjust', function rjust(width, pad_str) {
            const { target_width, pad_chars } = _validatePadArgs(width, pad_str);
            const char_len = [...this].length;
            if (target_width <= char_len) {
                return String(this);
            }
            return _buildPadding(pad_chars, target_width - char_len) + this;
        });
})();

(function () {
    function _escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function _toRegExp(pattern, force_global) {
        if (typeof pattern === 'string') {
            return new RegExp(_escapeRegExp(pattern), force_global ? 'g' : '');
        } else {
            let flags = pattern.flags.replace(/y/g, '');
            if (force_global && !flags.includes('g')) {
                flags += 'g';
            } else if (!force_global && flags.includes('g')) {
                flags = flags.replace(/g/g, '');
            }
            return new RegExp(pattern.source, flags);
        }
    }

    function _expandRubyReplacement(template, match, full_str) {
        if (!template.includes('\\')) {
            return template;
        }
        let out = '';
        for (let i = 0; i < template.length; i++) {
            const ch = template[i];
            if (ch !== '\\' || i + 1 >= template.length) {
                out += ch;
                continue;
            }
            const next = template[i + 1];
            if (next === '\\') {
                out += '\\';
                i += 1;
            } else if (next === '&' || next === '0') {
                out += match[0];
                i += 1;
            } else if (next === '`') {
                out += full_str.slice(0, match.index);
                i += 1;
            } else if (next === "'") {
                out += full_str.slice(match.index + match[0].length);
                i += 1;
            } else if (next === '+') {
                let last_group = '';
                for (let g = match.length - 1; g >= 1; g--) {
                    if (typeof match[g] !== 'undefined') {
                        last_group = match[g];
                        break;
                    }
                }
                out += last_group;
                i += 1;
            } else if (next >= '1' && next <= '9') {
                const idx = parseInt(next, 10);
                out += typeof match[idx] === 'undefined' ? '' : match[idx];
                i += 1;
            } else if (next === 'k' && template[i + 2] === '<') {
                const close_idx = template.indexOf('>', i + 3);
                if (close_idx !== -1) {
                    const group_name = template.slice(i + 3, close_idx);
                    out += (match.groups && typeof match.groups[group_name] !== 'undefined') ? match.groups[group_name] : '';
                    i = close_idx;
                } else {
                    out += '\\k';
                    i += 1;
                }
            } else {
                out += '\\' + next;
                i += 1;
            }
        }
        return out;
    }

    function _applyReplacement(replacement_or_fn, match, full_str) {
        if (typeof replacement_or_fn === 'function') {
            return String(replacement_or_fn(match[0], ...match.slice(1)));
        } else if (typeof replacement_or_fn === 'string') {
            return _expandRubyReplacement(replacement_or_fn, match, full_str);
        } else {
            return Object.prototype.hasOwnProperty.call(replacement_or_fn, match[0])
                ? String(replacement_or_fn[match[0]])
                : '';
        }
    }

    function _validateReplaceArgs(pattern, replacement_or_fn, arg_len) {
        if (arg_len < 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arg_len}, expected 2))`);
        }
        if (typeof pattern !== 'string' && !(pattern instanceof RegExp)) {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(pattern)} (expected Regexp or String))`);
        }
        if (typeof replacement_or_fn !== 'string' && typeof replacement_or_fn !== 'function' && !Typifier.isObject(replacement_or_fn)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(replacement_or_fn)} into String)`);
        }
    }

    RubyNice.definePatchMethod(String.prototype, 'gsub', 'gsub', function gsub(pattern, replacement_or_fn) {
        _validateReplaceArgs(pattern, replacement_or_fn, arguments.length);
        const str = String(this);
        const re = _toRegExp(pattern, true);
        re.lastIndex = 0;
        let out = '';
        let pos = 0;
        let match;
        while ((match = re.exec(str)) !== null) {
            if (match.index > pos) {
                out += str.slice(pos, match.index);
            }
            out += _applyReplacement(replacement_or_fn, match, str);
            if (match[0].length === 0) {
                if (match.index < str.length) {
                    const cp = str.codePointAt(match.index);
                    const step = cp > 0xFFFF ? 2 : 1;
                    pos = match.index + step;
                    out += str.slice(match.index, pos);
                    re.lastIndex = pos;
                } else {
                    pos = str.length;
                    break;
                }
            } else {
                pos = match.index + match[0].length;
            }
        }
        out += str.slice(pos);
        return out;
    });

    RubyNice.definePatchMethod(String.prototype, null, 'sub', function rb_sub(pattern, replacement_or_fn) {
        _validateReplaceArgs(pattern, replacement_or_fn, arguments.length);
        const str = String(this);
        const re = _toRegExp(pattern, false);
        const match = re.exec(str);
        if (!match) {
            return str;
        }
        return str.slice(0, match.index)
            + _applyReplacement(replacement_or_fn, match, str)
            + str.slice(match.index + match[0].length);
    });

    RubyNice.definePatchMethod(String.prototype, 'partition', 'partition', function partition(sep_or_regex) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        const str = String(this);
        if (typeof sep_or_regex === 'string') {
            if (sep_or_regex === '') {
                return ['', '', str];
            } else {
                const idx = str.indexOf(sep_or_regex);
                return idx === -1 ? [str, '', ''] : [str.slice(0, idx), sep_or_regex, str.slice(idx + sep_or_regex.length)];
            }
        } else if (sep_or_regex instanceof RegExp) {
            const re = _toRegExp(sep_or_regex, false);
            const match = re.exec(str);
            return match ? [str.slice(0, match.index), match[0], str.slice(match.index + match[0].length)] : [str, '', ''];
        } else {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(sep_or_regex)} (expected Regexp or String))`);
        }
    });

    RubyNice.definePatchMethod(String.prototype, 'rpartition', 'rpartition', function rpartition(sep_or_regex) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        const str = String(this);
        if (typeof sep_or_regex === 'string') {
            if (sep_or_regex === '') {
                return [str, '', ''];
            } else {
                const idx = str.lastIndexOf(sep_or_regex);
                return idx === -1 ? ['', '', str] : [str.slice(0, idx), sep_or_regex, str.slice(idx + sep_or_regex.length)];
            }
        } else if (sep_or_regex instanceof RegExp) {
            const sticky_flags = sep_or_regex.flags.replace(/[gy]/g, '') + 'y';
            const re = new RegExp(sep_or_regex.source, sticky_flags);
            for (let i = str.length; i >= 0; i--) {
                if (i > 0 && i < str.length) {
                    const code = str.charCodeAt(i);
                    const prev = str.charCodeAt(i - 1);
                    if (code >= 0xDC00 && code <= 0xDFFF && prev >= 0xD800 && prev <= 0xDBFF) {
                        continue;
                    }
                }
                re.lastIndex = i;
                const match = re.exec(str);
                if (match) {
                    return [str.slice(0, match.index), match[0], str.slice(match.index + match[0].length)];
                }
            }
            return ['', '', str];
        } else {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(sep_or_regex)} (expected Regexp or String))`);
        }
    });
})();

(function () {
    function _asciiLower(str) {
        let out = '';
        for (let i = 0; i < str.length; i++) {
            const code = str.charCodeAt(i);
            if (code >= 65 && code <= 90) {
                out += String.fromCharCode(code + 32);
            } else {
                out += str[i];
            }
        }
        return out;
    }

    RubyNice.definePatchMethod(String.prototype, 'casecmp', 'casecmp', function casecmp(other) {
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        if (typeof other !== 'string') {
            return null;
        } else {
            const a = _asciiLower(String(this));
            const b = _asciiLower(other);
            const a_chars = [...a];
            const b_chars = [...b];
            const min_len = Math.min(a_chars.length, b_chars.length);
            for (let i = 0; i < min_len; i++) {
                const cp_a = a_chars[i].codePointAt(0);
                const cp_b = b_chars[i].codePointAt(0);
                if (cp_a !== cp_b) {
                    return cp_a < cp_b ? -1 : 1;
                }
            }
            return a_chars.length === b_chars.length ? 0 : (a_chars.length < b_chars.length ? -1 : 1);
        }
    });

    RubyNice.definePatchMethod(String.prototype, 'isCasecmp', 'casecmp?', function isCasecmp(other) {
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        return typeof other === 'string' ? String(this).toLowerCase() === other.toLowerCase() : null;
    });
})();

RubyNice.definePatchMethod(String.prototype, 'ord', 'ord', function ord() {
    if (this.length === 0) {
        throw new Error('ArgumentError (empty string)');
    } else {
        return this.codePointAt(0);
    }
});

RubyNice.definePatchMethod(String.prototype, 'chr', 'chr', function chr() {
    return this.length === 0 ? '' : String.fromCodePoint(this.codePointAt(0));
});

RubyNice.definePatchMethod(String.prototype, 'codepoints', 'codepoints', function codepoints(loop_function) {
    const cps = [...this].map((ch) => ch.codePointAt(0));
    if (typeof loop_function === 'undefined') {
        return cps;
    } else if (typeof loop_function !== 'function') {
        throw new Error(`TypeError (wrong argument type ${Typifier.getType(loop_function)} (expected Function))`);
    } else {
        for (let i = 0; i < cps.length; i++) {
            if (loop_function(cps[i]) === false) {
                break;
            }
        }
        return String(this);
    }
});

RubyNice.definePatchMethod(String.prototype, 'eachCodepoint', 'each_codepoint', function eachCodepoint(loop_function) {
    if (typeof loop_function !== 'function') {
        throw new Error('ArgumentError (no block given)');
    } else {
        for (const ch of this) {
            if (loop_function(ch.codePointAt(0)) === false) {
                break;
            }
        }
        return String(this);
    }
});

(function () {
    const _grapheme_segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

    RubyNice.definePatchMethod(String.prototype, 'graphemeClusters', 'grapheme_clusters', function graphemeClusters(loop_function) {
        const clusters = Array.from(_grapheme_segmenter.segment(String(this)), (seg) => seg.segment);
        if (typeof loop_function === 'undefined') {
            return clusters;
        } else if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(loop_function)} (expected Function))`);
        } else {
            for (let i = 0; i < clusters.length; i++) {
                if (loop_function(clusters[i]) === false) {
                    break;
                }
            }
            return String(this);
        }
    });

    RubyNice.definePatchMethod(String.prototype, 'eachGraphemeCluster', 'each_grapheme_cluster', function eachGraphemeCluster(loop_function) {
        if (typeof loop_function !== 'function') {
            throw new Error('ArgumentError (no block given)');
        } else {
            for (const seg of _grapheme_segmenter.segment(String(this))) {
                if (loop_function(seg.segment) === false) {
                    break;
                }
            }
            return String(this);
        }
    });
})();

RubyNice.definePatchMethod(String.prototype, 'eachChar', 'each_char', function eachChar(loop_function) {
    if (typeof loop_function !== 'function') {
        throw new Error('ArgumentError (no block given)');
    } else {
        for (const ch of this) {
            if (loop_function(ch) === false) {
                break;
            }
        }
        return String(this);
    }
});

RubyNice.definePatchMethod(String.prototype, 'eachLine', 'each_line', function eachLine(...args) {
    if (args.length === 0 || typeof args[args.length - 1] !== 'function') {
        throw new Error('ArgumentError (no block given)');
    } else {
        const loop_function = args[args.length - 1];
        const line_args = args.slice(0, -1);
        const lines_arr = this.lines(...line_args);
        for (let i = 0; i < lines_arr.length; i++) {
            if (loop_function(lines_arr[i]) === false) {
                break;
            }
        }
        return String(this);
    }
});

(function () {
    function _digitValue(ch) {
        const code = ch.charCodeAt(0);
        if (code >= 48 && code <= 57) {
            return code - 48;
        }
        if (code >= 65 && code <= 90) {
            return code - 55;
        }
        if (code >= 97 && code <= 122) {
            return code - 87;
        }
        return -1;
    }

    function _parseRadixInt(str, base, is_oct_method) {
        let s = str.replace(/^[\t\n\v\f\r ]+/, '');
        if (s.length === 0) {
            return 0;
        }
        let sign = 1;
        let idx = 0;
        if (s[0] === '+') {
            idx = 1;
        } else if (s[0] === '-') {
            sign = -1;
            idx = 1;
        }
        let radix = base;
        const rest = s.slice(idx);
        if (is_oct_method) {
            if (/^0[xX]/.test(rest)) {
                radix = 16;
                idx += 2;
            } else if (/^0[bB]/.test(rest)) {
                radix = 2;
                idx += 2;
            } else if (/^0[dD]/.test(rest)) {
                radix = 10;
                idx += 2;
            } else if (/^0[oO]/.test(rest)) {
                radix = 8;
                idx += 2;
            } else {
                radix = 8;
            }
        } else if (radix === 0) {
            if (/^0[xX]/.test(rest)) {
                radix = 16;
                idx += 2;
            } else if (/^0[bB]/.test(rest)) {
                radix = 2;
                idx += 2;
            } else if (/^0[oO]/.test(rest)) {
                radix = 8;
                idx += 2;
            } else if (/^0[dD]/.test(rest)) {
                radix = 10;
                idx += 2;
            } else if (rest[0] === '0') {
                radix = 8;
            } else {
                radix = 10;
            }
        } else if (radix === 16 && /^0[xX]/.test(rest)) {
            idx += 2;
        } else if (radix === 2 && /^0[bB]/.test(rest)) {
            idx += 2;
        } else if (radix === 8 && /^0[oO]/.test(rest)) {
            idx += 2;
        } else if (radix === 10 && /^0[dD]/.test(rest)) {
            idx += 2;
        }

        let digits = '';
        let prev_underscore = false;
        let saw_digit = false;
        for (let i = idx; i < s.length; i++) {
            const ch = s[i];
            if (ch === '_') {
                if (!saw_digit || prev_underscore) {
                    break;
                }
                prev_underscore = true;
                continue;
            }
            const val = _digitValue(ch);
            if (val === -1 || val >= radix) {
                break;
            }
            prev_underscore = false;
            saw_digit = true;
            digits += ch;
        }
        if (digits.length === 0) {
            return 0;
        }
        const parsed = parseInt(digits, radix);
        if (parsed === 0) {
            return 0;
        }
        return sign === -1 ? -parsed : parsed;
    }

    RubyNice.definePatchMethod(String.prototype, 'toI', 'to_i', function toI(base = 10) {
        if (typeof base !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(base)} into Integer)`);
        }
        if (!Number.isFinite(base)) {
            throw new Error(`RangeError (float ${base} out of range of integer)`);
        }
        const radix = Math.trunc(base);
        if (radix !== 0 && (radix < 2 || radix > 36)) {
            throw new Error(`ArgumentError (invalid radix ${radix})`);
        }
        return _parseRadixInt(String(this), radix, false);
    });

    RubyNice.definePatchMethod(String.prototype, 'toF', 'to_f', function toF() {
        const match = /^[\t\n\v\f\r ]*([+-]?(?:\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?|\.\d+(?:_\d+)*)(?:[eE][+-]?\d+(?:_\d+)*)?)/.exec(String(this));
        if (!match) {
            return 0;
        }
        const num = parseFloat(match[1].replace(/_/g, ''));
        return num === 0 && !Object.is(num, -0) ? 0 : num;
    });

    RubyNice.definePatchMethod(String.prototype, 'hex', 'hex', function hex() {
        return _parseRadixInt(String(this), 16, false);
    });

    RubyNice.definePatchMethod(String.prototype, 'oct', 'oct', function oct() {
        return _parseRadixInt(String(this), 8, true);
    });
})();

RubyNice.definePatchMethod(String.prototype, 'insert', 'insert', function insert(index, other_str) {
    if (arguments.length < 2) {
        throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2))`);
    }
    if (typeof index !== 'number') {
        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(index)} into Integer)`);
    }
    if (!Number.isFinite(index)) {
        throw new Error(`RangeError (float ${index} out of range of integer)`);
    }
    if (typeof other_str !== 'string') {
        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(other_str)} into String)`);
    }
    const int_idx = Math.trunc(index);
    const chars = [...this];
    const len = chars.length;
    const pos = int_idx < 0 ? len + int_idx + 1 : int_idx;
    if (pos < 0 || pos > len) {
        throw new Error(`IndexError (index ${int_idx} out of string)`);
    }
    return chars.slice(0, pos).join('') + other_str + chars.slice(pos).join('');
});

RubyNice.definePatchMethod(String.prototype, 'prepend', 'prepend', function prepend(...other_strs) {
    let prefix = '';
    for (let i = 0; i < other_strs.length; i++) {
        if (typeof other_strs[i] !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(other_strs[i])} into String)`);
        }
        prefix += other_strs[i];
    }
    return prefix + String(this);
});

(function () {
    function _alnumCategory(ch) {
        const code = ch.charCodeAt(0);
        if (ch.length === 1) {
            if (code >= 48 && code <= 57) {
                return 'digit';
            }
            if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
                return 'alpha';
            }
        }
        return null;
    }

    function _succString(str) {
        if (str.length === 0) {
            return '';
        }
        const chars = [...str];
        let carry_pos = -1;
        let carry_char = '';
        let carry_cat = null;
        let saw_non_alnum = false;
        for (let i = chars.length - 1; i >= 0; i--) {
            const ch = chars[i];
            const cat = _alnumCategory(ch);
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

    RubyNice.definePatchMethod(String.prototype, 'succ', 'succ', function succ() {
        return _succString(String(this));
    });

    RubyNice.definePatchMethod(String.prototype, 'next', 'next', function next() {
        return _succString(String(this));
    });

    RubyNice.definePatchMethod(String.prototype, 'upto', 'upto', function upto(max_str, exclusive_or_fn, loop_function) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (typeof max_str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(max_str)} into String)`);
        }
        let exclusive = false;
        let fn = null;
        if (typeof exclusive_or_fn === 'function') {
            fn = exclusive_or_fn;
        } else if (typeof exclusive_or_fn !== 'undefined') {
            exclusive = Boolean(exclusive_or_fn);
            if (typeof loop_function === 'function') {
                fn = loop_function;
            } else if (typeof loop_function !== 'undefined') {
                throw new Error(`TypeError (wrong argument type ${Typifier.getType(loop_function)} (expected Function))`);
            }
        }

        const beg = String(this);
        const collect = fn === null;
        const result = [];
        if (beg.length === 0 || max_str.length === 0) {
            if (beg.length === 0 && max_str.length > 0 && !exclusive) {
                if (collect) {
                    result.push('');
                } else {
                    fn('');
                }
            }
            return collect ? result : beg;
        }

        const digits_only = /^[0-9]+$/.test(beg) && /^[0-9]+$/.test(max_str);
        const cmpNumeric = (a, b) => {
            if (a.length !== b.length) {
                return a.length - b.length;
            }
            return a < b ? -1 : (a > b ? 1 : 0);
        };

        if (digits_only) {
            const cmp = cmpNumeric(beg, max_str);
            if (cmp > 0 || (exclusive && cmp === 0)) {
                return collect ? result : beg;
            }
        } else {
            if (beg > max_str || (exclusive && beg === max_str)) {
                return collect ? result : beg;
            }
        }

        let current = beg;
        while (true) {
            if (collect) {
                result.push(current);
            } else if (fn(current) === false) {
                break;
            }
            if (current === max_str) {
                break;
            }
            const next_str = _succString(current);
            if (next_str === current) {
                break;
            }
            if (digits_only) {
                const cmp = cmpNumeric(next_str, max_str);
                if (cmp > 0 || (exclusive && cmp === 0)) {
                    break;
                }
            } else {
                if (next_str.length > max_str.length) {
                    break;
                }
                if (exclusive && next_str === max_str) {
                    break;
                }
            }
            current = next_str;
        }
        return collect ? result : beg;
    });
})();

RubyNice.definePatchMethod(String.prototype, 'toS', 'to_s', function toS() {
    return String(this);
});

RubyNice.definePatchMethod(String.prototype, 'sum', 'sum', function sum(n = 16) {
    if (typeof n !== 'number') {
        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(n)} into Integer)`);
    }
    if (!Number.isFinite(n)) {
        throw new Error(`RangeError (float ${n} out of range of integer)`);
    }
    const bits = Math.trunc(n);
    const bytes = new TextEncoder().encode(String(this));
    let total = BigInt(0);
    for (let i = 0; i < bytes.length; i++) {
        total += BigInt(bytes[i]);
    }
    if (bits <= 0) {
        return Number(total);
    }
    const mask = (BigInt(1) << BigInt(bits)) - BigInt(1);
    return Number(total & mask);
});

RubyNice.definePatchMethod(String.prototype, 'scrub', 'scrub', function scrub(replacement_or_fn, fn) {
    let replacement = '\uFFFD';
    let callback = null;
    if (typeof replacement_or_fn === 'function') {
        callback = replacement_or_fn;
    } else if (typeof replacement_or_fn !== 'undefined' && replacement_or_fn !== null) {
        if (typeof replacement_or_fn !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(replacement_or_fn)} into String)`);
        }
        replacement = replacement_or_fn;
        if (typeof fn === 'function') {
            callback = fn;
        }
    } else if (typeof fn === 'function') {
        callback = fn;
    }
    const str = String(this);
    let out = '';
    for (let i = 0; i < str.length; i++) {
        const code = str.charCodeAt(i);
        if (code >= 0xD800 && code <= 0xDBFF) {
            if (i + 1 < str.length) {
                const next = str.charCodeAt(i + 1);
                if (next >= 0xDC00 && next <= 0xDFFF) {
                    out += str[i] + str[i + 1];
                    i += 1;
                    continue;
                }
            }
            out += callback ? String(callback(str[i])) : replacement;
        } else if (code >= 0xDC00 && code <= 0xDFFF) {
            out += callback ? String(callback(str[i])) : replacement;
        } else {
            out += str[i];
        }
    }
    return out;
});

RubyNice.definePatchMethod(String.prototype, 'clear', 'clear', function clear() {
    return '';
});

(function () {
    function _toIntArg(val) {
        if (typeof val !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(val)} into Integer)`);
        } else if (!Number.isFinite(val)) {
            throw new Error(`RangeError (float ${val} out of range of integer)`);
        } else {
            return Math.trunc(val);
        }
    }

    function _cpToUtf16Index(chars, cp_idx) {
        let utf16_idx = 0;
        for (let i = 0; i < cp_idx; i++) {
            utf16_idx += chars[i].length;
        }
        return utf16_idx;
    }

    function _utf16ToCpIndex(str, utf16_idx) {
        return [...str.slice(0, utf16_idx)].length;
    }

    RubyNice.definePatchMethod(String.prototype, null, 'split', function rb_split(pattern, limit) {
        const lim = typeof limit === 'undefined' ? 0 : _toIntArg(limit);
        const str = String(this);
        if (str.length === 0) {
            return [];
        } else {
            const has_pattern = typeof pattern !== 'undefined' && pattern !== null;
            if (has_pattern && typeof pattern !== 'string' && !(pattern instanceof RegExp)) {
                throw new Error(`TypeError (wrong argument type ${Typifier.getType(pattern)} (expected Regexp or String))`);
            } else if (lim === 1) {
                return [str];
            } else if (!has_pattern || pattern === ' ') {
                const trimmed = str.replace(/^[\t\n\v\f\r ]+/, '');
                if (trimmed.length === 0) {
                    return [];
                } else {
                    const result = [];
                    const ws_regex = /[\t\n\v\f\r ]+/g;
                    let pos = 0;
                    let match;
                    while ((match = ws_regex.exec(trimmed)) !== null) {
                        if (lim > 1 && result.length >= lim - 1) {
                            break;
                        }
                        result.push(trimmed.slice(pos, match.index));
                        pos = match.index + match[0].length;
                    }
                    result.push(trimmed.slice(pos));
                    if (lim === 0) {
                        while (result.length > 0 && result[result.length - 1] === '') {
                            result.pop();
                        }
                    }
                    return result;
                }
            } else if (pattern === '') {
                const chars = [...str];
                if (lim > 1 && chars.length >= lim) {
                    const head = chars.slice(0, lim - 1);
                    head.push(chars.slice(lim - 1).join(''));
                    return head;
                } else {
                    if (lim < 0) {
                        chars.push('');
                    }
                    return chars;
                }
            } else if (typeof pattern === 'string') {
                const result = [];
                let pos = 0;
                let idx = str.indexOf(pattern, pos);
                while (idx !== -1) {
                    if (lim > 1 && result.length >= lim - 1) {
                        break;
                    }
                    result.push(str.slice(pos, idx));
                    pos = idx + pattern.length;
                    idx = str.indexOf(pattern, pos);
                }
                result.push(str.slice(pos));
                if (lim === 0) {
                    while (result.length > 0 && result[result.length - 1] === '') {
                        result.pop();
                    }
                }
                return result;
            } else {
                const flags = pattern.flags.replace(/y/g, '');
                const re = new RegExp(pattern.source, flags.includes('g') ? flags : flags + 'g');
                re.lastIndex = 0;
                const result = [];
                let pos = 0;
                let match;
                while (true) {
                    if (lim > 1 && result.length >= lim - 1) {
                        break;
                    }
                    match = re.exec(str);
                    if (!match) {
                        break;
                    } else if (match[0].length === 0 && match.index === pos) {
                        if (pos >= str.length) {
                            break;
                        } else {
                            const cp = str.codePointAt(pos);
                            const step = cp > 0xFFFF ? 2 : 1;
                            re.lastIndex = pos + step;
                            continue;
                        }
                    } else {
                        result.push(str.slice(pos, match.index));
                        for (let i = 1; i < match.length; i++) {
                            if (typeof match[i] !== 'undefined') {
                                result.push(match[i]);
                            }
                        }
                        pos = match.index + match[0].length;
                    }
                }
                result.push(str.slice(pos));
                if (lim === 0) {
                    while (result.length > 0 && result[result.length - 1] === '') {
                        result.pop();
                    }
                }
                return result;
            }
        }
    });

    RubyNice.definePatchMethod(String.prototype, null, 'slice', function rb_slice(arg1, arg2) {
        if (arguments.length === 0 || arguments.length > 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1..2))`);
        }
        const str = String(this);
        const chars = [...str];
        const len = chars.length;

        if (arguments.length === 1) {
            if (typeof arg1 === 'number') {
                let idx = _toIntArg(arg1);
                if (idx < 0) {
                    idx += len;
                }
                return (idx < 0 || idx >= len) ? null : chars[idx];
            } else if (typeof arg1 === 'string') {
                return str.includes(arg1) ? arg1 : null;
            } else if (arg1 instanceof RegExp) {
                const re = new RegExp(arg1.source, arg1.flags.replace(/[gy]/g, ''));
                const match = re.exec(str);
                return match ? match[0] : null;
            } else {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(arg1)} into Integer)`);
            }
        } else if (typeof arg1 === 'number' && typeof arg2 === 'number') {
            if (!Number.isFinite(arg1) || !Number.isFinite(arg2)) {
                throw new Error('RangeError (float out of range of integer)');
            } else {
                let start = Math.trunc(arg1);
                const count = Math.trunc(arg2);
                if (start < 0) {
                    start += len;
                }
                return (start < 0 || start > len || count < 0) ? null : chars.slice(start, start + count).join('');
            }
        } else if (arg1 instanceof RegExp) {
            const re = new RegExp(arg1.source, arg1.flags.replace(/[gy]/g, ''));
            const match = re.exec(str);
            if (!match) {
                return null;
            } else if (typeof arg2 === 'number') {
                let grp = _toIntArg(arg2);
                if (grp < 0) {
                    grp += match.length;
                }
                return (grp < 0 || grp >= match.length || typeof match[grp] === 'undefined') ? null : match[grp];
            } else if (typeof arg2 === 'string') {
                if (!match.groups || !Object.prototype.hasOwnProperty.call(match.groups, arg2)) {
                    throw new Error(`IndexError (undefined group name reference: ${arg2})`);
                } else {
                    return typeof match.groups[arg2] === 'undefined' ? null : match.groups[arg2];
                }
            } else {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(arg2)} into Integer)`);
            }
        } else {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(arg1)} into Integer)`);
        }
    });

    RubyNice.definePatchMethod(String.prototype, null, 'include?', function rb_include__q(other_str) {
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        } else if (typeof other_str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(other_str)} into String)`);
        } else {
            return this.includes(other_str);
        }
    });

    RubyNice.definePatchMethod(String.prototype, null, 'start_with?', function rb_start_with__q(...prefixes) {
        const str = String(this);
        for (let i = 0; i < prefixes.length; i++) {
            const prefix = prefixes[i];
            if (typeof prefix === 'string') {
                if (str.startsWith(prefix)) {
                    return true;
                }
            } else if (prefix instanceof RegExp) {
                const re = new RegExp(prefix.source, prefix.flags.replace(/[gy]/g, '') + 'y');
                re.lastIndex = 0;
                if (re.test(str)) {
                    return true;
                }
            } else {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(prefix)} into String)`);
            }
        }
        return false;
    });

    RubyNice.definePatchMethod(String.prototype, null, 'end_with?', function rb_end_with__q(...suffixes) {
        const str = String(this);
        for (let i = 0; i < suffixes.length; i++) {
            const suffix = suffixes[i];
            if (typeof suffix !== 'string') {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(suffix)} into String)`);
            } else if (str.endsWith(suffix)) {
                return true;
            }
        }
        return false;
    });

    RubyNice.definePatchMethod(String.prototype, null, 'index', function rb_index(substr_or_regexp, offset = 0) {
        if (arguments.length === 0 || arguments.length > 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1..2))`);
        }
        const str = String(this);
        const chars = [...str];
        let cp_offset = _toIntArg(offset);
        if (cp_offset < 0) {
            cp_offset += chars.length;
        }
        if (cp_offset < 0 || cp_offset > chars.length) {
            return null;
        } else {
            const utf16_start = _cpToUtf16Index(chars, cp_offset);
            if (typeof substr_or_regexp === 'string') {
                const found = str.indexOf(substr_or_regexp, utf16_start);
                return found === -1 ? null : _utf16ToCpIndex(str, found);
            } else if (substr_or_regexp instanceof RegExp) {
                const flags = substr_or_regexp.flags.replace(/y/g, '');
                const re = new RegExp(substr_or_regexp.source, flags.includes('g') ? flags : flags + 'g');
                re.lastIndex = utf16_start;
                const match = re.exec(str);
                return match ? _utf16ToCpIndex(str, match.index) : null;
            } else {
                throw new Error(`TypeError (type mismatch: ${Typifier.getType(substr_or_regexp)} given)`);
            }
        }
    });

    RubyNice.definePatchMethod(String.prototype, null, 'rindex', function rb_rindex(substr_or_regexp, offset) {
        if (arguments.length === 0 || arguments.length > 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1..2))`);
        }
        const str = String(this);
        const chars = [...str];
        let cp_limit = typeof offset === 'undefined' ? chars.length : _toIntArg(offset);
        if (cp_limit < 0) {
            cp_limit += chars.length;
        }
        if (cp_limit < 0) {
            return null;
        } else {
            if (cp_limit > chars.length) {
                cp_limit = chars.length;
            }
            const utf16_limit = _cpToUtf16Index(chars, cp_limit);
            if (typeof substr_or_regexp === 'string') {
                const found = str.lastIndexOf(substr_or_regexp, utf16_limit);
                return found === -1 ? null : _utf16ToCpIndex(str, found);
            } else if (substr_or_regexp instanceof RegExp) {
                const sticky_flags = substr_or_regexp.flags.replace(/[gy]/g, '') + 'y';
                const re = new RegExp(substr_or_regexp.source, sticky_flags);
                for (let i = utf16_limit; i >= 0; i--) {
                    if (i > 0 && i < str.length) {
                        const code = str.charCodeAt(i);
                        const prev = str.charCodeAt(i - 1);
                        if (code >= 0xDC00 && code <= 0xDFFF && prev >= 0xD800 && prev <= 0xDBFF) {
                            continue;
                        }
                    }
                    re.lastIndex = i;
                    if (re.exec(str)) {
                        return _utf16ToCpIndex(str, i);
                    }
                }
                return null;
            } else {
                throw new Error(`TypeError (type mismatch: ${Typifier.getType(substr_or_regexp)} given)`);
            }
        }
    });

    function _execMatchAt(str, pattern, pos) {
        let re;
        if (typeof pattern === 'string') {
            re = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        } else if (pattern instanceof RegExp) {
            const flags = pattern.flags.replace(/y/g, '');
            re = new RegExp(pattern.source, flags.includes('g') ? flags : flags + 'g');
        } else {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(pattern)} (expected Regexp or String))`);
        }
        const chars = [...str];
        let cp_pos = Math.trunc(pos);
        if (cp_pos < 0) {
            cp_pos += chars.length;
        }
        if (cp_pos < 0 || cp_pos > chars.length) {
            return null;
        } else {
            re.lastIndex = _cpToUtf16Index(chars, cp_pos);
            return re.exec(str);
        }
    }

    RubyNice.definePatchMethod(String.prototype, null, 'match', function rb_match(pattern, pos_or_fn, fn) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        let pos = 0;
        let callback = null;
        if (typeof pos_or_fn === 'function') {
            callback = pos_or_fn;
        } else if (typeof pos_or_fn !== 'undefined') {
            pos = _toIntArg(pos_or_fn);
            if (typeof fn === 'function') {
                callback = fn;
            }
        }
        const match = _execMatchAt(String(this), pattern, pos);
        if (!match) {
            return null;
        } else {
            const match_arr = Array.from(match);
            return callback ? callback(match_arr) : match_arr;
        }
    });

    RubyNice.definePatchMethod(String.prototype, null, 'match?', function rb_match__q(pattern, pos = 0) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        } else {
            return _execMatchAt(String(this), pattern, _toIntArg(pos)) !== null;
        }
    });
})();

RubyNice.definePatchMethod(String.prototype, null, 'length', function rb_length() {
    return [...this].length;
});

RubyNice.definePatchMethod(String.prototype, null, 'size', function rb_size() {
    return [...this].length;
});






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







/**
 * @callback dateLoopCallback
 * @param {Date} date
 */

(function () {
    const utc_dates = new WeakSet();
    const fixed_offsets = new WeakMap();

    const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const DAYS_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const MONTHS_FULL = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
    ];

    function _pad2(n) {
        return n < 10 ? '0' + n : String(n);
    }

    function _pad3(n) {
        if (n < 10) {
            return '00' + n;
        }
        if (n < 100) {
            return '0' + n;
        }
        return String(n);
    }

    function _padYear(year) {
        if (year < 0) {
            return '-' + String(-year).padStart(4, '0');
        }
        return String(year).padStart(4, '0');
    }

    function _isLeapYear(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    }

    function _daysInMonth(year, month_1based) {
        if (month_1based === 2) {
            return _isLeapYear(year) ? 29 : 28;
        }
        if (month_1based === 4 || month_1based === 6 || month_1based === 9 || month_1based === 11) {
            return 30;
        }
        return 31;
    }

    function _assertValidDate(date, method_name) {
        if (!Typifier.is('Date', date)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(date)} into Date${method_name ? ` in ${method_name}` : ''})`);
        }
        if (Number.isNaN(date.getTime())) {
            throw new Error('ArgumentError (invalid date)');
        }
    }

    function _copyMode(source, target) {
        if (utc_dates.has(source)) {
            utc_dates.add(target);
        } else if (fixed_offsets.has(source)) {
            fixed_offsets.set(target, fixed_offsets.get(source));
        }
        return target;
    }

    function _computeYday(year, month_1based, day) {
        const cum_days = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
        let yday = cum_days[month_1based - 1] + day;
        if (month_1based > 2 && _isLeapYear(year)) {
            yday += 1;
        }
        return yday;
    }

    function _getLocalZoneName(date) {
        const part = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' })
            .formatToParts(date)
            .find((p) => p.type === 'timeZoneName');
        return part ? part.value : null;
    }

    function _getComponents(date, include_zone) {
        _assertValidDate(date);
        let year;
        let month;
        let day;
        let hour;
        let min;
        let sec;
        let ms;
        let wday;
        let offset_sec;
        let is_utc = false;
        let is_fixed = false;
        let is_dst = false;
        let zone = null;

        if (utc_dates.has(date)) {
            year = date.getUTCFullYear();
            month = date.getUTCMonth() + 1;
            day = date.getUTCDate();
            hour = date.getUTCHours();
            min = date.getUTCMinutes();
            sec = date.getUTCSeconds();
            ms = date.getUTCMilliseconds();
            wday = date.getUTCDay();
            offset_sec = 0;
            is_utc = true;
            zone = 'UTC';
        } else if (fixed_offsets.has(date)) {
            offset_sec = fixed_offsets.get(date);
            const shifted = new Date(date.getTime() + offset_sec * 1000);
            year = shifted.getUTCFullYear();
            month = shifted.getUTCMonth() + 1;
            day = shifted.getUTCDate();
            hour = shifted.getUTCHours();
            min = shifted.getUTCMinutes();
            sec = shifted.getUTCSeconds();
            ms = shifted.getUTCMilliseconds();
            wday = shifted.getUTCDay();
            is_fixed = true;
            zone = null;
        } else {
            year = date.getFullYear();
            month = date.getMonth() + 1;
            day = date.getDate();
            hour = date.getHours();
            min = date.getMinutes();
            sec = date.getSeconds();
            ms = date.getMilliseconds();
            wday = date.getDay();
            const raw_off = -date.getTimezoneOffset() * 60;
            offset_sec = raw_off === 0 ? 0 : raw_off;
            const jan = new Date(0);
            jan.setFullYear(year, 0, 1);
            const jul = new Date(0);
            jul.setFullYear(year, 6, 1);
            const jan_off = jan.getTimezoneOffset();
            const jul_off = jul.getTimezoneOffset();
            if (jan_off !== jul_off) {
                is_dst = date.getTimezoneOffset() < Math.max(jan_off, jul_off);
            }
            if (include_zone) {
                zone = _getLocalZoneName(date);
            }
        }

        const yday = _computeYday(year, month, day);
        return {
            year,
            month,
            day,
            hour,
            min,
            sec,
            ms,
            wday,
            yday,
            offset_sec,
            is_utc,
            is_fixed,
            is_dst,
            zone,
        };
    }

    function _formatOffset(offset_sec, separator, include_seconds) {
        const sign = offset_sec < 0 ? '-' : '+';
        const abs_sec = Math.abs(offset_sec);
        const h = Math.floor(abs_sec / 3600);
        const m = Math.floor((abs_sec % 3600) / 60);
        const s = abs_sec % 60;
        let out = sign + _pad2(h) + separator + _pad2(m);
        if (include_seconds) {
            out += separator + _pad2(s);
        }
        return out;
    }

    function _epochDay(year, month_1based, day) {
        const d = new Date(0);
        d.setUTCFullYear(year, month_1based - 1, day);
        d.setUTCHours(0, 0, 0, 0);
        return Math.floor(d.getTime() / 86400000);
    }

    function _computeIsoWeek(year, month, day, wday) {
        const yday = _computeYday(year, month, day);
        const cwday = wday === 0 ? 7 : wday;
        // Thursday of the current ISO week determines the ISO week-year
        const thursday_yday = yday + (4 - cwday);
        let cwyear = year;
        let eff_yday = thursday_yday;
        if (thursday_yday < 1) {
            cwyear = year - 1;
            eff_yday = thursday_yday + (_isLeapYear(cwyear) ? 366 : 365);
        } else {
            const year_days = _isLeapYear(year) ? 366 : 365;
            if (thursday_yday > year_days) {
                cwyear = year + 1;
                eff_yday = thursday_yday - year_days;
            }
        }
        const cweek = Math.floor((eff_yday - 1) / 7) + 1;
        return { cwyear, cweek, cwday };
    }

    function _parseUtcOffset(utc_offset) {
        if (typeof utc_offset === 'number') {
            if (!Number.isFinite(utc_offset)) {
                throw new Error('ArgumentError (utc_offset out of range)');
            }
            const sec = Math.trunc(utc_offset);
            if (sec <= -86400 || sec >= 86400) {
                throw new Error('ArgumentError (utc_offset out of range)');
            }
            return sec === 0 ? 0 : sec;
        }
        if (typeof utc_offset === 'string') {
            if (utc_offset === 'UTC' || utc_offset === 'Z') {
                return 0;
            }
            const match = /^([+-])(\d{2}):?(\d{2})(?::?(\d{2}))?$/.exec(utc_offset);
            if (!match) {
                throw new Error(`ArgumentError ("+HH:MM", "-HH:MM", "UTC" or "Z" expected for utc_offset: ${utc_offset})`);
            }
            const sign = match[1] === '-' ? -1 : 1;
            const hh = parseInt(match[2], 10);
            const mm = parseInt(match[3], 10);
            const ss = match[4] ? parseInt(match[4], 10) : 0;
            if (hh > 23 || mm > 59 || ss > 59) {
                throw new Error('ArgumentError (utc_offset out of range)');
            }
            const sec = sign * (hh * 3600 + mm * 60 + ss);
            return sec === 0 ? 0 : sec;
        }
        throw new Error(`TypeError (no implicit conversion of ${typeof utc_offset} into Integer)`);
    }

    function _buildDateWithComponents(source, year, month_1based, day, comp) {
        const result = new Date(0);
        if (comp.is_utc) {
            result.setUTCFullYear(year, month_1based - 1, day);
            result.setUTCHours(comp.hour, comp.min, comp.sec, comp.ms);
        } else if (comp.is_fixed) {
            result.setUTCFullYear(year, month_1based - 1, day);
            result.setUTCHours(comp.hour, comp.min, comp.sec, comp.ms);
            result.setTime(result.getTime() - comp.offset_sec * 1000);
        } else {
            result.setFullYear(year, month_1based - 1, day);
            result.setHours(comp.hour, comp.min, comp.sec, comp.ms);
        }
        return _copyMode(source, result);
    }

    function _parseIntArg(value, default_val) {
        if (typeof value === 'undefined') {
            return default_val;
        }
        if (typeof value !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${typeof value} into Integer)`);
        }
        if (!Number.isFinite(value)) {
            const label = Number.isNaN(value) ? 'NaN' : (value > 0 ? 'Inf' : '-Inf');
            throw new Error(`RangeError (float ${label} out of range of integer)`);
        }
        return Math.trunc(value);
    }

    function _applyStrftimeToken(comp, date, flag, width_str, colons, spec) {
        const y = comp.year;
        const m = comp.month;
        const d = comp.day;
        const H = comp.hour;
        const M = comp.min;
        const S = comp.sec;
        const ms = comp.ms;
        const wday = comp.wday;
        const yday = comp.yday;

        function padNum(val, def_width, def_pad) {
            const s = String(Math.abs(val));
            const sign = val < 0 ? '-' : '';
            if (flag === '-') {
                return sign + s;
            }
            const pad_char = flag === '_' ? ' ' : (flag === '0' ? '0' : def_pad);
            const target_width = width_str ? parseInt(width_str, 10) : def_width;
            return sign + s.padStart(target_width, pad_char);
        }

        if (colons && spec !== 'z') {
            return null;
        }

        switch (spec) {
            case 'Y':
                return y < 0 ? '-' + String(-y).padStart(4, '0') : padNum(y, 4, '0');
            case 'y': {
                const yy = ((y % 100) + 100) % 100;
                return padNum(yy, 2, '0');
            }
            case 'C': {
                const century = Math.floor(y / 100);
                if (century < 0) {
                    return String(century);
                }
                return padNum(century, 2, '0');
            }
            case 'm':
                return padNum(m, 2, '0');
            case 'B':
                return flag === '^' ? MONTHS_FULL[m - 1].toUpperCase() : MONTHS_FULL[m - 1];
            case 'b':
            case 'h':
                return flag === '^' ? MONTHS_SHORT[m - 1].toUpperCase() : MONTHS_SHORT[m - 1];
            case 'd':
                return padNum(d, 2, '0');
            case 'e':
                return padNum(d, 2, ' ');
            case 'j':
                return padNum(yday, 3, '0');
            case 'H':
                return padNum(H, 2, '0');
            case 'k':
                return padNum(H, 2, ' ');
            case 'I': {
                const h12 = H % 12 === 0 ? 12 : H % 12;
                return padNum(h12, 2, '0');
            }
            case 'l': {
                const h12 = H % 12 === 0 ? 12 : H % 12;
                return padNum(h12, 2, ' ');
            }
            case 'P':
                return H < 12 ? 'am' : 'pm';
            case 'p':
                return H < 12 ? 'AM' : 'PM';
            case 'M':
                return padNum(M, 2, '0');
            case 'S':
                return padNum(S, 2, '0');
            case 'L':
                return _pad3(ms);
            case 'N': {
                const nano_str = _pad3(ms) + '000000';
                const digits = width_str ? parseInt(width_str, 10) : 9;
                if (digits <= 9) {
                    return nano_str.slice(0, digits);
                }
                return nano_str.padEnd(digits, '0');
            }
            case 'Z':
                return comp.zone === null ? '' : comp.zone;
            case 'z': {
                if (colons === ':') {
                    return _formatOffset(comp.offset_sec, ':', false);
                }
                if (colons === '::') {
                    return _formatOffset(comp.offset_sec, ':', true);
                }
                return _formatOffset(comp.offset_sec, '', false);
            }
            case 'A':
                return flag === '^' ? DAYS_FULL[wday].toUpperCase() : DAYS_FULL[wday];
            case 'a':
                return flag === '^' ? DAYS_SHORT[wday].toUpperCase() : DAYS_SHORT[wday];
            case 'u':
                return String(wday === 0 ? 7 : wday);
            case 'w':
                return String(wday);
            case 'G': {
                const iso = _computeIsoWeek(y, m, d, wday);
                return _padYear(iso.cwyear);
            }
            case 'g': {
                const iso = _computeIsoWeek(y, m, d, wday);
                return _pad2(((iso.cwyear % 100) + 100) % 100);
            }
            case 'V': {
                const iso = _computeIsoWeek(y, m, d, wday);
                return _pad2(iso.cweek);
            }
            case 'U': {
                const u = Math.floor((yday - 1 + 7 - wday) / 7);
                return padNum(u, 2, '0');
            }
            case 'W': {
                const mon_wday = (wday + 6) % 7;
                const w = Math.floor((yday - 1 + 7 - mon_wday) / 7);
                return padNum(w, 2, '0');
            }
            case 's': {
                const sec_epoch = Math.floor(date.getTime() / 1000);
                return String(sec_epoch === 0 ? 0 : sec_epoch);
            }
            case 'F':
                return `${_padYear(y)}-${_pad2(m)}-${_pad2(d)}`;
            case 'T':
            case 'X':
                return `${_pad2(H)}:${_pad2(M)}:${_pad2(S)}`;
            case 'R':
                return `${_pad2(H)}:${_pad2(M)}`;
            case 'r': {
                const h12 = H % 12 === 0 ? 12 : H % 12;
                const ampm = H < 12 ? 'AM' : 'PM';
                return `${_pad2(h12)}:${_pad2(M)}:${_pad2(S)} ${ampm}`;
            }
            case 'D':
            case 'x': {
                const yy = ((y % 100) + 100) % 100;
                return `${_pad2(m)}/${_pad2(d)}/${_pad2(yy)}`;
            }
            case 'c': {
                const day_sp = String(d).padStart(2, ' ');
                return `${DAYS_SHORT[wday]} ${MONTHS_SHORT[m - 1]} ${day_sp} ${_pad2(H)}:${_pad2(M)}:${_pad2(S)} ${_padYear(y)}`;
            }
            case 'n':
                return '\n';
            case 't':
                return '\t';
            case '%':
                return '%';
            default:
                return null;
        }
    }

    // Weekday predicates
    const weekday_names = [
        ['isSunday', 'sunday?', 0],
        ['isMonday', 'monday?', 1],
        ['isTuesday', 'tuesday?', 2],
        ['isWednesday', 'wednesday?', 3],
        ['isThursday', 'thursday?', 4],
        ['isFriday', 'friday?', 5],
        ['isSaturday', 'saturday?', 6],
    ];
    for (let i = 0; i < weekday_names.length; ++i) {
        const [js_name, rb_name, target_wday] = weekday_names[i];
        RubyNice.definePatchMethod(Date.prototype, js_name, rb_name, function () {
            const comp = _getComponents(this, false);
            return comp.wday === target_wday;
        });
    }

    RubyNice.definePatchMethod(Date.prototype, 'isUtc', ['utc?', 'gmt?'], function isUtc() {
        _assertValidDate(this, 'isUtc');
        return utc_dates.has(this);
    });

    RubyNice.definePatchMethod(Date.prototype, 'isDst', ['dst?', 'isdst'], function isDst() {
        const comp = _getComponents(this, false);
        return comp.is_dst;
    });

    RubyNice.definePatchMethod(Date.prototype, 'isLeap', 'leap?', function isLeap() {
        const comp = _getComponents(this, false);
        return _isLeapYear(comp.year);
    });

    RubyNice.definePatchMethod(Date.prototype, 'isGregorian', 'gregorian?', function isGregorian() {
        _assertValidDate(this, 'isGregorian');
        return true;
    });

    RubyNice.definePatchMethod(Date.prototype, 'isJulian', 'julian?', function isJulian() {
        _assertValidDate(this, 'isJulian');
        return false;
    });

    // Formatting
    RubyNice.definePatchMethod(Date.prototype, 'strftime', 'strftime', function strftime(format) {
        const comp = _getComponents(this, true);
        if (typeof format !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(format)} into String)`);
        }
        return format.replace(/%([-_0^]?)([0-9]*)(:{0,2})([A-Za-z%])/g, (full, flag, width_str, colons, spec) => {
            const replaced = _applyStrftimeToken(comp, this, flag, width_str, colons, spec);
            return replaced === null ? full : replaced;
        });
    });

    RubyNice.definePatchMethod(Date.prototype, 'iso8601', ['iso8601', 'xmlschema', 'rfc3339'], function iso8601(fraction_digits = 0) {
        const comp = _getComponents(this, false);
        const digits = _parseIntArg(fraction_digits, 0);
        let frac = '';
        if (digits > 0) {
            const ms_str = _pad3(comp.ms);
            frac = '.' + (digits <= 3 ? ms_str.slice(0, digits) : ms_str.padEnd(digits, '0'));
        }
        const tz = comp.is_utc ? 'Z' : _formatOffset(comp.offset_sec, ':', false);
        return `${_padYear(comp.year)}-${_pad2(comp.month)}-${_pad2(comp.day)}T${_pad2(comp.hour)}:${_pad2(comp.min)}:${_pad2(comp.sec)}${frac}${tz}`;
    });

    RubyNice.definePatchMethod(Date.prototype, 'rfc2822', ['rfc2822', 'rfc822'], function rfc2822() {
        const comp = _getComponents(this, false);
        const tz = comp.is_utc ? '-0000' : _formatOffset(comp.offset_sec, '', false);
        return `${DAYS_SHORT[comp.wday]}, ${_pad2(comp.day)} ${MONTHS_SHORT[comp.month - 1]} ${_padYear(comp.year)} ${_pad2(comp.hour)}:${_pad2(comp.min)}:${_pad2(comp.sec)} ${tz}`;
    });

    RubyNice.definePatchMethod(Date.prototype, 'httpdate', 'httpdate', function httpdate() {
        _assertValidDate(this, 'httpdate');
        const year = this.getUTCFullYear();
        const mon = this.getUTCMonth();
        const day = this.getUTCDate();
        const wday = this.getUTCDay();
        const hour = this.getUTCHours();
        const min = this.getUTCMinutes();
        const sec = this.getUTCSeconds();
        return `${DAYS_SHORT[wday]}, ${_pad2(day)} ${MONTHS_SHORT[mon]} ${_padYear(year)} ${_pad2(hour)}:${_pad2(min)}:${_pad2(sec)} GMT`;
    });

    RubyNice.definePatchMethod(Date.prototype, 'asctime', ['asctime', 'ctime'], function asctime() {
        const comp = _getComponents(this, false);
        const day_sp = String(comp.day).padStart(2, ' ');
        return `${DAYS_SHORT[comp.wday]} ${MONTHS_SHORT[comp.month - 1]} ${day_sp} ${_pad2(comp.hour)}:${_pad2(comp.min)}:${_pad2(comp.sec)} ${_padYear(comp.year)}`;
    });

    RubyNice.definePatchMethod(Date.prototype, 'toS', 'to_s', function toS() {
        const comp = _getComponents(this, false);
        const tz = comp.is_utc ? 'UTC' : _formatOffset(comp.offset_sec, '', false);
        return `${_padYear(comp.year)}-${_pad2(comp.month)}-${_pad2(comp.day)} ${_pad2(comp.hour)}:${_pad2(comp.min)}:${_pad2(comp.sec)} ${tz}`;
    });

    RubyNice.definePatchMethod(Date.prototype, 'jisx0301', 'jisx0301', function jisx0301() {
        const comp = _getComponents(this, false);
        const y = comp.year;
        const m = comp.month;
        const d = comp.day;
        const ymd = y * 10000 + m * 100 + d;
        const mmdd = `${_pad2(m)}.${_pad2(d)}`;
        if (ymd >= 20190501) {
            return `R${_pad2(y - 2018)}.${mmdd}`;
        }
        if (ymd >= 19890108) {
            return `H${_pad2(y - 1988)}.${mmdd}`;
        }
        if (ymd >= 19261225) {
            return `S${_pad2(y - 1925)}.${mmdd}`;
        }
        if (ymd >= 19120730) {
            return `T${_pad2(y - 1911)}.${mmdd}`;
        }
        if (ymd >= 18730101) {
            return `M${_pad2(y - 1867)}.${mmdd}`;
        }
        return `${_padYear(y)}-${_pad2(m)}-${_pad2(d)}`;
    });

    // Numeric & component accessors
    RubyNice.definePatchMethod(Date.prototype, 'toI', ['to_i', 'tv_sec'], function toI() {
        _assertValidDate(this, 'toI');
        const val = Math.floor(this.getTime() / 1000);
        return val === 0 ? 0 : val;
    });

    RubyNice.definePatchMethod(Date.prototype, 'toF', 'to_f', function toF() {
        _assertValidDate(this, 'toF');
        const val = this.getTime() / 1000;
        return val === 0 ? 0 : val;
    });

    RubyNice.definePatchMethod(Date.prototype, 'toA', 'to_a', function toA() {
        const comp = _getComponents(this, true);
        return [
            comp.sec,
            comp.min,
            comp.hour,
            comp.day,
            comp.month,
            comp.year,
            comp.wday,
            comp.yday,
            comp.is_dst,
            comp.zone,
        ];
    });

    RubyNice.definePatchMethod(Date.prototype, 'toDate', ['to_date', 'to_time'], function toDate() {
        _assertValidDate(this, 'toDate');
        return _copyMode(this, new Date(this.getTime()));
    });

    RubyNice.definePatchMethod(Date.prototype, 'getMon', ['mon', 'month'], function getMon() {
        return _getComponents(this, false).month;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getMday', ['day', 'mday'], function getMday() {
        return _getComponents(this, false).day;
    });

    RubyNice.definePatchMethod(Date.prototype, null, 'year', function rb_year() {
        return _getComponents(this, false).year;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getHour', 'hour', function getHour() {
        return _getComponents(this, false).hour;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getMin', 'min', function getMin() {
        return _getComponents(this, false).min;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getSec', 'sec', function getSec() {
        return _getComponents(this, false).sec;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getWday', 'wday', function getWday() {
        return _getComponents(this, false).wday;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getYday', 'yday', function getYday() {
        return _getComponents(this, false).yday;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getUsec', ['usec', 'tv_usec'], function getUsec() {
        _assertValidDate(this, 'getUsec');
        return this.getUTCMilliseconds() * 1000;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getNsec', ['nsec', 'tv_nsec'], function getNsec() {
        _assertValidDate(this, 'getNsec');
        return this.getUTCMilliseconds() * 1000000;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getSubsec', 'subsec', function getSubsec() {
        _assertValidDate(this, 'getSubsec');
        return this.getUTCMilliseconds() / 1000;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getUtcOffset', ['utc_offset', 'gmt_offset', 'gmtoff'], function getUtcOffset() {
        return _getComponents(this, false).offset_sec;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getZone', 'zone', function getZone() {
        return _getComponents(this, true).zone;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getCwday', 'cwday', function getCwday() {
        const comp = _getComponents(this, false);
        return comp.wday === 0 ? 7 : comp.wday;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getCweek', 'cweek', function getCweek() {
        const comp = _getComponents(this, false);
        return _computeIsoWeek(comp.year, comp.month, comp.day, comp.wday).cweek;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getCwyear', 'cwyear', function getCwyear() {
        const comp = _getComponents(this, false);
        return _computeIsoWeek(comp.year, comp.month, comp.day, comp.wday).cwyear;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getJd', 'jd', function getJd() {
        const comp = _getComponents(this, false);
        return _epochDay(comp.year, comp.month, comp.day) + 2440588;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getMjd', 'mjd', function getMjd() {
        const comp = _getComponents(this, false);
        return _epochDay(comp.year, comp.month, comp.day) + 40587;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getLd', 'ld', function getLd() {
        const comp = _getComponents(this, false);
        return _epochDay(comp.year, comp.month, comp.day) + 141428;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getDayFraction', 'day_fraction', function getDayFraction() {
        const comp = _getComponents(this, false);
        return ((comp.hour * 3600 + comp.min * 60 + comp.sec) * 1000 + comp.ms) / 86400000;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getAjd', 'ajd', function getAjd() {
        const comp = _getComponents(this, false);
        const jd = _epochDay(comp.year, comp.month, comp.day) + 2440588;
        const frac = ((comp.hour * 3600 + comp.min * 60 + comp.sec) * 1000 + comp.ms) / 86400000;
        return jd - 0.5 + frac;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getAmjd', 'amjd', function getAmjd() {
        const comp = _getComponents(this, false);
        const mjd = _epochDay(comp.year, comp.month, comp.day) + 40587;
        const frac = ((comp.hour * 3600 + comp.min * 60 + comp.sec) * 1000 + comp.ms) / 86400000;
        return mjd + frac;
    });

    // Rounding
    function _roundWith(date, ndigits, fn) {
        _assertValidDate(date);
        const nd = _parseIntArg(ndigits, 0);
        if (nd < 0) {
            throw new Error('ArgumentError (negative ndigits given)');
        }
        const ms = date.getTime();
        if (nd >= 3) {
            return _copyMode(date, new Date(ms));
        }
        const factor = Math.pow(10, 3 - nd);
        let rounded = fn(ms / factor) * factor;
        if (rounded === 0) {
            rounded = 0;
        }
        return _copyMode(date, new Date(rounded));
    }

    RubyNice.definePatchMethod(Date.prototype, 'round', 'round', function round(ndigits = 0) {
        return _roundWith(this, ndigits, Math.round);
    });

    RubyNice.definePatchMethod(Date.prototype, 'floor', 'floor', function floor(ndigits = 0) {
        return _roundWith(this, ndigits, Math.floor);
    });

    RubyNice.definePatchMethod(Date.prototype, 'ceil', 'ceil', function ceil(ndigits = 0) {
        return _roundWith(this, ndigits, Math.ceil);
    });

    // Timezone mode
    RubyNice.definePatchMethod(Date.prototype, 'utc', ['utc', 'gmtime'], function utc() {
        _assertValidDate(this, 'utc');
        fixed_offsets.delete(this);
        utc_dates.add(this);
        return this;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getutc', ['getutc', 'getgm'], function getutc() {
        _assertValidDate(this, 'getutc');
        const copy = new Date(this.getTime());
        utc_dates.add(copy);
        return copy;
    });

    RubyNice.definePatchMethod(Date.prototype, 'localtime', 'localtime', function localtime(utc_offset) {
        _assertValidDate(this, 'localtime');
        utc_dates.delete(this);
        if (typeof utc_offset === 'undefined' || utc_offset === null) {
            fixed_offsets.delete(this);
        } else {
            fixed_offsets.set(this, _parseUtcOffset(utc_offset));
        }
        return this;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getlocal', 'getlocal', function getlocal(utc_offset) {
        _assertValidDate(this, 'getlocal');
        const copy = new Date(this.getTime());
        if (typeof utc_offset !== 'undefined' && utc_offset !== null) {
            fixed_offsets.set(copy, _parseUtcOffset(utc_offset));
        }
        return copy;
    });

    // Calendar navigation
    function _shiftDays(date, n) {
        const comp = _getComponents(date, false);
        const days = _parseIntArg(n, 1);
        return _buildDateWithComponents(date, comp.year, comp.month, comp.day + days, comp);
    }

    function _shiftMonths(date, n) {
        const comp = _getComponents(date, false);
        const months = _parseIntArg(n, 1);
        const total = comp.year * 12 + (comp.month - 1) + months;
        const target_year = Math.floor(total / 12);
        const target_month = ((total % 12) + 12) % 12 + 1;
        const max_day = _daysInMonth(target_year, target_month);
        const target_day = Math.min(comp.day, max_day);
        return _buildDateWithComponents(date, target_year, target_month, target_day, comp);
    }

    RubyNice.definePatchMethod(Date.prototype, 'nextDay', 'next_day', function nextDay(n = 1) {
        return _shiftDays(this, n);
    });

    RubyNice.definePatchMethod(Date.prototype, 'prevDay', 'prev_day', function prevDay(n = 1) {
        return _shiftDays(this, -_parseIntArg(n, 1));
    });

    RubyNice.definePatchMethod(Date.prototype, 'nextMonth', 'next_month', function nextMonth(n = 1) {
        return _shiftMonths(this, n);
    });

    RubyNice.definePatchMethod(Date.prototype, 'prevMonth', 'prev_month', function prevMonth(n = 1) {
        return _shiftMonths(this, -_parseIntArg(n, 1));
    });

    RubyNice.definePatchMethod(Date.prototype, 'nextYear', 'next_year', function nextYear(n = 1) {
        return _shiftMonths(this, _parseIntArg(n, 1) * 12);
    });

    RubyNice.definePatchMethod(Date.prototype, 'prevYear', 'prev_year', function prevYear(n = 1) {
        return _shiftMonths(this, -_parseIntArg(n, 1) * 12);
    });

    RubyNice.definePatchMethod(Date.prototype, 'succ', ['succ', 'next'], function succ() {
        return _shiftDays(this, 1);
    });

    // Iteration
    function _iterateDays(start_date, limit, step_days, loop_function) {
        const start_comp = _getComponents(start_date, false);
        _assertValidDate(limit, 'step');
        const limit_comp = _getComponents(limit, false);
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        const start_epoch_day = _epochDay(start_comp.year, start_comp.month, start_comp.day);
        const limit_epoch_day = _epochDay(limit_comp.year, limit_comp.month, limit_comp.day);

        let offset_days = 0;
        if (step_days > 0) {
            while (start_epoch_day + offset_days <= limit_epoch_day) {
                const cur = _buildDateWithComponents(
                    start_date,
                    start_comp.year,
                    start_comp.month,
                    start_comp.day + offset_days,
                    start_comp
                );
                if (loop_function(cur) === false) {
                    break;
                }
                offset_days += step_days;
            }
        } else {
            while (start_epoch_day + offset_days >= limit_epoch_day) {
                const cur = _buildDateWithComponents(
                    start_date,
                    start_comp.year,
                    start_comp.month,
                    start_comp.day + offset_days,
                    start_comp
                );
                if (loop_function(cur) === false) {
                    break;
                }
                offset_days += step_days;
            }
        }
        return start_date;
    }

    RubyNice.definePatchMethod(Date.prototype, 'upto', 'upto', function upto(limit, loop_function) {
        if (typeof limit === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 2))');
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2))');
        }
        return _iterateDays(this, limit, 1, loop_function);
    });

    RubyNice.definePatchMethod(Date.prototype, 'downto', 'downto', function downto(limit, loop_function) {
        if (typeof limit === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 2))');
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2))');
        }
        return _iterateDays(this, limit, -1, loop_function);
    });

    RubyNice.definePatchMethod(Date.prototype, 'step', 'step', function step(limit, step_or_fn = 1, loop_function) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 2..3))');
        }
        if (arguments.length === 1) {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2..3))');
        }
        let step_days;
        let fn;
        if (arguments.length === 2 && typeof step_or_fn === 'function') {
            step_days = 1;
            fn = step_or_fn;
        } else if (arguments.length === 2) {
            throw new Error('ArgumentError (wrong number of arguments (given 2, expected 3))');
        } else {
            step_days = _parseIntArg(step_or_fn, 1);
            fn = loop_function;
        }
        if (step_days === 0) {
            throw new Error("ArgumentError (step can't be 0)");
        }
        return _iterateDays(this, limit, step_days, fn);
    });
}());







(function () {
    const native_add = Set.prototype.add;
    const native_clear = Set.prototype.clear;
    const native_delete = Set.prototype.delete;

    function assertSetReceiver(receiver) {
        if (!(receiver instanceof Set)) {
            throw new Error('NoMethodError (undefined method called on non-Set)');
        }
    }

    function assertOtherSet(other) {
        if (!(other instanceof Set)) {
            throw new Error('ArgumentError (value must be a set)');
        }
    }

    function assertIterable(enum_obj) {
        if (
            enum_obj === null ||
            typeof enum_obj === 'undefined' ||
            typeof enum_obj === 'string' ||
            typeof enum_obj[Symbol.iterator] !== 'function'
        ) {
            throw new Error('ArgumentError (value must be enumerable)');
        }
    }

    function assertFunction(fn) {
        if (!Typifier.isFunction(fn)) {
            throw new Error('ArgumentError (expected a callback function)');
        }
    }

    function formatElement(elem, seen) {
        if (elem instanceof Set) {
            if (seen.has(elem)) {
                return 'Set[...]';
            }
            return formatSet(elem, seen);
        }
        if (typeof elem === 'string') {
            return JSON.stringify(elem);
        }
        if (elem === null) {
            return 'null';
        }
        if (typeof elem === 'undefined') {
            return 'undefined';
        }
        if (typeof elem === 'symbol') {
            return elem.toString();
        }
        if (Array.isArray(elem)) {
            return '[' + elem.map((item) => formatElement(item, seen)).join(', ') + ']';
        }
        if (Typifier.isObject(elem)) {
            try {
                return JSON.stringify(elem);
            } catch {
                return String(elem);
            }
        }
        return String(elem);
    }

    function formatSet(set_obj, seen) {
        seen.add(set_obj);
        const parts = [];
        for (const elem of set_obj) {
            parts.push(formatElement(elem, seen));
        }
        seen.delete(set_obj);
        return `Set[${parts.join(', ')}]`;
    }

    function flattenRecursive(source_set, target_set, ancestors) {
        if (ancestors.has(source_set)) {
            throw new Error('ArgumentError (tried to flatten recursive Set)');
        }
        ancestors.add(source_set);
        for (const elem of source_set) {
            if (elem instanceof Set) {
                flattenRecursive(elem, target_set, ancestors);
            } else {
                native_add.call(target_set, elem);
            }
        }
        ancestors.delete(source_set);
    }

    RubyNice.definePatchMethod(Set.prototype, 'isEmpty', 'empty?', function isEmpty() {
        assertSetReceiver(this);
        return this.size === 0;
    });

    RubyNice.definePatchMethod(Set.prototype, 'toA', 'to_a', function toA() {
        assertSetReceiver(this);
        return Array.from(this);
    });

    RubyNice.definePatchMethod(Set.prototype, 'toS', 'to_s', function toS() {
        assertSetReceiver(this);
        return formatSet(this, new Set());
    });

    RubyNice.definePatchMethod(Set.prototype, 'toSet', 'to_set', function toSet() {
        assertSetReceiver(this);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'join', 'join', function join(separator) {
        assertSetReceiver(this);
        const sep = (separator === null || typeof separator === 'undefined') ? '' : String(separator);
        const parts = [];
        for (const elem of this) {
            parts.push((elem === null || typeof elem === 'undefined') ? '' : String(elem));
        }
        return parts.join(sep);
    });

    RubyNice.definePatchMethod(Set.prototype, 'classify', 'classify', function classify(key_function) {
        assertSetReceiver(this);
        assertFunction(key_function);
        const result = {};
        for (const elem of this) {
            const key = String(key_function(elem));
            if (!Object.prototype.hasOwnProperty.call(result, key)) {
                result[key] = new Set();
            }
            native_add.call(result[key], elem);
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, 'divide', 'divide', function divide(divide_function) {
        assertSetReceiver(this);
        assertFunction(divide_function);
        if (divide_function.length <= 1) {
            const groups = new Map();
            for (const elem of this) {
                const key = divide_function(elem);
                let bucket = groups.get(key);
                if (!bucket) {
                    bucket = new Set();
                    groups.set(key, bucket);
                }
                native_add.call(bucket, elem);
            }
            return new Set(groups.values());
        }
        const items = Array.from(this);
        const visited = new Array(items.length).fill(false);
        const result = new Set();
        for (let i = 0; i < items.length; ++i) {
            if (visited[i]) {
                continue;
            }
            visited[i] = true;
            const component = new Set();
            native_add.call(component, items[i]);
            const queue = [items[i]];
            while (queue.length > 0) {
                const cur = queue.shift();
                for (let j = 0; j < items.length; ++j) {
                    if (!visited[j] && divide_function(cur, items[j]) && divide_function(items[j], cur)) {
                        visited[j] = true;
                        native_add.call(component, items[j]);
                        queue.push(items[j]);
                    }
                }
            }
            native_add.call(result, component);
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, 'flatten', 'flatten', function flatten() {
        assertSetReceiver(this);
        const result = new Set();
        flattenRecursive(this, result, new Set());
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, 'flattenBang', 'flatten!', function flattenBang() {
        assertSetReceiver(this);
        let has_nested = false;
        for (const elem of this) {
            if (elem instanceof Set) {
                has_nested = true;
                break;
            }
        }
        if (!has_nested) {
            return null;
        }
        const result = new Set();
        flattenRecursive(this, result, new Set());
        native_clear.call(this);
        for (const elem of result) {
            native_add.call(this, elem);
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'merge', 'merge', function merge(...enum_objects) {
        assertSetReceiver(this);
        for (let i = 0; i < enum_objects.length; ++i) {
            assertIterable(enum_objects[i]);
        }
        for (let i = 0; i < enum_objects.length; ++i) {
            for (const elem of enum_objects[i]) {
                native_add.call(this, elem);
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'subtract', 'subtract', function subtract(enum_obj) {
        assertSetReceiver(this);
        assertIterable(enum_obj);
        for (const elem of enum_obj) {
            native_delete.call(this, elem);
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'replace', 'replace', function replace(enum_obj) {
        assertSetReceiver(this);
        assertIterable(enum_obj);
        const items = Array.from(enum_obj);
        native_clear.call(this);
        for (let i = 0; i < items.length; ++i) {
            native_add.call(this, items[i]);
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'deleteIf', 'delete_if', function deleteIf(predicate_function) {
        assertSetReceiver(this);
        assertFunction(predicate_function);
        const items = Array.from(this);
        for (let i = 0; i < items.length; ++i) {
            if (predicate_function(items[i])) {
                native_delete.call(this, items[i]);
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'keepIf', 'keep_if', function keepIf(predicate_function) {
        assertSetReceiver(this);
        assertFunction(predicate_function);
        const items = Array.from(this);
        for (let i = 0; i < items.length; ++i) {
            if (!predicate_function(items[i])) {
                native_delete.call(this, items[i]);
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'filterBang', ['filter!', 'select!'], function filterBang(predicate_function) {
        assertSetReceiver(this);
        assertFunction(predicate_function);
        const items = Array.from(this);
        let changed = false;
        for (let i = 0; i < items.length; ++i) {
            if (!predicate_function(items[i])) {
                native_delete.call(this, items[i]);
                changed = true;
            }
        }
        return changed ? this : null;
    });

    RubyNice.definePatchMethod(Set.prototype, 'rejectBang', 'reject!', function rejectBang(predicate_function) {
        assertSetReceiver(this);
        assertFunction(predicate_function);
        const items = Array.from(this);
        let changed = false;
        for (let i = 0; i < items.length; ++i) {
            if (predicate_function(items[i])) {
                native_delete.call(this, items[i]);
                changed = true;
            }
        }
        return changed ? this : null;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isSubset', 'subset?', function isSubset(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        if (this.size > other.size) {
            return false;
        }
        for (const elem of this) {
            if (!other.has(elem)) {
                return false;
            }
        }
        return true;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isProperSubset', 'proper_subset?', function isProperSubset(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        if (this.size >= other.size) {
            return false;
        }
        for (const elem of this) {
            if (!other.has(elem)) {
                return false;
            }
        }
        return true;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isSuperset', 'superset?', function isSuperset(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        if (this.size < other.size) {
            return false;
        }
        for (const elem of other) {
            if (!this.has(elem)) {
                return false;
            }
        }
        return true;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isProperSuperset', 'proper_superset?', function isProperSuperset(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        if (this.size <= other.size) {
            return false;
        }
        for (const elem of other) {
            if (!this.has(elem)) {
                return false;
            }
        }
        return true;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isDisjoint', 'disjoint?', function isDisjoint(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        const [smaller, larger] = this.size <= other.size ? [this, other] : [other, this];
        for (const elem of smaller) {
            if (larger.has(elem)) {
                return false;
            }
        }
        return true;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isIntersect', 'intersect?', function isIntersect(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        const [smaller, larger] = this.size <= other.size ? [this, other] : [other, this];
        for (const elem of smaller) {
            if (larger.has(elem)) {
                return true;
            }
        }
        return false;
    });

    RubyNice.definePatchMethod(Set.prototype, 'addOrNull', 'add?', function addOrNull(obj) {
        assertSetReceiver(this);
        if (this.has(obj)) {
            return null;
        }
        native_add.call(this, obj);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'deleteOrNull', 'delete?', function deleteOrNull(obj) {
        assertSetReceiver(this);
        if (!this.has(obj)) {
            return null;
        }
        native_delete.call(this, obj);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'mapSet', 'map', function mapSet(map_function) {
        assertSetReceiver(this);
        assertFunction(map_function);
        const result = [];
        for (const elem of this) {
            result.push(map_function(elem));
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, 'mapBang', ['map!', 'collect!'], function mapBang(map_function) {
        assertSetReceiver(this);
        assertFunction(map_function);
        const mapped = [];
        for (const elem of this) {
            mapped.push(map_function(elem));
        }
        native_clear.call(this);
        for (let i = 0; i < mapped.length; ++i) {
            native_add.call(this, mapped[i]);
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'rejectSet', 'reject', function rejectSet(predicate_function) {
        assertSetReceiver(this);
        assertFunction(predicate_function);
        const result = new Set();
        for (const elem of this) {
            if (!predicate_function(elem)) {
                native_add.call(result, elem);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, 'reset', 'reset', function reset() {
        assertSetReceiver(this);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'compareByIdentity', 'compare_by_identity', function compareByIdentity() {
        assertSetReceiver(this);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isCompareByIdentity', 'compare_by_identity?', function isCompareByIdentity() {
        assertSetReceiver(this);
        return true;
    });

    // Native-colliding rb_* mirrors only (js_name = null)

    RubyNice.definePatchMethod(Set.prototype, null, 'union', function rb_union(enum_obj) {
        assertSetReceiver(this);
        assertIterable(enum_obj);
        const result = new Set(this);
        for (const elem of enum_obj) {
            native_add.call(result, elem);
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, null, 'intersection', function rb_intersection(enum_obj) {
        assertSetReceiver(this);
        assertIterable(enum_obj);
        const other_set = enum_obj instanceof Set ? enum_obj : new Set(enum_obj);
        const result = new Set();
        for (const elem of this) {
            if (other_set.has(elem)) {
                native_add.call(result, elem);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, null, 'difference', function rb_difference(enum_obj) {
        assertSetReceiver(this);
        assertIterable(enum_obj);
        const other_set = enum_obj instanceof Set ? enum_obj : new Set(enum_obj);
        const result = new Set(this);
        for (const elem of other_set) {
            native_delete.call(result, elem);
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, null, ['include?', 'member?'], function rb_include(obj) {
        assertSetReceiver(this);
        return this.has(obj);
    });

    RubyNice.definePatchMethod(Set.prototype, null, 'each', function rb_each(loop_function) {
        assertSetReceiver(this);
        assertFunction(loop_function);
        for (const elem of this) {
            if (loop_function(elem) === false) {
                break;
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, null, ['add', 'append'], function rb_add(obj) {
        assertSetReceiver(this);
        native_add.call(this, obj);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, null, 'delete', function rb_delete(obj) {
        assertSetReceiver(this);
        native_delete.call(this, obj);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, null, 'clear', function rb_clear() {
        assertSetReceiver(this);
        native_clear.call(this);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, null, ['size', 'length'], function rb_size() {
        assertSetReceiver(this);
        return this.size;
    });
}());







/**
 * Regexp class port of Ruby.
 *
 * Provides Ruby 4.0 `Regexp` constants and static helper methods in both Node.js
 * and browser environments, and hybrid-patches `globalThis.RegExp` and `RegExp.prototype`.
 *
 */
class RubyNiceRegexp {

    /**
     * Escapes any characters that would have special meaning in a regular expression
     * using Ruby 4.0 rules (`\`, `[`, `]`, `{`, `}`, `(`, `)`, `|`, `-`, `*`, `+`, `?`, `.`, `^`, `$`, `#`, and whitespace).
     *
     * **Ruby alias:** `RegExp.rb_escape()` (and `RegExp.escape()` where not already natively defined).
     *
     * @example
     *      RubyNice.Regexp.escape('a.b+c?') // => 'a\\.b\\+c\\?'
     *      RubyNice.Regexp.escape("a b\tc\n") // => 'a\\ b\\tc\\n'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-escape
     */
    static escape(str) {
        if (typeof str !== 'string') {
            const type_name = str === null ? 'nil' : Typifier.getType(str);
            throw new Error(`TypeError (no implicit conversion of ${type_name} into String)`);
        }
        return str.replace(/[\\[\]{}()|\-*+?.^$#\s]/g, (ch) => {
            if (ch === '\t') {
                return '\\t';
            }
            if (ch === '\n') {
                return '\\n';
            }
            if (ch === '\r') {
                return '\\r';
            }
            if (ch === '\f') {
                return '\\f';
            }
            if (ch === '\v') {
                return '\\v';
            }
            return '\\' + ch;
        });
    }

    /**
     * Alias for `RubyNice.Regexp.escape(str)`.
     *
     * **Ruby alias:** `RegExp.rb_quote()` (also patched onto `RegExp.quote()`).
     *
     * @example
     *      RubyNice.Regexp.quote('foo.bar') // => 'foo\\.bar'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-quote
     */
    static quote(str) {
        return RubyNiceRegexp.escape(str);
    }

    /**
     * Returns a `RegExp` object that is the union of the given `patterns` (strings are escaped,
     * `RegExp` instances are wrapped in `(?:source)` and their flags merged).
     * With no arguments or an empty array, returns `/(?!)/`.
     *
     * **Difference to Ruby:** JavaScript (ES2022/Node 22) does not support scoped inline modifiers like `(?i:...)` across subpatterns, so each `RegExp` subpattern is wrapped in `(?:source)` and flags are unioned across the resulting `RegExp` (stripping stateful `g`/`y` flags).
     *
     * **Ruby alias:** `RegExp.rb_union()` (also patched onto `RegExp.union()`).
     *
     * @example
     *      RubyNice.Regexp.union() // => /(?!)/
     *      RubyNice.Regexp.union('a.b', /c/i) // => /a\.b|(?:c)/i
     *      RubyNice.Regexp.union(['x', 'y']) // => /x|y/
     *
     * @param {...(string|RegExp|Array<string|RegExp>)} patterns
     * @returns {RegExp}
     * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-union
     */
    static union(...patterns) {
        const self = RubyNiceRegexp;
        let items = patterns;
        if (items.length === 1 && Array.isArray(items[0])) {
            items = items[0];
        }
        if (items.length === 0) {
            return /(?!)/;
        }
        const sources = [];
        const flags_set = new Set();
        for (let i = 0; i < items.length; ++i) {
            const p = items[i];
            if (typeof p === 'string') {
                sources.push(self.escape(p));
            } else if (p instanceof globalThis.RegExp) {
                sources.push(`(?:${p.source})`);
                for (const flag of p.flags) {
                    if (flag !== 'g' && flag !== 'y') {
                        flags_set.add(flag);
                    }
                }
            } else {
                const type_name = p === null ? 'nil' : Typifier.getType(p);
                throw new Error(`TypeError (no implicit conversion of ${type_name} into String)`);
            }
        }
        if (flags_set.has('v') && flags_set.has('u')) {
            flags_set.delete('u');
        }
        return new globalThis.RegExp(sources.join('|'), Array.from(flags_set).sort().join(''));
    }

    /**
     * Compiles a `RegExp` from a pattern string or existing `RegExp` and optional flags/bitmask.
     *
     * **Ruby alias:** `RegExp.rb_compile()` (also patched onto `RegExp.compile()`).
     *
     * @example
     *      RubyNice.Regexp.compile('abc', RubyNice.Regexp.IGNORECASE) // => /abc/i
     *      RubyNice.Regexp.compile('a.b', RubyNice.Regexp.IGNORECASE | RubyNice.Regexp.MULTILINE) // => /a.b/is
     *
     * @param {string|RegExp} pattern
     * @param {number|string|boolean|null} [options]
     * @returns {RegExp}
     * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-compile
     */
    static compile(pattern, options) {
        const self = RubyNiceRegexp;
        if (pattern instanceof globalThis.RegExp) {
            return new globalThis.RegExp(pattern.source, pattern.flags);
        }
        if (typeof pattern !== 'string') {
            const type_name = pattern === null ? 'nil' : Typifier.getType(pattern);
            throw new Error(`TypeError (no implicit conversion of ${type_name} into String)`);
        }
        let source = pattern;
        let flags = '';
        if (options === true) {
            flags = 'i';
        } else if (typeof options === 'number') {
            if ((options & self.IGNORECASE) !== 0) {
                flags += 'i';
            }
            if ((options & self.MULTILINE) !== 0) {
                flags += 's';
            }
            if ((options & self.EXTENDED) !== 0) {
                source = self._stripExtended(source);
            }
        } else if (typeof options === 'string') {
            if (options.includes('x')) {
                source = self._stripExtended(source);
                flags = options.replace(/x/g, '');
            } else {
                flags = options;
            }
        } else if (options !== null && typeof options !== 'undefined' && options !== false) {
            flags = 'i';
        }
        return new globalThis.RegExp(source, flags);
    }

    /**
     * Converts `obj` to a `RegExp` if it is already a `RegExp`, or returns `null`.
     *
     * **Ruby alias:** `RegExp.rb_try_convert()` (also patched onto `RegExp.tryConvert()`).
     *
     * @example
     *      RubyNice.Regexp.tryConvert(/abc/) // => /abc/
     *      RubyNice.Regexp.tryConvert('abc') // => null
     *
     * @param {any} obj
     * @returns {RegExp|null}
     * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-try_convert
     */
    static tryConvert(obj) {
        return obj instanceof globalThis.RegExp ? obj : null;
    }

    /**
     * Checks whether matching `re` can execute without backreferences (linear-time heuristic).
     *
     * **Difference to Ruby:** JavaScript V8 uses a backtracking engine rather than Ruby's memoized Onigmo check; this method detects backreferences (`\1`–`\9`, `\k<...>`) outside character classes.
     *
     * **Ruby alias:** `RegExp.rb_linear_time__q()` (also patched onto `RegExp.isLinearTime()`).
     *
     * @example
     *      RubyNice.Regexp.isLinearTime(/abc/) // => true
     *      RubyNice.Regexp.isLinearTime(/(a)\1/) // => false
     *
     * @param {RegExp|string} re
     * @param {number|string|boolean} [options]
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-linear_time-3F
     */
    static isLinearTime(re, options) {
        const self = RubyNiceRegexp;
        let target = re;
        if (typeof re === 'string') {
            target = self.compile(re, options);
        } else if (!(re instanceof globalThis.RegExp)) {
            const type_name = re === null ? 'nil' : Typifier.getType(re);
            throw new Error(`TypeError (no implicit conversion of ${type_name} into Regexp)`);
        }
        return !self._hasBackreference(target.source);
    }

    /**
     * Returns the match result (or the `n`-th capture / named capture) of the most recent successful match.
     *
     * **Difference to Ruby:** Uses the last result from `RegExp#match()` when available, or falls back to JS legacy `RegExp.lastMatch` / `$1`–`$9`. Native JS `RegExp.lastMatch` is left untouched.
     *
     * **Ruby alias:** `RegExp.rb_last_match()`.
     *
     * @example
     *      /(h\w+) (\w+)/.match('hello world');
     *      RubyNice.Regexp.lastMatch(1) // => 'hello'
     *      RubyNice.Regexp.lastMatch(99) // => null
     *
     * @param {number|string} [n]
     * @returns {RegExpExecArray|string|null}
     * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-c-last_match
     */
    static lastMatch(n) {
        const self = RubyNiceRegexp;
        const m = self._resolveLastMatch();
        if (m === null) {
            return null;
        }
        if (typeof n === 'undefined' || n === null) {
            return m;
        }
        if (typeof n === 'number') {
            const idx = n < 0 ? m.length + n : Math.trunc(n);
            return (idx >= 0 && idx < m.length && typeof m[idx] !== 'undefined') ? m[idx] : null;
        }
        if (typeof n === 'string') {
            return (m.groups && Object.prototype.hasOwnProperty.call(m.groups, n) && typeof m.groups[n] !== 'undefined')
                ? m.groups[n]
                : null;
        }
        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(n)} into Integer)`);
    }

    /**
     * Strip unescaped whitespace and `#...` comments outside `[...]` for EXTENDED mode.
     *
     * @param {string} pattern
     * @returns {string}
     * @private
     */
    static _stripExtended(pattern) {
        let out = '';
        let in_class = false;
        for (let i = 0; i < pattern.length; ++i) {
            const ch = pattern[i];
            if (ch === '\\' && i + 1 < pattern.length) {
                out += ch + pattern[i + 1];
                i += 1;
                continue;
            }
            if (ch === '[') {
                in_class = true;
                out += ch;
                continue;
            }
            if (ch === ']' && in_class) {
                in_class = false;
                out += ch;
                continue;
            }
            if (!in_class) {
                if (ch === '#') {
                    while (i < pattern.length && pattern[i] !== '\n') {
                        i += 1;
                    }
                    continue;
                }
                if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === '\f' || ch === '\v') {
                    continue;
                }
            }
            out += ch;
        }
        return out;
    }

    /**
     * Detect backreferences outside character classes.
     *
     * @param {string} source
     * @returns {boolean}
     * @private
     */
    static _hasBackreference(source) {
        let in_class = false;
        for (let i = 0; i < source.length; ++i) {
            const ch = source[i];
            if (ch === '[') {
                in_class = true;
                continue;
            }
            if (ch === ']' && in_class) {
                in_class = false;
                continue;
            }
            if (ch === '\\' && i + 1 < source.length) {
                const next = source[i + 1];
                if (!in_class && ((next >= '1' && next <= '9') || next === 'k')) {
                    return true;
                }
                i += 1;
            }
        }
        return false;
    }

    /**
     * Resolve the active match data from tracked `match()` or native legacy `RegExp` properties.
     *
     * @returns {RegExpExecArray|Array<string>|null}
     * @private
     */
    static _resolveLastMatch() {
        const self = RubyNiceRegexp;
        const native_last = globalThis.RegExp.lastMatch;
        if (self._has_tracked_match) {
            if (native_last === self._tracked_native_str || native_last === self._ignored_native_str) {
                return self._last_match;
            }
        }
        if (typeof native_last === 'string' && native_last.length > 0) {
            const arr = [native_last];
            for (let i = 1; i <= 9; ++i) {
                const cap = globalThis.RegExp['$' + i];
                if (typeof cap === 'string' && cap.length > 0) {
                    arr.push(cap);
                } else {
                    break;
                }
            }
            return arr;
        }
        return null;
    }
}

/**
 * Case-insensitive matching flag (`1`).
 *
 * @type {number}
 * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#IGNORECASE
 */
RubyNiceRegexp.IGNORECASE = 1;

/**
 * Ignore whitespace and comments in pattern flag (`2`).
 *
 * @type {number}
 * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#EXTENDED
 */
RubyNiceRegexp.EXTENDED = 2;

/**
 * Multiline (dot matches newline) flag (`4`).
 *
 * @type {number}
 * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#MULTILINE
 */
RubyNiceRegexp.MULTILINE = 4;

/**
 * Fixed encoding flag (`16`).
 *
 * @type {number}
 * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#FIXEDENCODING
 */
RubyNiceRegexp.FIXEDENCODING = 16;

/**
 * No encoding flag (`32`).
 *
 * @type {number}
 * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#NOENCODING
 */
RubyNiceRegexp.NOENCODING = 32;

RubyNiceRegexp._last_match = null;
RubyNiceRegexp._has_tracked_match = false;
RubyNiceRegexp._tracked_native_str = null;
RubyNiceRegexp._ignored_native_str = null;

RubyNice.Regexp = RubyNiceRegexp;

(function () {
    function assertRegExpReceiver(receiver) {
        if (!(receiver instanceof globalThis.RegExp)) {
            throw new Error('NoMethodError (undefined method called on non-RegExp)');
        }
    }

    function parseNamedCaptures(source) {
        const captures = {};
        const names = [];
        let group_index = 0;
        let in_class = false;

        for (let i = 0; i < source.length; ++i) {
            const ch = source[i];
            if (ch === '\\') {
                i += 1;
                continue;
            }
            if (ch === '[') {
                in_class = true;
                continue;
            }
            if (ch === ']' && in_class) {
                in_class = false;
                continue;
            }
            if (!in_class && ch === '(') {
                if (source[i + 1] !== '?') {
                    group_index += 1;
                } else if (source[i + 2] === '<' && source[i + 3] !== '=' && source[i + 3] !== '!') {
                    const end = source.indexOf('>', i + 3);
                    if (end !== -1) {
                        const name = source.slice(i + 3, end);
                        group_index += 1;
                        if (!Object.prototype.hasOwnProperty.call(captures, name)) {
                            captures[name] = [];
                            names.push(name);
                        }
                        captures[name].push(group_index);
                        i = end;
                    }
                }
            }
        }
        return { captures, names };
    }

    function execNonMutating(re, str, pos) {
        if (str === null || typeof str === 'undefined') {
            return null;
        }
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
        let start = 0;
        if (typeof pos !== 'undefined' && pos !== null) {
            if (typeof pos !== 'number') {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(pos)} into Integer)`);
            }
            start = Math.trunc(pos);
            if (start < 0) {
                start = str.length + start;
            }
        }
        if (start < 0 || start > str.length) {
            return null;
        }

        const base_flags = re.flags.replace(/[gy]/g, '');
        if (re.sticky) {
            const clone = new globalThis.RegExp(re.source, base_flags + 'y');
            clone.lastIndex = start;
            return clone.exec(str);
        }
        if (start === 0) {
            const clone = new globalThis.RegExp(re.source, base_flags);
            return clone.exec(str);
        }
        const clone = new globalThis.RegExp(re.source, base_flags + 'g');
        clone.lastIndex = start;
        return clone.exec(str);
    }

    // Hybrid-patch globalThis.RegExp (static)
    RubyNice.definePatchMethod(globalThis.RegExp, 'escape', 'escape', RubyNiceRegexp.escape);
    RubyNice.definePatchMethod(globalThis.RegExp, 'quote', 'quote', RubyNiceRegexp.quote);
    RubyNice.definePatchMethod(globalThis.RegExp, 'union', 'union', RubyNiceRegexp.union);
    RubyNice.definePatchMethod(globalThis.RegExp, 'compile', 'compile', RubyNiceRegexp.compile);
    RubyNice.definePatchMethod(globalThis.RegExp, 'tryConvert', 'try_convert', RubyNiceRegexp.tryConvert);
    RubyNice.definePatchMethod(globalThis.RegExp, 'isLinearTime', 'linear_time?', RubyNiceRegexp.isLinearTime);
    RubyNice.definePatchMethod(globalThis.RegExp, 'lastMatch', 'last_match', RubyNiceRegexp.lastMatch);

    // Patch RegExp.prototype (instance)
    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'isMatch', 'match?', function isMatch(str, pos) {
        assertRegExpReceiver(this);
        const res = execNonMutating(this, str, pos);
        RubyNiceRegexp._ignored_native_str = globalThis.RegExp.lastMatch;
        return res !== null;
    });

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'match', 'match', function match(str, pos, fn) {
        assertRegExpReceiver(this);
        let position = pos;
        let callback = fn;
        if (typeof pos === 'function' && typeof fn === 'undefined') {
            callback = pos;
            position = 0;
        }
        const res = execNonMutating(this, str, position);
        RubyNiceRegexp._last_match = res;
        RubyNiceRegexp._has_tracked_match = true;
        RubyNiceRegexp._tracked_native_str = globalThis.RegExp.lastMatch;
        if (res !== null && typeof callback === 'function') {
            return callback(res);
        }
        return res;
    });

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'getNamedCaptures', 'named_captures', function getNamedCaptures() {
        assertRegExpReceiver(this);
        return parseNamedCaptures(this.source).captures;
    });

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'getNames', 'names', function getNames() {
        assertRegExpReceiver(this);
        return parseNamedCaptures(this.source).names;
    });

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'isCasefold', 'casefold?', function isCasefold() {
        assertRegExpReceiver(this);
        return this.ignoreCase;
    });

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'getSource', 'source', function getSource() {
        assertRegExpReceiver(this);
        return this.source;
    });

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'getOptions', 'options', function getOptions() {
        assertRegExpReceiver(this);
        return (this.ignoreCase ? RubyNiceRegexp.IGNORECASE : 0) | (this.dotAll ? RubyNiceRegexp.MULTILINE : 0);
    });

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'toS', 'to_s', function toS() {
        assertRegExpReceiver(this);
        const on = (this.dotAll ? 'm' : '') + (this.ignoreCase ? 'i' : '');
        const off = (!this.dotAll ? 'm' : '') + (!this.ignoreCase ? 'i' : '') + 'x';
        return `(?${on}-${off}:${this.source})`;
    });

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'isFixedEncoding', 'fixed_encoding?', function isFixedEncoding() {
        assertRegExpReceiver(this);
        return this.unicode || this.unicodeSets;
    });

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'getEncoding', 'encoding', function getEncoding() {
        assertRegExpReceiver(this);
        return 'UTF-16';
    });
}());





/**
 * SecureRandom module port of Ruby.
 *
 * Provides cryptographically secure random bytes, formatted strings, UUIDs
 * (v4 and v7), and random numbers using Web Crypto (`globalThis.crypto`) in
 * both Node.js and browser environments.
 *
 */
class SecureRandom {

    /**
     * Generates a random alphanumeric string of length `n`.
     *
     * By default, characters are drawn uniformly from `A-Z`, `a-z`, and `0-9`
     * using unbiased rejection sampling. Pass `{ chars }` to use a custom
     * character array.
     *
     * @example
     *      RubyNice.SecureRandom.alphanumeric()
     *      // => "2BuBuLf3WfSKyQbR" (16 characters)
     *
     *      RubyNice.SecureRandom.alphanumeric(6, { chars: ['a', 'b', 'c'] })
     *      // => "bcabca"
     *
     * @param {number|null} [n=16] - Length of the generated string
     * @param {Object} [options={}] - Options object
     * @param {Array<string>} [options.chars] - Custom character list to draw from
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-alphanumeric
     */
    static alphanumeric(n = 16, options = {}) {
        const self = SecureRandom;
        const length = self._coerceLength(n, true);
        let chars = self._ALPHANUMERIC;
        if (options !== undefined && options !== null) {
            if (!Typifier.isObject(options)) {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(options)} into Hash)`);
            }
            if (Object.prototype.hasOwnProperty.call(options, 'chars')) {
                if (!Array.isArray(options.chars)) {
                    throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(options.chars)} into Array)`);
                }
                chars = options.chars;
            }
        }
        if (chars.length === 0) {
            throw new Error('ArgumentError (chars must not be empty)');
        }
        if (length === 0) {
            return '';
        }
        const size = chars.length;
        if (size === 1) {
            return String(chars[0]).repeat(length);
        }
        let result = '';
        for (let i = 0; i < length; ++i) {
            result += String(chars[self._randomIntBelow(size)]);
        }
        return result;
    }

    /**
     * Generates a random strict Base64 string from `n` random bytes.
     *
     * The result has no embedded or trailing newline characters.
     *
     * @example
     *      RubyNice.SecureRandom.base64()
     *      // => "6BbW0pxO0YENxn38HMUbcQ=="
     *
     *      RubyNice.SecureRandom.base64(4)
     *      // => "bsQ3fQ=="
     *
     * @param {number|null} [n=16] - Number of random bytes to encode
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-base64
     */
    static base64(n = 16) {
        const self = SecureRandom;
        const buf = self.randomBytes(n);
        return self._bytesToBase64(buf);
    }

    /**
     * Generates `n` cryptographically random bytes.
     *
     * **Difference to Ruby:** Defaults `n` to `16` when omitted (like `randomBytes`),
     * and returns a `Uint8Array` instead of a Ruby binary `String`.
     *
     * @example
     *      RubyNice.SecureRandom.bytes(8)
     *      // => Uint8Array(8) [...]
     *
     * @param {number} [n=16] - Number of random bytes to generate
     * @returns {Uint8Array}
     * @see https://docs.ruby-lang.org/en/4.0/SecureRandom.html#method-c-bytes
     */
    static bytes(n = 16) {
        const self = SecureRandom;
        const length = self._coerceLength(n, false);
        const buf = new Uint8Array(length);
        self._fillRandomBytes(buf);
        return buf;
    }

    /**
     * Generates a random lowercase hexadecimal string from `n` random bytes.
     *
     * The length of the returned string is `2 * n`.
     *
     * @example
     *      RubyNice.SecureRandom.hex()
     *      // => "05b45376a30c67238eb93b16499e50cf"
     *
     *      RubyNice.SecureRandom.hex(4)
     *      // => "a1b2c3d4"
     *
     * @param {number|null} [n=16] - Number of random bytes to encode
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-hex
     */
    static hex(n = 16) {
        const self = SecureRandom;
        const buf = self.randomBytes(n);
        const hex_chars = self._HEX;
        let out = '';
        for (let i = 0; i < buf.length; ++i) {
            const b = buf[i];
            out += hex_chars[(b >>> 4) & 0x0f] + hex_chars[b & 0x0f];
        }
        return out;
    }

    /**
     * Alias for `SecureRandom.randomNumber(limit)`.
     *
     * @example
     *      RubyNice.SecureRandom.rand()
     *      // => 0.42...
     *
     *      RubyNice.SecureRandom.rand(10)
     *      // => 7
     *
     * @param {number|Object|null} [limit=0] - Upper bound or Range-like object
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-rand
     */
    static rand(limit = 0) {
        const self = SecureRandom;
        return self.randomNumber(limit);
    }

    /**
     * Generates `n` cryptographically random bytes.
     *
     * **Difference to Ruby:** Returns a `Uint8Array` instead of a Ruby binary `String`.
     *
     * @example
     *      RubyNice.SecureRandom.randomBytes()
     *      // => Uint8Array(16) [...]
     *
     *      RubyNice.SecureRandom.randomBytes(32)
     *      // => Uint8Array(32) [...]
     *
     * @param {number|null} [n=16] - Number of random bytes to generate
     * @returns {Uint8Array}
     * @see https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-random_bytes
     */
    static randomBytes(n = 16) {
        const self = SecureRandom;
        const length = self._coerceLength(n, true);
        const buf = new Uint8Array(length);
        self._fillRandomBytes(buf);
        return buf;
    }

    /**
     * Generates a random number.
     *
     * - When `limit` is omitted, `0`, `0.0`, `null`, or negative, returns a random
     *   float in `[0, 1)`.
     * - When `limit` is a positive integer `n`, returns a random integer in `[0, n)`.
     * - When `limit` is a positive float `f`, returns a random float in `[0, f)`.
     * - When `limit` is a Range-like object (`{ getBegin, getEnd, isExcludeEnd }` or
     *   `{ begin, end, excludeEnd }`), returns a random integer or float within the range.
     *
     * @example
     *      RubyNice.SecureRandom.randomNumber()
     *      // => 0.731...
     *
     *      RubyNice.SecureRandom.randomNumber(10)
     *      // => 4
     *
     *      RubyNice.SecureRandom.randomNumber({ begin: 1, end: 6, excludeEnd: false })
     *      // => 5
     *
     * @param {number|Object|null} [limit=0] - Upper bound or Range-like object
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-random_number
     */
    static randomNumber(limit = 0) {
        const self = SecureRandom;
        if (limit === undefined || limit === null) {
            return self._randomFloat01();
        }
        if (typeof limit === 'number') {
            if (Number.isNaN(limit) || !Number.isFinite(limit)) {
                throw new Error('RangeError (Numerical argument out of domain)');
            }
            if (limit <= 0) {
                return self._randomFloat01();
            }
            if (Number.isInteger(limit)) {
                return self._randomIntBelow(limit);
            }
            return self._randomFloat01() * limit;
        }
        if (typeof limit === 'object' && !Array.isArray(limit)) {
            const has_ruby_range_methods = typeof limit.getBegin === 'function' && typeof limit.getEnd === 'function';
            const has_plain_range_props = Object.prototype.hasOwnProperty.call(limit, 'begin') && Object.prototype.hasOwnProperty.call(limit, 'end');
            if (!has_ruby_range_methods && !has_plain_range_props) {
                throw new Error('ArgumentError (invalid argument)');
            }
            const begin = has_ruby_range_methods ? limit.getBegin() : limit.begin;
            const end = has_ruby_range_methods ? limit.getEnd() : limit.end;
            let exclude_end = false;
            if (has_ruby_range_methods && typeof limit.isExcludeEnd === 'function') {
                exclude_end = Boolean(limit.isExcludeEnd());
            } else if (Object.prototype.hasOwnProperty.call(limit, 'excludeEnd')) {
                exclude_end = Boolean(limit.excludeEnd);
            } else if (Object.prototype.hasOwnProperty.call(limit, 'exclude_end')) {
                exclude_end = Boolean(limit.exclude_end);
            }
            if (typeof begin !== 'number' || typeof end !== 'number' || Number.isNaN(begin) || Number.isNaN(end) || !Number.isFinite(begin) || !Number.isFinite(end)) {
                throw new Error('RangeError (Numerical argument out of domain)');
            }
            if (begin > end || (begin === end && exclude_end)) {
                return self._randomFloat01();
            }
            if (Number.isInteger(begin) && Number.isInteger(end)) {
                const span = exclude_end ? (end - begin) : (end - begin + 1);
                return begin + self._randomIntBelow(span);
            }
            return begin + self._randomFloat01() * (end - begin);
        }
        throw new Error(`ArgumentError (invalid argument - ${String(limit)})`);
    }

    /**
     * Generates a random URL-safe Base64 string from `n` random bytes.
     *
     * Uses `-` and `_` instead of `+` and `/`. By default padding `=` is omitted.
     *
     * @example
     *      RubyNice.SecureRandom.urlsafeBase64()
     *      // => "b4GOKm4pOYU_-BOXcrUGDg"
     *
     *      RubyNice.SecureRandom.urlsafeBase64(16, true)
     *      // => "i0XQ-7gglIsHGV2_BNPrdQ=="
     *
     *      RubyNice.SecureRandom.urlsafeBase64(16, { padding: true })
     *      // => "i0XQ-7gglIsHGV2_BNPrdQ=="
     *
     * @param {number|null} [n=16] - Number of random bytes to encode
     * @param {boolean|Object} [padding_or_opts=false] - Whether to include `=` padding (boolean or `{ padding }`)
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-urlsafe_base64
     */
    static urlsafeBase64(n = 16, padding_or_opts = false) {
        const self = SecureRandom;
        let padding = false;
        if (typeof padding_or_opts === 'boolean') {
            padding = padding_or_opts;
        } else if (padding_or_opts === null || padding_or_opts === undefined) {
            padding = false;
        } else if (Typifier.isObject(padding_or_opts)) {
            padding = Boolean(padding_or_opts.padding);
        } else {
            padding = Boolean(padding_or_opts);
        }
        let encoded = self.base64(n).replace(/\+/g, '-').replace(/\//g, '_');
        if (!padding) {
            encoded = encoded.replace(/=+$/, '');
        }
        return encoded;
    }

    /**
     * Generates a random version 4 UUID (RFC 9562).
     *
     * @example
     *      RubyNice.SecureRandom.uuid()
     *      // => "2d931510-d99f-494a-8c67-87feb05e1594"
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-uuid
     */
    static uuid() {
        const self = SecureRandom;
        const c = self._getCrypto();
        if (typeof c.randomUUID === 'function') {
            return c.randomUUID();
        }
        const buf = self.randomBytes(16);
        buf[6] = (buf[6] & 0x0f) | 0x40;
        buf[8] = (buf[8] & 0x3f) | 0x80;
        const h = self._HEX;
        let s = '';
        for (let i = 0; i < 16; ++i) {
            if (i === 4 || i === 6 || i === 8 || i === 10) {
                s += '-';
            }
            s += h[(buf[i] >>> 4) & 0x0f] + h[buf[i] & 0x0f];
        }
        return s;
    }

    /**
     * Alias for `SecureRandom.uuid()`. Generates a random version 4 UUID.
     *
     * @example
     *      RubyNice.SecureRandom.uuidV4()
     *      // => "2d931510-d99f-494a-8c67-87feb05e1594"
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-uuid_v4
     */
    static uuidV4() {
        const self = SecureRandom;
        return self.uuid();
    }

    /**
     * Generates a time-ordered version 7 UUID (RFC 9562).
     *
     * Starts with a 48-bit Unix millisecond timestamp, optionally followed by up to
     * 12 sub-millisecond timestamp bits via `{ extra_timestamp_bits }`.
     *
     * @example
     *      RubyNice.SecureRandom.uuidV7()
     *      // => "0188d4c3-1311-7f96-85c7-242a7aa58f1e"
     *
     *      RubyNice.SecureRandom.uuidV7({ extra_timestamp_bits: 12 })
     *      // => "0188d4c7-13da-74f9-8b53-22a786ffdd5a"
     *
     * @param {Object} [options={}] - Options object
     * @param {number} [options.extra_timestamp_bits=0] - Additional sub-millisecond bits (`0..12`)
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Random/Formatter.html#method-i-uuid_v7
     */
    static uuidV7(options = {}) {
        const self = SecureRandom;
        let extra_bits_count = 0;
        if (options !== undefined && options !== null) {
            if (!Typifier.isObject(options)) {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(options)} into Hash)`);
            }
            if (Object.prototype.hasOwnProperty.call(options, 'extra_timestamp_bits')) {
                const raw = options.extra_timestamp_bits;
                if (raw === null) {
                    throw new Error("TypeError (can't convert nil into Integer)");
                }
                if (typeof raw !== 'number' || Number.isNaN(raw) || !Number.isFinite(raw)) {
                    throw new Error(`ArgumentError (invalid value for Integer(): ${String(raw)})`);
                }
                extra_bits_count = Math.trunc(raw);
            }
        }
        if (extra_bits_count < 0 || extra_bits_count > 12) {
            throw new Error('ArgumentError (extra_timestamp_bits must be in 0..12)');
        }

        const { ms, ns } = self._nowMsAndNs();
        const bytes = new Uint8Array(16);
        self._fillRandomBytes(bytes.subarray(6));

        // 48-bit big-endian Unix timestamp in milliseconds
        const hi_32 = Math.floor(ms / 65536);
        const lo_16 = ms - hi_32 * 65536;
        bytes[0] = (hi_32 >>> 24) & 0xff;
        bytes[1] = (hi_32 >>> 16) & 0xff;
        bytes[2] = (hi_32 >>> 8) & 0xff;
        bytes[3] = hi_32 & 0xff;
        bytes[4] = (lo_16 >>> 8) & 0xff;
        bytes[5] = lo_16 & 0xff;

        // Version 7 + optional sub-ms timestamp bits in bytes[6..7]
        if (extra_bits_count === 0) {
            bytes[6] = (bytes[6] & 0x0f) | 0x70;
        } else if (extra_bits_count === 12) {
            const sub = Math.floor((ns * 4096) / 1000000) & 0x0fff;
            bytes[6] = 0x70 | ((sub >>> 8) & 0x0f);
            bytes[7] = sub & 0xff;
        } else {
            const rand_mask_bits = 12 - extra_bits_count;
            const sub = Math.floor((ns * (1 << extra_bits_count)) / 1000000);
            const rand_12 = ((bytes[6] & 0x0f) << 8) | bytes[7];
            const val_12 = (sub << rand_mask_bits) | (rand_12 & ((1 << rand_mask_bits) - 1));
            bytes[6] = 0x70 | ((val_12 >>> 8) & 0x0f);
            bytes[7] = val_12 & 0xff;
        }

        // RFC 9562 variant (10xx)
        bytes[8] = (bytes[8] & 0x3f) | 0x80;

        const h = self._HEX;
        let out = '';
        for (let i = 0; i < 16; ++i) {
            if (i === 4 || i === 6 || i === 8 || i === 10) {
                out += '-';
            }
            out += h[(bytes[i] >>> 4) & 0x0f] + h[bytes[i] & 0x0f];
        }
        return out;
    }

    /**
     * Validate and coerce byte-length argument.
     *
     * @param {*} n
     * @param {boolean} allow_null
     * @returns {number}
     * @private
     */
    static _coerceLength(n, allow_null) {
        if (n === undefined) {
            return 16;
        }
        if (n === null) {
            if (allow_null) {
                return 16;
            }
            throw new Error('TypeError (no implicit conversion of nil into Integer)');
        }
        if (typeof n !== 'number' || Number.isNaN(n) || !Number.isFinite(n)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(n)} into Integer)`);
        }
        const int_n = Math.trunc(n);
        if (int_n < 0) {
            throw new Error('ArgumentError (negative string size (or size too big))');
        }
        return int_n;
    }

    /**
     * Obtain Web Crypto API object.
     *
     * @returns {Crypto}
     * @private
     */
    static _getCrypto() {
        if (typeof globalThis !== 'undefined' && globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
            return globalThis.crypto;
        }
        throw new Error('NotImplementedError (No random device)');
    }

    /**
     * Fill `buf` with cryptographically secure random bytes in chunks of at most
     * 65536 bytes to satisfy Web Crypto `getRandomValues` quota limits.
     *
     * @param {Uint8Array} buf
     * @returns {Uint8Array}
     * @private
     */
    static _fillRandomBytes(buf) {
        const self = SecureRandom;
        const c = self._getCrypto();
        const max_chunk = 65536;
        for (let offset = 0; offset < buf.length; offset += max_chunk) {
            const end = Math.min(offset + max_chunk, buf.length);
            c.getRandomValues(buf.subarray(offset, end));
        }
        return buf;
    }

    /**
     * Return a uniform random integer in `[0, max)` using rejection sampling.
     *
     * @param {number} max - Positive integer
     * @returns {number}
     * @private
     */
    static _randomIntBelow(max) {
        const self = SecureRandom;
        if (max <= 1) {
            return 0;
        }
        if (max <= 0x100000000) {
            const limit = 0x100000000 - (0x100000000 % max);
            const word = new Uint32Array(1);
            const c = self._getCrypto();
            while (true) {
                c.getRandomValues(word);
                if (word[0] < limit) {
                    return word[0] % max;
                }
            }
        }
        // Up to Number.MAX_SAFE_INTEGER (2^53 - 1)
        const max_53 = 9007199254740992; // 2^53
        const effective_max = Math.min(max, max_53);
        const limit_53 = max_53 - (max_53 % effective_max);
        const buf = new Uint32Array(2);
        const c = self._getCrypto();
        while (true) {
            c.getRandomValues(buf);
            const r53 = (buf[0] & 0x001fffff) * 0x100000000 + buf[1];
            if (r53 < limit_53) {
                return r53 % effective_max;
            }
        }
    }

    /**
     * Return a uniform random float in `[0, 1)` with 53 bits of precision.
     *
     * @returns {number}
     * @private
     */
    static _randomFloat01() {
        const self = SecureRandom;
        const buf = new Uint32Array(2);
        self._getCrypto().getRandomValues(buf);
        const r53 = (buf[0] & 0x001fffff) * 0x100000000 + buf[1];
        return r53 / 9007199254740992;
    }

    /**
     * Encode a Uint8Array as strict RFC 2045 Base64 without newlines.
     *
     * @param {Uint8Array} bytes
     * @returns {string}
     * @private
     */
    static _bytesToBase64(bytes) {
        const alphabet = SecureRandom._B64;
        const len = bytes.length;
        if (len === 0) {
            return '';
        }
        const chunks = [];
        let i = 0;
        for (; i + 2 < len; i += 3) {
            const n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
            chunks.push(
                alphabet[(n >>> 18) & 63] +
                alphabet[(n >>> 12) & 63] +
                alphabet[(n >>> 6) & 63] +
                alphabet[n & 63]
            );
        }
        const rem = len - i;
        if (rem === 1) {
            const n = bytes[i];
            chunks.push(alphabet[(n >>> 2) & 63] + alphabet[(n << 4) & 63] + '==');
        } else if (rem === 2) {
            const n = (bytes[i] << 8) | bytes[i + 1];
            chunks.push(alphabet[(n >>> 10) & 63] + alphabet[(n >>> 4) & 63] + alphabet[(n << 2) & 63] + '=');
        }
        return chunks.join('');
    }

    /**
     * Return current Unix milliseconds and sub-millisecond nanoseconds (`0..999999`).
     *
     * @returns {{ ms: number, ns: number }}
     * @private
     */
    static _nowMsAndNs() {
        if (typeof performance !== 'undefined' && typeof performance.now === 'function' && typeof performance.timeOrigin === 'number') {
            const total_ms = performance.timeOrigin + performance.now();
            const ms = Math.floor(total_ms);
            const ns = Math.min(999999, Math.max(0, Math.floor((total_ms - ms) * 1000000)));
            return { ms, ns };
        }
        return { ms: Date.now(), ns: 0 };
    }
}

/**
 * @private
 */
SecureRandom._HEX = '0123456789abcdef';

/**
 * @private
 */
SecureRandom._B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/**
 * @private
 */
SecureRandom._ALPHANUMERIC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'.split('');

RubyNice.SecureRandom = SecureRandom;





/**
 * Shellwords module port of Ruby.
 *
 * Manipulates strings according to the word parsing and quoting rules of the
 * UNIX Bourne shell (IEEE Std 1003.1-2008). Works in both Node.js and browser
 * environments.
 *
 */
class Shellwords {

    /**
     * Escapes a string so that it can be safely used in a Bourne shell command line.
     *
     * Alias for `Shellwords.shellescape(str)`.
     *
     * @example
     *      RubyNice.Shellwords.escape("It's better to give than to receive")
     *      // => "It\\'s\\ better\\ to\\ give\\ than\\ to\\ receive"
     *
     *      RubyNice.Shellwords.escape("")
     *      // => "''"
     *
     * @param {string|number|boolean|null|undefined|*} str - Value to escape
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-escape
     */
    static escape(str) {
        const self = Shellwords;
        return self.shellescape(str);
    }

    /**
     * Builds a command line string from an argument list, escaping each element
     * and joining with spaces.
     *
     * Alias for `Shellwords.shelljoin(array)`.
     *
     * @example
     *      RubyNice.Shellwords.join(["There's", "a", "time", "and", "place"])
     *      // => "There\\'s a time and place"
     *
     * @param {Array<*>} array - Array of command line arguments
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-join
     */
    static join(array) {
        const self = Shellwords;
        return self.shelljoin(array);
    }

    /**
     * Escapes a string so that it can be safely used in a Bourne shell command line.
     *
     * Returns `"''"` if the stringified input is empty. Throws `ArgumentError` if
     * the input contains a NUL (`\0`) character.
     *
     * @example
     *      RubyNice.Shellwords.shellescape("Funny GIFs")
     *      // => "Funny\\ GIFs"
     *
     *      RubyNice.Shellwords.shellescape("a\nb")
     *      // => "a'\n'b"
     *
     * @param {string|number|boolean|null|undefined|*} str - Value to escape
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shellescape
     */
    static shellescape(str) {
        let s;
        if (str === null || str === undefined) {
            s = '';
        } else if (typeof str === 'string') {
            s = str;
        } else {
            s = String(str);
        }
        if (s.length === 0) {
            return "''";
        }
        if (s.indexOf('\0') !== -1) {
            throw new Error('ArgumentError (NUL character)');
        }
        s = s.replace(/[^A-Za-z0-9_\-.,:+/@\n]/gu, '\\$&');
        s = s.replace(/\n/g, "'\n'");
        return s;
    }

    /**
     * Builds a command line string from an argument list `array`.
     *
     * All elements are escaped via `shellescape` and joined by a single space.
     *
     * @example
     *      RubyNice.Shellwords.shelljoin(["ls", "-l", "Funny GIFs"])
     *      // => "ls -l Funny\\ GIFs"
     *
     * @param {Array<*>} array - Array of command line arguments
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shelljoin
     */
    static shelljoin(array) {
        const self = Shellwords;
        if (!Array.isArray(array)) {
            throw new Error(`TypeError (no implicit conversion of ${array === null ? 'nil' : Typifier.getType(array)} into Array)`);
        }
        const escaped = new Array(array.length);
        for (let i = 0; i < array.length; ++i) {
            escaped[i] = self.shellescape(array[i]);
        }
        return escaped.join(' ');
    }

    /**
     * Splits a string into an array of tokens in the same way the UNIX Bourne
     * shell does.
     *
     * Throws `ArgumentError` on unmatched quotes or NUL (`\0`) characters.
     *
     * @example
     *      RubyNice.Shellwords.shellsplit('here are "two words"')
     *      // => ['here', 'are', 'two words']
     *
     * @param {string} line - Shell command line string
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shellsplit
     */
    static shellsplit(line) {
        if (typeof line !== 'string') {
            if (line === null || line === undefined) {
                throw new Error(`NoMethodError (undefined method 'scan' for ${line === null ? 'nil' : 'undefined'})`);
            }
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(line)} into String)`);
        }
        const words = [];
        let field = '';
        const token_regex = /\s*(?:([^\0\s\\'"]+)|'([^\0']*)'|"((?:[^\0"\\]|\\[^\0])*)"|(\\[^\0]?)|(\S))(\s)?/y;
        let match;
        while ((match = token_regex.exec(line)) !== null) {
            const word = match[1];
            const sq = match[2];
            const dq = match[3];
            const esc = match[4];
            const garbage = match[5];
            const sep = match[6];
            if (garbage !== undefined) {
                const b = match.index;
                let snippet = match[0];
                if (b > 0) {
                    snippet = '...' + snippet;
                }
                const kind = garbage === '\0' ? 'Nul character' : 'Unmatched quote';
                throw new Error(`ArgumentError (${kind} at ${b}: ${snippet})`);
            }
            if (word !== undefined) {
                field += word;
            } else if (sq !== undefined) {
                field += sq;
            } else if (dq !== undefined) {
                field += dq.replace(/\\([$`"\\\n])/g, '$1');
            } else if (esc !== undefined) {
                field += esc.replace(/\\(.)/g, '$1');
            }
            if (sep !== undefined || token_regex.lastIndex === line.length) {
                words.push(field);
                field = '';
            }
        }
        return words;
    }

    /**
     * Alias for `Shellwords.shellsplit(line)`.
     *
     * @example
     *      RubyNice.Shellwords.shellwords('foo "bar baz"')
     *      // => ['foo', 'bar baz']
     *
     * @param {string} line - Shell command line string
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-shellwords
     */
    static shellwords(line) {
        const self = Shellwords;
        return self.shellsplit(line);
    }

    /**
     * Alias for `Shellwords.shellsplit(line)`.
     *
     * @example
     *      RubyNice.Shellwords.split('three blind "mice"')
     *      // => ['three', 'blind', 'mice']
     *
     * @param {string} line - Shell command line string
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Shellwords.html#method-c-split
     */
    static split(line) {
        const self = Shellwords;
        return self.shellsplit(line);
    }
}

RubyNice.Shellwords = Shellwords;





/**
 * Base64 module port of Ruby.
 *
 * Provides RFC 2045 and RFC 4648 Base64 encoding and decoding in both Node.js
 * and browser environments without `node:buffer`.
 *
 * **Difference to Ruby:** Accepts UTF-8 `string` or `Uint8Array` inputs and
 * returns UTF-8 `string` values (instead of Ruby ASCII-8BIT binary strings).
 *
 */
class Base64 {

    /**
     * Returns the RFC-2045-compliant Base64-decoded string for `str`.
     *
     * Non-Base64 characters and padding errors are ignored.
     *
     * **Difference to Ruby:** Returns a UTF-8 `string` instead of a Ruby binary `String`.
     *
     * @example
     *      RubyNice.Base64.decode64("U2VuZCByZWluZm9yY2VtZW50cw==\n")
     *      // => "Send reinforcements"
     *
     * @param {string} str - Base64-encoded string
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-decode64
     */
    static decode64(str) {
        const self = Base64;
        self._assertString(str, 'unpack1');
        if (str.length === 0) {
            return '';
        }
        const lut = self._DECODE_LUT;
        const out = [];
        let buf = 0;
        let count = 0;
        for (let i = 0; i < str.length; ++i) {
            const code = str.charCodeAt(i);
            if (code === 61) { // '='
                if (count > 0) {
                    if (count === 2) {
                        out.push((buf >>> 4) & 0xff);
                    } else if (count === 3) {
                        out.push((buf >>> 10) & 0xff, (buf >>> 2) & 0xff);
                    }
                    count = 0;
                    break;
                }
                continue;
            }
            if (code >= 128) {
                continue;
            }
            const val = lut[code];
            if (val === 255) {
                continue;
            }
            buf = (buf << 6) | val;
            count += 1;
            if (count === 4) {
                out.push((buf >>> 16) & 0xff, (buf >>> 8) & 0xff, buf & 0xff);
                buf = 0;
                count = 0;
            }
        }
        if (count === 2) {
            out.push((buf >>> 4) & 0xff);
        } else if (count === 3) {
            out.push((buf >>> 10) & 0xff, (buf >>> 2) & 0xff);
        }
        return self._decodeUtf8(new Uint8Array(out));
    }

    /**
     * Returns the RFC-2045-compliant Base64 encoding of `bin`.
     *
     * Line-wraps output at 60 characters and appends a trailing newline `\n`
     * whenever the input is non-empty.
     *
     * **Difference to Ruby:** Accepts `string` (UTF-8) or `Uint8Array`.
     *
     * @example
     *      RubyNice.Base64.encode64("Send reinforcements")
     *      // => "U2VuZCByZWluZm9yY2VtZW50cw==\n"
     *
     *      RubyNice.Base64.encode64("")
     *      // => ""
     *
     * @param {string|Uint8Array} bin - Input string or byte array
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-encode64
     */
    static encode64(bin) {
        const self = Base64;
        const encoded = self.strictEncode64(bin);
        if (encoded.length === 0) {
            return '';
        }
        const lines = [];
        for (let i = 0; i < encoded.length; i += 60) {
            lines.push(encoded.slice(i, i + 60));
        }
        return lines.join('\n') + '\n';
    }

    /**
     * Returns the RFC-4648-compliant Base64-decoded string for `str`.
     *
     * Strictly rejects non-Base64 characters (including newlines), incorrect
     * length, and invalid or non-canonical padding with `ArgumentError`.
     *
     * **Difference to Ruby:** Returns a UTF-8 `string` instead of a Ruby binary `String`.
     *
     * @example
     *      RubyNice.Base64.strictDecode64("U2VuZCByZWluZm9yY2VtZW50cw==")
     *      // => "Send reinforcements"
     *
     * @param {string} str - Strict Base64-encoded string
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-strict_decode64
     */
    static strictDecode64(str) {
        const self = Base64;
        self._assertString(str, 'unpack1');
        if (str.length === 0) {
            return '';
        }
        if (str.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(str)) {
            throw new Error('ArgumentError (invalid base64)');
        }
        const lut = self._DECODE_LUT;
        const len = str.length;
        let pad = 0;
        if (str.charCodeAt(len - 1) === 61) {
            pad += 1;
        }
        if (str.charCodeAt(len - 2) === 61) {
            pad += 1;
        }
        if (pad === 2) {
            const c1 = lut[str.charCodeAt(len - 3)];
            if ((c1 & 0x0f) !== 0) {
                throw new Error('ArgumentError (invalid base64)');
            }
        } else if (pad === 1) {
            const c2 = lut[str.charCodeAt(len - 2)];
            if ((c2 & 0x03) !== 0) {
                throw new Error('ArgumentError (invalid base64)');
            }
        }

        const out_len = (len / 4) * 3 - pad;
        const out = new Uint8Array(out_len);
        let j = 0;
        const limit = pad > 0 ? len - 4 : len;
        for (let i = 0; i < limit; i += 4) {
            const n =
                (lut[str.charCodeAt(i)] << 18) |
                (lut[str.charCodeAt(i + 1)] << 12) |
                (lut[str.charCodeAt(i + 2)] << 6) |
                lut[str.charCodeAt(i + 3)];
            out[j++] = (n >>> 16) & 0xff;
            out[j++] = (n >>> 8) & 0xff;
            out[j++] = n & 0xff;
        }
        if (pad === 2) {
            const n = (lut[str.charCodeAt(limit)] << 6) | lut[str.charCodeAt(limit + 1)];
            out[j++] = (n >>> 4) & 0xff;
        } else if (pad === 1) {
            const n =
                (lut[str.charCodeAt(limit)] << 12) |
                (lut[str.charCodeAt(limit + 1)] << 6) |
                lut[str.charCodeAt(limit + 2)];
            out[j++] = (n >>> 10) & 0xff;
            out[j++] = (n >>> 2) & 0xff;
        }
        return self._decodeUtf8(out);
    }

    /**
     * Returns the strict RFC-4648 Base64 encoding of `bin` without line wraps or
     * trailing newlines.
     *
     * **Difference to Ruby:** Accepts `string` (UTF-8) or `Uint8Array`.
     *
     * @example
     *      RubyNice.Base64.strictEncode64("Send reinforcements")
     *      // => "U2VuZCByZWluZm9yY2VtZW50cw=="
     *
     * @param {string|Uint8Array} bin - Input string or byte array
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-strict_encode64
     */
    static strictEncode64(bin) {
        const self = Base64;
        const bytes = self._toBytes(bin);
        const len = bytes.length;
        if (len === 0) {
            return '';
        }
        const alphabet = self._ENCODE_ALPHABET;
        const chunks = [];
        let i = 0;
        for (; i + 2 < len; i += 3) {
            const n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
            chunks.push(
                alphabet[(n >>> 18) & 63] +
                alphabet[(n >>> 12) & 63] +
                alphabet[(n >>> 6) & 63] +
                alphabet[n & 63]
            );
        }
        const rem = len - i;
        if (rem === 1) {
            const n = bytes[i];
            chunks.push(alphabet[(n >>> 2) & 63] + alphabet[(n << 4) & 63] + '==');
        } else if (rem === 2) {
            const n = (bytes[i] << 8) | bytes[i + 1];
            chunks.push(alphabet[(n >>> 10) & 63] + alphabet[(n >>> 4) & 63] + alphabet[(n << 2) & 63] + '=');
        }
        return chunks.join('');
    }

    /**
     * Returns the decoding of an RFC-4648 URL-safe Base64-encoded string `str`.
     *
     * Accepts both padded and unpadded inputs; rejects non-Base64 characters
     * and invalid padding with `ArgumentError`.
     *
     * **Difference to Ruby:** Returns a UTF-8 `string` instead of a Ruby binary `String`.
     *
     * @example
     *      RubyNice.Base64.urlsafeDecode64("MDEyMzQ1Njc")
     *      // => "01234567"
     *
     *      RubyNice.Base64.urlsafeDecode64("MDEyMzQ1Njc=")
     *      // => "01234567"
     *
     * @param {string} str - URL-safe Base64-encoded string
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-urlsafe_decode64
     */
    static urlsafeDecode64(str) {
        const self = Base64;
        self._assertString(str, 'end_with?');
        let normalized = str;
        if (!normalized.endsWith('=') && normalized.length % 4 !== 0) {
            const pad_len = (4 - (normalized.length % 4)) % 4;
            normalized = normalized + '='.repeat(pad_len);
        }
        normalized = normalized.replace(/-/g, '+').replace(/_/g, '/');
        return self.strictDecode64(normalized);
    }

    /**
     * Returns the RFC-4648 URL-safe Base64 encoding of `bin`.
     *
     * Uses `-` and `_` instead of `+` and `/`, with no newlines. Padding `=` is
     * included by default; pass `{ padding: false }` to omit it.
     *
     * **Difference to Ruby:** Accepts `string` (UTF-8) or `Uint8Array`.
     *
     * @example
     *      RubyNice.Base64.urlsafeEncode64('*')
     *      // => "Kg=="
     *
     *      RubyNice.Base64.urlsafeEncode64('*', { padding: false })
     *      // => "Kg"
     *
     * @param {string|Uint8Array} bin - Input string or byte array
     * @param {Object} [options={}] - Options object
     * @param {boolean} [options.padding=true] - Whether to include `=` padding
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Base64.html#method-c-urlsafe_encode64
     */
    static urlsafeEncode64(bin, options = {}) {
        const self = Base64;
        let padding = true;
        if (typeof options === 'boolean') {
            padding = options;
        } else if (options === null) {
            padding = false;
        } else if (options !== undefined) {
            if (!Typifier.isObject(options)) {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(options)} into Hash)`);
            }
            if (Object.prototype.hasOwnProperty.call(options, 'padding')) {
                padding = Boolean(options.padding);
            }
        }
        let encoded = self.strictEncode64(bin).replace(/\+/g, '-').replace(/\//g, '_');
        if (!padding) {
            encoded = encoded.replace(/=+$/, '');
        }
        return encoded;
    }

    /**
     * Validate string input for decode methods.
     *
     * @param {*} str
     * @param {string} ruby_method
     * @private
     */
    static _assertString(str, ruby_method) {
        if (typeof str !== 'string') {
            if (str === null || str === undefined) {
                throw new Error(`NoMethodError (undefined method '${ruby_method}' for ${str === null ? 'nil' : 'undefined'})`);
            }
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
    }

    /**
     * Convert `string` or `Uint8Array` to `Uint8Array`.
     *
     * @param {string|Uint8Array} bin
     * @returns {Uint8Array}
     * @private
     */
    static _toBytes(bin) {
        const self = Base64;
        if (typeof bin === 'string') {
            return self._TEXT_ENCODER.encode(bin);
        }
        if (bin instanceof Uint8Array) {
            return bin;
        }
        if (bin === null) {
            throw new Error('TypeError (no implicit conversion of nil into String)');
        }
        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(bin)} into String)`);
    }

    /**
     * Decode UTF-8 byte array to string.
     *
     * @param {Uint8Array} bytes
     * @returns {string}
     * @private
     */
    static _decodeUtf8(bytes) {
        return Base64._TEXT_DECODER.decode(bytes);
    }
}

/**
 * @private
 */
Base64._ENCODE_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/**
 * @private
 */
Base64._DECODE_LUT = (function () {
    const lut = new Uint8Array(128);
    lut.fill(255);
    const alphabet = Base64._ENCODE_ALPHABET;
    for (let i = 0; i < alphabet.length; ++i) {
        lut[alphabet.charCodeAt(i)] = i;
    }
    return lut;
}());

/**
 * @private
 */
Base64._TEXT_ENCODER = new TextEncoder();

/**
 * @private
 */
Base64._TEXT_DECODER = new TextDecoder('utf-8');

RubyNice.Base64 = Base64;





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





/**
 * CSV class port of Ruby 4.0 `CSV`.
 *
 * Provides RFC 4180-compliant CSV parsing, generation, filtering, header mapping,
 * and type converters. String and in-memory APIs work in both Node.js and browser
 * environments; file-system methods (`read`, `readlines`, `foreach`, `table`, `open`)
 * are Node.js-only.
 */
class CSV {
    /**
     * Creates a new `CSV` parser/generator wrapping `data` (a string or writable buffer).
     *
     * @example
     *
     * const csv = new CSV("a,b\n1,2\n", { headers: true });
     * csv.read(); // => [{ a: '1', b: '2' }]
     *
     * @param {string} [data='']
     * @param {Object} [options={}]
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-new
     */
    constructor(data = '', options = {}) {
        let resolved_data = data;
        let resolved_options = options;
        if (arguments.length === 1 && Typifier.isObject(data)) {
            resolved_options = data;
            resolved_data = '';
        }
        if (resolved_data === null || typeof resolved_data === 'undefined') {
            resolved_data = '';
        }
        if (typeof resolved_data !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(resolved_data)} into String)`);
        }
        if (resolved_options === null || typeof resolved_options === 'undefined') {
            resolved_options = {};
        }
        if (!Typifier.isObject(resolved_options)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(resolved_options)} into Hash)`);
        }

        this._options = CSV._normalizeOptions(resolved_options);
        this._source = resolved_data;
        this._pos = 0;
        this._output = resolved_data;
        this._lineno = 0;
        this._line = null;
        this._closed = false;
        this._eof = false;
        this._file_path = null;
        this._file_mode = null;
        this._headers_written = false;

        this._initHeadersState();
    }

    /**
     * Creates a new `CSV` instance (Ruby-idiomatic factory alias for `new CSV(...)`).
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.shift(); // => ['a', 'b']
     *
     * @param {string|Object} [data='']
     * @param {Object} [options={}]
     * @returns {CSV}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-new
     */
    static new(data = '', options = {}) {
        if (arguments.length === 1 && Typifier.isObject(data)) {
            return new CSV('', data);
        }
        return new CSV(data, options);
    }

    /**
     * Returns a `CSV` instance wrapping `data` with the given `options`.
     *
     * @example
     *
     * const csv = CSV.instance("a,b\n1,2");
     * csv.read(); // => [['a', 'b'], ['1', '2']]
     *
     * @param {string} [data='']
     * @param {Object} [options={}]
     * @returns {CSV}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-instance
     */
    static instance(data = '', options = {}) {
        return CSV.new(data, options);
    }

    /**
     * Parses a CSV string into an array of rows, or streams rows into `fn`.
     *
     * **Difference to Ruby:** When `headers: true` (or a header array) is given, returns
     * an array of plain objects (`Array<Record<string, any>>`) instead of `CSV::Table`.
     *
     * @example
     *
     * CSV.parse("a,b\n1,2"); // => [['a', 'b'], ['1', '2']]
     * CSV.parse("a,b\n1,2", { headers: true }); // => [{ a: '1', b: '2' }]
     *
     * @param {string} str
     * @param {Object|Function} [options_or_fn={}]
     * @param {Function} [fn]
     * @returns {Array<Array<*>|Record<string, *>>|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-parse
     */
    static parse(str, options_or_fn, fn) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..3))');
        }
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
        let options = {};
        let callback = null;
        if (typeof options_or_fn === 'function') {
            callback = options_or_fn;
        } else if (typeof options_or_fn !== 'undefined' && options_or_fn !== null) {
            options = options_or_fn;
        }
        if (typeof fn === 'function') {
            callback = fn;
        } else if (typeof fn !== 'undefined' && fn !== null) {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        const csv = new CSV(str, options);
        if (callback !== null) {
            csv.each(callback);
            return null;
        }
        return csv.read();
    }

    /**
     * Parses the first row from `str` and returns it as an array, object, or `null` if empty.
     *
     * @example
     *
     * CSV.parseLine("a,b,c"); // => ['a', 'b', 'c']
     * CSV.parseLine(""); // => null
     *
     * @param {string} str
     * @param {Object} [options={}]
     * @returns {Array<*>|Record<string, *>|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-parse_line
     */
    static parseLine(str, options = {}) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
        const csv = new CSV(str, options);
        return csv.shift();
    }

    /**
     * Generates a CSV string by passing a writable `CSV` instance to `fn`.
     *
     * @example
     *
     * CSV.generate((csv) => {
     *     csv.addRow(['a', 'b']);
     *     csv.addRow([1, 2]);
     * }); // => "a,b\n1,2\n"
     *
     * @param {string|Object|Function} [str_or_opts_or_fn]
     * @param {Object|Function} [options_or_fn]
     * @param {Function} [fn]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-generate
     */
    static generate(str_or_opts_or_fn, options_or_fn, fn) {
        let initial_str = '';
        let options = {};
        let callback = null;

        const args = Array.from(arguments);
        if (args.length > 0 && typeof args[args.length - 1] === 'function') {
            callback = args.pop();
        }
        if (args.length >= 1) {
            if (typeof args[0] === 'string') {
                initial_str = args[0];
            } else if (args.length === 1 && Typifier.isObject(args[0])) {
                options = args[0];
            } else if (args.length === 2 && Typifier.isObject(args[0])) {
                throw new Error(`TypeError (expected a function, got ${typeof args[1]})`);
            } else {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(args[0])} into String)`);
            }
        }
        if (args.length >= 2 && args[1] !== null && typeof args[1] !== 'undefined') {
            if (args.length >= 3) {
                throw new Error(`TypeError (expected a function, got ${typeof args[2]})`);
            }
            if (!Typifier.isObject(args[1])) {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(args[1])} into Hash)`);
            }
            options = args[1];
        }

        const csv = new CSV(initial_str, options);
        if (callback !== null) {
            callback(csv);
        } else if (csv._options.write_headers && Array.isArray(csv._resolved_headers)) {
            csv._writeHeaderIfNeeded();
        }
        return csv.string();
    }

    /**
     * Converts a single `row` array (or object) into a CSV-formatted line ending with `row_sep`.
     *
     * @example
     *
     * CSV.generateLine(['a', 'b,c', 'd"e', null]); // => 'a,"b,c","d""e",\n'
     *
     * @param {Array<*>|Record<string, *>} row
     * @param {Object} [options={}]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-generate_line
     */
    static generateLine(row, options = {}) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (!Array.isArray(row) && !Typifier.isObject(row)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(row)} into Array)`);
        }
        const csv = new CSV('', options);
        return csv._formatRow(row);
    }

    /**
     * Converts an array of rows into a multi-line CSV string.
     *
     * @example
     *
     * CSV.generateLines([['a', 'b'], [1, 2]]); // => "a,b\n1,2\n"
     *
     * @param {Array<Array<*>|Record<string, *>>} rows
     * @param {Object} [options={}]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-generate_lines
     */
    static generateLines(rows, options = {}) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (!Array.isArray(rows)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(rows)} into Array)`);
        }
        const csv = new CSV('', options);
        for (let i = 0; i < rows.length; i += 1) {
            csv.addRow(rows[i]);
        }
        return csv.string();
    }

    /**
     * Parses `input` row by row, passes each row to `fn` for in-place mutation or transformation,
     * and writes resulting rows to `output` (or returns the filtered CSV string).
     *
     * If `fn` returns `false`, iteration breaks early. If `fn` returns an array or object, that
     * value is written; otherwise the mutated `row` is written.
     *
     * **Difference to Ruby:** When `output` is omitted (or a string/options), returns the
     * generated CSV string directly because JavaScript strings are immutable.
     *
     * @example
     *
     * CSV.filter("1,2\n3,4\n", (row) => {
     *     row.push(String(Number(row[0]) + Number(row[1])));
     * }); // => "1,2,3\n3,4,7\n"
     *
     * @param {string} input
     * @param {CSV|Array|Object|Function} [output_or_opts_or_fn]
     * @param {Object|Function} [options_or_fn]
     * @param {Function} [fn]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-filter
     */
    static filter(input, output_or_opts_or_fn, options_or_fn, fn) {
        if (typeof input !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(input)} into String)`);
        }
        let target_output = null;
        let options = {};
        let callback = null;

        if (arguments.length < 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2..4))`);
        }
        const args = Array.prototype.slice.call(arguments, 1);
        const maybe_fn = args.pop();
        if (typeof maybe_fn !== 'function') {
            throw new Error(arguments.length === 2 ? 'ArgumentError (CSV.filter requires a callback function)' : `TypeError (expected a function, got ${typeof maybe_fn})`);
        }
        callback = maybe_fn;
        if (args.length >= 1) {
            const first = args[0];
            if (first instanceof CSV || Array.isArray(first)) {
                target_output = first;
            } else if (args.length === 1 && Typifier.isObject(first)) {
                options = first;
            } else if (first !== null && typeof first !== 'undefined') {
                throw new Error(`TypeError (unexpected output type ${Typifier.getType(first)})`);
            }
        }
        if (args.length >= 2 && args[1] !== null && typeof args[1] !== 'undefined') {
            if (!Typifier.isObject(args[1])) {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(args[1])} into Hash)`);
            }
            options = args[1];
        }

        const reader = new CSV(input, options);
        const writer = target_output instanceof CSV ? target_output : new CSV('', options);
        reader.each((row) => {
            const ret = callback(row);
            if (ret === false) {
                return false;
            }
            const out_row = (Array.isArray(ret) || Typifier.isObject(ret)) ? ret : row;
            if (Array.isArray(target_output)) {
                target_output.push(out_row);
            }
            writer.addRow(out_row);
            return true;
        });
        return writer.string();
    }

    /**
     * Reads an entire CSV file from disk and returns the parsed rows.
     *
     * For Node.js only, does not work inside a browser.
     *
     * **Difference to Ruby:** Returns `Array<Record<string, any>>` instead of `CSV::Table` when `headers` is enabled.
     *
     * @example
     *
     * const rows = CSV.read('data.csv');
     *
     * @param {string} file_path
     * @param {Object} [options={}]
     * @returns {Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-read
     */
    static read(file_path, options = {}) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        const resolved_path = CSV._assertPath(file_path);
        const opts = CSV._normalizeOptions(options);
        const content = Fs.readFileSync(resolved_path, opts.encoding);
        return CSV.parse(content, options);
    }

    /**
     * Alias of {@link CSV.read}.
     *
     * For Node.js only, does not work inside a browser.
     *
     * @example
     *
     * const rows = CSV.readlines('data.csv');
     *
     * @param {string} file_path
     * @param {Object} [options={}]
     * @returns {Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-readlines
     */
    static readlines(file_path, options = {}) {
        RubyNice.ensureRunningInNodeJs();
        return CSV.read(file_path, options);
    }

    /**
     * Reads a CSV file from disk and yields each parsed row to `fn`.
     *
     * Breaks early if `fn` returns `false`. For Node.js only, does not work inside a browser.
     *
     * @example
     *
     * CSV.foreach('data.csv', { headers: true }, (row) => {
     *     console.log(row);
     * });
     *
     * @param {string} file_path
     * @param {Object|Function} [options_or_fn={}]
     * @param {Function} [fn]
     * @returns {null|Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-foreach
     */
    static foreach(file_path, options_or_fn, fn) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..3))');
        }
        const resolved_path = CSV._assertPath(file_path);
        let options = {};
        let callback = null;
        if (typeof options_or_fn === 'function') {
            callback = options_or_fn;
        } else if (typeof options_or_fn !== 'undefined' && options_or_fn !== null) {
            options = options_or_fn;
        }
        if (typeof fn === 'function') {
            callback = fn;
        } else if (typeof fn !== 'undefined' && fn !== null) {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        const opts = CSV._normalizeOptions(options);
        const content = Fs.readFileSync(resolved_path, opts.encoding);
        if (callback !== null) {
            return CSV.parse(content, options, callback);
        }
        return CSV.parse(content, options);
    }

    /**
     * Reads a CSV file with `{ headers: true, converters: 'numeric', header_converters: 'downcase_underscore' }`
     * defaults and returns an array of row objects.
     *
     * For Node.js only, does not work inside a browser.
     *
     * **Difference to Ruby:** Returns `Array<Record<string, any>>` with string keys instead of
     * a `CSV::Table` with Symbol keys.
     *
     * @example
     *
     * const rows = CSV.table('users.csv');
     * // => [{ user_name: 'Alice', age: 30 }]
     *
     * @param {string} file_path
     * @param {Object} [options={}]
     * @returns {Array<Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-table
     */
    static table(file_path, options = {}) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        const resolved_opts = Object.assign({
            headers: true,
            converters: 'numeric',
            header_converters: 'downcase_underscore',
        }, options || {});
        return CSV.read(file_path, resolved_opts);
    }

    /**
     * Opens a CSV file for reading or writing.
     *
     * If `fn` is provided, passes the `CSV` instance to `fn`, ensures `close()` is called
     * in a `finally` block (flushing writes to disk), and returns the callback result.
     * For Node.js only, does not work inside a browser.
     *
     * @example
     *
     * CSV.open('out.csv', 'w', (csv) => {
     *     csv.addRow(['a', 'b']);
     *     csv.addRow([1, 2]);
     * });
     *
     * @param {string} file_path
     * @param {string|Object|Function} [mode_or_opts_or_fn='r']
     * @param {Object|Function} [options_or_fn={}]
     * @param {Function} [fn]
     * @returns {CSV|*}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-open
     */
    static open(file_path, mode_or_opts_or_fn = 'r', options_or_fn = {}, fn) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..4))');
        }
        const resolved_path = CSV._assertPath(file_path);
        let mode = 'r';
        let options = {};
        let callback = null;

        const rest = Array.prototype.slice.call(arguments, 1);
        if (rest.length > 0 && typeof rest[rest.length - 1] === 'function') {
            callback = rest.pop();
        }
        if (rest.length >= 1) {
            if (typeof rest[0] === 'string') {
                mode = rest[0];
            } else if (Typifier.isObject(rest[0])) {
                options = rest[0];
            }
        }
        if (rest.length >= 2 && Typifier.isObject(rest[1])) {
            options = rest[1];
        }

        const norm_opts = CSV._normalizeOptions(options);
        const is_write = mode.startsWith('w') || mode.startsWith('a');
        const initial_content = is_write ? '' : Fs.readFileSync(resolved_path, norm_opts.encoding);
        const csv = new CSV(initial_content, options);
        csv._file_path = resolved_path;
        csv._file_mode = mode;

        if (callback !== null) {
            try {
                return callback(csv);
            } finally {
                csv.close();
            }
        }
        return csv;
    }

    /**
     * Reads all remaining rows from the CSV input and returns them as an array.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.read(); // => [['a', 'b'], ['1', '2']]
     *
     * @returns {Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-read
     */
    read() {
        this._assertNotClosed();
        const rows = [];
        let row = this.shift();
        while (row !== null) {
            rows.push(row);
            row = this.shift();
        }
        return rows;
    }

    /**
     * Alias of {@link CSV#read}.
     *
     * @example
     *
     * CSV.new("a,b\n1,2").readlines(); // => [['a', 'b'], ['1', '2']]
     *
     * @returns {Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-readlines
     */
    readlines() {
        return this.read();
    }

    /**
     * Reads and returns the next row from the CSV input, or `null` at EOF.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.shift(); // => ['a', 'b']
     * csv.shift(); // => ['1', '2']
     * csv.shift(); // => null
     *
     * @returns {Array<*>|Record<string, *>|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-shift
     */
    shift() {
        this._assertNotClosed();
        while (true) {
            const parsed = this._readRawRecord();
            if (parsed === null) {
                this._eof = true;
                return null;
            }
            const raw_fields = parsed.fields;
            this._lineno += 1;
            this._line = parsed.raw_line;

            if (this._options.skip_blanks && raw_fields.length === 0) {
                continue;
            }

            if (this._header_row_pending) {
                this._resolved_headers = this._convertHeaders(raw_fields);
                this._header_row_pending = false;
                if (this._options.return_headers) {
                    const header_obj = {};
                    for (let i = 0; i < this._resolved_headers.length; i += 1) {
                        header_obj[this._resolved_headers[i]] = this._resolved_headers[i];
                    }
                    return header_obj;
                }
                continue;
            }

            const converted = this._convertFields(raw_fields);
            if (Array.isArray(this._resolved_headers)) {
                const obj = {};
                const max_len = Math.max(this._resolved_headers.length, converted.length);
                for (let i = 0; i < max_len; i += 1) {
                    const key = i < this._resolved_headers.length ? String(this._resolved_headers[i]) : 'null';
                    obj[key] = i < converted.length ? converted[i] : null;
                }
                return obj;
            }
            return converted;
        }
    }

    /**
     * Alias of {@link CSV#shift}.
     *
     * @example
     *
     * CSV.new("a,b\n1,2").gets(); // => ['a', 'b']
     *
     * @returns {Array<*>|Record<string, *>|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-gets
     */
    gets() {
        return this.shift();
    }

    /**
     * Alias of {@link CSV#shift}.
     *
     * @example
     *
     * CSV.new("a,b\n1,2").readline(); // => ['a', 'b']
     *
     * @returns {Array<*>|Record<string, *>|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-readline
     */
    readline() {
        return this.shift();
    }

    /**
     * Iterates over each remaining row, passing it to `fn`.
     *
     * Breaks early if `fn` returns `false`. When `fn` is omitted, returns `read()`.
     *
     * @example
     *
     * const rows = [];
     * CSV.new("a,b\n1,2").each((row) => { rows.push(row); });
     *
     * @param {Function} [fn]
     * @returns {CSV|Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-each
     */
    each(fn) {
        this._assertNotClosed();
        if (arguments.length === 0 || typeof fn === 'undefined') {
            return this.read();
        }
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        let row = this.shift();
        while (row !== null) {
            if (fn(row) === false) {
                break;
            }
            row = this.shift();
        }
        return this;
    }

    /**
     * Appends a row (array or object) to the CSV output buffer.
     *
     * @example
     *
     * const csv = new CSV('');
     * csv.addRow(['a', 'b']).addRow([1, 2]);
     * csv.string(); // => "a,b\n1,2\n"
     *
     * @param {Array<*>|Record<string, *>} row
     * @returns {CSV}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-add_row
     */
    addRow(row) {
        this._assertNotClosed();
        if (!Array.isArray(row) && !Typifier.isObject(row)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(row)} into Array)`);
        }
        if (Typifier.isObject(row) && this._resolved_headers === null && this._options.write_headers) {
            this._resolved_headers = this._convertHeaders(Object.keys(row));
        }
        this._writeHeaderIfNeeded();
        this._output += this._formatRow(row);
        this._lineno += 1;
        return this;
    }

    /**
     * Alias of {@link CSV#addRow}.
     *
     * @example
     *
     * const csv = new CSV('');
     * csv.puts(['a', 'b']);
     * csv.string(); // => "a,b\n"
     *
     * @param {Array<*>|Record<string, *>} row
     * @returns {CSV}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-puts
     */
    puts(row) {
        return this.addRow(row);
    }

    /**
     * Resets the input cursor, `lineno`, `line`, and header state back to the beginning.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.read();
     * csv.rewind();
     * csv.shift(); // => ['a', 'b']
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-rewind
     */
    rewind() {
        this._assertNotClosed();
        this._pos = 0;
        this._lineno = 0;
        this._line = null;
        this._eof = false;
        this._initHeadersState();
        return 0;
    }

    /**
     * Closes the `CSV` instance (flushing output to disk if opened for write/append in Node.js).
     *
     * @example
     *
     * const csv = CSV.new("a,b");
     * csv.close();
     * csv.isClosed(); // => true
     *
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-close
     */
    close() {
        if (!this._closed && this._file_path !== null && this._file_mode !== null) {
            if (this._file_mode.startsWith('w')) {
                Fs.writeFileSync(this._file_path, this._output, this._options.encoding);
            } else if (this._file_mode.startsWith('a')) {
                Fs.appendFileSync(this._file_path, this._output, this._options.encoding);
            }
        }
        this._closed = true;
        return null;
    }

    /**
     * Returns `true` if `close()` has been called, `false` otherwise.
     *
     * @example
     *
     * const csv = CSV.new("a,b");
     * csv.isClosed(); // => false
     * csv.close();
     * csv.isClosed(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-closed-3F
     */
    isClosed() {
        return this._closed;
    }

    /**
     * Returns `true` if the parser has reached the end of input, `false` otherwise.
     *
     * @example
     *
     * const csv = CSV.new("a,b");
     * csv.isEof(); // => false
     * csv.read();
     * csv.isEof(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-eof-3F
     */
    isEof() {
        return this._eof || this._pos >= this._source.length;
    }

    /**
     * Returns the parsed header names, `true` if `headers: true` and not yet parsed, or `null`.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2", { headers: true });
     * csv.getHeaders(); // => true
     * csv.shift();
     * csv.getHeaders(); // => ['a', 'b']
     *
     * @returns {Array<string>|boolean|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-headers
     */
    getHeaders() {
        if (this._header_row_pending) {
            return true;
        }
        return this._resolved_headers;
    }

    /**
     * Returns the 1-based line/record number of the last parsed or written row (`0` initially).
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.getLineno(); // => 0
     * csv.shift();
     * csv.getLineno(); // => 1
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-lineno
     */
    getLineno() {
        return this._lineno;
    }

    /**
     * Returns the raw source line string of the last parsed row, or `null` if none read yet.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.getLine(); // => null
     * csv.shift();
     * csv.getLine(); // => "a,b\n"
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-line
     */
    getLine() {
        return this._line;
    }

    /**
     * Returns the generated CSV string (or underlying buffer string).
     *
     * @example
     *
     * const csv = new CSV('');
     * csv.addRow(['x', 'y']);
     * csv.string(); // => "x,y\n"
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-string
     */
    string() {
        return this._output;
    }

    /**
     * Alias of {@link CSV#string}.
     *
     * @example
     *
     * CSV.new("a,b\n").toS(); // => "a,b\n"
     *
     * @returns {string}
     */
    toS() {
        return this._output;
    }

    /**
     * Returns the column separator string (`col_sep`).
     *
     * @example
     *
     * CSV.new('', { col_sep: ';' }).getColSep(); // => ';'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-col_sep
     */
    getColSep() {
        return this._options.col_sep;
    }

    /**
     * Returns the row separator string (`row_sep`).
     *
     * @example
     *
     * CSV.new('').getRowSep(); // => '\n'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-row_sep
     */
    getRowSep() {
        return this._options.row_sep === 'auto' ? '\n' : this._options.row_sep;
    }

    /**
     * Returns the quote character (`quote_char`), or `null` if quoting is disabled.
     *
     * @example
     *
     * CSV.new('').getQuoteChar(); // => '"'
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-quote_char
     */
    getQuoteChar() {
        return this._options.quote_char;
    }

    /**
     * Returns `true` if the next row to be read is a header row, `false` otherwise.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2", { headers: true });
     * csv.isHeaderRow(); // => true
     * csv.shift();
     * csv.isHeaderRow(); // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-header_row-3F
     */
    isHeaderRow() {
        return this._header_row_pending;
    }

    /**
     * Returns `true` if `return_headers` is enabled.
     *
     * @example
     *
     * CSV.new('', { return_headers: true }).isReturnHeaders(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-return_headers-3F
     */
    isReturnHeaders() {
        return this._options.return_headers;
    }

    /**
     * Returns `true` if `write_headers` is enabled.
     *
     * @example
     *
     * CSV.new('', { write_headers: true }).isWriteHeaders(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-write_headers-3F
     */
    isWriteHeaders() {
        return this._options.write_headers;
    }

    /**
     * Returns `true` if `skip_blanks` is enabled.
     *
     * @example
     *
     * CSV.new('', { skip_blanks: true }).isSkipBlanks(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-skip_blanks-3F
     */
    isSkipBlanks() {
        return this._options.skip_blanks;
    }

    /**
     * Returns `true` if `liberal_parsing` is enabled.
     *
     * @example
     *
     * CSV.new('', { liberal_parsing: true }).isLiberalParsing(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-liberal_parsing-3F
     */
    isLiberalParsing() {
        return this._options.liberal_parsing;
    }

    /**
     * Returns `true` if `force_quotes` is enabled.
     *
     * @example
     *
     * CSV.new('', { force_quotes: true }).isForceQuotes(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-force_quotes-3F
     */
    isForceQuotes() {
        return this._options.force_quotes;
    }

    /**
     * Returns `true` if `unconverted_fields` is enabled.
     *
     * @example
     *
     * CSV.new('', { unconverted_fields: true }).isUnconvertedFields(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-unconverted_fields-3F
     */
    isUnconvertedFields() {
        return this._options.unconverted_fields;
    }

    /**
     * Returns the configured field converter list.
     *
     * @example
     *
     * CSV.new('', { converters: 'numeric' }).getConverters(); // => ['numeric']
     *
     * @returns {Array<string|Function>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-converters
     */
    getConverters() {
        return this._options.converters.slice();
    }

    /**
     * Returns the configured header converter list.
     *
     * @example
     *
     * CSV.new('', { header_converters: 'downcase' }).getHeaderConverters(); // => ['downcase']
     *
     * @returns {Array<string|Function>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-header_converters
     */
    getHeaderConverters() {
        return this._options.header_converters.slice();
    }

    /**
     * Registers a field converter name (`'integer'`, `'float'`, `'numeric'`, `'date'`,
     * `'date_time'`, `'all'`) or callback function onto this `CSV` instance for subsequent reads.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.convert('integer'); // => ['integer']
     * csv.read(); // => [['a', 'b'], [1, 2]]
     *
     * @param {string|Function} converter
     * @returns {Array<string|Function>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-convert
     */
    convert(converter) {
        if (arguments.length === 0 || converter === null || typeof converter === 'undefined') {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        if (typeof converter !== 'function') {
            const name = String(converter);
            if (!['integer', 'float', 'numeric', 'date', 'date_time', 'all'].includes(name)) {
                throw new Error(`ArgumentError (unknown converter: ${name})`);
            }
            this._options.converters.push(name);
        } else {
            this._options.converters.push(converter);
        }
        return this._options.converters.slice();
    }

    /**
     * Registers a header converter name (`'downcase'`, `'symbol'`, `'downcase_underscore'`)
     * or callback function onto this `CSV` instance for subsequent header parsing (and updates
     * any already-resolved headers).
     *
     * @example
     *
     * const csv = CSV.new("A B,C-D\n1,2", { headers: true });
     * csv.headerConvert('downcase_underscore'); // => ['downcase_underscore']
     * csv.read(); // => [{ a_b: '1', cd: '2' }]
     *
     * @param {string|Function} converter
     * @returns {Array<string|Function>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-header_convert
     */
    headerConvert(converter) {
        if (arguments.length === 0 || converter === null || typeof converter === 'undefined') {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        let resolved_conv;
        if (typeof converter !== 'function') {
            const name = String(converter);
            if (!['downcase', 'symbol', 'downcase_underscore'].includes(name)) {
                throw new Error(`ArgumentError (unknown header converter: ${name})`);
            }
            resolved_conv = name;
        } else {
            resolved_conv = converter;
        }
        this._options.header_converters.push(resolved_conv);
        if (Array.isArray(this._resolved_headers)) {
            this._resolved_headers = this._resolved_headers.map((h, idx) => CSV._applyHeaderConverter(resolved_conv, h, { index: idx, line: this._lineno }));
        }
        return this._options.header_converters.slice();
    }

    /**
     * Returns the `skip_lines` matcher (`RegExp` or `string`), or `null`.
     *
     * @example
     *
     * CSV.new('', { skip_lines: /^#/ }).getSkipLines(); // => /^#/
     *
     * @returns {RegExp|string|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-skip_lines
     */
    getSkipLines() {
        return this._options.skip_lines;
    }

    /**
     * Returns the configured maximum field size (`max_field_size` / `field_size_limit`), or `null`.
     *
     * @example
     *
     * CSV.new('', { max_field_size: 1024 }).getMaxFieldSize(); // => 1024
     *
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-max_field_size
     */
    getMaxFieldSize() {
        return this._options.max_field_size;
    }

    /**
     * Returns the configured `field_size_limit`, or `null`.
     *
     * @example
     *
     * CSV.new('', { field_size_limit: 512 }).getFieldSizeLimit(); // => 512
     *
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-field_size_limit
     */
    getFieldSizeLimit() {
        return this._options.field_size_limit;
    }

    /**
     * @private
     */
    _initHeadersState() {
        const h = this._options.headers;
        if (h === true) {
            this._resolved_headers = null;
            this._header_row_pending = true;
        } else if (Array.isArray(h)) {
            this._resolved_headers = this._convertHeaders(h.map((x) => String(x)));
            this._header_row_pending = false;
        } else {
            this._resolved_headers = null;
            this._header_row_pending = false;
        }
    }

    /**
     * @private
     */
    _assertNotClosed() {
        if (this._closed) {
            throw new Error('IOError (closed stream)');
        }
    }

    /**
     * @private
     */
    _writeHeaderIfNeeded() {
        if (this._options.write_headers && !this._headers_written && Array.isArray(this._resolved_headers)) {
            this._headers_written = true;
            this._output += this._formatRow(this._resolved_headers);
        }
    }

    /**
     * @private
     */
    _formatRow(row) {
        const col_sep = this._options.col_sep;
        const row_sep = this.getRowSep();
        const quote_char = this._options.quote_char;
        const force_quotes = this._options.force_quotes;

        let fields;
        if (Array.isArray(row)) {
            fields = row;
        } else if (Array.isArray(this._resolved_headers)) {
            fields = this._resolved_headers.map((h) => (Object.prototype.hasOwnProperty.call(row, h) ? row[h] : null));
        } else {
            fields = Object.values(row);
        }

        const formatted = fields.map((val) => {
            if (val === null || typeof val === 'undefined') {
                return '';
            }
            const str = String(val);
            if (quote_char === null) {
                return str;
            }
            const needs_quotes = force_quotes
                || str.length === 0
                || str.includes(col_sep)
                || str.includes(quote_char)
                || str.includes('\n')
                || str.includes('\r')
                || (row_sep && str.includes(row_sep));
            if (needs_quotes) {
                const escaped = str.split(quote_char).join(quote_char + quote_char);
                return quote_char + escaped + quote_char;
            }
            return str;
        });

        return formatted.join(col_sep) + row_sep;
    }

    /**
     * @private
     */
    _convertHeaders(headers) {
        const converters = this._options.header_converters;
        if (converters.length === 0) {
            return headers.slice();
        }
        return headers.map((h, idx) => {
            let val = h;
            for (let c = 0; c < converters.length; c += 1) {
                val = CSV._applyHeaderConverter(converters[c], val, { index: idx, line: this._lineno });
            }
            return val;
        });
    }

    /**
     * @private
     */
    _convertFields(fields) {
        const converters = this._options.converters;
        if (converters.length === 0) {
            return fields;
        }
        const result = new Array(fields.length);
        for (let idx = 0; idx < fields.length; idx += 1) {
            const f = fields[idx];
            if (f === null) {
                result[idx] = null;
                continue;
            }
            let val = f;
            const header = Array.isArray(this._resolved_headers) && idx < this._resolved_headers.length
                ? this._resolved_headers[idx]
                : null;
            for (let c = 0; c < converters.length; c += 1) {
                val = CSV._applyFieldConverter(converters[c], val, { index: idx, line: this._lineno, header });
            }
            result[idx] = val;
        }
        return result;
    }

    /**
     * @private
     */
    _readRawRecord() {
        const src = this._source;
        const len = src.length;
        const col_sep = this._options.col_sep;
        const col_sep_len = col_sep.length;
        const quote_char = this._options.quote_char;
        const row_sep = this._options.row_sep;
        const liberal = this._options.liberal_parsing;
        const max_field = this._options.max_field_size !== null
            ? this._options.max_field_size
            : (this._options.field_size_limit !== null ? this._options.field_size_limit - 1 : null);

        while (true) {
            if (this._pos >= len) {
                return null;
            }

            if (this._options.skip_lines !== null) {
                const line_end_idx = this._findLineBreakPos(this._pos);
                const physical_line = src.slice(this._pos, line_end_idx.line_end);
                if (CSV._matchesSkipLines(physical_line, this._options.skip_lines)) {
                    this._pos = line_end_idx.next_pos;
                    this._lineno += 1;
                    continue;
                }
            }

            const record_start = this._pos;
            const record_lineno = this._lineno + 1;
            const fields = [];
            let physical_lines_in_record = 0;

            // Check immediately for empty line at current pos
            const immediate_eol = this._matchRowSep(this._pos);
            if (immediate_eol > 0) {
                this._pos += immediate_eol;
                return { fields: [], raw_line: src.slice(record_start, this._pos) };
            }
            if (row_sep === '\r\n' && src[this._pos] === '\n') {
                throw new Error(`CSV::MalformedCSVError (New line must be <"\\r\\n"> not <"\\n"> in line ${record_lineno}.)`);
            }

            while (true) {
                let field = '';
                let was_quoted = false;

                if (quote_char !== null && src[this._pos] === quote_char) {
                    was_quoted = true;
                    this._pos += 1;
                    let closed = false;
                    while (this._pos < len) {
                        const ch = src[this._pos];
                        if (ch === quote_char) {
                            if (this._pos + 1 < len && src[this._pos + 1] === quote_char) {
                                field += quote_char;
                                this._pos += 2;
                            } else {
                                this._pos += 1;
                                closed = true;
                                break;
                            }
                        } else {
                            if (ch === '\n') {
                                physical_lines_in_record += 1;
                            }
                            field += ch;
                            this._pos += 1;
                        }
                        if (max_field !== null && field.length > max_field) {
                            throw new Error(`CSV::MalformedCSVError (Field size exceeded: ${field.length} > ${max_field} in line ${record_lineno}.)`);
                        }
                    }
                    if (!closed) {
                        throw new Error(`CSV::MalformedCSVError (Unclosed quoted field in line ${record_lineno}.)`);
                    }

                    // Consume trailing characters after closing quote if liberal_parsing
                    if (this._pos < len && !src.startsWith(col_sep, this._pos) && this._matchRowSep(this._pos) === 0) {
                        if (row_sep === '\r\n' && src[this._pos] === '\n') {
                            throw new Error(`CSV::MalformedCSVError (New line must be <"\\r\\n"> not <"\\n"> in line ${record_lineno}.)`);
                        }
                        if (!liberal) {
                            throw new Error(`CSV::MalformedCSVError (Any value after quoted field isn't allowed in line ${record_lineno}.)`);
                        }
                        let raw_suffix = '';
                        while (this._pos < len && !src.startsWith(col_sep, this._pos) && this._matchRowSep(this._pos) === 0) {
                            raw_suffix += src[this._pos];
                            this._pos += 1;
                        }
                        field = quote_char + field + quote_char + raw_suffix;
                    }
                } else {
                    while (this._pos < len) {
                        if (src.startsWith(col_sep, this._pos)) {
                            break;
                        }
                        if (this._matchRowSep(this._pos) > 0) {
                            break;
                        }
                        if (row_sep === '\r\n' && src[this._pos] === '\n') {
                            throw new Error(`CSV::MalformedCSVError (New line must be <"\\r\\n"> not <"\\n"> in line ${record_lineno}.)`);
                        }
                        const ch = src[this._pos];
                        if (quote_char !== null && ch === quote_char && !liberal) {
                            throw new Error(`CSV::MalformedCSVError (Illegal quoting in line ${record_lineno}.)`);
                        }
                        field += ch;
                        this._pos += 1;
                        if (max_field !== null && field.length > max_field) {
                            throw new Error(`CSV::MalformedCSVError (Field size exceeded: ${field.length} > ${max_field} in line ${record_lineno}.)`);
                        }
                    }
                }

                if (was_quoted) {
                    fields.push(field.length === 0 ? this._options.empty_value : field);
                } else {
                    fields.push(field.length === 0 ? this._options.nil_value : field);
                }

                if (this._pos < len && src.startsWith(col_sep, this._pos)) {
                    this._pos += col_sep_len;
                    if (this._pos >= len || this._matchRowSep(this._pos) > 0) {
                        fields.push(this._options.nil_value);
                        if (this._pos < len) {
                            this._pos += this._matchRowSep(this._pos);
                        }
                        break;
                    }
                    continue;
                }

                const eol_len = this._matchRowSep(this._pos);
                if (eol_len > 0) {
                    this._pos += eol_len;
                    break;
                }

                if (this._pos >= len) {
                    break;
                }
            }

            if (physical_lines_in_record > 0) {
                this._lineno += physical_lines_in_record;
            }
            return {
                fields,
                raw_line: src.slice(record_start, this._pos),
            };
        }
    }

    /**
     * @private
     */
    _matchRowSep(pos) {
        const src = this._source;
        if (pos >= src.length) {
            return 0;
        }
        const row_sep = this._options.row_sep;
        if (row_sep === 'auto') {
            if (src[pos] === '\r') {
                return src[pos + 1] === '\n' ? 2 : 1;
            }
            if (src[pos] === '\n') {
                return 1;
            }
            return 0;
        }
        return src.startsWith(row_sep, pos) ? row_sep.length : 0;
    }

    /**
     * @private
     */
    _findLineBreakPos(pos) {
        const src = this._source;
        const len = src.length;
        let i = pos;
        while (i < len) {
            const eol = this._matchRowSep(i);
            if (eol > 0) {
                return { line_end: i, next_pos: i + eol };
            }
            if (src[i] === '\r') {
                const next = src[i + 1] === '\n' ? i + 2 : i + 1;
                return { line_end: i, next_pos: next };
            }
            if (src[i] === '\n') {
                return { line_end: i, next_pos: i + 1 };
            }
            i += 1;
        }
        return { line_end: len, next_pos: len };
    }

    /**
     * @private
     */
    static _matchesSkipLines(line, matcher) {
        if (matcher instanceof RegExp) {
            const re = matcher.global ? new RegExp(matcher.source, matcher.flags.replace('g', '')) : matcher;
            return re.test(line);
        }
        if (typeof matcher === 'string') {
            return line.includes(matcher);
        }
        return false;
    }

    /**
     * @private
     */
    static _applyHeaderConverter(converter, header, info) {
        if (typeof converter === 'function') {
            return String(converter(header, info));
        }
        const name = String(converter);
        if (name === 'downcase') {
            return String(header).toLowerCase();
        }
        if (name === 'symbol' || name === 'downcase_underscore') {
            return String(header)
                .trim()
                .toLowerCase()
                .replace(/\s+/g, '_')
                .replace(/[^a-z0-9_]/g, '');
        }
        throw new Error(`ArgumentError (unknown header converter: ${name})`);
    }

    /**
     * @private
     */
    static _applyFieldConverter(converter, value, info) {
        if (typeof converter === 'function') {
            return converter(value, info);
        }
        if (typeof value !== 'string') {
            return value;
        }
        const name = String(converter);
        if (name === 'integer') {
            if (/^[+-]?\d+$/.test(value)) {
                return parseInt(value, 10);
            }
            return value;
        }
        if (name === 'float') {
            if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(value)) {
                return parseFloat(value);
            }
            return value;
        }
        if (name === 'numeric') {
            if (/^[+-]?\d+$/.test(value)) {
                return parseInt(value, 10);
            }
            if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(value)) {
                return parseFloat(value);
            }
            return value;
        }
        if (name === 'date') {
            if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                const d = new Date(`${value}T00:00:00.000Z`);
                if (!Number.isNaN(d.getTime())) {
                    return d;
                }
            }
            return value;
        }
        if (name === 'date_time') {
            if (/^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/.test(value)) {
                const d = new Date(value.includes('T') || value.includes(' ') ? value : `${value}T00:00:00.000Z`);
                if (!Number.isNaN(d.getTime())) {
                    return d;
                }
            }
            return value;
        }
        if (name === 'all') {
            const num_val = CSV._applyFieldConverter('numeric', value, info);
            if (num_val !== value) {
                return num_val;
            }
            return CSV._applyFieldConverter('date_time', value, info);
        }
        throw new Error(`ArgumentError (unknown converter: ${name})`);
    }

    /**
     * @private
     */
    static _normalizeListOption(opt) {
        if (opt === null || typeof opt === 'undefined' || opt === false) {
            return [];
        }
        if (Array.isArray(opt)) {
            return opt.slice();
        }
        return [opt];
    }

    /**
     * @private
     */
    static _normalizeOptions(options) {
        const opts = options || {};
        const col_sep = typeof opts.col_sep !== 'undefined' ? String(opts.col_sep) : ',';
        if (col_sep.length === 0) {
            throw new Error('ArgumentError (col_sep must not be empty)');
        }
        const row_sep = typeof opts.row_sep !== 'undefined' ? String(opts.row_sep) : 'auto';
        if (row_sep.length === 0) {
            throw new Error('ArgumentError (row_sep must not be empty)');
        }
        let quote_char = '"';
        if (Object.prototype.hasOwnProperty.call(opts, 'quote_char')) {
            if (opts.quote_char === null) {
                quote_char = null;
            } else {
                quote_char = String(opts.quote_char);
                if (quote_char.length !== 1) {
                    throw new Error('ArgumentError (quote_char has to be a single character String or null)');
                }
            }
        }
        const headers = Object.prototype.hasOwnProperty.call(opts, 'headers') ? opts.headers : false;
        if (headers !== false && headers !== true && !Array.isArray(headers)) {
            throw new Error(`ArgumentError (invalid headers option: ${headers})`);
        }
        const encoding = typeof opts.encoding === 'string' ? opts.encoding : 'utf8';
        return {
            col_sep,
            row_sep,
            quote_char,
            headers,
            return_headers: Boolean(opts.return_headers),
            write_headers: Boolean(opts.write_headers),
            skip_blanks: Boolean(opts.skip_blanks),
            skip_lines: typeof opts.skip_lines !== 'undefined' ? opts.skip_lines : null,
            liberal_parsing: Boolean(opts.liberal_parsing),
            force_quotes: Boolean(opts.force_quotes),
            unconverted_fields: Boolean(opts.unconverted_fields),
            converters: CSV._normalizeListOption(opts.converters),
            header_converters: CSV._normalizeListOption(opts.header_converters),
            max_field_size: typeof opts.max_field_size === 'number' ? opts.max_field_size : null,
            field_size_limit: typeof opts.field_size_limit === 'number' ? opts.field_size_limit : null,
            nil_value: Object.prototype.hasOwnProperty.call(opts, 'nil_value') ? opts.nil_value : null,
            empty_value: Object.prototype.hasOwnProperty.call(opts, 'empty_value') ? opts.empty_value : '',
            encoding,
        };
    }

    /**
     * @private
     */
    static _assertPath(file_path) {
        if (typeof file_path !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(file_path)} into String)`);
        }
        if (file_path.includes('\0')) {
            throw new Error('ArgumentError (path name contains null byte)');
        }
        return file_path;
    }
}

if (typeof RubyNice !== 'undefined') {
    RubyNice.CSV = CSV;
}





/**
 * CGI escaping and query parsing utilities matching Ruby 4.0 `CGI::Escape` (and `CGI.parse`).
 *
 * Works in both Node.js and browser environments with zero runtime dependencies.
 *
 */
class CGI {
    /**
     * Escapes special HTML characters (`&`, `"`, `'`, `<`, `>`) into HTML entities.
     *
     * @example
     *
     * RubyNice.CGI.escapeHTML('a<b>c&"d"\'e');
     * // => 'a&lt;b&gt;c&amp;&quot;d&quot;&#39;e'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeHTML
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape_html
     */
    static escapeHTML(str) {
        const self = CGI;
        self._assertString(str);
        return str.replace(/[&"'<>]/g, (ch) => self._HTML_ESCAPE_MAP[ch]);
    }

    /**
     * CamelCase alias for `CGI.escapeHTML()`.
     *
     * @example
     *
     * RubyNice.CGI.escapeHtml('<script>alert(1)</script>');
     * // => '&lt;script&gt;alert(1)&lt;/script&gt;'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeHTML
     */
    static escapeHtml(str) {
        return CGI.escapeHTML(str);
    }

    /**
     * Short alias for `CGI.escapeHTML()` (mirrors Ruby `ERB::Util.h` / `CGI.h`).
     *
     * @example
     *
     * RubyNice.CGI.h('<b>hi</b>');
     * // => '&lt;b&gt;hi&lt;/b&gt;'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeHTML
     */
    static h(str) {
        return CGI.escapeHTML(str);
    }

    /**
     * Unescapes HTML entities (`&amp;`, `&quot;`, `&apos;`, `&lt;`, `&gt;`, decimal `&#NNN;`,
     * and hexadecimal `&#xHHH;`) back into characters.
     *
     * @example
     *
     * RubyNice.CGI.unescapeHTML('&lt;b&gt;&amp;&quot;&#39;&#x27;&#65;');
     * // => '<b>&"\'\'\'A'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeHTML
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape_html
     */
    static unescapeHTML(str) {
        const self = CGI;
        self._assertString(str);
        return str.replace(/&(amp|quot|apos|lt|gt|#0*[0-9]+|#[xX]0*[0-9a-fA-F]+);/g, (match, entity) => {
            if (Object.prototype.hasOwnProperty.call(self._HTML_UNESCAPE_MAP, entity)) {
                return self._HTML_UNESCAPE_MAP[entity];
            } else if (entity[0] === '#') {
                const is_hex = entity[1] === 'x' || entity[1] === 'X';
                const code = parseInt(entity.slice(is_hex ? 2 : 1), is_hex ? 16 : 10);
                if (Number.isInteger(code) && code >= 0 && code <= 0x10ffff) {
                    return String.fromCodePoint(code);
                } else {
                    return match;
                }
            } else {
                return match;
            }
        });
    }

    /**
     * CamelCase alias for `CGI.unescapeHTML()`.
     *
     * @example
     *
     * RubyNice.CGI.unescapeHtml('&lt;a&gt;');
     * // => '<a>'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeHTML
     */
    static unescapeHtml(str) {
        return CGI.unescapeHTML(str);
    }

    /**
     * Escapes only the specified HTML elements (tags) case-insensitively.
     *
     * @example
     *
     * RubyNice.CGI.escapeElement('<BR><A HREF="url">x</A><IMG>', 'A', 'IMG');
     * // => '<BR>&lt;A HREF=&quot;url&quot;&gt;x&lt;/A&gt;&lt;IMG&gt;'
     *
     * @param {string} str
     * @param {...string} elements
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeElement
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape_element
     */
    static escapeElement(str, ...elements) {
        const self = CGI;
        self._assertString(str);
        if (elements.length === 0) {
            return str;
        } else {
            const escaped_names = elements.map((el) => String(el).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
            const regex = new RegExp(`</?(?:${escaped_names.join('|')})(?![A-Za-z0-9_:-])[^>]*>`, 'gi');
            return str.replace(regex, (tag) => self.escapeHTML(tag));
        }
    }

    /**
     * Unescapes only the specified HTML elements (tags) case-insensitively.
     *
     * @example
     *
     * RubyNice.CGI.unescapeElement('<BR>&lt;A HREF=&quot;url&quot;&gt;x&lt;/A&gt;', 'A');
     * // => '<BR><A HREF="url">x</A>'
     *
     * @param {string} str
     * @param {...string} elements
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeElement
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape_element
     */
    static unescapeElement(str, ...elements) {
        const self = CGI;
        self._assertString(str);
        if (elements.length === 0) {
            return str;
        } else {
            const escaped_names = elements.map((el) => String(el).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
            const regex = new RegExp(`&lt;/?(?:${escaped_names.join('|')})(?![A-Za-z0-9_:-])(?:(?!&gt;).)*&gt;`, 'gi');
            return str.replace(regex, (tag) => self.unescapeHTML(tag));
        }
    }

    /**
     * URL-encodes a string using `application/x-www-form-urlencoded` rules (spaces become `+`,
     * UTF-8 bytes outside `A-Za-z0-9_.-~` are percent-encoded).
     *
     * @example
     *
     * RubyNice.CGI.escape('a b+c/d~e-f_g.h!');
     * // => 'a+b%2Bc%2Fd~e-f_g.h%21'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape
     */
    static escape(str) {
        const self = CGI;
        self._assertString(str);
        return self._percentEncode(str, true);
    }

    /**
     * URL-decodes an `application/x-www-form-urlencoded` string (`+` becomes space,
     * percent-encoded UTF-8 sequences are decoded).
     *
     * @example
     *
     * RubyNice.CGI.unescape('a+b%2Bc%2Fd%C3%A4');
     * // => 'a b+c/dä'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape
     */
    static unescape(str) {
        const self = CGI;
        self._assertString(str);
        return self._percentDecode(str, true);
    }

    /**
     * Percent-encodes a string according to RFC 3986 (spaces become `%20`).
     *
     * @example
     *
     * RubyNice.CGI.escapeURIComponent('a b+c/d~e-f_g.h!');
     * // => 'a%20b%2Bc%2Fd~e-f_g.h%21'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeURIComponent
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escape_uri_component
     */
    static escapeURIComponent(str) {
        const self = CGI;
        self._assertString(str);
        return self._percentEncode(str, false);
    }

    /**
     * CamelCase alias for `CGI.escapeURIComponent()`.
     *
     * @example
     *
     * RubyNice.CGI.escapeUriComponent('a b/c');
     * // => 'a%20b%2Fc'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-escapeURIComponent
     */
    static escapeUriComponent(str) {
        return CGI.escapeURIComponent(str);
    }

    /**
     * Decodes an RFC 3986 percent-encoded URI component (`+` is preserved literally).
     *
     * @example
     *
     * RubyNice.CGI.unescapeURIComponent('a%20b%2Bc%2Fd+e');
     * // => 'a b+c/d+e'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeURIComponent
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescape_uri_component
     */
    static unescapeURIComponent(str) {
        const self = CGI;
        self._assertString(str);
        return self._percentDecode(str, false);
    }

    /**
     * CamelCase alias for `CGI.unescapeURIComponent()`.
     *
     * @example
     *
     * RubyNice.CGI.unescapeUriComponent('a%20b+c');
     * // => 'a b+c'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CGI/Escape.html#method-i-unescapeURIComponent
     */
    static unescapeUriComponent(str) {
        return CGI.unescapeURIComponent(str);
    }

    /**
     * Parses a URL query string into a plain object mapping each key to an array of values,
     * mirroring Ruby `CGI.parse`.
     *
     * @example
     *
     * RubyNice.CGI.parse('a=1&b=2&a=3&flag');
     * // => { a: ['1', '3'], b: ['2'], flag: [''] }
     *
     * @param {string} query_string
     * @returns {Object<string, string[]>}
     */
    static parse(query_string) {
        const self = CGI;
        self._assertString(query_string);
        const result = {};
        if (query_string.length === 0) {
            return result;
        } else {
            const parts = query_string.split(/[&;]/);
            for (let i = 0; i < parts.length; ++i) {
                const pair = parts[i];
                if (pair.length === 0) {
                    continue;
                }
                const eq_idx = pair.indexOf('=');
                const raw_key = eq_idx === -1 ? pair : pair.slice(0, eq_idx);
                const raw_val = eq_idx === -1 ? '' : pair.slice(eq_idx + 1);
                const key = self.unescape(raw_key);
                const val = self.unescape(raw_val);
                if (!Object.prototype.hasOwnProperty.call(result, key)) {
                    Object.defineProperty(result, key, {
                        value: [val],
                        writable: true,
                        enumerable: true,
                        configurable: true,
                    });
                } else {
                    result[key].push(val);
                }
            }
            return result;
        }
    }

    /**
     * @private
     */
    static _assertString(str) {
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
    }

    /**
     * @private
     */
    static _percentEncode(str, space_as_plus) {
        const bytes = CGI._TEXT_ENCODER.encode(str);
        let out = '';
        for (let i = 0; i < bytes.length; ++i) {
            const b = bytes[i];
            if (
                (b >= 0x41 && b <= 0x5a) ||
                (b >= 0x61 && b <= 0x7a) ||
                (b >= 0x30 && b <= 0x39) ||
                b === 0x2d || b === 0x2e || b === 0x5f || b === 0x7e
            ) {
                out += String.fromCharCode(b);
            } else if (space_as_plus && b === 0x20) {
                out += '+';
            } else {
                out += '%' + b.toString(16).toUpperCase().padStart(2, '0');
            }
        }
        return out;
    }

    /**
     * @private
     */
    static _percentDecode(str, plus_as_space) {
        const input = plus_as_space ? str.replace(/\+/g, ' ') : str;
        const bytes = [];
        for (let i = 0; i < input.length; ++i) {
            if (input[i] === '%' && i + 2 < input.length && /^[0-9a-fA-F]{2}$/.test(input.slice(i + 1, i + 3))) {
                bytes.push(parseInt(input.slice(i + 1, i + 3), 16));
                i += 2;
            } else {
                const encoded = CGI._TEXT_ENCODER.encode(input[i]);
                for (let j = 0; j < encoded.length; ++j) {
                    bytes.push(encoded[j]);
                }
            }
        }
        return CGI._TEXT_DECODER.decode(new Uint8Array(bytes));
    }
}

/**
 * @private
 */
CGI._HTML_ESCAPE_MAP = {
    '&': '&amp;',
    '"': '&quot;',
    "'": '&#39;',
    '<': '&lt;',
    '>': '&gt;',
};

/**
 * @private
 */
CGI._HTML_UNESCAPE_MAP = {
    amp: '&',
    quot: '"',
    apos: "'",
    lt: '<',
    gt: '>',
};

/**
 * @private
 */
CGI._TEXT_ENCODER = new TextEncoder();

/**
 * @private
 */
CGI._TEXT_DECODER = new TextDecoder('utf-8');

RubyNice.CGI = CGI;





/**
 * URI parsing, manipulation, and encoding utilities mirroring Ruby 4.0 `URI` and `URI::Generic`.
 *
 * Works in both Node.js and browser environments with zero runtime dependencies.
 *
 */
class URI {
    /**
     * Creates a new `URI` instance from a component object or URI string.
     *
     * @example
     *
     * const u = new RubyNice.URI({ scheme: 'https', host: 'example.com', path: '/a' });
     * u.toS(); // => 'https://example.com/a'
     *
     * @param {string|Object} components
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-c-new
     */
    constructor(components = {}) {
        if (typeof components === 'string') {
            const parts = URI.split(components);
            this._scheme = parts[0];
            this._userinfo = parts[1];
            this._host = parts[2];
            this._port = parts[3] !== null ? parseInt(parts[3], 10) : null;
            this._registry = parts[4];
            this._path = parts[5] === null ? '' : parts[5];
            this._opaque = parts[6];
            this._query = parts[7];
            this._fragment = parts[8];
        } else if (components !== null && typeof components === 'object') {
            this._scheme = components.scheme !== undefined ? components.scheme : null;
            this._userinfo = components.userinfo !== undefined ? components.userinfo : null;
            if (components.user !== undefined || components.password !== undefined) {
                const user = components.user !== undefined && components.user !== null ? String(components.user) : '';
                const pass = components.password !== undefined && components.password !== null ? String(components.password) : null;
                this._userinfo = pass !== null ? `${user}:${pass}` : (user !== '' ? user : null);
            }
            this._host = components.host !== undefined ? components.host : null;
            this._port = components.port !== undefined && components.port !== null ? parseInt(String(components.port), 10) : null;
            this._registry = components.registry !== undefined ? components.registry : null;
            this._path = components.path !== undefined && components.path !== null ? String(components.path) : '';
            this._opaque = components.opaque !== undefined ? components.opaque : null;
            this._query = components.query !== undefined ? components.query : null;
            this._fragment = components.fragment !== undefined ? components.fragment : null;
        } else {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(components)} into String)`);
        }
    }

    /**
     * Ruby-idiomatic factory alias for `new RubyNice.URI(...)`.
     *
     * @example
     *
     * RubyNice.URI.new({ scheme: 'https', host: 'example.com', path: '/api' }).toS();
     * // => 'https://example.com/api'
     *
     * @param {string|Object} [components={}]
     * @returns {URI}
     */
    static new(components = {}) {
        return new URI(components);
    }

    /**
     * Builds a new `URI` from a component map (alias for `URI.new()`).
     *
     * @example
     *
     * RubyNice.URI.for({ scheme: 'https', host: 'example.com', path: '/x' }).toS();
     * // => 'https://example.com/x'
     *
     * @param {Object} components
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-for
     */
    static for(components) {
        return new URI(components);
    }

    /**
     * Splits a URI string into the 9-element Ruby `URI.split` tuple:
     * `[scheme, userinfo, host, port, registry, path, opaque, query, fragment]`.
     *
     * @example
     *
     * RubyNice.URI.split('http://user:pass@example.com:8080/a/b?k=1#frag');
     * // => ['http', 'user:pass', 'example.com', '8080', null, '/a/b', null, 'k=1', 'frag']
     *
     * @param {string} str
     * @returns {Array<string|null>}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-split
     */
    static split(str) {
        if (typeof str !== 'string') {
            throw new Error(`TypeError (bad URI (is not URI?): ${String(str)})`);
        }
        const match = URI._RFC3986_RE.exec(str);
        if (!match) {
            throw new Error(`ArgumentError (URI::InvalidURIError: bad URI (is not URI?): ${str})`);
        }
        const scheme = match[2] !== undefined ? match[2] : null;
        const authority = match[4] !== undefined ? match[4] : null;
        const raw_path = match[5] !== undefined ? match[5] : '';
        const query = match[7] !== undefined ? match[7] : null;
        const fragment = match[9] !== undefined ? match[9] : null;

        let userinfo = null;
        let host = null;
        let port = null;
        let registry = null;
        let path = raw_path;
        let opaque = null;

        if (authority !== null) {
            const at_idx = authority.lastIndexOf('@');
            const hostport = at_idx !== -1 ? authority.slice(at_idx + 1) : authority;
            if (at_idx !== -1) {
                userinfo = authority.slice(0, at_idx);
            }
            if (hostport.startsWith('[')) {
                const bracket_end = hostport.indexOf(']');
                if (bracket_end === -1) {
                    throw new Error(`ArgumentError (URI::InvalidURIError: bad host in URI: ${str})`);
                }
                host = hostport.slice(0, bracket_end + 1);
                const rest = hostport.slice(bracket_end + 1);
                if (rest.startsWith(':') && rest.length > 1) {
                    port = rest.slice(1);
                }
            } else {
                const colon_idx = hostport.lastIndexOf(':');
                if (colon_idx !== -1) {
                    host = hostport.slice(0, colon_idx);
                    const p = hostport.slice(colon_idx + 1);
                    port = p.length > 0 ? p : null;
                } else {
                    host = hostport;
                }
            }
            if (host === '') {
                host = null;
            }
        } else if (scheme !== null && !raw_path.startsWith('/') && raw_path.length > 0) {
            opaque = raw_path;
            path = null;
        }

        return [scheme, userinfo, host, port, registry, path, opaque, query, fragment];
    }

    /**
     * Parses a URI string and returns a `URI` instance.
     *
     * @example
     *
     * RubyNice.URI.parse('https://example.com/a?x=1').getHost(); // => 'example.com'
     *
     * @param {string} str
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-parse
     */
    static parse(str) {
        return new URI(str);
    }

    /**
     * Joins one or more URI strings or `URI` instances into a single `URI` instance.
     *
     * @example
     *
     * RubyNice.URI.join('https://example.com/a/b', '../c', 'd').toS();
     * // => 'https://example.com/d'
     *
     * @param {...(string|URI)} uris
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-join
     */
    static join(...uris) {
        if (uris.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1+))');
        }
        let acc = uris[0] instanceof URI ? uris[0]._clone() : URI.parse(uris[0]);
        for (let i = 1; i < uris.length; ++i) {
            acc = acc.merge(uris[i]);
        }
        return acc;
    }

    /**
     * Encodes an array of `[key, value]` pairs or a plain object as `application/x-www-form-urlencoded`.
     *
     * @example
     *
     * RubyNice.URI.encodeWwwForm([['q', 'ruby nice'], ['tag', 'a'], ['tag', null]]);
     * // => 'q=ruby+nice&tag=a&tag'
     *
     * @param {Array<Array<any>>|Object} enum_or_obj
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-encode_www_form
     */
    static encodeWwwForm(enum_or_obj) {
        const self = URI;
        const parts = [];
        if (Array.isArray(enum_or_obj)) {
            for (let i = 0; i < enum_or_obj.length; ++i) {
                const pair = enum_or_obj[i];
                const k = self.encodeWwwFormComponent(String(pair[0]));
                const v = pair.length < 2 || pair[1] === null || pair[1] === undefined ? null : pair[1];
                if (v === null) {
                    parts.push(k);
                } else if (Array.isArray(v)) {
                    for (let j = 0; j < v.length; ++j) {
                        parts.push(v[j] === null || v[j] === undefined ? k : `${k}=${self.encodeWwwFormComponent(String(v[j]))}`);
                    }
                } else {
                    parts.push(`${k}=${self.encodeWwwFormComponent(String(v))}`);
                }
            }
        } else if (Typifier.isObject(enum_or_obj)) {
            const keys = Object.keys(enum_or_obj);
            for (let i = 0; i < keys.length; ++i) {
                const key = keys[i];
                const k = self.encodeWwwFormComponent(key);
                const v = enum_or_obj[key];
                if (v === null || v === undefined) {
                    parts.push(k);
                } else if (Array.isArray(v)) {
                    for (let j = 0; j < v.length; ++j) {
                        parts.push(v[j] === null || v[j] === undefined ? k : `${k}=${self.encodeWwwFormComponent(String(v[j]))}`);
                    }
                } else {
                    parts.push(`${k}=${self.encodeWwwFormComponent(String(v))}`);
                }
            }
        } else {
            throw new Error(`TypeError (expected Array or plain Object, got ${Typifier.getType(enum_or_obj)})`);
        }
        return parts.join('&');
    }

    /**
     * Decodes an `application/x-www-form-urlencoded` string into an array of `[key, value]` tuples.
     *
     * @example
     *
     * RubyNice.URI.decodeWwwForm('q=ruby+nice&flag&tag=a&tag=b');
     * // => [['q', 'ruby nice'], ['flag', ''], ['tag', 'a'], ['tag', 'b']]
     *
     * @param {string} str
     * @returns {Array<Array<string>>}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-decode_www_form
     */
    static decodeWwwForm(str) {
        const self = URI;
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
        if (str.length === 0) {
            return [];
        } else {
            const pairs = str.split('&');
            const out = [];
            for (let i = 0; i < pairs.length; ++i) {
                const pair = pairs[i];
                const eq_idx = pair.indexOf('=');
                if (eq_idx === -1) {
                    out.push([self.decodeWwwFormComponent(pair), '']);
                } else {
                    out.push([
                        self.decodeWwwFormComponent(pair.slice(0, eq_idx)),
                        self.decodeWwwFormComponent(pair.slice(eq_idx + 1)),
                    ]);
                }
            }
            return out;
        }
    }

    /**
     * Encodes a single `application/x-www-form-urlencoded` component (spaces become `+`, `*` preserved like Ruby).
     *
     * @example
     *
     * RubyNice.URI.encodeWwwFormComponent('a b+c/d*e');
     * // => 'a+b%2Bc%2Fd*e'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-encode_www_form_component
     */
    static encodeWwwFormComponent(str) {
        return URI._encodeComponent(String(str), true, true);
    }

    /**
     * Decodes a single `application/x-www-form-urlencoded` component (`+` becomes space).
     *
     * @example
     *
     * RubyNice.URI.decodeWwwFormComponent('a+b%2Bc%2Fd');
     * // => 'a b+c/d'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-decode_www_form_component
     */
    static decodeWwwFormComponent(str) {
        return URI._decodeComponent(String(str), true);
    }

    /**
     * Percent-encodes a URI component (spaces become `%20`, `*` preserved like Ruby 4.0).
     *
     * @example
     *
     * RubyNice.URI.encodeUriComponent('a b+c/d*e');
     * // => 'a%20b%2Bc%2Fd*e'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-encode_uri_component
     */
    static encodeUriComponent(str) {
        return URI._encodeComponent(String(str), false, true);
    }

    /**
     * Decodes a percent-encoded URI component (`+` stays literal).
     *
     * @example
     *
     * RubyNice.URI.decodeUriComponent('a%20b%2Bc+e');
     * // => 'a b+c+e'
     *
     * @param {string} str
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-decode_uri_component
     */
    static decodeUriComponent(str) {
        return URI._decodeComponent(String(str), false);
    }

    /**
     * Extracts URI substrings from text, optionally filtered by scheme names.
     *
     * @example
     *
     * RubyNice.URI.extract('see https://a.com and http://b.org/x!', ['http', 'https']);
     * // => ['https://a.com', 'http://b.org/x!']
     *
     * @param {string} str
     * @param {string[]} [schemes]
     * @returns {string[]}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-extract
     */
    static extract(str, schemes) {
        const self = URI;
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
        const re = self.regexp(schemes);
        const global_re = new RegExp(re.source, 'gi');
        const matches = str.match(global_re);
        return matches ? matches : [];
    }

    /**
     * Returns a `RegExp` matching URIs, optionally restricted to the given scheme list.
     *
     * @example
     *
     * RubyNice.URI.regexp(['http', 'https']).test('https://example.com'); // => true
     *
     * @param {string[]} [schemes]
     * @returns {RegExp}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-regexp
     */
    static regexp(schemes) {
        if (Array.isArray(schemes) && schemes.length > 0) {
            const escaped = schemes.map((s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
            return new RegExp(`(?:${escaped}):[^\\s"'<>]+`, 'i');
        } else {
            return /[a-zA-Z][a-zA-Z0-9+.-]*:[^\s"'<>]+/;
        }
    }

    /**
     * Returns a map of known URI scheme names (upper-case) to `URI`.
     *
     * @example
     *
     * Object.keys(RubyNice.URI.schemeList()).includes('HTTPS'); // => true
     *
     * @returns {Object<string, Function>}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-scheme_list
     */
    static schemeList() {
        const schemes = {};
        const names = Object.keys(URI._DEFAULT_PORTS);
        for (let i = 0; i < names.length; ++i) {
            schemes[names[i].toUpperCase()] = URI;
        }
        return schemes;
    }

    /**
     * Returns the encoding name used by `URI` (`'UTF-8'`).
     *
     * @example
     *
     * RubyNice.URI.getEncoding(); // => 'UTF-8'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI.html#method-c-get_encoding
     */
    static getEncoding() {
        return 'UTF-8';
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-scheme
     */
    getScheme() { return this._scheme; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-scheme-3D
     */
    setScheme(val) { this._scheme = val; return val; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-userinfo
     */
    getUserinfo() { return this._userinfo; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-userinfo-3D
     */
    setUserinfo(val) { this._userinfo = val; return val; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-user
     */
    getUser() {
        if (this._userinfo === null) {
            return null;
        } else {
            const idx = this._userinfo.indexOf(':');
            return idx === -1 ? this._userinfo : this._userinfo.slice(0, idx);
        }
    }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-user-3D
     */
    setUser(val) {
        const pass = this.getPassword();
        if (val === null || val === undefined) {
            this._userinfo = null;
        } else {
            this._userinfo = pass !== null ? `${val}:${pass}` : String(val);
        }
        return val;
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-decoded_user
     */
    getDecodedUser() {
        const u = this.getUser();
        return u === null ? null : URI.decodeUriComponent(u);
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-password
     */
    getPassword() {
        if (this._userinfo === null) {
            return null;
        } else {
            const idx = this._userinfo.indexOf(':');
            return idx === -1 ? null : this._userinfo.slice(idx + 1);
        }
    }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-password-3D
     */
    setPassword(val) {
        const user = this.getUser() || '';
        this._userinfo = val === null || val === undefined ? (user === '' ? null : user) : `${user}:${val}`;
        return val;
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-decoded_password
     */
    getDecodedPassword() {
        const p = this.getPassword();
        return p === null ? null : URI.decodeUriComponent(p);
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-host
     */
    getHost() { return this._host; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-host-3D
     */
    setHost(val) { this._host = val; return val; }

    /**
     * Returns host without surrounding brackets for IPv6 literals.
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-hostname
     */
    getHostname() {
        if (this._host === null) {
            return null;
        } else if (this._host.startsWith('[') && this._host.endsWith(']')) {
            return this._host.slice(1, -1);
        } else {
            return this._host;
        }
    }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-hostname-3D
     */
    setHostname(val) {
        if (val !== null && val !== undefined && val.includes(':') && !val.startsWith('[')) {
            this._host = `[${val}]`;
        } else {
            this._host = val;
        }
        return val;
    }

    /**
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-port
     */
    getPort() {
        return this._port !== null ? this._port : this.getDefaultPort();
    }
    /**
     * @param {number|string|null} val
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-port-3D
     */
    setPort(val) {
        this._port = val === null || val === undefined ? null : parseInt(String(val), 10);
        return this._port;
    }

    /**
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-default_port
     */
    getDefaultPort() {
        if (this._scheme === null) {
            return null;
        } else {
            const key = this._scheme.toLowerCase();
            return Object.prototype.hasOwnProperty.call(URI._DEFAULT_PORTS, key) ? URI._DEFAULT_PORTS[key] : null;
        }
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-registry
     */
    getRegistry() { return this._registry; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-registry-3D
     */
    setRegistry(val) { this._registry = val; return val; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-path
     */
    getPath() { return this._path; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-path-3D
     */
    setPath(val) { this._path = val === null || val === undefined ? '' : String(val); return this._path; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-opaque
     */
    getOpaque() { return this._opaque; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-opaque-3D
     */
    setOpaque(val) { this._opaque = val; return val; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-query
     */
    getQuery() { return this._query; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-query-3D
     */
    setQuery(val) { this._query = val; return val; }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-fragment
     */
    getFragment() { return this._fragment; }
    /**
     * @param {string|null} val
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-fragment-3D
     */
    setFragment(val) { this._fragment = val; return val; }

    /**
     * Returns the authority string (`[userinfo@]host[:port]`), or `null` if absent.
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-authority
     */
    getAuthority() {
        if (this._host === null) {
            return null;
        } else {
            let auth = '';
            if (this._userinfo !== null) {
                auth += `${this._userinfo}@`;
            }
            auth += this._host;
            if (this._port !== null && this._port !== this.getDefaultPort()) {
                auth += `:${this._port}`;
            }
            return auth;
        }
    }

    /**
     * Returns the list of component names for this URI.
     *
     * @returns {string[]}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-component
     */
    getComponent() {
        return ['scheme', 'userinfo', 'host', 'port', 'registry', 'path', 'opaque', 'query', 'fragment'];
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-absolute-3F
     */
    isAbsolute() {
        return this._scheme !== null;
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-absolute
     */
    absolute() {
        return this.isAbsolute();
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-relative-3F
     */
    isRelative() {
        return this._scheme === null;
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-hierarchical-3F
     */
    isHierarchical() {
        return this._opaque === null;
    }

    /**
     * Returns a new `URI` resulting from merging `other` onto this URI (RFC 3986).
     *
     * @example
     *
     * RubyNice.URI.parse('https://example.com/a/b').merge('c?q=1').toS();
     * // => 'https://example.com/a/c?q=1'
     *
     * @param {string|URI} other
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-merge
     */
    merge(other) {
        const ref = other instanceof URI ? other : URI.parse(other);
        const result = this._clone();
        if (ref._scheme !== null) {
            return ref._clone();
        } else if (ref._host !== null) {
            result._userinfo = ref._userinfo;
            result._host = ref._host;
            result._port = ref._port;
            result._path = URI._removeDotSegments(ref._path || '');
            result._query = ref._query;
            result._fragment = ref._fragment;
            return result;
        } else {
            if (!ref._path) {
                result._query = ref._query !== null ? ref._query : this._query;
            } else if (ref._path.startsWith('/')) {
                result._path = URI._removeDotSegments(ref._path);
                result._query = ref._query;
            } else {
                const base_path = this._path || '';
                const slash_idx = base_path.lastIndexOf('/');
                const merged = slash_idx === -1 ? `/${ref._path}` : `${base_path.slice(0, slash_idx + 1)}${ref._path}`;
                result._path = URI._removeDotSegments(merged);
                result._query = ref._query;
            }
            result._fragment = ref._fragment;
            return result;
        }
    }

    /**
     * Mutates this URI in place by merging `other`, returning `this`.
     *
     * @param {string|URI} other
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-merge-21
     */
    mergeBang(other) {
        const merged = this.merge(other);
        this._copyFrom(merged);
        return this;
    }

    /**
     * Returns a normalized copy (lowercased scheme/host, default port stripped, empty path set to `/` when host present).
     *
     * @example
     *
     * RubyNice.URI.parse('HTTPS://Example.COM:443').normalize().toS();
     * // => 'https://example.com/'
     *
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-normalize
     */
    normalize() {
        const copy = this._clone();
        copy.normalizeBang();
        return copy;
    }

    /**
     * Normalizes this URI in place and returns `this`.
     *
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-normalize-21
     */
    normalizeBang() {
        if (this._scheme !== null) {
            this._scheme = this._scheme.toLowerCase();
        }
        if (this._host !== null) {
            this._host = this._host.toLowerCase();
            if (this._path === '' || this._path === null) {
                this._path = '/';
            }
        }
        if (this._port !== null && this._port === this.getDefaultPort()) {
            this._port = null;
        }
        return this;
    }

    /**
     * Returns a relative `URI` representing the route from `src` to `this`.
     *
     * @example
     *
     * RubyNice.URI.parse('https://example.com/a/b/c').routeFrom('https://example.com/a/d').toS();
     * // => 'b/c'
     *
     * @param {string|URI} src
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-route_from
     */
    routeFrom(src) {
        const base = src instanceof URI ? src : URI.parse(src);
        if (
            (this._scheme || '').toLowerCase() !== (base._scheme || '').toLowerCase() ||
            (this._host || '').toLowerCase() !== (base._host || '').toLowerCase() ||
            this.getPort() !== base.getPort()
        ) {
            return this._clone();
        } else {
            const target_parts = (this._path || '/').split('/').slice(1);
            const base_parts = (base._path || '/').split('/').slice(1);
            base_parts.pop();
            let common = 0;
            while (common < target_parts.length && common < base_parts.length && target_parts[common] === base_parts[common]) {
                common += 1;
            }
            const up = new Array(Math.max(0, base_parts.length - common)).fill('..');
            const down = target_parts.slice(common);
            const rel_path = [...up, ...down].join('/') || './';
            return new URI({ path: rel_path, query: this._query, fragment: this._fragment });
        }
    }

    /**
     * Returns a relative `URI` representing the route from `this` to `dst`.
     *
     * @example
     *
     * RubyNice.URI.parse('https://example.com/a/d').routeTo('https://example.com/a/b/c').toS();
     * // => 'b/c'
     *
     * @param {string|URI} dst
     * @returns {URI}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-route_to
     */
    routeTo(dst) {
        const target = dst instanceof URI ? dst : URI.parse(dst);
        return target.routeFrom(this);
    }

    /**
     * Returns the selected URI component values in order.
     *
     * @example
     *
     * RubyNice.URI.parse('https://example.com/a?x=1').select('scheme', 'host', 'path');
     * // => ['https', 'example.com', '/a']
     *
     * @param {...string} components
     * @returns {Array<string|number|null>}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-select
     */
    select(...components) {
        const getters = {
            scheme: () => this._scheme,
            userinfo: () => this._userinfo,
            user: () => this.getUser(),
            password: () => this.getPassword(),
            host: () => this._host,
            hostname: () => this.getHostname(),
            port: () => this.getPort(),
            registry: () => this._registry,
            path: () => this._path,
            opaque: () => this._opaque,
            query: () => this._query,
            fragment: () => this._fragment,
        };
        return components.map((comp) => {
            if (!Object.prototype.hasOwnProperty.call(getters, comp)) {
                throw new Error(`ArgumentError (expected one of ${Object.keys(getters).join(', ')}, got ${comp})`);
            }
            return getters[comp]();
        });
    }

    /**
     * Compares this URI with another URI for string equality.
     *
     * @param {*} other
     * @returns {boolean}
     */
    isEqual(other) {
        return other instanceof URI && this.toS() === other.toS();
    }

    /**
     * Returns the serialized URI string.
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-to_s
     */
    toS() {
        let out = '';
        if (this._scheme !== null) {
            out += `${this._scheme}:`;
        }
        if (this._opaque !== null) {
            out += this._opaque;
        } else {
            const auth = this.getAuthority();
            if (auth !== null) {
                out += `//${auth}`;
            }
            if (this._path !== null) {
                out += this._path;
            }
            if (this._query !== null) {
                out += `?${this._query}`;
            }
        }
        if (this._fragment !== null) {
            out += `#${this._fragment}`;
        }
        return out;
    }

    /**
     * Alias for `toS()`.
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/URI/Generic.html#method-i-to_str
     */
    toStr() {
        return this.toS();
    }

    /**
     * @private
     */
    _clone() {
        return new URI({
            scheme: this._scheme,
            userinfo: this._userinfo,
            host: this._host,
            port: this._port,
            registry: this._registry,
            path: this._path,
            opaque: this._opaque,
            query: this._query,
            fragment: this._fragment,
        });
    }

    /**
     * @private
     */
    _copyFrom(other) {
        this._scheme = other._scheme;
        this._userinfo = other._userinfo;
        this._host = other._host;
        this._port = other._port;
        this._registry = other._registry;
        this._path = other._path;
        this._opaque = other._opaque;
        this._query = other._query;
        this._fragment = other._fragment;
    }

    /**
     * @private
     */
    static _removeDotSegments(path) {
        const parts = path.split('/');
        const stack = [];
        const is_abs = path.startsWith('/');
        const trailing_slash = path.endsWith('/');
        for (let i = 0; i < parts.length; ++i) {
            const seg = parts[i];
            if (seg === '' || seg === '.') {
                continue;
            } else if (seg === '..') {
                if (stack.length > 0 && stack[stack.length - 1] !== '..') {
                    stack.pop();
                } else if (!is_abs) {
                    stack.push('..');
                }
            } else {
                stack.push(seg);
            }
        }
        let res = (is_abs ? '/' : '') + stack.join('/');
        if (trailing_slash && !res.endsWith('/')) {
            res += '/';
        }
        return res;
    }

    /**
     * @private
     */
    static _encodeComponent(str, space_as_plus, allow_star) {
        const bytes = URI._TEXT_ENCODER.encode(str);
        let out = '';
        for (let i = 0; i < bytes.length; ++i) {
            const b = bytes[i];
            if (
                (b >= 0x41 && b <= 0x5a) ||
                (b >= 0x61 && b <= 0x7a) ||
                (b >= 0x30 && b <= 0x39) ||
                b === 0x2d || b === 0x2e || b === 0x5f || b === 0x7e ||
                (allow_star && b === 0x2a)
            ) {
                out += String.fromCharCode(b);
            } else if (space_as_plus && b === 0x20) {
                out += '+';
            } else {
                out += '%' + b.toString(16).toUpperCase().padStart(2, '0');
            }
        }
        return out;
    }

    /**
     * @private
     */
    static _decodeComponent(str, plus_as_space) {
        const input = plus_as_space ? str.replace(/\+/g, ' ') : str;
        const bytes = [];
        for (let i = 0; i < input.length; ++i) {
            if (input[i] === '%' && i + 2 < input.length && /^[0-9a-fA-F]{2}$/.test(input.slice(i + 1, i + 3))) {
                bytes.push(parseInt(input.slice(i + 1, i + 3), 16));
                i += 2;
            } else {
                const encoded = URI._TEXT_ENCODER.encode(input[i]);
                for (let j = 0; j < encoded.length; ++j) {
                    bytes.push(encoded[j]);
                }
            }
        }
        return URI._TEXT_DECODER.decode(new Uint8Array(bytes));
    }
}

/**
 * @private
 */
URI._RFC3986_RE = /^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;

/**
 * @private
 */
URI._DEFAULT_PORTS = {
    http: 80,
    https: 443,
    ftp: 21,
    ssh: 22,
    ws: 80,
    wss: 443,
};

/**
 * @private
 */
URI._TEXT_ENCODER = new TextEncoder();

/**
 * @private
 */
URI._TEXT_DECODER = new TextDecoder('utf-8');

URI.Generic = URI;
RubyNice.URI = URI;





/**
 * IPAddr provides IPv4 and IPv6 address manipulation using `BigInt` internally,
 * mirroring Ruby 4.0 `IPAddr` in both Node.js and browser environments.
 *
 */
class IPAddr {
    /**
     * Creates a new `IPAddr` from a string (including CIDR or netmask), integer/`bigint`, or another `IPAddr`.
     *
     * @example
     *
     * const net = new RubyNice.IPAddr('192.168.1.0/24');
     * net.isInclude('192.168.1.42'); // => true
     *
     * @param {string|number|bigint|IPAddr} [addr]
     * @param {string|number} [family]
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-new
     */
    constructor(addr = '::', family) {
        if (addr instanceof IPAddr) {
            this._addr = addr._addr;
            this._family = addr._family;
            this._mask_addr = addr._mask_addr;
            this._zone_id = addr._zone_id;
            return;
        }
        this._zone_id = null;
        const norm_family = IPAddr._normalizeFamily(family);
        if (typeof addr === 'number' || typeof addr === 'bigint') {
            const val = typeof addr === 'bigint' ? addr : BigInt(Math.trunc(addr));
            if (val < BigInt(0)) {
                throw new Error('ArgumentError (IPAddr::InvalidAddressError: negative address)');
            }
            if (norm_family === 'AF_INET' || (norm_family === null && val <= IPAddr.IN4MASK)) {
                if (val > IPAddr.IN4MASK) {
                    throw new Error('ArgumentError (IPAddr::InvalidAddressError: invalid IPv4 address)');
                }
                this._family = 'AF_INET';
                this._addr = val;
                this._mask_addr = IPAddr.IN4MASK;
            } else if (val <= IPAddr.IN6MASK) {
                this._family = 'AF_INET6';
                this._addr = val;
                this._mask_addr = IPAddr.IN6MASK;
            } else {
                throw new Error('ArgumentError (IPAddr::InvalidAddressError: invalid address)');
            }
            return;
        }
        if (typeof addr !== 'string') {
            throw new Error(`TypeError (IPAddr::InvalidAddressError: expected string, number, bigint, or IPAddr, got ${Typifier.getType(addr)})`);
        }
        const trimmed = addr.trim();
        const slash_idx = trimmed.indexOf('/');
        let addr_part = slash_idx === -1 ? trimmed : trimmed.slice(0, slash_idx);
        const mask_part = slash_idx === -1 ? null : trimmed.slice(slash_idx + 1);
        const zone_idx = addr_part.indexOf('%');
        if (zone_idx !== -1) {
            this._zone_id = addr_part.slice(zone_idx);
            addr_part = addr_part.slice(0, zone_idx);
        }
        if (norm_family === 'AF_INET' || (norm_family === null && !addr_part.includes(':'))) {
            this._family = 'AF_INET';
            this._addr = IPAddr._parseIpv4(addr_part);
            this._mask_addr = mask_part !== null ? IPAddr._parseMask(mask_part, 'AF_INET') : IPAddr.IN4MASK;
            this._addr = this._addr & this._mask_addr;
        } else {
            this._family = 'AF_INET6';
            this._addr = IPAddr._parseIpv6(addr_part);
            this._mask_addr = mask_part !== null ? IPAddr._parseMask(mask_part, 'AF_INET6') : IPAddr.IN6MASK;
            this._addr = this._addr & this._mask_addr;
        }
    }

    /**
     * Ruby-idiomatic factory alias for `new RubyNice.IPAddr(...)`.
     *
     * @param {string|number|bigint|IPAddr} [addr]
     * @param {string|number} [family]
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-new
     */
    static new(addr = '::', family) {
        return new IPAddr(addr, family);
    }

    /**
     * Creates an `IPAddr` from a 4-byte (IPv4) or 16-byte (IPv6) network-byte-order `Uint8Array`.
     *
     * @example
     *
     * RubyNice.IPAddr.newNtoh(new Uint8Array([127, 0, 0, 1])).toS(); // => '127.0.0.1'
     *
     * @param {Uint8Array} bytes
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-new_ntoh
     */
    static newNtoh(bytes) {
        return new IPAddr(IPAddr.ntop(bytes));
    }

    /**
     * Converts a 4-byte (IPv4) or 16-byte (IPv6) network-byte-order `Uint8Array` into a string.
     *
     * @example
     *
     * RubyNice.IPAddr.ntop(new Uint8Array([127, 0, 0, 1])); // => '127.0.0.1'
     *
     * @param {Uint8Array} bytes
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-c-ntop
     */
    static ntop(bytes) {
        if (!(bytes instanceof Uint8Array)) {
            throw new Error(`TypeError (expected Uint8Array, got ${Typifier.getType(bytes)})`);
        } else if (bytes.length === 4) {
            return `${bytes[0]}.${bytes[1]}.${bytes[2]}.${bytes[3]}`;
        } else if (bytes.length === 16) {
            const groups = [];
            for (let i = 0; i < 16; i += 2) {
                const word = (bytes[i] << 8) | bytes[i + 1];
                groups.push(word.toString(16).padStart(4, '0'));
            }
            return groups.join(':');
        } else {
            throw new Error('ArgumentError (IPAddr::AddressFamilyError: unsupported address length)');
        }
    }

    /**
     * Returns `'AF_INET'` for IPv4 or `'AF_INET6'` for IPv6.
     *
     * **Difference to Ruby:** Returns string family labels (`'AF_INET'` / `'AF_INET6'`)
     * instead of OS-dependent numeric `Socket::AF_*` constants.
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-family
     */
    getFamily() {
        return this._family;
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4-3F
     */
    isIpv4() { return this._family === 'AF_INET'; }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv6-3F
     */
    isIpv6() { return this._family === 'AF_INET6'; }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-loopback-3F
     */
    isLoopback() {
        if (this.isIpv4()) {
            return (this._addr & BigInt('0xff000000')) === BigInt('0x7f000000');
        } else {
            return this._addr === BigInt(1);
        }
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-private-3F
     */
    isPrivate() {
        if (this.isIpv4()) {
            return (
                (this._addr >= BigInt('0x0a000000') && this._addr <= BigInt('0x0affffff')) ||
                (this._addr >= BigInt('0xac100000') && this._addr <= BigInt('0xac1fffff')) ||
                (this._addr >= BigInt('0xc0a80000') && this._addr <= BigInt('0xc0a8ffff'))
            );
        } else {
            const first_byte = this._addr >> BigInt(120);
            return first_byte === BigInt('0xfc') || first_byte === BigInt('0xfd');
        }
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-link_local-3F
     */
    isLinkLocal() {
        if (this.isIpv4()) {
            return (this._addr & BigInt('0xffff0000')) === BigInt('0xa9fe0000');
        } else {
            return (this._addr >> BigInt(118)) === BigInt('0x3fa');
        }
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_mapped-3F
     */
    isIpv4Mapped() {
        return this.isIpv6() && (this._addr >> BigInt(32)) === BigInt('0xffff');
    }

    /**
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_compat-3F
     */
    isIpv4Compat() {
        return this.isIpv6() && (this._addr >> BigInt(32)) === BigInt(0) && this._addr !== BigInt(0) && this._addr !== BigInt(1);
    }

    /**
     * Returns `true` if `other` is contained inside this network/address block.
     *
     * @param {string|number|bigint|IPAddr} other
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-include-3F
     */
    isInclude(other) {
        const target = other instanceof IPAddr ? other : new IPAddr(other);
        if (this._family !== target._family) {
            return false;
        } else {
            const end_mask = this._fullMask();
            const net_start = this._addr & this._mask_addr;
            const net_end = net_start | (end_mask ^ this._mask_addr);
            const t_start = target._addr & target._mask_addr;
            const t_end = t_start | (end_mask ^ target._mask_addr);
            return t_start >= net_start && t_end <= net_end;
        }
    }

    /**
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-prefix
     */
    getPrefix() {
        const bits = this.isIpv4() ? 32 : 128;
        let m = this._mask_addr;
        let count = 0;
        for (let i = bits - 1; i >= 0; --i) {
            if (((m >> BigInt(i)) & BigInt(1)) === BigInt(1)) {
                count += 1;
            } else {
                break;
            }
        }
        return count;
    }

    /**
     * @param {number} len
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-prefix-3D
     */
    setPrefix(len) {
        this._mask_addr = IPAddr._maskFromPrefix(len, this._family);
        this._addr = this._addr & this._mask_addr;
        return len;
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-netmask
     */
    getNetmask() {
        return IPAddr._formatAddr(this._mask_addr, this._family);
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-wildcard_mask
     */
    getWildcardMask() {
        return IPAddr._formatAddr(this._fullMask() ^ this._mask_addr, this._family);
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-cidr
     */
    cidr() {
        return `${this.toS()}/${this.getPrefix()}`;
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_s
     */
    toS() {
        const base = IPAddr._formatAddr(this._addr, this._family);
        return this._zone_id ? `${base}${this._zone_id}` : base;
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_string
     */
    toString() {
        if (this.isIpv4()) {
            return IPAddr._formatAddr(this._addr, 'AF_INET');
        } else {
            const hex = this._addr.toString(16).padStart(32, '0');
            const groups = [];
            for (let i = 0; i < 32; i += 4) {
                groups.push(hex.slice(i, i + 4));
            }
            return groups.join(':');
        }
    }

    /**
     * Returns the numeric integer value of the address (`number` for IPv4, `bigint` for IPv6).
     *
     * **Difference to Ruby:** Returns a JS `number` for 32-bit IPv4 addresses and a `bigint`
     * for 128-bit IPv6 addresses to avoid IEEE-754 precision loss.
     *
     * @returns {number|bigint}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_i
     */
    toI() {
        return this.isIpv4() ? Number(this._addr) : this._addr;
    }

    /**
     * Returns the network-byte-order representation as a 4-byte or 16-byte `Uint8Array`.
     *
     * @returns {Uint8Array}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-hton
     */
    hton() {
        const len = this.isIpv4() ? 4 : 16;
        const out = new Uint8Array(len);
        let v = this._addr;
        for (let i = len - 1; i >= 0; --i) {
            out[i] = Number(v & BigInt('0xff'));
            v = v >> BigInt(8);
        }
        return out;
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-reverse
     */
    reverse() {
        if (this.isIpv4()) {
            return IPAddr._formatAddr(this._addr, 'AF_INET').split('.').reverse().join('.') + '.in-addr.arpa';
        } else {
            return this.ip6Arpa();
        }
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ip6_arpa
     */
    ip6Arpa() {
        if (!this.isIpv6()) {
            throw new Error('ArgumentError (IPAddr::InvalidAddressError: not an IPv6 address)');
        } else {
            return this._addr.toString(16).padStart(32, '0').split('').reverse().join('.') + '.ip6.arpa';
        }
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ip6_int
     */
    ip6Int() {
        if (!this.isIpv6()) {
            throw new Error('ArgumentError (IPAddr::InvalidAddressError: not an IPv6 address)');
        } else {
            return this._addr.toString(16).padStart(32, '0').split('').reverse().join('.') + '.ip6.int';
        }
    }

    /**
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-zone_id
     */
    getZoneId() {
        return this._zone_id;
    }

    /**
     * @param {string|null} zone
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-zone_id-3D
     */
    setZoneId(zone) {
        if (zone === null || zone === undefined || zone === '') {
            this._zone_id = null;
        } else {
            const z = String(zone);
            this._zone_id = z.startsWith('%') ? z : `%${z}`;
        }
        return this._zone_id;
    }

    /**
     * Returns a new `IPAddr` masked with `prefixlen_or_mask`.
     *
     * @param {number|string} prefixlen_or_mask
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-mask
     */
    mask(prefixlen_or_mask) {
        const copy = new IPAddr(this);
        copy._mask_addr = IPAddr._parseMask(String(prefixlen_or_mask), this._family);
        copy._addr = copy._addr & copy._mask_addr;
        return copy;
    }

    /**
     * Returns the next IP address.
     *
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-succ
     */
    succ() {
        const full = this._fullMask();
        const next_val = (this._addr + BigInt(1)) & full;
        return IPAddr._fromBigInt(next_val, this._family, full);
    }

    /**
     * Returns a `RubyNice.Range` spanning from the first to the last address in this network block.
     *
     * @returns {RubyNiceRange}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_range
     */
    toRange() {
        const full = this._fullMask();
        const start = this._addr & this._mask_addr;
        const end = start | (full ^ this._mask_addr);
        return new RubyNiceRange(
            IPAddr._fromBigInt(start, this._family, full),
            IPAddr._fromBigInt(end, this._family, full)
        );
    }

    /**
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_mapped
     */
    ipv4Mapped() {
        if (!this.isIpv4()) {
            throw new Error('ArgumentError (IPAddr::InvalidAddressError: not an IPv4 address)');
        } else {
            return IPAddr._fromBigInt(BigInt('0xffff00000000') | this._addr, 'AF_INET6', (this._mask_addr | (BigInt('0xffffffffffffffffffffffff') << BigInt(32))) & IPAddr.IN6MASK);
        }
    }

    /**
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-ipv4_compat
     */
    ipv4Compat() {
        if (!this.isIpv4()) {
            throw new Error('ArgumentError (IPAddr::InvalidAddressError: not an IPv4 address)');
        } else {
            return IPAddr._fromBigInt(this._addr, 'AF_INET6', (this._mask_addr | (BigInt('0xffffffffffffffffffffffff') << BigInt(32))) & IPAddr.IN6MASK);
        }
    }

    /**
     * Converts an IPv4-mapped IPv6 address back to a native IPv4 `IPAddr`, or returns a copy of `this`.
     *
     * @returns {IPAddr}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-native
     */
    native() {
        if (this.isIpv4Mapped()) {
            return IPAddr._fromBigInt(this._addr & IPAddr.IN4MASK, 'AF_INET', this._mask_addr & IPAddr.IN4MASK);
        } else {
            return new IPAddr(this);
        }
    }

    /**
     * Bitwise AND with another `IPAddr` or integer mask.
     *
     * @param {IPAddr|number|bigint} other
     * @returns {IPAddr}
     */
    and(other) {
        const val = other instanceof IPAddr ? other._addr : BigInt(other);
        return IPAddr._fromBigInt((this._addr & val) & this._fullMask(), this._family, this._fullMask());
    }

    /**
     * Bitwise OR with another `IPAddr` or integer mask.
     *
     * @param {IPAddr|number|bigint} other
     * @returns {IPAddr}
     */
    or(other) {
        const val = other instanceof IPAddr ? other._addr : BigInt(other);
        return IPAddr._fromBigInt((this._addr | val) & this._fullMask(), this._family, this._fullMask());
    }

    /**
     * Bitwise complement within the address family width.
     *
     * @returns {IPAddr}
     */
    not() {
        const full = this._fullMask();
        return IPAddr._fromBigInt(full ^ this._addr, this._family, full);
    }

    /**
     * Bitwise right shift.
     *
     * @param {number} bits
     * @returns {IPAddr}
     */
    shiftRight(bits) {
        return IPAddr._fromBigInt((this._addr >> BigInt(bits)) & this._fullMask(), this._family, this._fullMask());
    }

    /**
     * Bitwise left shift.
     *
     * @param {number} bits
     * @returns {IPAddr}
     */
    shiftLeft(bits) {
        return IPAddr._fromBigInt((this._addr << BigInt(bits)) & this._fullMask(), this._family, this._fullMask());
    }

    /**
     * Compares this `IPAddr` with another (`-1`, `0`, `1`).
     *
     * @param {IPAddr} other
     * @returns {number}
     */
    compare(other) {
        if (!(other instanceof IPAddr)) {
            throw new Error(`ArgumentError (cannot compare IPAddr with ${Typifier.getType(other)})`);
        } else if (this._family !== other._family) {
            return this._family < other._family ? -1 : 1;
        } else if (this._addr !== other._addr) {
            return this._addr < other._addr ? -1 : 1;
        } else if (this._mask_addr !== other._mask_addr) {
            return this._mask_addr < other._mask_addr ? -1 : 1;
        } else {
            return 0;
        }
    }

    /**
     * Internal comparable hook used by `RubyNice.Range`.
     *
     * @param {IPAddr} other
     * @returns {number}
     * @private
     */
    _compareTo(other) {
        return this.compare(other);
    }

    /**
     * @param {*} other
     * @returns {boolean}
     */
    isEqual(other) {
        return other instanceof IPAddr && this.compare(other) === 0 && this._zone_id === other._zone_id;
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-as_json
     */
    asJson() {
        return this.toS();
    }

    /**
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IPAddr.html#method-i-to_json
     */
    toJson() {
        return JSON.stringify(this.toS());
    }

    /**
     * @private
     */
    _fullMask() {
        return this.isIpv4() ? IPAddr.IN4MASK : IPAddr.IN6MASK;
    }

    /**
     * @private
     */
    static _fromBigInt(addr, family, mask_addr) {
        const inst = Object.create(IPAddr.prototype);
        inst._addr = addr;
        inst._family = family;
        inst._mask_addr = mask_addr;
        inst._zone_id = null;
        return inst;
    }

    /**
     * @private
     */
    static _normalizeFamily(family) {
        if (family === undefined || family === null) {
            return null;
        } else if (family === 'AF_INET' || family === 2 || family === 4) {
            return 'AF_INET';
        } else if (family === 'AF_INET6' || family === 10 || family === 30 || family === 6) {
            return 'AF_INET6';
        } else {
            throw new Error(`ArgumentError (IPAddr::AddressFamilyError: unsupported address family ${family})`);
        }
    }

    /**
     * @private
     */
    static _maskFromPrefix(prefix, family) {
        const bits = family === 'AF_INET' ? 32 : 128;
        if (typeof prefix !== 'number' || !Number.isInteger(prefix) || prefix < 0 || prefix > bits) {
            throw new Error(`ArgumentError (IPAddr::InvalidPrefixError: invalid prefix ${prefix})`);
        } else if (prefix === 0) {
            return BigInt(0);
        } else {
            const full = family === 'AF_INET' ? IPAddr.IN4MASK : IPAddr.IN6MASK;
            return (full << BigInt(bits - prefix)) & full;
        }
    }

    /**
     * @private
     */
    static _parseMask(mask_str, family) {
        if (/^[0-9]+$/.test(mask_str)) {
            return IPAddr._maskFromPrefix(parseInt(mask_str, 10), family);
        } else if (family === 'AF_INET') {
            return IPAddr._parseIpv4(mask_str);
        } else {
            return IPAddr._parseIpv6(mask_str);
        }
    }

    /**
     * @private
     */
    static _parseIpv4(str) {
        const parts = str.split('.');
        if (parts.length !== 4) {
            throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv4 address: ${str})`);
        }
        let val = BigInt(0);
        for (let i = 0; i < 4; ++i) {
            if (!/^[0-9]+$/.test(parts[i])) {
                throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv4 address: ${str})`);
            }
            const octet = parseInt(parts[i], 10);
            if (octet < 0 || octet > 255) {
                throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv4 address: ${str})`);
            }
            val = (val << BigInt(8)) | BigInt(octet);
        }
        return val;
    }

    /**
     * @private
     */
    static _parseIpv6(str) {
        let s = str;
        if (s.includes('.')) {
            const last_colon = s.lastIndexOf(':');
            const v4_part = IPAddr._parseIpv4(s.slice(last_colon + 1));
            const hi = Number((v4_part >> BigInt(16)) & BigInt('0xffff')).toString(16);
            const lo = Number(v4_part & BigInt('0xffff')).toString(16);
            s = `${s.slice(0, last_colon)}:${hi}:${lo}`;
        }
        const halves = s.split('::');
        if (halves.length > 2) {
            throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv6 address: ${str})`);
        }
        let groups;
        if (halves.length === 2) {
            const left = halves[0] === '' ? [] : halves[0].split(':');
            const right = halves[1] === '' ? [] : halves[1].split(':');
            const missing = 8 - left.length - right.length;
            if (missing < 0) {
                throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv6 address: ${str})`);
            }
            groups = [...left, ...new Array(missing).fill('0'), ...right];
        } else {
            groups = s.split(':');
            if (groups.length !== 8) {
                throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv6 address: ${str})`);
            }
        }
        let val = BigInt(0);
        for (let i = 0; i < 8; ++i) {
            if (!/^[0-9a-fA-F]{1,4}$/.test(groups[i])) {
                throw new Error(`ArgumentError (IPAddr::InvalidAddressError: invalid IPv6 address: ${str})`);
            }
            val = (val << BigInt(16)) | BigInt(parseInt(groups[i], 16));
        }
        return val;
    }

    /**
     * @private
     */
    static _formatAddr(addr, family) {
        if (family === 'AF_INET') {
            return [
                Number((addr >> BigInt(24)) & BigInt('0xff')),
                Number((addr >> BigInt(16)) & BigInt('0xff')),
                Number((addr >> BigInt(8)) & BigInt('0xff')),
                Number(addr & BigInt('0xff')),
            ].join('.');
        } else {
            const groups = [];
            for (let i = 7; i >= 0; --i) {
                groups.push(Number((addr >> BigInt(i * 16)) & BigInt('0xffff')).toString(16));
            }
            let best_start = -1;
            let best_len = 0;
            let cur_start = -1;
            let cur_len = 0;
            for (let i = 0; i < 8; ++i) {
                if (groups[i] === '0') {
                    if (cur_start === -1) {
                        cur_start = i;
                        cur_len = 1;
                    } else {
                        cur_len += 1;
                    }
                    if (cur_len > best_len) {
                        best_start = cur_start;
                        best_len = cur_len;
                    }
                } else {
                    cur_start = -1;
                    cur_len = 0;
                }
            }
            if (best_len >= 2) {
                const left = groups.slice(0, best_start).join(':');
                const right = groups.slice(best_start + best_len).join(':');
                return `${left}::${right}`;
            } else {
                return groups.join(':');
            }
        }
    }
}

IPAddr.IN4MASK = BigInt('0xffffffff');
IPAddr.IN6MASK = (BigInt(1) << BigInt(128)) - BigInt(1);

RubyNice.IPAddr = IPAddr;





/**
 * In-memory pseudo-I/O object mirroring Ruby 4.0 `StringIO`.
 *
 * Works in both Node.js and browser environments and integrates directly with
 * `FileUtils.compareStream()` and `FileUtils.copyStream()` via synchronous `read(size)` and `write(chunk)`.
 *
 */
class StringIO {
    /**
     * Creates a new `StringIO` instance backed by `str`.
     *
     * @example
     *
     * const sio = new RubyNice.StringIO('hello\nworld\n');
     * sio.gets(); // => 'hello\n'
     *
     * @param {string|Uint8Array} [str='']
     * @param {string} [mode='r+']
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-c-new
     */
    constructor(str = '', mode = 'r+') {
        this._buffer = StringIO._normalizeInput(str);
        this._pos = 0;
        this._lineno = 0;
        this._closed_read = false;
        this._closed_write = false;
        this._sync = true;
        this._applyMode(mode);
    }

    /**
     * Ruby-idiomatic factory alias for `new RubyNice.StringIO(...)`.
     *
     * @param {string|Uint8Array} [str='']
     * @param {string} [mode='r+']
     * @returns {StringIO}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-c-new
     */
    static new(str = '', mode = 'r+') {
        return new StringIO(str, mode);
    }

    /**
     * Creates a `StringIO` instance; if `fn` is provided, invokes `fn(sio)`, closes the stream
     * in a `finally` block, and returns the callback result.
     *
     * @example
     *
     * RubyNice.StringIO.open('abc', 'r', (sio) => sio.read()); // => 'abc'
     *
     * @param {string|Uint8Array} [str='']
     * @param {string|Function} [mode='r+']
     * @param {Function} [fn]
     * @returns {StringIO|any}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-c-open
     */
    static open(str = '', mode = 'r+', fn) {
        let actual_mode = mode;
        let callback = fn;
        if (typeof mode === 'function') {
            callback = mode;
            actual_mode = 'r+';
        }
        const sio = new StringIO(str, actual_mode);
        if (typeof callback === 'function') {
            try {
                return callback(sio);
            } finally {
                sio.close();
            }
        } else {
            return sio;
        }
    }

    /** @returns {string} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-string */
    getString() { return this._buffer; }
    /** @param {string} str @returns {string} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-string-3D */
    setString(str) {
        this._buffer = StringIO._normalizeInput(str);
        this._pos = 0;
        this._lineno = 0;
        return this._buffer;
    }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pos */
    getPos() { return this._pos; }
    /** @param {number} p @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pos-3D */
    setPos(p) {
        if (typeof p !== 'number' || p < 0 || !Number.isFinite(p)) {
            throw new Error(`RangeError (negative position ${p})`);
        }
        this._pos = Math.trunc(p);
        return this._pos;
    }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-tell */
    tell() { return this._pos; }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-lineno */
    getLineno() { return this._lineno; }
    /** @param {number} n @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-lineno-3D */
    setLineno(n) { this._lineno = Math.trunc(n); return this._lineno; }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-size */
    getSize() { return this._buffer.length; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-length */
    getLength() { return this._buffer.length; }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-rewind */
    rewind() {
        this._pos = 0;
        this._lineno = 0;
        return 0;
    }

    /**
     * Seeks to `amount` relative to `whence` (`SEEK_SET = 0`, `SEEK_CUR = 1`, `SEEK_END = 2`).
     *
     * @param {number} amount
     * @param {number} [whence=0]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-seek
     */
    seek(amount, whence = StringIO.SEEK_SET) {
        this._assertNotClosed();
        let target;
        if (whence === StringIO.SEEK_SET) {
            target = amount;
        } else if (whence === StringIO.SEEK_CUR) {
            target = this._pos + amount;
        } else if (whence === StringIO.SEEK_END) {
            target = this._buffer.length + amount;
        } else {
            throw new Error(`ArgumentError (invalid whence: ${whence})`);
        }
        if (target < 0) {
            throw new Error('RangeError (EINVAL: negative seek offset)');
        } else {
            this._pos = Math.trunc(target);
            return 0;
        }
    }

    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-eof-3F */
    isEof() { return this._pos >= this._buffer.length; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-eof */
    eof() { return this.isEof(); }

    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-closed-3F */
    isClosed() { return this._closed_read && this._closed_write; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-closed_read-3F */
    isClosedRead() { return this._closed_read; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-closed_write-3F */
    isClosedWrite() { return this._closed_write; }

    /** @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-close */
    close() { this._closed_read = true; this._closed_write = true; return null; }
    /** @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-close_read */
    closeRead() { this._closed_read = true; return null; }
    /** @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-close_write */
    closeWrite() { this._closed_write = true; return null; }

    /**
     * Reopens the `StringIO` with a new string or another `StringIO`.
     *
     * @param {string|StringIO} [other_or_str='']
     * @param {string} [mode='r+']
     * @returns {StringIO}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-reopen
     */
    reopen(other_or_str = '', mode = 'r+') {
        if (other_or_str instanceof StringIO) {
            this._buffer = other_or_str._buffer;
            this._pos = other_or_str._pos;
            this._lineno = other_or_str._lineno;
            this._closed_read = other_or_str._closed_read;
            this._closed_write = other_or_str._closed_write;
        } else {
            this._buffer = StringIO._normalizeInput(other_or_str);
            this._pos = 0;
            this._lineno = 0;
            this._closed_read = false;
            this._closed_write = false;
            this._applyMode(mode);
        }
        return this;
    }

    /** @param {number} len @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-truncate */
    truncate(len) {
        this._assertWritable();
        if (typeof len !== 'number' || len < 0) {
            throw new Error(`ArgumentError (negative length ${len})`);
        } else {
            const target = Math.trunc(len);
            if (target < this._buffer.length) {
                this._buffer = this._buffer.slice(0, target);
            } else if (target > this._buffer.length) {
                this._buffer = this._buffer + '\0'.repeat(target - this._buffer.length);
            }
            return 0;
        }
    }

    /** @returns {StringIO} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-flush */
    flush() { return this; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-fsync */
    fsync() { return 0; }
    /** @returns {StringIO} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-binmode */
    binmode() { return this; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-sync */
    isSync() { return this._sync; }
    /** @param {boolean} flag @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-sync-3D */
    setSync(flag) { this._sync = Boolean(flag); return this._sync; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-tty-3F */
    isTty() { return false; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-isatty */
    isIsatty() { return false; }
    /** @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-fileno */
    fileno() { return null; }
    /** @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pid */
    pid() { return null; }

    /**
     * Reads up to `length` characters (or the rest of the stream when omitted).
     *
     * @param {number|null} [length]
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-read
     */
    read(length) {
        this._assertReadable();
        if (length === undefined || length === null) {
            const rest = this._buffer.slice(this._pos);
            this._pos = this._buffer.length;
            return rest;
        } else if (typeof length !== 'number' || length < 0) {
            throw new Error(`ArgumentError (negative length ${length} given)`);
        } else if (length === 0) {
            return '';
        } else if (this._pos >= this._buffer.length) {
            return null;
        } else {
            const chunk = this._buffer.slice(this._pos, this._pos + Math.trunc(length));
            this._pos += chunk.length;
            return chunk;
        }
    }

    /**
     * Reads up to `maxlen` characters starting at `offset` without changing `pos`.
     *
     * @param {number} maxlen
     * @param {number} offset
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pread
     */
    pread(maxlen, offset) {
        this._assertReadable();
        if (offset < 0 || maxlen < 0) {
            throw new Error('ArgumentError (negative length or offset)');
        } else if (offset >= this._buffer.length) {
            throw new Error('EOFError (end of file reached)');
        } else {
            return this._buffer.slice(offset, offset + maxlen);
        }
    }

    /**
     * Reads the next line up to `sep` (default `'\n'`), incrementing `lineno`.
     *
     * @param {string|null} [sep='\n']
     * @param {number} [limit]
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-gets
     */
    gets(sep = '\n', limit) {
        this._assertReadable();
        if (this._pos >= this._buffer.length) {
            return null;
        }
        let end;
        if (sep === null) {
            end = this._buffer.length;
        } else {
            const idx = this._buffer.indexOf(sep, this._pos);
            end = idx === -1 ? this._buffer.length : idx + sep.length;
        }
        if (typeof limit === 'number' && limit > 0 && end - this._pos > limit) {
            end = this._pos + Math.trunc(limit);
        }
        const line = this._buffer.slice(this._pos, end);
        this._pos = end;
        this._lineno += 1;
        return line;
    }

    /** @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-getc */
    getc() {
        this._assertReadable();
        if (this._pos >= this._buffer.length) {
            return null;
        } else {
            const ch = this._buffer[this._pos];
            this._pos += 1;
            return ch;
        }
    }

    /** @returns {number|null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-getbyte */
    getbyte() {
        const ch = this.getc();
        return ch === null ? null : ch.charCodeAt(0) & 0xff;
    }

    /** @param {string|number} ch @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-ungetc */
    ungetc(ch) {
        this._assertReadable();
        const s = typeof ch === 'number' ? String.fromCharCode(ch) : String(ch);
        if (this._pos >= s.length) {
            this._pos -= s.length;
            this._buffer = this._buffer.slice(0, this._pos) + s + this._buffer.slice(this._pos + s.length);
        } else {
            this._buffer = s + this._buffer.slice(this._pos);
            this._pos = 0;
        }
        return null;
    }

    /** @param {number|string} byte @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-ungetbyte */
    ungetbyte(byte) {
        return this.ungetc(typeof byte === 'number' ? String.fromCharCode(byte & 0xff) : byte);
    }

    /** @param {string|null} [sep='\n'] @param {number} [limit] @returns {string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-readlines */
    readlines(sep = '\n', limit) {
        const lines = [];
        let line;
        while ((line = this.gets(sep, limit)) !== null) {
            lines.push(line);
        }
        return lines;
    }

    /** @param {string|Function} [sep='\n'] @param {Function} [fn] @returns {StringIO|string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each */
    each(sep = '\n', fn) {
        return this.eachLine(sep, fn);
    }

    /** @param {string|Function} [sep='\n'] @param {Function} [fn] @returns {StringIO|string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_line */
    eachLine(sep = '\n', fn) {
        let actual_sep = sep;
        let callback = fn;
        if (typeof sep === 'function') {
            callback = sep;
            actual_sep = '\n';
        }
        if (typeof callback !== 'function') {
            return this.readlines(actual_sep);
        } else {
            let line;
            while ((line = this.gets(actual_sep)) !== null) {
                if (callback(line) === false) {
                    break;
                }
            }
            return this;
        }
    }

    /** @param {Function} [fn] @returns {StringIO|number[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_byte */
    eachByte(fn) {
        this._assertReadable();
        const bytes = StringIO._TEXT_ENCODER.encode(this._buffer.slice(this._pos));
        this._pos = this._buffer.length;
        if (typeof fn !== 'function') {
            return Array.from(bytes);
        } else {
            for (let i = 0; i < bytes.length; ++i) {
                if (fn(bytes[i]) === false) {
                    break;
                }
            }
            return this;
        }
    }

    /** @param {Function} [fn] @returns {StringIO|string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_char */
    eachChar(fn) {
        this._assertReadable();
        const chars = Array.from(this._buffer.slice(this._pos));
        this._pos = this._buffer.length;
        if (typeof fn !== 'function') {
            return chars;
        } else {
            for (let i = 0; i < chars.length; ++i) {
                if (fn(chars[i]) === false) {
                    break;
                }
            }
            return this;
        }
    }

    /** @param {Function} [fn] @returns {StringIO|number[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_codepoint */
    eachCodepoint(fn) {
        this._assertReadable();
        const chars = Array.from(this._buffer.slice(this._pos));
        this._pos = this._buffer.length;
        const cps = chars.map((ch) => ch.codePointAt(0));
        if (typeof fn !== 'function') {
            return cps;
        } else {
            for (let i = 0; i < cps.length; ++i) {
                if (fn(cps[i]) === false) {
                    break;
                }
            }
            return this;
        }
    }

    /**
     * Writes one or more strings or `Uint8Array` chunks at `pos`, advancing `pos`.
     *
     * @param {...(string|Uint8Array|any)} args
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-write
     */
    write(...args) {
        this._assertWritable();
        let written = 0;
        for (let i = 0; i < args.length; ++i) {
            const s = StringIO._normalizeInput(args[i]);
            if (this._pos > this._buffer.length) {
                this._buffer = this._buffer + '\0'.repeat(this._pos - this._buffer.length);
            }
            this._buffer = this._buffer.slice(0, this._pos) + s + this._buffer.slice(this._pos + s.length);
            this._pos += s.length;
            written += s.length;
        }
        return written;
    }

    /**
     * Writes each argument followed by a newline if it does not already end with one.
     *
     * @param {...any} args
     * @returns {null}
     */
    puts(...args) {
        this._assertWritable();
        if (args.length === 0) {
            this.write('\n');
        } else {
            for (let i = 0; i < args.length; ++i) {
                const s = String(args[i]);
                this.write(s.endsWith('\n') ? s : `${s}\n`);
            }
        }
        return null;
    }

    /**
     * Writes arguments without trailing newlines.
     *
     * @param {...any} args
     * @returns {null}
     */
    print(...args) {
        this._assertWritable();
        for (let i = 0; i < args.length; ++i) {
            this.write(String(args[i]));
        }
        return null;
    }

    /** @param {string|number} ch @returns {string|number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-putc */
    putc(ch) {
        const s = typeof ch === 'number' ? String.fromCharCode(ch & 0xff) : String(ch).slice(0, 1);
        this.write(s);
        return ch;
    }

    /** @private */
    _applyMode(mode) {
        const m = String(mode || 'r+');
        if (m === 'r') {
            this._closed_write = true;
        } else if (m === 'w') {
            this._buffer = '';
            this._closed_read = true;
        } else if (m === 'w+') {
            this._buffer = '';
        } else if (m === 'a') {
            this._pos = this._buffer.length;
            this._closed_read = true;
        } else if (m === 'a+') {
            this._pos = this._buffer.length;
        }
    }

    /** @private */
    _assertNotClosed() {
        if (this._closed_read && this._closed_write) {
            throw new Error('IOError (closed stream)');
        }
    }

    /** @private */
    _assertReadable() {
        if (this._closed_read) {
            throw new Error('IOError (not opened for reading)');
        }
    }

    /** @private */
    _assertWritable() {
        if (this._closed_write) {
            throw new Error('IOError (not opened for writing)');
        }
    }

    /** @private */
    static _normalizeInput(val) {
        if (typeof val === 'string') {
            return val;
        } else if (val instanceof Uint8Array) {
            return StringIO._TEXT_DECODER.decode(val);
        } else if (val === null || val === undefined) {
            return '';
        } else {
            return String(val);
        }
    }
}

StringIO.SEEK_SET = 0;
StringIO.SEEK_CUR = 1;
StringIO.SEEK_END = 2;

/**
 * @private
 */
StringIO._TEXT_ENCODER = new TextEncoder();

/**
 * @private
 */
StringIO._TEXT_DECODER = new TextDecoder('utf-8');

RubyNice.StringIO = StringIO;





/**
 * Timing data object returned by `Benchmark.measure()` and `Benchmark.bm()`,
 * mirroring Ruby 4.0 `Benchmark::Tms`.
 */
class BenchmarkTms {
    /**
     * @param {number} [utime=0]
     * @param {number} [stime=0]
     * @param {number} [cutime=0]
     * @param {number} [cstime=0]
     * @param {number} [real=0]
     * @param {string} [label='']
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-c-new
     */
    constructor(utime = 0, stime = 0, cutime = 0, cstime = 0, real = 0, label = '') {
        this._utime = Number(utime) || 0;
        this._stime = Number(stime) || 0;
        this._cutime = Number(cutime) || 0;
        this._cstime = Number(cstime) || 0;
        this._real = Number(real) || 0;
        this._label = label !== null && label !== undefined ? String(label) : '';
    }

    /**
     * @param {number} [utime=0]
     * @param {number} [stime=0]
     * @param {number} [cutime=0]
     * @param {number} [cstime=0]
     * @param {number} [real=0]
     * @param {string} [label='']
     * @returns {BenchmarkTms}
     */
    static new(utime = 0, stime = 0, cutime = 0, cstime = 0, real = 0, label = '') {
        return new BenchmarkTms(utime, stime, cutime, cstime, real, label);
    }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-utime */
    getUtime() { return this._utime; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-stime */
    getStime() { return this._stime; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-cutime */
    getCutime() { return this._cutime; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-cstime */
    getCstime() { return this._cstime; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-real */
    getReal() { return this._real; }
    /** @returns {string} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-label */
    getLabel() { return this._label; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-total */
    getTotal() { return this._utime + this._stime + this._cutime + this._cstime; }

    /**
     * Returns a new `BenchmarkTms` summing `this` and the duration of `fn()`.
     *
     * @param {Function} fn
     * @returns {BenchmarkTms}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-add
     */
    add(fn) {
        return this.plus(Benchmark.measure(this._label, fn));
    }

    /**
     * Mutates this `BenchmarkTms` in place by adding the duration of `fn()`.
     *
     * @param {Function} fn
     * @returns {BenchmarkTms}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-add-21
     */
    addBang(fn) {
        const m = Benchmark.measure(this._label, fn);
        this._utime += m._utime;
        this._stime += m._stime;
        this._cutime += m._cutime;
        this._cstime += m._cstime;
        this._real += m._real;
        return this;
    }

    /** @param {BenchmarkTms|number} other @returns {BenchmarkTms} */
    plus(other) {
        const o = BenchmarkTms._coerce(other);
        return new BenchmarkTms(
            this._utime + o._utime,
            this._stime + o._stime,
            this._cutime + o._cutime,
            this._cstime + o._cstime,
            this._real + o._real,
            this._label
        );
    }

    /** @param {BenchmarkTms|number} other @returns {BenchmarkTms} */
    minus(other) {
        const o = BenchmarkTms._coerce(other);
        return new BenchmarkTms(
            this._utime - o._utime,
            this._stime - o._stime,
            this._cutime - o._cutime,
            this._cstime - o._cstime,
            this._real - o._real,
            this._label
        );
    }

    /** @param {number} n @returns {BenchmarkTms} */
    multiply(n) {
        const factor = Number(n);
        return new BenchmarkTms(
            this._utime * factor,
            this._stime * factor,
            this._cutime * factor,
            this._cstime * factor,
            this._real * factor,
            this._label
        );
    }

    /** @param {number} n @returns {BenchmarkTms} */
    divide(n) {
        const divisor = Number(n);
        return new BenchmarkTms(
            this._utime / divisor,
            this._stime / divisor,
            this._cutime / divisor,
            this._cstime / divisor,
            this._real / divisor,
            this._label
        );
    }

    /**
     * Formats this timing record similarly to Ruby `Benchmark::Tms#format`.
     *
     * @param {string} [fmt]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-format
     */
    format(fmt) {
        const template = typeof fmt === 'string'
            ? fmt
            : '%10.6u %10.6y %10.6t %10.6r\n';
        return template
            .replace(/%(\d*)(?:\.(\d+))?([uytcrn])/g, (match, width, prec, code) => {
                const digits = prec !== undefined ? parseInt(prec, 10) : 6;
                let value;
                if (code === 'u') {
                    value = this._utime.toFixed(digits);
                } else if (code === 'y') {
                    value = this._stime.toFixed(digits);
                } else if (code === 't') {
                    value = this.getTotal().toFixed(digits);
                } else if (code === 'r') {
                    value = `(${this._real.toFixed(digits).padStart(width ? parseInt(width, 10) : 0)})`;
                    return value;
                } else if (code === 'n') {
                    value = this._label;
                } else {
                    return match;
                }
                const min_w = width ? parseInt(width, 10) : 0;
                return value.padStart(min_w);
            });
    }

    /** @returns {Array<string|number>} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-to_a */
    toA() {
        return [this._label, this._utime, this._stime, this._cutime, this._cstime, this._real];
    }

    /** @returns {Object<string, string|number>} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-to_h */
    toH() {
        return {
            label: this._label,
            utime: this._utime,
            stime: this._stime,
            cutime: this._cutime,
            cstime: this._cstime,
            real: this._real,
        };
    }

    /** @returns {string} @see https://docs.ruby-lang.org/en/4.0/Benchmark/Tms.html#method-i-to_s */
    toS() {
        return `  ${this._utime.toFixed(6)}   ${this._stime.toFixed(6)}   ${this.getTotal().toFixed(6)} (  ${this._real.toFixed(6)})\n`;
    }

    /** @private */
    static _coerce(other) {
        if (other instanceof BenchmarkTms) {
            return other;
        } else {
            const n = Number(other);
            return new BenchmarkTms(n, n, n, n, n);
        }
    }
}

/**
 * Benchmarking utilities mirroring Ruby 4.0 `Benchmark`.
 *
 * Works in both Node.js and browser environments using `performance.now()` (or `Date.now()` fallback).
 *
 * **Difference to Ruby:** CPU user/system times (`utime`, `stime`) use `process.cpuUsage()` in Node.js
 * and default to `0` in browsers where CPU usage counters are unavailable.
 */
class Benchmark {
    /**
     * Measures execution time of `fn()` and returns a `Benchmark.Tms` object.
     *
     * @example
     *
     * const t = RubyNice.Benchmark.measure('work', () => 1 + 1);
     * t.getReal(); // >= 0
     *
     * @param {string|Function} [label='']
     * @param {Function} [fn]
     * @returns {BenchmarkTms}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-measure
     */
    static measure(label = '', fn) {
        let actual_label = label;
        let callback = fn;
        if (typeof label === 'function') {
            callback = label;
            actual_label = '';
        }
        if (typeof callback !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(callback)})`);
        }
        const cpu_before = Benchmark._cpuUsage();
        const t0 = Benchmark._now();
        callback();
        const t1 = Benchmark._now();
        const cpu_after = Benchmark._cpuUsage(cpu_before);
        const utime = cpu_after ? cpu_after.user / 1e6 : 0;
        const stime = cpu_after ? cpu_after.system / 1e6 : 0;
        return new BenchmarkTms(utime, stime, 0, 0, Math.max(0, t1 - t0), actual_label);
    }

    /**
     * Returns the elapsed wall-clock time of `fn()` in seconds.
     *
     * @example
     *
     * const sec = RubyNice.Benchmark.realtime(() => 1 + 1);
     *
     * @param {Function} fn
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-realtime
     */
    static realtime(fn) {
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        const t0 = Benchmark._now();
        fn();
        return Math.max(0, Benchmark._now() - t0);
    }

    /**
     * Returns the elapsed wall-clock time of `fn()` in milliseconds.
     *
     * @example
     *
     * const millis = RubyNice.Benchmark.ms(() => 1 + 1);
     *
     * @param {Function} fn
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-ms
     */
    static ms(fn) {
        return Benchmark.realtime(fn) * 1000;
    }

    /**
     * Runs a formatted benchmark suite using a report object `{ report(label, fn) }`.
     *
     * @example
     *
     * const results = RubyNice.Benchmark.bm(10, (x) => {
     *     x.report('sum:', () => 1 + 2);
     * }, { silent: true });
     *
     * @param {number|Function} [label_width=0]
     * @param {Function|Object} [fn_or_opts]
     * @param {Object} [options={}]
     * @returns {BenchmarkTms[]}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-bm
     */
    static bm(label_width = 0, fn_or_opts, options = {}) {
        let width = label_width;
        let callback = fn_or_opts;
        let opts = options;
        if (typeof label_width === 'function') {
            opts = fn_or_opts && typeof fn_or_opts === 'object' ? fn_or_opts : {};
            callback = label_width;
            width = 0;
        }
        return Benchmark.benchmark('', width, null, callback, opts);
    }

    /**
     * Runs a rehearsal pass followed by the measured benchmark pass.
     *
     * @example
     *
     * const results = RubyNice.Benchmark.bmbm(10, (x) => {
     *     x.report('work:', () => 1 + 2);
     * }, { silent: true });
     *
     * @param {number|Function} [width=0]
     * @param {Function|Object} [fn_or_opts]
     * @param {Object} [options={}]
     * @returns {BenchmarkTms[]}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-bmbm
     */
    static bmbm(width = 0, fn_or_opts, options = {}) {
        let actual_width = width;
        let callback = fn_or_opts;
        let opts = options;
        if (typeof width === 'function') {
            opts = fn_or_opts && typeof fn_or_opts === 'object' ? fn_or_opts : {};
            callback = width;
            actual_width = 0;
        }
        if (typeof callback !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(callback)})`);
        }
        const jobs = [];
        callback({
            report(label, fn) {
                jobs.push([label, fn]);
            },
        });
        const silent = Boolean(opts && opts.silent);
        const writer = opts && typeof opts.write === 'function' ? opts.write : (msg) => {
            if (!silent && typeof console !== 'undefined' && typeof console.log === 'function') {
                console.log(msg.replace(/\n$/, ''));
            }
        };
        writer('Rehearsal ' + '-'.repeat(40) + '\n');
        for (let i = 0; i < jobs.length; ++i) {
            const [lbl, job_fn] = jobs[i];
            const t = Benchmark.measure(lbl, job_fn);
            writer(`${String(lbl).padEnd(actual_width)} ${t.toS()}`);
        }
        const results = [];
        writer('-'.repeat(50) + '\n');
        for (let i = 0; i < jobs.length; ++i) {
            const [lbl, job_fn] = jobs[i];
            const t = Benchmark.measure(lbl, job_fn);
            results.push(t);
            writer(`${String(lbl).padEnd(actual_width)} ${t.toS()}`);
        }
        return results;
    }

    /**
     * Runs a custom-formatted benchmark suite and returns the array of `Benchmark.Tms` results.
     *
     * @param {string} [caption='']
     * @param {number} [label_width=0]
     * @param {string|null} [format=null]
     * @param {Function} [fn]
     * @param {Object} [options={}]
     * @returns {BenchmarkTms[]}
     * @see https://docs.ruby-lang.org/en/4.0/Benchmark.html#method-c-benchmark
     */
    static benchmark(caption = '', label_width = 0, format = null, fn, options = {}) {
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        const silent = Boolean(options && options.silent);
        const writer = options && typeof options.write === 'function' ? options.write : (msg) => {
            if (!silent && typeof console !== 'undefined' && typeof console.log === 'function') {
                console.log(msg.replace(/\n$/, ''));
            }
        };
        if (caption) {
            writer(caption);
        }
        const results = [];
        fn({
            report(label, job_fn) {
                let actual_label = label;
                let cb = job_fn;
                if (typeof label === 'function') {
                    cb = label;
                    actual_label = '';
                }
                const t = Benchmark.measure(actual_label, cb);
                results.push(t);
                const formatted = format ? t.format(format) : t.toS();
                writer(`${String(actual_label).padEnd(label_width)} ${formatted}`);
                return t;
            },
        });
        return results;
    }

    /** @private */
    static _now() {
        if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
            return performance.now() / 1000;
        } else {
            return Date.now() / 1000;
        }
    }

    /** @private */
    static _cpuUsage(prev) {
        if (typeof process !== 'undefined' && typeof process.cpuUsage === 'function') {
            return process.cpuUsage(prev);
        } else {
            return null;
        }
    }
}

Benchmark.Tms = BenchmarkTms;
RubyNice.Benchmark = Benchmark;





/**
 * Simple logging utility mirroring Ruby 4.0 `Logger`.
 *
 * Works in both Node.js and browser environments for console, `{ write(str) }` streams
 * (including `RubyNice.StringIO`), or `null` (silent). File-path destinations require Node.js
 * and guard via `RubyNice.ensureRunningInNodeJs()`.
 *
 */
class Logger {
    /**
     * Creates a new `Logger` writing to `logdev`.
     *
     * @example
     *
     * const log = RubyNice.Logger.new({ write: (s) => console.log(s) }, { level: 'INFO', progname: 'app' });
     * log.info('started');
     *
     * @param {string|null|{write: Function}} [logdev='stdout']
     * @param {Object} [options={}]
     * @param {number|string} [options.level=Logger.DEBUG]
     * @param {string|null} [options.progname=null]
     * @param {string|null} [options.datetime_format=null]
     * @param {Function|null} [options.formatter=null]
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-c-new
     */
    constructor(logdev = 'stdout', options = {}) {
        this._level = Logger.DEBUG;
        this._progname = null;
        this._datetime_format = null;
        this._formatter = null;
        this._logdev = null;
        this._file_path = null;
        this._closed = false;

        if (options && typeof options === 'object') {
            if (options.level !== undefined) {
                this.setLevel(options.level);
            }
            if (options.progname !== undefined) {
                this._progname = options.progname;
            }
            if (options.datetime_format !== undefined) {
                this._datetime_format = options.datetime_format;
            }
            if (typeof options.formatter === 'function') {
                this._formatter = options.formatter;
            }
        }
        this._setLogdev(logdev);
    }

    /**
     * Ruby-idiomatic factory alias for `new RubyNice.Logger(...)`.
     *
     * @param {string|null|{write: Function}} [logdev='stdout']
     * @param {Object} [options={}]
     * @returns {Logger}
     */
    static new(logdev = 'stdout', options = {}) {
        return new Logger(logdev, options);
    }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-level */
    getLevel() { return this._level; }
    /** @param {number|string} level @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-level-3D */
    setLevel(level) {
        this._level = Logger._parseLevel(level);
        return this._level;
    }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-sev_threshold */
    getSevThreshold() { return this._level; }
    /** @param {number|string} level @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-sev_threshold-3D */
    setSevThreshold(level) { return this.setLevel(level); }

    /** @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-progname */
    getProgname() { return this._progname; }
    /** @param {string|null} name @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-progname-3D */
    setProgname(name) { this._progname = name; return this._progname; }

    /** @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-datetime_format */
    getDatetimeFormat() { return this._datetime_format; }
    /** @param {string|null} fmt @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-datetime_format-3D */
    setDatetimeFormat(fmt) { this._datetime_format = fmt; return this._datetime_format; }

    /** @returns {Function|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-formatter */
    getFormatter() { return this._formatter; }
    /** @param {Function|null} fn @returns {Function|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-formatter-3D */
    setFormatter(fn) { this._formatter = fn; return this._formatter; }

    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-debug-3F */
    isDebug() { return this._level <= Logger.DEBUG; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-info-3F */
    isInfo() { return this._level <= Logger.INFO; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-warn-3F */
    isWarn() { return this._level <= Logger.WARN; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-error-3F */
    isError() { return this._level <= Logger.ERROR; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-fatal-3F */
    isFatal() { return this._level <= Logger.FATAL; }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-debug-21 */
    debugBang() { return this.setLevel(Logger.DEBUG); }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-info-21 */
    infoBang() { return this.setLevel(Logger.INFO); }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-warn-21 */
    warnBang() { return this.setLevel(Logger.WARN); }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-error-21 */
    errorBang() { return this.setLevel(Logger.ERROR); }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-fatal-21 */
    fatalBang() { return this.setLevel(Logger.FATAL); }

    /**
     * Logs a message if `severity` meets the current threshold.
     *
     * @param {number|string|null} severity
     * @param {any} [message]
     * @param {string|null} [progname]
     * @param {Function} [fn]
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-add
     */
    add(severity, message, progname, fn) {
        const sev = severity === null || severity === undefined ? Logger.UNKNOWN : Logger._parseLevel(severity);
        if (this._closed || sev < this._level) {
            return true;
        }
        let actual_progname = progname !== undefined ? progname : this._progname;
        let actual_msg = message;
        if (typeof message === 'function') {
            actual_msg = message();
        } else if (message === undefined && typeof fn === 'function') {
            actual_msg = fn();
        } else if (message === undefined && progname !== undefined) {
            actual_msg = progname;
            actual_progname = this._progname;
        }
        const label = Logger.SEV_LABEL[sev] || 'ANY';
        const now = new Date();
        const line = this._formatMessage(label, now, actual_progname, actual_msg);
        this.append(line);
        return true;
    }

    /**
     * Alias for `add()`.
     *
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-log
     */
    log(severity, message, progname, fn) {
        return this.add(severity, message, progname, fn);
    }

    /**
     * Writes a raw message directly to the log device (mirrors `Logger#<<`).
     *
     * @param {string} msg
     * @returns {number|null}
     */
    append(msg) {
        if (this._closed || this._logdev === null) {
            return null;
        }
        const text = String(msg);
        if (this._file_path !== null) {
            RubyNice.ensureRunningInNodeJs();
            Fs.appendFileSync(this._file_path, text, 'utf8');
            return text.length;
        } else if (typeof this._logdev.write === 'function') {
            this._logdev.write(text);
            return text.length;
        } else {
            return null;
        }
    }

    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-debug */
    debug(progname_or_msg, fn) { return this._logWithHelper(Logger.DEBUG, progname_or_msg, fn); }
    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-info */
    info(progname_or_msg, fn) { return this._logWithHelper(Logger.INFO, progname_or_msg, fn); }
    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-warn */
    warn(progname_or_msg, fn) { return this._logWithHelper(Logger.WARN, progname_or_msg, fn); }
    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-error */
    error(progname_or_msg, fn) { return this._logWithHelper(Logger.ERROR, progname_or_msg, fn); }
    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-fatal */
    fatal(progname_or_msg, fn) { return this._logWithHelper(Logger.FATAL, progname_or_msg, fn); }
    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-unknown */
    unknown(progname_or_msg, fn) { return this._logWithHelper(Logger.UNKNOWN, progname_or_msg, fn); }

    /**
     * Temporarily changes the log level for the duration of `fn()`, restoring it in `finally`.
     *
     * @param {number|string} temp_level
     * @param {Function} fn
     * @returns {any}
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-with_level
     */
    withLevel(temp_level, fn) {
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        const prev = this._level;
        this.setLevel(temp_level);
        try {
            return fn();
        } finally {
            this._level = prev;
        }
    }

    /**
     * Reopens the logger against a new or existing log device.
     *
     * @param {string|null|{write: Function}} [logdev]
     * @returns {Logger}
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-reopen
     */
    reopen(logdev) {
        this._closed = false;
        if (logdev !== undefined) {
            this._setLogdev(logdev);
        }
        return this;
    }

    /**
     * Closes the logger so subsequent writes are ignored.
     *
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-close
     */
    close() {
        this._closed = true;
        return null;
    }

    /** @private */
    _logWithHelper(severity, progname_or_msg, fn) {
        if (typeof fn === 'function') {
            return this.add(severity, undefined, progname_or_msg, fn);
        } else if (typeof progname_or_msg === 'function') {
            return this.add(severity, progname_or_msg, this._progname);
        } else {
            return this.add(severity, progname_or_msg, this._progname);
        }
    }

    /** @private */
    _formatMessage(severity, time, progname, msg) {
        if (typeof this._formatter === 'function') {
            return this._formatter(severity, time, progname, msg);
        } else {
            const sev_char = severity[0];
            const ts = this._datetime_format
                ? this._formatDate(time, this._datetime_format)
                : time.toISOString();
            const text = msg instanceof Error ? `${msg.name}: ${msg.message}` : String(msg);
            const prog = progname ? String(progname) : '';
            return `${sev_char}, [${ts}] ${severity.padStart(5)} -- ${prog}: ${text}\n`;
        }
    }

    /** @private */
    _formatDate(date, fmt) {
        return fmt
            .replace(/%Y/g, String(date.getFullYear()))
            .replace(/%m/g, String(date.getMonth() + 1).padStart(2, '0'))
            .replace(/%d/g, String(date.getDate()).padStart(2, '0'))
            .replace(/%H/g, String(date.getHours()).padStart(2, '0'))
            .replace(/%M/g, String(date.getMinutes()).padStart(2, '0'))
            .replace(/%S/g, String(date.getSeconds()).padStart(2, '0'));
    }

    /** @private */
    _setLogdev(logdev) {
        this._file_path = null;
        if (logdev === null || logdev === undefined) {
            this._logdev = null;
        } else if (logdev === 'stdout') {
            this._logdev = { write: (s) => console.log(s.replace(/\n$/, '')) };
        } else if (logdev === 'stderr') {
            this._logdev = { write: (s) => console.error(s.replace(/\n$/, '')) };
        } else if (typeof logdev === 'string') {
            RubyNice.ensureRunningInNodeJs();
            this._file_path = logdev;
            this._logdev = { file: logdev };
        } else if (typeof logdev === 'object' && typeof logdev.write === 'function') {
            this._logdev = logdev;
        } else {
            throw new Error(`TypeError (invalid log device: ${Typifier.getType(logdev)})`);
        }
    }

    /** @private */
    static _parseLevel(level) {
        if (typeof level === 'number' && Number.isInteger(level)) {
            return level;
        } else if (typeof level === 'string') {
            const key = level.toUpperCase();
            if (Object.prototype.hasOwnProperty.call(Logger._LEVEL_MAP, key)) {
                return Logger._LEVEL_MAP[key];
            } else {
                throw new Error(`ArgumentError (invalid log level: ${level})`);
            }
        } else {
            throw new Error(`ArgumentError (invalid log level: ${String(level)})`);
        }
    }
}

Logger.DEBUG = 0;
Logger.INFO = 1;
Logger.WARN = 2;
Logger.ERROR = 3;
Logger.FATAL = 4;
Logger.UNKNOWN = 5;
Logger.SEV_LABEL = ['DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL', 'ANY'];

/** @private */
Logger._LEVEL_MAP = {
    DEBUG: 0,
    INFO: 1,
    WARN: 2,
    ERROR: 3,
    FATAL: 4,
    UNKNOWN: 5,
    ANY: 5,
};

RubyNice.Logger = Logger;





/**
 * Lexical scanner for strings mirroring Ruby 4.0 `StringScanner`.
 *
 * Works in both Node.js and browser environments with zero runtime dependencies.
 *
 */
class StringScanner {
    /**
     * Creates a new `StringScanner` positioned at index `0` of `str`.
     *
     * @example
     *
     * const sc = new RubyNice.StringScanner('hello 123 world');
     * sc.scan(/\w+/); // => 'hello'
     *
     * @param {string} str
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-c-new
     */
    constructor(str) {
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
        this._string = str;
        this._pos = 0;
        this._prev_pos = null;
        this._last_match = null;
        this._match_start = null;
        this._match_end = null;
        this._fixed_anchor = false;
    }

    /**
     * Ruby-idiomatic factory alias for `new RubyNice.StringScanner(...)`.
     *
     * @param {string} str
     * @returns {StringScanner}
     */
    static new(str) {
        return new StringScanner(str);
    }

    /**
     * Scans `pattern` anchored at the current position, advancing `pos` on match.
     *
     * @param {RegExp|string} pattern
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-scan
     */
    scan(pattern) {
        return this.scanFull(pattern, true, true);
    }

    /**
     * Scans forward until `pattern` matches, advancing `pos` past the match.
     *
     * @param {RegExp|string} pattern
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-scan_until
     */
    scanUntil(pattern) {
        return this.searchFull(pattern, true, true);
    }

    /**
     * Skips over `pattern` anchored at the current position, returning the match length or `null`.
     *
     * @param {RegExp|string} pattern
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-skip
     */
    skip(pattern) {
        return this.scanFull(pattern, true, false);
    }

    /**
     * Skips forward until `pattern` matches, returning bytes/chars advanced or `null`.
     *
     * @param {RegExp|string} pattern
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-skip_until
     */
    skipUntil(pattern) {
        return this.searchFull(pattern, true, false);
    }

    /**
     * Checks `pattern` anchored at `pos` without advancing `pos`, returning the matched string or `null`.
     *
     * @param {RegExp|string} pattern
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-check
     */
    check(pattern) {
        return this.scanFull(pattern, false, true);
    }

    /**
     * Searches forward for `pattern` without advancing `pos`, returning the substring up to and including the match.
     *
     * @param {RegExp|string} pattern
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-check_until
     */
    checkUntil(pattern) {
        return this.searchFull(pattern, false, true);
    }

    /**
     * Searches forward for `pattern` without advancing `pos`, returning the distance to the end of the match or `null`.
     *
     * @param {RegExp|string} pattern
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-exist-3F
     */
    exist(pattern) {
        return this.searchFull(pattern, false, false);
    }

    /**
     * Tests `pattern` anchored at `pos` without advancing `pos`, returning the match length or `null`
     * (matching Ruby `StringScanner#match?`).
     *
     * @param {RegExp|string} pattern
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-match-3F
     */
    match(pattern) {
        return this.scanFull(pattern, false, false);
    }

    /**
     * Tests `pattern` anchored at `pos` with explicit `advance_pointer` and `return_string` flags.
     *
     * @param {RegExp|string} pattern
     * @param {boolean} advance_pointer
     * @param {boolean} return_string
     * @returns {string|number|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-scan_full
     */
    scanFull(pattern, advance_pointer, return_string) {
        const re = StringScanner._toStickyRegExp(pattern);
        re.lastIndex = this._pos;
        const m = re.exec(this._string);
        if (!m) {
            this._clearMatch();
            return null;
        }
        return this._recordMatch(m, this._pos, m.index + m[0].length, advance_pointer, return_string);
    }

    /**
     * Searches forward from `pos` for `pattern` with explicit `advance_pointer` and `return_string` flags.
     *
     * @param {RegExp|string} pattern
     * @param {boolean} advance_pointer
     * @param {boolean} return_string
     * @returns {string|number|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-search_full
     */
    searchFull(pattern, advance_pointer, return_string) {
        const re = StringScanner._toGlobalRegExp(pattern);
        re.lastIndex = this._pos;
        const m = re.exec(this._string);
        if (!m) {
            this._clearMatch();
            return null;
        }
        return this._recordMatch(m, this._pos, m.index + m[0].length, advance_pointer, return_string);
    }

    /**
     * Scans a single character and returns it, or `null` at end-of-string.
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-getch
     */
    getch() {
        return this.scan(/./su);
    }

    /**
     * Scans a single character/byte and returns it, or `null` at end-of-string.
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-get_byte
     */
    getByte() {
        if (this._pos >= this._string.length) {
            this._clearMatch();
            return null;
        } else {
            return this.scan(/[\s\S]/);
        }
    }

    /**
     * Scans one byte and returns its numeric byte value (`0..255`), or `null` at EOF.
     *
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-scan_byte
     */
    scanByte() {
        const ch = this.getByte();
        return ch === null ? null : ch.charCodeAt(0) & 0xff;
    }

    /**
     * Scans an integer literal at `pos` (with optional `{ base: 10 }` option matching Ruby 4.0).
     *
     * @param {Object} [options={}]
     * @param {number} [options.base=10]
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-scan_integer
     */
    scanInteger(options = {}) {
        const base = options && options.base !== undefined ? options.base : 10;
        let pattern;
        if (base === 16) {
            pattern = /[+-]?(?:0[xX])?[0-9a-fA-F]+/;
        } else if (base === 8) {
            pattern = /[+-]?(?:0[oO])?[0-7]+/;
        } else if (base === 2) {
            pattern = /[+-]?(?:0[bB])?[01]+/;
        } else if (base === 10) {
            pattern = /[+-]?[0-9]+/;
        } else {
            throw new Error(`ArgumentError (invalid radix ${base})`);
        }
        const matched = this.scan(pattern);
        if (matched === null) {
            return null;
        } else {
            const cleaned = matched.replace(/^([+-]?)0[xXoObB]/, '$1');
            return parseInt(cleaned, base);
        }
    }

    /**
     * Returns the next `len` characters without advancing `pos`.
     *
     * @param {number} len
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-peek
     */
    peek(len) {
        if (typeof len !== 'number' || len < 0) {
            throw new Error(`ArgumentError (negative string size (or size too big))`);
        } else {
            return this._string.slice(this._pos, this._pos + Math.trunc(len));
        }
    }

    /**
     * Returns the next byte value (`0..255`) without advancing `pos`, or `null` at EOF.
     *
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-peek_byte
     */
    peekByte() {
        return this._pos >= this._string.length ? null : (this._string.charCodeAt(this._pos) & 0xff);
    }

    /** @returns {string} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-string */
    getString() { return this._string; }
    /** @param {string} str @returns {string} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-string-3D */
    setString(str) {
        this._string = String(str);
        this.reset();
        return this._string;
    }
    /** @param {string} str @returns {StringScanner} */
    concat(str) {
        this._string += String(str);
        return this;
    }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-pos */
    getPos() { return this._pos; }
    /** @param {number} p @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-pos-3D */
    setPos(p) {
        if (typeof p !== 'number' || p < 0 || p > this._string.length) {
            throw new Error(`RangeError (index out of range: ${p})`);
        }
        this._pos = Math.trunc(p);
        return this._pos;
    }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-pointer */
    getPointer() { return this._pos; }
    /** @param {number} p @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-pointer-3D */
    setPointer(p) { return this.setPos(p); }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-charpos */
    getCharpos() { return this._pos; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-size */
    getSize() { return this._last_match ? this._last_match.length : 0; }

    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-eos-3F */
    isEos() { return this._pos >= this._string.length; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-bol-3F */
    isBol() { return this._pos === 0 || this._string[this._pos - 1] === '\n'; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-beginning_of_line-3F */
    isBeginningOfLine() { return this.isBol(); }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-rest-3F */
    isRest() { return !this.isEos(); }
    /** @returns {string} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-rest */
    getRest() { return this._string.slice(this._pos); }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-rest_size */
    getRestSize() { return Math.max(0, this._string.length - this._pos); }

    /** @returns {StringScanner} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-reset */
    reset() {
        this._pos = 0;
        this._prev_pos = null;
        this._clearMatch();
        return this;
    }

    /** @returns {StringScanner} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-terminate */
    terminate() {
        this._pos = this._string.length;
        this._prev_pos = null;
        this._clearMatch();
        return this;
    }

    /** @returns {StringScanner} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-unscan */
    unscan() {
        if (this._prev_pos === null) {
            throw new Error('ScanError (unscan failed: previous match record not exist)');
        }
        this._pos = this._prev_pos;
        this._prev_pos = null;
        this._clearMatch();
        return this;
    }

    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-matched-3F */
    isMatched() { return this._last_match !== null; }
    /** @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-matched */
    getMatched() { return this._last_match ? this._last_match[0] : null; }
    /** @returns {number|null} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-matched_size */
    getMatchedSize() { return this._last_match ? this._last_match[0].length : null; }
    /** @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-pre_match */
    getPreMatch() { return this._last_match ? this._string.slice(0, this._match_start) : null; }
    /** @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-post_match */
    getPostMatch() { return this._last_match ? this._string.slice(this._match_end) : null; }

    /** @returns {Array<string|null>|null} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-captures */
    getCaptures() {
        if (!this._last_match) {
            return null;
        } else {
            return this._last_match.slice(1).map((v) => (v === undefined ? null : v));
        }
    }

    /** @returns {Object<string, string|null>} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-named_captures */
    getNamedCaptures() {
        const result = {};
        if (this._last_match && this._last_match.groups) {
            const keys = Object.keys(this._last_match.groups);
            for (let i = 0; i < keys.length; ++i) {
                const k = keys[i];
                const v = this._last_match.groups[k];
                result[k] = v === undefined ? null : v;
            }
        }
        return result;
    }

    /**
     * Returns capture group by numeric index or group name (mirrors `StringScanner#[]`).
     *
     * @param {number|string} index_or_name
     * @returns {string|null}
     */
    getCapture(index_or_name) {
        if (!this._last_match) {
            return null;
        } else if (typeof index_or_name === 'number') {
            const idx = index_or_name < 0 ? this._last_match.length + index_or_name : index_or_name;
            const val = this._last_match[idx];
            return val === undefined ? null : val;
        } else if (this._last_match.groups && Object.prototype.hasOwnProperty.call(this._last_match.groups, index_or_name)) {
            const val = this._last_match.groups[index_or_name];
            return val === undefined ? null : val;
        } else {
            return null;
        }
    }

    /**
     * Returns an array of captures corresponding to the given indices or names.
     *
     * @param {...(number|string)} indices
     * @returns {Array<string|null>}
     * @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-values_at
     */
    valuesAt(...indices) {
        return indices.map((idx) => this.getCapture(idx));
    }

    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-fixed_anchor-3F */
    isFixedAnchor() { return this._fixed_anchor; }

    /** @returns {string} @see https://docs.ruby-lang.org/en/4.0/StringScanner.html#method-i-inspect */
    inspect() {
        return `#<StringScanner ${this._pos}/${this._string.length} ${JSON.stringify(this._string)}>`;
    }

    /** @private */
    _recordMatch(match, start_pos, end_pos, advance_pointer, return_string) {
        if (advance_pointer) {
            this._prev_pos = this._pos;
            this._pos = end_pos;
        } else {
            this._prev_pos = null;
        }
        this._last_match = match;
        this._match_start = match.index;
        this._match_end = end_pos;
        if (return_string) {
            return this._string.slice(start_pos, end_pos);
        } else {
            return end_pos - start_pos;
        }
    }

    /** @private */
    _clearMatch() {
        this._last_match = null;
        this._match_start = null;
        this._match_end = null;
    }

    /** @private */
    static _toStickyRegExp(pattern) {
        if (pattern instanceof RegExp) {
            const flags = pattern.flags.replace(/[gy]/g, '') + 'y';
            return new RegExp(pattern.source, flags);
        } else if (typeof pattern === 'string') {
            return new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'y');
        } else {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(pattern)} (expected Regexp or String))`);
        }
    }

    /** @private */
    static _toGlobalRegExp(pattern) {
        if (pattern instanceof RegExp) {
            const flags = pattern.flags.replace(/[gy]/g, '') + 'g';
            return new RegExp(pattern.source, flags);
        } else if (typeof pattern === 'string') {
            return new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        } else {
            throw new Error(`TypeError (wrong argument type ${Typifier.getType(pattern)} (expected Regexp or String))`);
        }
    }
}

RubyNice.StringScanner = StringScanner;




RubyNice.RubyNice = RubyNice;
const _RubyNiceMath = RubyNice.Math;
const _RubyNiceRegexp = RubyNice.Regexp;
const _RubyNiceSecureRandom = RubyNice.SecureRandom;
const _RubyNiceShellwords = RubyNice.Shellwords;
const _RubyNiceBase64 = RubyNice.Base64;
const _RubyNiceRange = RubyNice.Range;
const _RubyNiceCSV = RubyNice.CSV;
const _RubyNiceCGI = RubyNice.CGI;
const _RubyNiceURI = RubyNice.URI;
const _RubyNiceIPAddr = RubyNice.IPAddr;
const _RubyNiceStringIO = RubyNice.StringIO;
const _RubyNiceBenchmark = RubyNice.Benchmark;
const _RubyNiceLogger = RubyNice.Logger;
const _RubyNiceStringScanner = RubyNice.StringScanner;
export default RubyNice;
export {
    RubyNice,
    _RubyNiceMath as Math,
    _RubyNiceRegexp as Regexp,
    _RubyNiceSecureRandom as SecureRandom,
    _RubyNiceShellwords as Shellwords,
    _RubyNiceBase64 as Base64,
    _RubyNiceRange as Range,
    _RubyNiceCSV as CSV,
    _RubyNiceCGI as CGI,
    _RubyNiceURI as URI,
    _RubyNiceIPAddr as IPAddr,
    _RubyNiceStringIO as StringIO,
    _RubyNiceBenchmark as Benchmark,
    _RubyNiceLogger as Logger,
    _RubyNiceStringScanner as StringScanner,
};
