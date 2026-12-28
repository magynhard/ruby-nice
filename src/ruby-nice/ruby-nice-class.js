//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
}
//<!-- /MODULE -->//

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
     *      RubyNice.getVersion() // => "0.5.0"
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

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RubyNiceClass;
}
//<!-- /MODULE -->//