//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
}
//<!-- /MODULE -->//

//<!-- DOC -->//
/* v8 ignore start */
/**
 * out of scope function only for jsdoc documentation generation purpose
 */
(function () {
    /* eslint-disable no-unused-vars */
    /**
     * RubyNice version to add methods directly to the RegExp prototype by monkey patching
     */
    class RegExp {

        /**
         * Returns `true` if `this` matches `str` starting at character index `pos` (without modifying `lastIndex` or `lastMatch`).
         * Negative `pos` counts backward from the end of `str`. Returns `false` if `str` is `null` or `pos` is out of bounds.
         *
         * **Ruby alias:** `rb_match__q()`
         *
         * @example
         *      /abc/.matches('xabc', 1) // => true
         *      /abc/.matches('xabc', 2) // => false
         *      /abc/.matches('xabc', -3) // => true
         *
         * @param {string|null} str
         * @param {number} [pos=0]
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-match-3F
         */
        matches(str, pos) {
        }

        /**
         * Returns a `RegExpExecArray` (MatchData-like result) for the first match of `this` in `str`
         * starting at `pos` (without mutating `this.lastIndex`), or `null` if no match is found.
         * Negative `pos` counts backward from `str.length`. If an optional callback `fn` is given and
         * the match succeeds, invokes `fn(match_result)` and returns its return value.
         *
         * **Difference to Ruby:** Returns a JS `RegExpExecArray` rather than a Ruby `MatchData` instance.
         *
         * **Ruby alias:** `rb_match()`
         *
         * @example
         *      /(\w+)/.match('hello world')[0] // => 'hello'
         *      /b/.match('abba', 2).index // => 2
         *      /(\w+)/.match('hello', (m) => m[1].toUpperCase()) // => 'HELLO'
         *
         * @param {string|null} str
         * @param {number|function(RegExpExecArray): any} [pos=0]
         * @param {function(RegExpExecArray): any} [fn]
         * @returns {RegExpExecArray|any|null}
         * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-match
         */
        match(str, pos, fn) {
        }

        /**
         * Returns an object mapping each named capture group name to an array of 1-based capture indices.
         *
         * **Ruby alias:** `rb_named_captures()`
         *
         * @example
         *      /(?<word>\w+)\s+(?<num>\d+)/.getNamedCaptures() // => { word: [1], num: [2] }
         *
         * @returns {Object<string, Array<number>>}
         * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-named_captures
         */
        getNamedCaptures() {
        }

        /**
         * Returns an array of unique named capture group names in order of first appearance.
         *
         * **Ruby alias:** `rb_names()`
         *
         * @example
         *      /(?<word>\w+)\s+(?<num>\d+)/.getNames() // => ['word', 'num']
         *
         * @returns {Array<string>}
         * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-names
         */
        getNames() {
        }

        /**
         * Returns `true` if case-insensitive matching (`/i`) is enabled.
         *
         * **Ruby alias:** `rb_casefold__q()`
         *
         * @example
         *      /abc/i.isCasefold() // => true
         *      /abc/.isCasefold() // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-casefold-3F
         */
        isCasefold() {
        }

        /**
         * Returns the original pattern string of the regular expression.
         *
         * **Ruby alias:** `rb_source()`
         *
         * @example
         *      /abc/i.getSource() // => 'abc'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-source
         */
        getSource() {
        }

        /**
         * Returns an integer bitmask of Ruby-equivalent options (`IGNORECASE = 1`, `MULTILINE = 4` mapped from JS `dotAll` `/s`).
         *
         * **Difference to Ruby:** Only `IGNORECASE` (`1`, from `/i`) and `MULTILINE` (`4`, from JS `dotAll` `/s`) are reflected because JS RegExp does not retain `EXTENDED` or Ruby encoding flags.
         *
         * **Ruby alias:** `rb_options()`
         *
         * @example
         *      /abc/is.getOptions() // => 5
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-options
         */
        getOptions() {
        }

        /**
         * Returns a Ruby-style string representation `(?on-off:source)` that can be embedded into another pattern.
         *
         * **Ruby alias:** `rb_to_s()`
         *
         * @example
         *      /abc/.toS() // => '(?-mix:abc)'
         *      /abc/is.toS() // => '(?mi-x:abc)'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-to_s
         */
        toS() {
        }

        /**
         * Returns `true` if Unicode mode (`/u` or `/v`) is enabled on the regular expression.
         *
         * **Difference to Ruby:** Reflects JS `/u` or `/v` flags rather than Ruby per-Regexp encoding objects.
         *
         * **Ruby alias:** `rb_fixed_encoding__q()`
         *
         * @example
         *      /abc/u.hasFixedEncoding() // => true
         *      /abc/.hasFixedEncoding() // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-fixed_encoding-3F
         */
        hasFixedEncoding() {
        }

        /**
         * Returns the string encoding name `'UTF-16'`.
         *
         * **Difference to Ruby:** JavaScript strings and RegExps always use `'UTF-16'` rather than Ruby `Encoding` objects.
         *
         * **Ruby alias:** `rb_encoding()`
         *
         * @example
         *      /abc/.getEncoding() // => 'UTF-16'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Regexp.html#method-i-encoding
         */
        getEncoding() {
        }
    }
    /* eslint-enable no-unused-vars */
})();
/* v8 ignore stop */
//<!-- /DOC -->//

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
    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'matches', 'match?', function matches(str, pos) {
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

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'hasFixedEncoding', 'fixed_encoding?', function hasFixedEncoding() {
        assertRegExpReceiver(this);
        return this.unicode || this.unicodeSets;
    });

    RubyNice.definePatchMethod(globalThis.RegExp.prototype, 'getEncoding', 'encoding', function getEncoding() {
        assertRegExpReceiver(this);
        return 'UTF-16';
    });
}());

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RubyNiceRegexp;
}
//<!-- /MODULE -->//
