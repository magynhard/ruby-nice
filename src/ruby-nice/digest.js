//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var Crypto = require('crypto');
    var Fs = require('fs');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

const DIGEST_ALGORITHMS = {
    sha256: { algorithm: 'sha256', digest_length: 32, block_length: 64, ruby_name: 'Digest::SHA256' },
    sha512: { algorithm: 'sha512', digest_length: 64, block_length: 128, ruby_name: 'Digest::SHA512' },
    sha384: { algorithm: 'sha384', digest_length: 48, block_length: 128, ruby_name: 'Digest::SHA384' },
    sha1: { algorithm: 'sha1', digest_length: 20, block_length: 64, ruby_name: 'Digest::SHA1' },
    md5: { algorithm: 'md5', digest_length: 16, block_length: 64, ruby_name: 'Digest::MD5' },
};

/**
 * Normalize an algorithm name to a supported Node.js crypto digest name.
 *
 * @param {string} algorithm
 * @returns {string}
 * @private
 */
function _normalizeAlgorithm(algorithm) {
    if (!Typifier.isString(algorithm) || algorithm.trim().length === 0) {
        throw new Error('ArgumentError (algorithm must be a non-empty string)');
    }
    const normalized = algorithm.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    if (Object.prototype.hasOwnProperty.call(DIGEST_ALGORITHMS, normalized)) {
        return DIGEST_ALGORITHMS[normalized].algorithm;
    }
    const lower = algorithm.trim().toLowerCase();
    const available = Crypto.getHashes();
    if (available.includes(lower)) {
        return lower;
    }
    throw new Error(`ArgumentError (unsupported digest algorithm: ${algorithm})`);
}

/**
 * Convert input string or binary buffer/typed array to a Node Buffer.
 *
 * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
 * @returns {Buffer}
 * @private
 */
function _toBuffer(data) {
    if (Typifier.isString(data)) {
        return Buffer.from(data, 'utf8');
    }
    if (Buffer.isBuffer(data)) {
        return data;
    }
    if (ArrayBuffer.isView(data)) {
        return Buffer.from(data.buffer, data.byteOffset, data.byteLength);
    }
    if (data instanceof ArrayBuffer) {
        return Buffer.from(data);
    }
    if (data === null || typeof data === 'undefined') {
        throw new Error('TypeError (no implicit conversion of nil into String)');
    }
    throw new Error(`TypeError (no implicit conversion of ${typeof data} into String)`);
}

/**
 * Base class for incremental message digest instances (mirroring Ruby `Digest::Class` and `Digest::Instance`).
 *
 * For Node.js only, does not work inside a browser.
 */
class DigestBase {
    /**
     * Create a new digest instance for the given algorithm.
     *
     * @param {string} [algorithm='sha256']
     */
    constructor(algorithm = 'sha256') {
        RubyNice.ensureRunningInNodeJs();
        this._algorithm = _normalizeAlgorithm(algorithm);
        this._meta = DIGEST_ALGORITHMS[this._algorithm] || null;
        this._hash = Crypto.createHash(this._algorithm);
    }

    /**
     * Create a new digest instance.
     *
     * @example
     * const sha = Digest.SHA256.new();
     *
     * @returns {DigestBase}
     */
    static new() {
        RubyNice.ensureRunningInNodeJs();
        return new this();
    }

