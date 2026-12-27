//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var NodeZlib = require('zlib');
    var RubyNice = require('./ruby-nice-class');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

/**
 * Zlib compression and checksum utilities mirroring Ruby 4.0 `Zlib`.
 *
 * For Node.js only, does not work inside a browser.
 *
 */
class Zlib {
    /**
     * Compresses `str` using zlib (deflate) format and returns a `Buffer` (`Uint8Array`).
     *
     * **Difference to Ruby:** Returns a Node.js `Buffer` (`Uint8Array`) instead of a binary `String`.
     *
     * @example
     *
     * const compressed = RubyNice.Zlib.deflate('hello world');
     * RubyNice.Zlib.inflate(compressed); // => 'hello world'
     *
     * @param {string|Uint8Array} str
     * @param {number} [level=Zlib.DEFAULT_COMPRESSION]
     * @returns {Uint8Array}
     * @see https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-deflate
     * @see https://docs.ruby-lang.org/en/4.0/Zlib/Deflate.html#method-c-deflate
     */
    static deflate(str, level = Zlib.DEFAULT_COMPRESSION) {
        const self = Zlib;
        RubyNice.ensureRunningInNodeJs();
        const input = self._toBuffer(str);
        if (typeof level !== 'number' || !Number.isInteger(level) || level < -1 || level > 9) {
            throw new Error(`ArgumentError (invalid compression level: ${level})`);
        } else {
            return NodeZlib.deflateSync(input, { level });
        }
    }

    /**
     * Decompresses zlib-compressed `data`. Returns a UTF-8 `string` by default, or a `Buffer`
     * (`Uint8Array`) when `{ encoding: 'binary' }` is passed.
     *
     * **Difference to Ruby:** Returns a UTF-8 `string` by default (pass `{ encoding: 'binary' }`
     * for raw bytes) instead of a Ruby binary `String`.
     *
     * @example
     *
     * const compressed = RubyNice.Zlib.deflate('hello world');
     * RubyNice.Zlib.inflate(compressed); // => 'hello world'
     *
     * @param {string|Uint8Array} data
     * @param {Object} [options={}]
     * @param {string} [options.encoding='utf8']
     * @returns {string|Uint8Array}
     * @see https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-inflate
     * @see https://docs.ruby-lang.org/en/4.0/Zlib/Inflate.html#method-c-inflate
     */
    static inflate(data, options = {}) {
        const self = Zlib;
        RubyNice.ensureRunningInNodeJs();
        const input = self._toBuffer(data);
        const out = NodeZlib.inflateSync(input);
        return options && options.encoding === 'binary' ? out : out.toString('utf8');
    }

    /**
     * Compresses `str` using the gzip format and returns a `Buffer` (`Uint8Array`).
     *
     * **Difference to Ruby:** Returns a Node.js `Buffer` (`Uint8Array`) instead of a binary `String`.
     *
     * @example
     *
     * const gz = RubyNice.Zlib.gzip('hello world');
     * RubyNice.Zlib.gunzip(gz); // => 'hello world'
     *
     * @param {string|Uint8Array} str
     * @param {Object} [options={}]
     * @param {number} [options.level=Zlib.DEFAULT_COMPRESSION]
     * @param {number} [options.strategy=Zlib.DEFAULT_STRATEGY]
     * @returns {Uint8Array}
     * @see https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-gzip
     */
    static gzip(str, options = {}) {
        const self = Zlib;
        RubyNice.ensureRunningInNodeJs();
        const input = self._toBuffer(str);
        const zlib_opts = {};
        if (options && typeof options.level === 'number') {
            zlib_opts.level = options.level;
        }
        if (options && typeof options.strategy === 'number') {
            zlib_opts.strategy = options.strategy;
        }
        return NodeZlib.gzipSync(input, zlib_opts);
    }

