//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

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

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SecureRandom;
}
//<!-- /MODULE -->//