    /**
     * Compute the raw binary digest Buffer for `data` in a single call.
     *
     * **Difference to Ruby:** Returns a Node `Buffer` instead of a binary-encoded `String`.
     *
     * @example
     * Digest.SHA256.digest('abc');
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {Buffer}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Class.html#method-c-digest
     */
    static digest(data) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (no data given)');
        }
        return new this().update(data).digest();
    }

    /**
     * Compute the lowercase hex-encoded digest string for `data` in a single call.
     *
     * @example
     * Digest.SHA256.hexdigest('abc');
     * // => 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Class.html#method-c-hexdigest
     */
    static hexdigest(data) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (no data given)');
        }
        return new this().update(data).hexdigest();
    }

    /**
     * Compute the Base64-encoded digest string for `data` in a single call.
     *
     * @example
     * Digest.SHA256.base64digest('abc');
     * // => 'ungWv48Bz+pBQUDeXa4iI7ADYaOWF3qctBD/YfIAFa0='
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Class.html#method-c-base64digest
     */
    static base64digest(data) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (no data given)');
        }
        return new this().update(data).base64digest();
    }

    /**
     * Create a new digest instance initialized with the contents of `file_path`.
     *
     * @example
     * const d = Digest.SHA256.file('README.md');
     * d.hexdigest();
     *
     * @param {string} file_path
     * @returns {DigestBase}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Class.html#method-c-file
     */
    static file(file_path) {
        RubyNice.ensureRunningInNodeJs();
        return new this().file(file_path);
    }

    /**
     * Append `data` to the running digest calculation and return `this`.
     *
     * @example
     * const d = Digest.SHA256.new().update('ab').update('c');
     * d.hexdigest();
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {this}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-update
     */
    update(data) {
        RubyNice.ensureRunningInNodeJs();
        this._hash.update(_toBuffer(data));
        return this;
    }

    /**
     * Return the current digest as a raw `Buffer` without resetting the state.
     * If `data` is passed, resets the digest, updates with `data`, resets again, and returns the digest.
     *
     * **Difference to Ruby:** Returns a Node `Buffer` instead of a binary-encoded `String`.
     *
     * @example
     * const d = Digest.SHA256.new().update('abc');
     * d.digest();
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} [data]
     * @returns {Buffer}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-digest
     */
    digest(data) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length > 0) {
            this.reset();
            this.update(data);
            return this.digestBang();
        }
        return this._hash.copy().digest();
    }

    /**
     * Return the current digest as a lowercase hex string without resetting the state.
     * If `data` is passed, resets the digest, updates with `data`, resets again, and returns the hex digest.
     *
     * @example
     * const d = Digest.SHA256.new().update('abc');
     * d.hexdigest();
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} [data]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-hexdigest
     */
    hexdigest(data) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length > 0) {
            this.reset();
            this.update(data);
            return this.hexdigestBang();
        }
        return this._hash.copy().digest('hex');
    }

    /**
     * Return the current digest as a Base64 string without resetting the state.
     * If `data` is passed, resets the digest, updates with `data`, resets again, and returns the Base64 digest.
     *
     * @example
     * const d = Digest.SHA256.new().update('abc');
     * d.base64digest();
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} [data]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-base64digest
     */
    base64digest(data) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length > 0) {
            this.reset();
            this.update(data);
            return this.base64digestBang();
        }
        return this._hash.copy().digest('base64');
    }

    /**
     * Return the current digest as a raw `Buffer` and reset the instance to its initial state.
     *
     * **Difference to Ruby:** Returns a Node `Buffer` instead of a binary-encoded `String`.
     *
     * @example
     * const d = Digest.SHA256.new().update('abc');
     * const buf = d.digestBang();
     *
     * @returns {Buffer}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-digest-21
     */
    digestBang() {
        RubyNice.ensureRunningInNodeJs();
        const result = this._hash.copy().digest();
        this.reset();
        return result;
    }

    /**
     * Return the current digest as a lowercase hex string and reset the instance to its initial state.
     *
     * @example
     * const d = Digest.SHA256.new().update('abc');
     * const hex = d.hexdigestBang();
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-hexdigest-21
     */
    hexdigestBang() {
        RubyNice.ensureRunningInNodeJs();
        const result = this._hash.copy().digest('hex');
        this.reset();
        return result;
    }

    /**
     * Return the current digest as a Base64 string and reset the instance to its initial state.
     *
     * @example
     * const d = Digest.SHA256.new().update('abc');
     * const b64 = d.base64digestBang();
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-base64digest-21
     */
    base64digestBang() {
        RubyNice.ensureRunningInNodeJs();
        const result = this._hash.copy().digest('base64');
        this.reset();
        return result;
    }

    /**
     * Reset the digest instance to its initial empty state and return `this`.
     *
     * @example
     * d.reset();
     *
     * @returns {this}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-reset
     */
    reset() {
        RubyNice.ensureRunningInNodeJs();
        this._hash = Crypto.createHash(this._algorithm);
        return this;
    }

    /**
     * Return a new, uninitialized digest instance of the same algorithm class.
     *
     * @example
     * const fresh = d.new();
     *
     * @returns {DigestBase}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-new
     */
    new() {
        RubyNice.ensureRunningInNodeJs();
        return new this.constructor(this._algorithm);
    }

    /**
     * Update the digest incrementally with the contents of `file_path` synchronously and return `this`.
     *
     * @example
     * const d = Digest.SHA256.new().file('README.md');
     *
     * @param {string} file_path
     * @returns {this}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-file
     */
    file(file_path) {
        RubyNice.ensureRunningInNodeJs();
        if (!Typifier.isString(file_path)) {
            throw new Error('TypeError (no implicit conversion into String)');
        }
        const chunk_size = 65536;
        const buffer = Buffer.allocUnsafe(chunk_size);
        const fd = Fs.openSync(file_path, 'r');
        try {
            let bytes_read = 0;
            while ((bytes_read = Fs.readSync(fd, buffer, 0, chunk_size, null)) > 0) {
                this._hash.update(buffer.subarray(0, bytes_read));
            }
        } finally {
            Fs.closeSync(fd);
        }
        return this;
    }

    /**
     * Return the length of the digest output in bytes.
     *
     * @example
     * Digest.SHA256.new().getDigestLength(); // => 32
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-digest_length
     */
    getDigestLength() {
        RubyNice.ensureRunningInNodeJs();
        if (this._meta) {
            return this._meta.digest_length;
        }
        return this._hash.copy().digest().length;
    }

    /**
     * Return the internal block length of the digest algorithm in bytes.
     *
     * @example
     * Digest.SHA256.new().getBlockLength(); // => 64
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-block_length
     */
    getBlockLength() {
        RubyNice.ensureRunningInNodeJs();
        if (this._meta) {
            return this._meta.block_length;
        }
        return 64;
    }

    /**
     * Alias for `getDigestLength()`. Return the length of the digest output in bytes.
     *
     * @example
     * Digest.SHA256.new().getLength(); // => 32
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-length
     */
    getLength() {
        RubyNice.ensureRunningInNodeJs();
        return this.getDigestLength();
    }

    /**
     * Alias for `getDigestLength()`. Return the length of the digest output in bytes.
     *
     * @example
     * Digest.SHA256.new().getSize(); // => 32
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-size
     */
    getSize() {
        RubyNice.ensureRunningInNodeJs();
        return this.getDigestLength();
    }

    /**
     * Return the hex-encoded string representation of the current digest (alias for `hexdigest()`).
     *
     * @example
     * Digest.SHA256.new().update('abc').toS();
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-to_s
     */
    toS() {
        RubyNice.ensureRunningInNodeJs();
        return this.hexdigest();
    }

    /**
     * Return a human-readable Ruby-style inspection string for the digest instance.
     *
     * @example
     * Digest.SHA256.new().update('abc').inspect();
     * // => '#<Digest::SHA256: ba7816bf...>'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-inspect
     */
    inspect() {
        RubyNice.ensureRunningInNodeJs();
        const label = (this._meta && this._meta.ruby_name) ? this._meta.ruby_name : `Digest::${this._algorithm.toUpperCase()}`;
        return `#<${label}: ${this.hexdigest()}>`;
    }

    /**
     * Compare this digest against another `DigestBase` instance or a hex string.
     *
     * @example
     * const a = Digest.SHA256.new().update('abc');
     * const b = Digest.SHA256.new().update('abc');
     * a.isEqual(b); // => true
     *
     * @param {*} other
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Digest/Instance.html#method-i-3D-3D
     */
    isEqual(other) {
        RubyNice.ensureRunningInNodeJs();
        if (other instanceof DigestBase) {
            return this.hexdigest() === other.hexdigest();
        }
        if (Typifier.isString(other)) {
            return this.hexdigest() === other;
        }
        return false;
    }
}