    /**
     * Decompresses gzip-compressed `data`. Returns a UTF-8 `string` by default, or a `Buffer`
     * (`Uint8Array`) when `{ encoding: 'binary' }` is passed.
     *
     * **Difference to Ruby:** Returns a UTF-8 `string` by default (pass `{ encoding: 'binary' }`
     * for raw bytes) instead of a Ruby binary `String`.
     *
     * @example
     *
     * const gz = RubyNice.Zlib.gzip('hello world');
     * RubyNice.Zlib.gunzip(gz); // => 'hello world'
     *
     * @param {string|Uint8Array} data
     * @param {Object} [options={}]
     * @param {string} [options.encoding='utf8']
     * @returns {string|Uint8Array}
     * @see https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-gunzip
     */
    static gunzip(data, options = {}) {
        const self = Zlib;
        RubyNice.ensureRunningInNodeJs();
        const input = self._toBuffer(data);
        const out = NodeZlib.gunzipSync(input);
        return options && options.encoding === 'binary' ? out : out.toString('utf8');
    }

    /**
     * Computes the CRC-32 checksum of `data`, optionally continuing from `crc`.
     * When called with no arguments (or `null`), returns `0`.
     *
     * @example
     *
     * RubyNice.Zlib.crc32('hello'); // => 907060870
     * RubyNice.Zlib.crc32('lo', RubyNice.Zlib.crc32('hel')); // => 907060870
     *
     * @param {string|Uint8Array|null} [data]
     * @param {number} [crc=0]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-crc32
     */
    static crc32(data, crc = 0) {
        const self = Zlib;
        RubyNice.ensureRunningInNodeJs();
        if (data === undefined || data === null) {
            return crc >>> 0;
        } else {
            const buf = self._toBuffer(data);
            return NodeZlib.crc32(buf, crc >>> 0) >>> 0;
        }
    }

    /**
     * Combines two CRC-32 checksums `crc1` and `crc2` given the byte length `len2` of the second buffer,
     * using GF(2) matrix squaring matching zlib / Ruby 4.0.
     *
     * @example
     *
     * const c1 = RubyNice.Zlib.crc32('hel');
     * const c2 = RubyNice.Zlib.crc32('lo');
     * RubyNice.Zlib.crc32Combine(c1, c2, 2); // => 907060870
     *
     * @param {number} crc1
     * @param {number} crc2
     * @param {number} len2
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-crc32_combine
     */
    static crc32Combine(crc1, crc2, len2) {
        const self = Zlib;
        RubyNice.ensureRunningInNodeJs();
        let c1 = crc1 >>> 0;
        const c2 = crc2 >>> 0;
        let len = Math.trunc(len2);
        if (len <= 0) {
            return c1;
        } else {
            const even = new Uint32Array(32);
            const odd = new Uint32Array(32);
            odd[0] = 0xedb88320;
            let row = 1;
            for (let n = 1; n < 32; ++n) {
                odd[n] = row >>> 0;
                row = (row << 1) >>> 0;
            }
            self._gf2MatrixSquare(even, odd);
            self._gf2MatrixSquare(odd, even);
            do {
                self._gf2MatrixSquare(even, odd);
                if (len & 1) {
                    c1 = self._gf2MatrixTimes(even, c1);
                }
                len = Math.floor(len / 2);
                if (len === 0) {
                    break;
                }
                self._gf2MatrixSquare(odd, even);
                if (len & 1) {
                    c1 = self._gf2MatrixTimes(odd, c1);
                }
                len = Math.floor(len / 2);
            } while (len > 0);
            return (c1 ^ c2) >>> 0;
        }
    }

    /**
     * Computes the Adler-32 checksum of `data`, optionally continuing from `adler`.
     * When called with no arguments (or `null`), returns `1`.
     *
     * @example
     *
     * RubyNice.Zlib.adler32('hello'); // => 103547413
     * RubyNice.Zlib.adler32('lo', RubyNice.Zlib.adler32('hel')); // => 103547413
     *
     * @param {string|Uint8Array|null} [data]
     * @param {number} [adler=1]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-adler32
     */
    static adler32(data, adler = 1) {
        const self = Zlib;
        RubyNice.ensureRunningInNodeJs();
        if (data === undefined || data === null) {
            return adler >>> 0;
        } else {
            const buf = self._toBuffer(data);
            const base = 65521;
            let s1 = adler & 0xffff;
            let s2 = (adler >>> 16) & 0xffff;
            for (let i = 0; i < buf.length; ++i) {
                s1 = (s1 + buf[i]) % base;
                s2 = (s2 + s1) % base;
            }
            return ((s2 << 16) | s1) >>> 0;
        }
    }

