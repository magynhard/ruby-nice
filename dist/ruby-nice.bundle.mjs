/**
 * ruby-nice
 *
 * The nice javascript library to rubynize your javascript to be a happy programmer again.
 *
 * @version 0.5.0
 * @date 2026-12-27T13:27:28.360Z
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




RubyNice.RubyNice = RubyNice;
const _RubyNiceMath = RubyNice.Math;
export default RubyNice;
export { RubyNice, _RubyNiceMath as Math };
