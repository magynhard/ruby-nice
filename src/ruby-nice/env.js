//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
}
//<!-- /MODULE -->//

/**
 * ENV class port of ruby.
 *
 * As JavaScript does not support bracket methods, we have a getter and setter instead.
 *
 * For Node.js only, does not work inside a browser.
 *
 */
class Env {
    /**
     * Get value of given environment variable name in current process
     *
     * @example
     *
     *  // get environment variable PATH
     *  const path_value = Env.get('PATH');
     *
     * @param {string} name
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-5B-5D
     */
    static get(name) {
        RubyNice.ensureRunningInNodeJs();
        return process.env[name];
    }

    /**
     * Set value of given environment variable name in current process
     *
     * @example
     *
     * // set environment variable MY_VAR to 'my_value'
     * Env.set('MY_VAR', 'my_value');
     *
     * @param {string} name
     * @param {string} value
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-5B-5D-3D
     */
    static set(name, value) {
        RubyNice.ensureRunningInNodeJs();
        process.env[name] = value;
    }

    /**
     * Returns the value for the given environment variable `name` if found.
     *
     * If not found: returns `fallback_fn(name)` if a trailing callback is given,
     * calls `default_or_fn(name)` or returns `default_or_fn` if a second argument is given,
     * or throws `KeyError` otherwise.
     *
     * @example
     *
     * Env.fetch('PATH');
     * Env.fetch('MISSING_VAR', 'default'); // => 'default'
     * Env.fetch('MISSING_VAR', (name) => `missing:${name}`); // => 'missing:MISSING_VAR'
     *
     * @param {string} name
     * @param {any} [default_or_fn]
     * @param {Function} [fallback_fn]
     * @returns {any}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-fetch
     */
    static fetch(name, default_or_fn, fallback_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        self._assertStringKey(name);
        if (arguments.length >= 3 && typeof fallback_fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fallback_fn})`);
        }
        if (Object.hasOwn(process.env, name)) {
            return process.env[name];
        }
        if (typeof fallback_fn === 'function') {
            return fallback_fn(name);
        }
        if (arguments.length >= 2) {
            return typeof default_or_fn === 'function' ? default_or_fn(name) : default_or_fn;
        }
        throw new Error(`KeyError (key not found: "${name}")`);
    }

    /**
     * Returns `true` if there is an environment variable with the given `name`, `false` otherwise.
     *
     * @example
     *
     * Env.set('MY_VAR', '1');
     * Env.hasKey('MY_VAR'); // => true
     * Env.hasKey('NO_SUCH_VAR'); // => false
     *
     * @param {string} name
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-has_key-3F
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-key-3F
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-include-3F
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-member-3F
     */
    static hasKey(name) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        self._assertStringKey(name);
        return Object.hasOwn(process.env, name);
    }

    /**
     * Returns `true` if there is an environment variable whose value equals `value`, `false` otherwise.
     *
     * **Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
     * instead of returning `false`.
     *
     * @example
     *
     * Env.store('MY_VAR', 'hello');
     * Env.hasValue('hello'); // => true
     * Env.hasValue('nope'); // => false
     *
     * @param {string} value
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-has_value-3F
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-value-3F
     */
    static hasValue(value) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (value === null || value === undefined) {
            return false;
        }
        return Object.values(process.env).includes(String(value));
    }

    /**
     * Deletes the environment variable with the given `name` if it exists and returns its previous value.
     *
     * If `name` does not exist, calls `fallback_fn(name)` if provided, or returns `null`.
     *
     * @example
     *
     * Env.store('MY_VAR', 'abc');
     * Env.delete('MY_VAR'); // => 'abc'
     * Env.delete('MISSING'); // => null
     * Env.delete('MISSING', (name) => `none:${name}`); // => 'none:MISSING'
     *
     * @param {string} name
     * @param {Function} [fallback_fn]
     * @returns {any}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-delete
     */
    static delete(name, fallback_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        self._assertStringKey(name);
        if (typeof fallback_fn !== 'undefined' && typeof fallback_fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fallback_fn})`);
        }
        if (Object.hasOwn(process.env, name)) {
            const old_value = process.env[name];
            delete process.env[name];
            return old_value;
        }
        if (typeof fallback_fn === 'function') {
            return fallback_fn(name);
        }
        return null;
    }

    /**
     * Returns an array containing all environment variable names.
     *
     * @example
     *
     * Env.getKeys(); // => ['PATH', 'HOME', ...]
     *
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-keys
     */
    static getKeys() {
        RubyNice.ensureRunningInNodeJs();
        return Object.keys(process.env);
    }

    /**
     * Returns an array containing all environment variable values.
     *
     * @example
     *
     * Env.getValues(); // => ['/usr/bin:...', '/home/user', ...]
     *
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-values
     */
    static getValues() {
        RubyNice.ensureRunningInNodeJs();
        return Object.values(process.env);
    }

    /**
     * Returns `true` when there are no environment variables, `false` otherwise.
     *
     * @example
     *
     * Env.isEmpty(); // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-empty-3F
     */
    static isEmpty() {
        RubyNice.ensureRunningInNodeJs();
        return Object.keys(process.env).length === 0;
    }

    /**
     * Returns the count of environment variables.
     *
     * @example
     *
     * Env.getSize(); // => 42
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-size
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-length
     */
    static getSize() {
        RubyNice.ensureRunningInNodeJs();
        return Object.keys(process.env).length;
    }

    /**
     * Returns a shallow plain object containing all environment variable name-value pairs.
     *
     * If `transform_fn` is given, calls `transform_fn(key, value)` for each entry and uses
     * the returned `[new_key, new_value]` pair to build the resulting object.
     *
     * @example
     *
     * Env.toH(); // => { PATH: '...', HOME: '...' }
     * Env.toH((k, v) => [k.toLowerCase(), v]); // => { path: '...', home: '...' }
     *
     * @param {Function} [transform_fn]
     * @returns {Object}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-to_h
     */
    static toH(transform_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        const result_object = {};
        const entries = Object.entries(process.env);
        if (typeof transform_fn === 'undefined') {
            for (const [key, value] of entries) {
                self._defineOwnProperty(result_object, key, value);
            }
            return result_object;
        }
        if (typeof transform_fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof transform_fn})`);
        }
        for (const [key, value] of entries) {
            const pair = transform_fn(key, value);
            if (!Array.isArray(pair)) {
                throw new Error(`TypeError (wrong element type ${self._getTypeName(pair)} (expected array))`);
            }
            if (pair.length !== 2) {
                throw new Error(`ArgumentError (element has wrong array length (expected 2, was ${pair.length}))`);
            }
            const prop_key = typeof pair[0] === 'symbol' ? pair[0] : String(pair[0]);
            self._defineOwnProperty(result_object, prop_key, pair[1]);
        }
        return result_object;
    }

    /**
     * Returns the contents of `Env` as an array of `[name, value]` pairs.
     *
     * @example
     *
     * Env.toA(); // => [['PATH', '...'], ['HOME', '...']]
     *
     * @returns {Array<Array<string>>}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-to_a
     */
    static toA() {
        RubyNice.ensureRunningInNodeJs();
        return Object.entries(process.env);
    }

    /**
     * Returns `'ENV'`.
     *
     * @example
     *
     * Env.toS(); // => 'ENV'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-to_s
     */
    static toS() {
        RubyNice.ensureRunningInNodeJs();
        return 'ENV';
    }

    /**
     * Returns a plain object containing only the entries for the given `names` that exist in `Env`.
     *
     * @example
     *
     * Env.store('A', '1');
     * Env.store('B', '2');
     * Env.slice('B', 'A', 'MISSING'); // => { B: '2', A: '1' }
     *
     * @param {...string} names
     * @returns {Object}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-slice
     */
    static slice(...names) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        const result_object = {};
        for (const name of names) {
            self._assertStringKey(name);
            if (Object.hasOwn(process.env, name)) {
                self._defineOwnProperty(result_object, name, process.env[name]);
            }
        }
        return result_object;
    }

    /**
     * Returns a plain object containing all entries from `Env` except those with keys in `names`.
     *
     * @example
     *
     * Env.except('SECRET', 'TOKEN');
     *
     * @param {...string} names
     * @returns {Object}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-except
     */
    static except(...names) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        const excluded_names = new Set(names.filter((name) => typeof name === 'string'));
        const result_object = {};
        for (const [key, value] of Object.entries(process.env)) {
            if (!excluded_names.has(key)) {
                self._defineOwnProperty(result_object, key, value);
            }
        }
        return result_object;
    }

    /**
     * Returns a plain object containing entries for which `predicate_fn(key, value)` returns truthy.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.select((key, value) => key.startsWith('APP_'));
     *
     * @param {Function} predicate_fn
     * @returns {Object}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-select
     */
    static select(predicate_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof predicate_fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof predicate_fn})`);
        }
        const result_object = {};
        for (const [key, value] of Object.entries(process.env)) {
            if (predicate_fn(key, value)) {
                self._defineOwnProperty(result_object, key, value);
            }
        }
        return result_object;
    }

    /**
     * Alias for `Env.select`. Returns a plain object containing entries for which `predicate_fn(key, value)` returns truthy.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.filter((key, value) => key.startsWith('APP_'));
     *
     * @param {Function} predicate_fn
     * @returns {Object}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-filter
     */
    static filter(predicate_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        return self.select(...arguments);
    }

    /**
     * Returns a plain object containing entries for which `predicate_fn(key, value)` returns falsy.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.reject((key, value) => key.startsWith('TMP_'));
     *
     * @param {Function} predicate_fn
     * @returns {Object}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-reject
     */
    static reject(predicate_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof predicate_fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof predicate_fn})`);
        }
        const result_object = {};
        for (const [key, value] of Object.entries(process.env)) {
            if (!predicate_fn(key, value)) {
                self._defineOwnProperty(result_object, key, value);
            }
        }
        return result_object;
    }

    /**
     * Iterates over each `[key, value]` pair in `Env`, passing `(key, value)` to `loop_function`.
     *
     * Stops iteration early if `loop_function` returns `false`.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.each((key, value) => {
     *     if (key === 'STOP') return false;
     *     console.log(key, value);
     * });
     *
     * @param {Function} loop_function
     * @returns {Env}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-each
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-each_pair
     */
    static each(loop_function) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        for (const [key, value] of Object.entries(process.env)) {
            if (loop_function(key, value) === false) {
                break;
            }
        }
        return self;
    }

    /**
     * Iterates over each environment variable name in `Env`, passing `key` to `loop_function`.
     *
     * Stops iteration early if `loop_function` returns `false`.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.eachKey((key) => {
     *     if (key === 'STOP') return false;
     *     console.log(key);
     * });
     *
     * @param {Function} loop_function
     * @returns {Env}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-each_key
     */
    static eachKey(loop_function) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        for (const key of Object.keys(process.env)) {
            if (loop_function(key) === false) {
                break;
            }
        }
        return self;
    }

    /**
     * Iterates over each environment variable value in `Env`, passing `value` to `loop_function`.
     *
     * Stops iteration early if `loop_function` returns `false`.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.eachValue((value) => {
     *     if (value === 'stop') return false;
     *     console.log(value);
     * });
     *
     * @param {Function} loop_function
     * @returns {Env}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-each_value
     */
    static eachValue(loop_function) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        for (const value of Object.values(process.env)) {
            if (loop_function(value) === false) {
                break;
            }
        }
        return self;
    }

    /**
     * Sets the environment variable `name` to `String(value)` and returns the stored string value.
     *
     * If `value` is `null` or `undefined`, deletes the variable `name` and returns `null`.
     *
     * **Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
     * instead of throwing `TypeError`.
     *
     * @example
     *
     * Env.store('MY_VAR', 'hello'); // => 'hello'
     * Env.store('MY_VAR', null); // => null (deletes MY_VAR)
     *
     * @param {string} name
     * @param {any} value
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-store
     */
    static store(name, value) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length < 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2))`);
        }
        self._assertStringKey(name);
        if (value === null || value === undefined) {
            delete process.env[name];
            return null;
        }
        const str_value = String(value);
        process.env[name] = str_value;
        return str_value;
    }

    /**
     * Deletes every environment variable for which `predicate_fn(key, value)` returns falsy.
     *
     * Returns `Env` if any variables were deleted, or `null` if no changes were made.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.selectBang((key) => key.startsWith('KEEP_'));
     *
     * @param {Function} predicate_fn
     * @returns {Env|null}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-select-21
     */
    static selectBang(predicate_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof predicate_fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof predicate_fn})`);
        }
        let changed = false;
        for (const [key, value] of Object.entries(process.env)) {
            if (!predicate_fn(key, value)) {
                delete process.env[key];
                changed = true;
            }
        }
        return changed ? self : null;
    }

    /**
     * Alias for `Env.selectBang`. Deletes every environment variable for which `predicate_fn(key, value)` returns falsy.
     *
     * Returns `Env` if any variables were deleted, or `null` if no changes were made.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.filterBang((key) => key.startsWith('KEEP_'));
     *
     * @param {Function} predicate_fn
     * @returns {Env|null}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-filter-21
     */
    static filterBang(predicate_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        return self.selectBang(...arguments);
    }

    /**
     * Deletes every environment variable for which `predicate_fn(key, value)` returns truthy.
     *
     * Returns `Env` if any variables were deleted, or `null` if no changes were made.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.rejectBang((key) => key.startsWith('DROP_'));
     *
     * @param {Function} predicate_fn
     * @returns {Env|null}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-reject-21
     */
    static rejectBang(predicate_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof predicate_fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof predicate_fn})`);
        }
        let changed = false;
        for (const [key, value] of Object.entries(process.env)) {
            if (predicate_fn(key, value)) {
                delete process.env[key];
                changed = true;
            }
        }
        return changed ? self : null;
    }

    /**
     * Deletes every environment variable for which `predicate_fn(key, value)` returns truthy and returns `Env`.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.deleteIf((key) => key.startsWith('DROP_'));
     *
     * @param {Function} predicate_fn
     * @returns {Env}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-delete_if
     */
    static deleteIf(predicate_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        self.rejectBang(...arguments);
        return self;
    }

    /**
     * Deletes every environment variable for which `predicate_fn(key, value)` returns falsy and returns `Env`.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Env.keepIf((key) => key.startsWith('KEEP_'));
     *
     * @param {Function} predicate_fn
     * @returns {Env}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-keep_if
     */
    static keepIf(predicate_fn) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        self.selectBang(...arguments);
        return self;
    }

    /**
     * Removes all environment variables from `process.env` and returns `Env`.
     *
     * @example
     *
     * Env.clear(); // => Env
     *
     * @returns {Env}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-clear
     */
    static clear() {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        for (const key of Object.keys(process.env)) {
            delete process.env[key];
        }
        return self;
    }

    /**
     * Replaces the contents of `process.env` with the entries of `obj` and returns `Env`.
     *
     * Entries whose value is `null` or `undefined` are omitted.
     *
     * **Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
     * instead of throwing `TypeError`.
     *
     * @example
     *
     * Env.replace({ FOO: 'bar', BAZ: 'qux' }); // => Env
     *
     * @param {Object} obj
     * @returns {Env}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-replace
     */
    static replace(obj) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (!self._isHashLike(obj)) {
            throw new Error(`TypeError (no implicit conversion of ${self._getTypeName(obj)} into Hash)`);
        }
        const entries = Object.entries(obj);
        self.clear();
        for (const [key, value] of entries) {
            if (value !== null && value !== undefined) {
                process.env[key] = String(value);
            }
        }
        return self;
    }

    /**
     * Merges entries from one or more plain objects into `process.env` and returns `Env`.
     *
     * If a trailing `conflict_fn(key, old_val, new_val)` callback is provided, it is called
     * for keys that already exist in `process.env`, and its return value replaces the value
     * (deleting the variable if `null` or `undefined` is returned).
     *
     * **Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
     * instead of throwing `TypeError`.
     *
     * @example
     *
     * Env.update({ A: '1', B: '2' });
     * Env.update({ B: '20' }, (key, old_val, new_val) => `${old_val}:${new_val}`);
     *
     * @param {...(Object|Function)} args
     * @returns {Env}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-update
     */
    static update(...args) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        let conflict_fn = null;
        if (args.length > 0 && typeof args[args.length - 1] === 'function') {
            conflict_fn = args.pop();
        }
        for (const obj of args) {
            if (!self._isHashLike(obj)) {
                throw new Error(`TypeError (no implicit conversion of ${self._getTypeName(obj)} into Hash)`);
            }
        }
        for (const obj of args) {
            for (const [key, raw_value] of Object.entries(obj)) {
                let value_to_store = raw_value;
                if (Object.hasOwn(process.env, key) && conflict_fn) {
                    const new_val_str = (raw_value === null || raw_value === undefined) ? null : String(raw_value);
                    value_to_store = conflict_fn(key, process.env[key], new_val_str);
                }
                if (value_to_store === null || value_to_store === undefined) {
                    delete process.env[key];
                } else {
                    process.env[key] = String(value_to_store);
                }
            }
        }
        return self;
    }

    /**
     * Alias for `Env.update`. Merges entries from one or more plain objects into `process.env` and returns `Env`.
     *
     * **Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
     * instead of throwing `TypeError`.
     *
     * @example
     *
     * Env.mergeBang({ A: '1' });
     *
     * @param {...(Object|Function)} args
     * @returns {Env}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-merge-21
     */
    static mergeBang(...args) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        return self.update(...args);
    }

    /**
     * Removes and returns the first `[key, value]` pair from `Env`, or returns `null` if `Env` is empty.
     *
     * @example
     *
     * Env.clear();
     * Env.store('A', '1');
     * Env.shift(); // => ['A', '1']
     * Env.shift(); // => null
     *
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-shift
     */
    static shift() {
        RubyNice.ensureRunningInNodeJs();
        const keys = Object.keys(process.env);
        if (keys.length === 0) {
            return null;
        }
        const first_key = keys[0];
        const first_value = process.env[first_key];
        delete process.env[first_key];
        return [first_key, first_value];
    }

    /**
     * Returns a new plain object created by using `Env` values as keys and keys as values.
     *
     * If multiple keys have the same value, the later entry overwrites earlier ones.
     *
     * @example
     *
     * Env.replace({ A: '1', B: '2' });
     * Env.invert(); // => { '1': 'A', '2': 'B' }
     *
     * @returns {Object}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-invert
     */
    static invert() {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        const result_object = {};
        for (const [key, value] of Object.entries(process.env)) {
            self._defineOwnProperty(result_object, value, key);
        }
        return result_object;
    }

    /**
     * Returns the first variable name whose value equals `value`, or `null` if not found.
     *
     * **Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
     * instead of throwing `TypeError`.
     *
     * @example
     *
     * Env.replace({ A: '1', B: '2' });
     * Env.key('2'); // => 'B'
     * Env.key('9'); // => null
     *
     * @param {string} value
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-key
     */
    static key(value) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (value === null || value === undefined) {
            return null;
        }
        const target = String(value);
        for (const [key, val] of Object.entries(process.env)) {
            if (val === target) {
                return key;
            }
        }
        return null;
    }

    /**
     * Searches through `Env` comparing `name` with each key. Returns `[name, value]` if found, or `null` otherwise.
     *
     * @example
     *
     * Env.replace({ A: '1' });
     * Env.assoc('A'); // => ['A', '1']
     * Env.assoc('MISSING'); // => null
     *
     * @param {string} name
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-assoc
     */
    static assoc(name) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        self._assertStringKey(name);
        if (Object.hasOwn(process.env, name)) {
            return [name, process.env[name]];
        }
        return null;
    }

    /**
     * Searches through `Env` comparing `value` with each value. Returns `[key, value]` for the first match, or `null` otherwise.
     *
     * **Difference to Ruby:** Non-string values other than `null` and `undefined` are coerced with `String()`
     * instead of returning `null`.
     *
     * @example
     *
     * Env.replace({ A: '1', B: '2' });
     * Env.rassoc('2'); // => ['B', '2']
     * Env.rassoc('9'); // => null
     *
     * @param {string} value
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-rassoc
     */
    static rassoc(value) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (value === null || value === undefined) {
            return null;
        }
        const target = String(value);
        for (const [key, val] of Object.entries(process.env)) {
            if (val === target) {
                return [key, val];
            }
        }
        return null;
    }

    /**
     * Returns an array containing the values associated with the given `names` (`null` for missing keys).
     *
     * @example
     *
     * Env.replace({ A: '1', B: '2' });
     * Env.valuesAt('B', 'MISSING', 'A'); // => ['2', null, '1']
     *
     * @param {...string} names
     * @returns {Array<string|null>}
     * @see https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-values_at
     */
    static valuesAt(...names) {
        const self = Env;
        RubyNice.ensureRunningInNodeJs();
        const result = [];
        for (const name of names) {
            self._assertStringKey(name);
            result.push(Object.hasOwn(process.env, name) ? process.env[name] : null);
        }
        return result;
    }

    /**
     * Checks whether a value is a plain hash-like object (including `process.env` and null-prototype objects).
     *
     * @param {any} obj
     * @returns {boolean}
     * @private
     */
    static _isHashLike(obj) {
        return Typifier.isObject(obj)
            || obj === process.env
            || (obj !== null && typeof obj === 'object' && Object.getPrototypeOf(obj) === null);
    }

    /**
     * Returns a human-readable type name for error messages.
     *
     * @param {any} val
     * @returns {string}
     * @private
     */
    static _getTypeName(val) {
        return Typifier.getType(val) || typeof val;
    }

    /**
     * Validates that an environment variable key is a string.
     *
     * @param {any} name
     * @private
     */
    static _assertStringKey(name) {
        const self = Env;
        if (typeof name !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${self._getTypeName(name)} into String)`);
        }
    }

    /**
     * Defines a writable, enumerable, configurable own property safely on a plain object.
     *
     * @param {Object} target
     * @param {string|symbol} key
     * @param {any} value
     * @private
     */
    static _defineOwnProperty(target, key, value) {
        Object.defineProperty(target, key, {
            value,
            writable: true,
            enumerable: true,
            configurable: true,
        });
    }
}

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Env;
}
//<!-- /MODULE -->//