/**
 * SHA-256 digest class (mirroring Ruby `Digest::SHA256`).
 */
class DigestSHA256 extends DigestBase {
    constructor() {
        super('sha256');
    }
}

/**
 * SHA-512 digest class (mirroring Ruby `Digest::SHA512`).
 */
class DigestSHA512 extends DigestBase {
    constructor() {
        super('sha512');
    }
}

/**
 * SHA-384 digest class (mirroring Ruby `Digest::SHA384`).
 */
class DigestSHA384 extends DigestBase {
    constructor() {
        super('sha384');
    }
}

/**
 * SHA-1 digest class (mirroring Ruby `Digest::SHA1`).
 */
class DigestSHA1 extends DigestBase {
    constructor() {
        super('sha1');
    }
}

/**
 * MD5 digest class (mirroring Ruby `Digest::MD5`).
 */
class DigestMD5 extends DigestBase {
    constructor() {
        super('md5');
    }
}

/**
 * Digest class port of Ruby's `Digest` module and `Digest::*` algorithm classes.
 *
 * For Node.js only, does not work inside a browser.
 */
class Digest {
    /**
     * Encode a string or binary buffer into a lowercase hexadecimal string.
     *
     * @example
     * Digest.hexencode('abc');
     * // => '616263'
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Digest.html#method-c-hexencode
     */
    static hexencode(data) {
        RubyNice.ensureRunningInNodeJs();
        return _toBuffer(data).toString('hex');
    }