    /**
     * Combines two Adler-32 checksums `adler1` and `adler2` given the byte length `len2` of the second buffer.
     *
     * @example
     *
     * const a1 = RubyNice.Zlib.adler32('hel');
     * const a2 = RubyNice.Zlib.adler32('lo');
     * RubyNice.Zlib.adler32Combine(a1, a2, 2); // => 103547413
     *
     * @param {number} adler1
     * @param {number} adler2
     * @param {number} len2
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-adler32_combine
     */
    static adler32Combine(adler1, adler2, len2) {
        RubyNice.ensureRunningInNodeJs();
        const base = 65521;
        const rem = ((Math.trunc(len2) % base) + base) % base;
        let sum1 = adler1 & 0xffff;
        let sum2 = (rem * sum1) % base;
        sum1 = (sum1 + (adler2 & 0xffff) + base - 1) % base;
        sum2 = (sum2 + ((adler1 >>> 16) & 0xffff) + ((adler2 >>> 16) & 0xffff) + base - rem) % base;
        return ((sum2 << 16) | sum1) >>> 0;
    }

    /**
     * Returns the 256-entry unsigned 32-bit CRC-32 lookup table.
     *
     * @example
     *
     * const table = RubyNice.Zlib.crcTable();
     * table.length; // => 256
     * table[1]; // => 1996959894
     *
     * @returns {number[]}
     * @see https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-crc_table
     */
    static crcTable() {
        RubyNice.ensureRunningInNodeJs();
        const table = new Array(256);
        for (let n = 0; n < 256; ++n) {
            let c = n;
            for (let k = 0; k < 8; ++k) {
                if (c & 1) {
                    c = (0xedb88320 ^ (c >>> 1)) >>> 0;
                } else {
                    c = c >>> 1;
                }
            }
            table[n] = c >>> 0;
        }
        return table;
    }

    /**
     * Returns the version string of the underlying zlib library.
     *
     * @example
     *
     * RubyNice.Zlib.zlibVersion(); // => '1.3.1'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Zlib.html#method-c-zlib_version
     */
    static zlibVersion() {
        RubyNice.ensureRunningInNodeJs();
        return Zlib.ZLIB_VERSION;
    }

    /**
     * @private
     */
    static _toBuffer(data) {
        if (Buffer.isBuffer(data)) {
            return data;
        } else if (ArrayBuffer.isView(data)) {
            return Buffer.from(data.buffer, data.byteOffset, data.byteLength);
        } else if (typeof data === 'string') {
            return Buffer.from(data, 'utf8');
        } else {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(data)} into String)`);
        }
    }

    /**
     * @private
     */
    static _gf2MatrixTimes(mat, vec) {
        let sum = 0;
        let idx = 0;
        let v = vec >>> 0;
        while (v !== 0) {
            if (v & 1) {
                sum = (sum ^ mat[idx]) >>> 0;
            }
            v = v >>> 1;
            idx += 1;
        }
        return sum >>> 0;
    }

    /**
     * @private
     */
    static _gf2MatrixSquare(square, mat) {
        for (let n = 0; n < 32; ++n) {
            square[n] = Zlib._gf2MatrixTimes(mat, mat[n]);
        }
    }
}

Zlib.NO_COMPRESSION = 0;
Zlib.BEST_SPEED = 1;
Zlib.BEST_COMPRESSION = 9;
Zlib.DEFAULT_COMPRESSION = -1;
Zlib.DEFAULT_STRATEGY = 0;
Zlib.FILTERED = 1;
Zlib.HUFFMAN_ONLY = 2;
Zlib.RLE = 3;
Zlib.FIXED = 4;
Zlib.MAX_WBITS = 15;
Zlib.DEF_MEM_LEVEL = 8;
Zlib.ZLIB_VERSION = (NodeZlib && NodeZlib.constants && NodeZlib.constants.ZLIB_VERSION) ? NodeZlib.constants.ZLIB_VERSION : '1.3.1';
Zlib.Deflate = { deflate: (str, level) => Zlib.deflate(str, level) };
Zlib.Inflate = { inflate: (data, options) => Zlib.inflate(data, options) };

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Zlib;
}
//<!-- /MODULE -->//
