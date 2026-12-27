//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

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

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Base64;
}
//<!-- /MODULE -->//