    /**
     * Compute the SHA-256 lowercase hex digest of `data`.
     *
     * @example
     * Digest.sha256('abc');
     * // => 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {string}
     */
    static sha256(data) {
        const self = Digest;
        RubyNice.ensureRunningInNodeJs();
        return self.hexdigest('sha256', data);
    }

    /**
     * Compute the SHA-512 lowercase hex digest of `data`.
     *
     * @example
     * Digest.sha512('abc');
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {string}
     */
    static sha512(data) {
        const self = Digest;
        RubyNice.ensureRunningInNodeJs();
        return self.hexdigest('sha512', data);
    }

    /**
     * Compute the SHA-384 lowercase hex digest of `data`.
     *
     * @example
     * Digest.sha384('abc');
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {string}
     */
    static sha384(data) {
        const self = Digest;
        RubyNice.ensureRunningInNodeJs();
        return self.hexdigest('sha384', data);
    }

    /**
     * Compute the SHA-1 lowercase hex digest of `data`.
     *
     * @example
     * Digest.sha1('abc');
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {string}
     */
    static sha1(data) {
        const self = Digest;
        RubyNice.ensureRunningInNodeJs();
        return self.hexdigest('sha1', data);
    }

    /**
     * Compute the MD5 lowercase hex digest of `data`.
     *
     * @example
     * Digest.md5('abc');
     *
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {string}
     */
    static md5(data) {
        const self = Digest;
        RubyNice.ensureRunningInNodeJs();
        return self.hexdigest('md5', data);
    }

    /**
     * Compute the lowercase hex digest of `data` using the given `algorithm`.
     *
     * @example
     * Digest.hexdigest('sha256', 'abc');
     *
     * @param {string} algorithm
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {string}
     */
    static hexdigest(algorithm, data) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length < 2) {
            throw new Error('ArgumentError (algorithm and data are required)');
        }
        return new DigestBase(algorithm).update(data).hexdigest();
    }

    /**
     * Compute the Base64-encoded digest of `data` using the given `algorithm`.
     *
     * @example
     * Digest.base64digest('sha256', 'abc');
     *
     * @param {string} algorithm
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {string}
     */
    static base64digest(algorithm, data) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length < 2) {
            throw new Error('ArgumentError (algorithm and data are required)');
        }
        return new DigestBase(algorithm).update(data).base64digest();
    }

    /**
     * Compute the raw binary digest `Buffer` of `data` using the given `algorithm`.
     *
     * **Difference to Ruby:** Returns a Node `Buffer` instead of a binary-encoded `String`.
     *
     * @example
     * Digest.digest('sha256', 'abc');
     *
     * @param {string} algorithm
     * @param {string|Buffer|Uint8Array|ArrayBufferView|ArrayBuffer} data
     * @returns {Buffer}
     */
    static digest(algorithm, data) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length < 2) {
            throw new Error('ArgumentError (algorithm and data are required)');
        }
        return new DigestBase(algorithm).update(data).digest();
    }

    /**
     * Compute the lowercase hex digest of a file synchronously using the given `algorithm` (default `'sha256'`).
     *
     * **Difference to Ruby:** `Digest.file(file_path, algorithm)` returns the hex digest string directly,
     * whereas `Digest.SHA256.file(file_path)` (mirroring `Digest::Class.file`) returns a digest instance.
     *
     * @example
     * Digest.file('README.md', 'sha256');
     *
     * @param {string} file_path
     * @param {string} [algorithm='sha256']
     * @returns {string}
     */
    static file(file_path, algorithm = 'sha256') {
        RubyNice.ensureRunningInNodeJs();
        return new DigestBase(algorithm).file(file_path).hexdigest();
    }
}

Digest.SHA256 = DigestSHA256;
Digest.SHA512 = DigestSHA512;
Digest.SHA384 = DigestSHA384;
Digest.SHA1 = DigestSHA1;
Digest.MD5 = DigestMD5;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Digest;
}
//<!-- /MODULE -->//
