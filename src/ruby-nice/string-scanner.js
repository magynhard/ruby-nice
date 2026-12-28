//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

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
    hasRest() { return !this.isEos(); }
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
    hasFixedAnchor() { return this._fixed_anchor; }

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

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StringScanner;
}
//<!-- /MODULE -->//
