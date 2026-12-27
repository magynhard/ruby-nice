//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Fs = require('fs');
    var Os = require('os');
    var Path = require('path');
    var Crypto = require('crypto');
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
    var File = require('./file');
}
//<!-- /MODULE -->//

const _active_tempfiles = new Set();
let _exit_handler_registered = false;

function _cleanupTempfileRecord(record) {
    if (record.fd !== null) {
        try {
            Fs.closeSync(record.fd);
        } catch {
            // ignore already closed fd during cleanup
        }
        record.fd = null;
    }
    if (record.path !== null) {
        try {
            Fs.unlinkSync(record.path);
        } catch {
            // ignore missing file during cleanup
        }
        record.path = null;
    }
    _active_tempfiles.delete(record);
}

function _ensureExitCleanupHandler() {
    if (!_exit_handler_registered) {
        _exit_handler_registered = true;
        process.once('exit', () => {
            for (const record of Array.from(_active_tempfiles)) {
                _cleanupTempfileRecord(record);
            }
        });
    }
}

const _tempfile_finalizer = typeof FinalizationRegistry === 'function'
    ? new FinalizationRegistry((record) => {
        _cleanupTempfileRecord(record);
    })
    : null;

/**
 * Tempfile manages temporary files that are uniquely created with `0o600` permissions
 * and automatically cleaned up on `closeBang()`, `unlink()`, GC finalization, or process exit.
 *
 * For Node.js only, does not work inside a browser.
 */
class Tempfile {
    /**
     * Creates and opens a new temporary file.
     *
     * @example
     *
     * const tf = new Tempfile(['my', '.txt']);
     * tf.write('hello');
     * tf.rewind();
     * tf.read(); // => 'hello'
     * tf.closeBang();
     *
     * @param {string|Array<string>} [basename=''] prefix string or `[prefix, suffix]` pair
     * @param {string|null} [tmpdir=null] directory for the tempfile (defaults to `os.tmpdir()`)
     * @param {Object} [options={}]
     * @param {number} [options.mode=0o600] file permission mode
     * @param {string} [options.encoding='utf8'] text encoding for read/write operations
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-c-new
     */
    constructor(basename = '', tmpdir = null, options = {}) {
        RubyNice.ensureRunningInNodeJs();
        let resolved_basename = basename;
        let resolved_tmpdir = tmpdir;
        let resolved_options = options;
        if (arguments.length === 2 && Typifier.isObject(tmpdir)) {
            resolved_options = tmpdir;
            resolved_tmpdir = null;
        }
        if (resolved_basename === null || typeof resolved_basename === 'undefined') {
            resolved_basename = '';
        }
        if (resolved_options === null || typeof resolved_options === 'undefined') {
            resolved_options = {};
        }
        if (!Typifier.isObject(resolved_options)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(resolved_options)} into Hash)`);
        }

        const { prefix, suffix } = Tempfile._parseBasename(resolved_basename);
        const dir = (resolved_tmpdir !== null && typeof resolved_tmpdir !== 'undefined')
            ? Tempfile._assertString(resolved_tmpdir, 'tmpdir')
            : Os.tmpdir();
        if (dir.includes('\0')) {
            throw new Error('ArgumentError (path name contains null byte)');
        }

        const mode = typeof resolved_options.mode === 'number' ? Math.trunc(resolved_options.mode) : 0o600;
        const encoding = typeof resolved_options.encoding === 'string' ? resolved_options.encoding : 'utf8';
        if (encoding !== 'buffer' && !Buffer.isEncoding(encoding)) {
            throw new Error(`ArgumentError (unknown encoding name - ${encoding})`);
        }

        const auto_cleanup = resolved_options._auto_cleanup !== false;
        const normalized_dir = File.normalizePath(dir);
        const date_str = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        const flags = Fs.constants.O_CREAT | Fs.constants.O_EXCL | Fs.constants.O_RDWR;

        let fd = null;
        let full_path = null;
        for (let attempt = 0; attempt < 32; attempt += 1) {
            const rand = Crypto.randomBytes(6).toString('hex');
            const name = `${prefix}${date_str}-${process.pid}-${rand}${suffix}`;
            const candidate = File.normalizePath(Path.join(normalized_dir, name));
            try {
                fd = Fs.openSync(candidate, flags, mode);
                full_path = candidate;
                break;
            } catch (err) {
                if (!err || err.code !== 'EEXIST' || attempt === 31) {
                    throw err;
                }
            }
        }

        this._record = { path: full_path, fd };
        this._pos = 0;
        this._encoding = encoding;
        this._auto_cleanup = auto_cleanup;

        if (auto_cleanup) {
            _ensureExitCleanupHandler();
            _active_tempfiles.add(this._record);
            if (_tempfile_finalizer) {
                _tempfile_finalizer.register(this, this._record, this._record);
            }
        }
    }

    /**
     * Creates a new `Tempfile` instance (Ruby-idiomatic factory alias for `new Tempfile(...)`).
     *
     * @example
     *
     * const tf = Tempfile.new('app');
     * tf.closeBang();
     *
     * @param {string|Array<string>} [basename='']
     * @param {string|null} [tmpdir=null]
     * @param {Object} [options={}]
     * @returns {Tempfile}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-c-new
     */
    static new(basename = '', tmpdir = null, options = {}) {
        const self = Tempfile;
        RubyNice.ensureRunningInNodeJs();
        return new self(basename, tmpdir, options);
    }

    /**
     * Creates a new `Tempfile`. If a callback `fn` is provided, yields the `Tempfile` to `fn`,
     * closes the file descriptor in `finally` **without unlinking** it, and returns `fn`'s result.
     * Otherwise returns the open `Tempfile` instance.
     *
     * @example
     *
     * const saved_path = Tempfile.open('notes', (tf) => {
     *     tf.write('kept on disk');
     *     return tf.getPath();
     * });
     *
     * @param {string|Array<string>|Object|Function} [basename]
     * @param {string|Object|Function|null} [tmpdir]
     * @param {Object|Function} [options]
     * @param {Function} [fn]
     * @returns {Tempfile|*}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-c-open
     */
    static open(...args) {
        const self = Tempfile;
        RubyNice.ensureRunningInNodeJs();
        const { basename, tmpdir, options, fn } = self._parseFactoryArgs(args);
        const tf = new self(basename, tmpdir, options);
        if (fn) {
            try {
                return fn(tf);
            } finally {
                if (!tf.isClosed()) {
                    tf.close(false);
                }
            }
        }
        return tf;
    }

    /**
     * Creates a new temporary file. If a callback `fn` is provided, yields the `Tempfile` to `fn`,
     * closes **and unlinks** the file in `finally`, and returns `fn`'s result.
     *
     * **Difference to Ruby:** When called without a callback, returns a `Tempfile` instance
     * (without automatic GC/exit unlinking) rather than a raw `File` object.
     *
     * @example
     *
     * const result = Tempfile.create(['data', '.json'], (tf) => {
     *     tf.write('{"ok":true}');
     *     tf.rewind();
     *     return JSON.parse(tf.read());
     * }); // => { ok: true }
     *
     * @param {string|Array<string>|Object|Function} [basename]
     * @param {string|Object|Function|null} [tmpdir]
     * @param {Object|Function} [options]
     * @param {Function} [fn]
     * @returns {Tempfile|*}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-c-create
     */
    static create(...args) {
        const self = Tempfile;
        RubyNice.ensureRunningInNodeJs();
        const { basename, tmpdir, options, fn } = self._parseFactoryArgs(args);
        const resolved_options = Object.assign({}, options, { _auto_cleanup: Boolean(fn) });
        const tf = new self(basename, tmpdir, resolved_options);
        if (fn) {
            try {
                return fn(tf);
            } finally {
                tf.closeBang();
            }
        }
        return tf;
    }

    /**
     * Returns the full path of the temporary file, or `null` if it has been unlinked.
     *
     * @example
     *
     * const tf = new Tempfile('sample');
     * tf.getPath(); // => '/tmp/sample20261227-...'
     * tf.closeBang();
     * tf.getPath(); // => null
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-path
     */
    getPath() {
        RubyNice.ensureRunningInNodeJs();
        return this._record.path;
    }

    /**
     * Returns the full path of the temporary file, or `null` if unlinked (alias of {@link Tempfile#getPath}).
     *
     * @example
     *
     * tf.toPath(); // => '/tmp/sample20261227-...'
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-to_path
     */
    toPath() {
        RubyNice.ensureRunningInNodeJs();
        return this._record.path;
    }

    /**
     * Writes `data` at the current stream position and returns the number of bytes written.
     *
     * @example
     *
     * tf.write('hello'); // => 5
     *
     * @param {string|Buffer|Uint8Array|*} data
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-write
     */
    write(data) {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        let buf;
        if (Buffer.isBuffer(data)) {
            buf = data;
        } else if (ArrayBuffer.isView(data)) {
            buf = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
        } else {
            const enc = this._encoding === 'buffer' ? 'utf8' : this._encoding;
            buf = Buffer.from(typeof data === 'string' ? data : String(data), enc);
        }
        const written = Fs.writeSync(this._record.fd, buf, 0, buf.length, this._pos);
        this._pos += written;
        return written;
    }

    /**
     * Writes each argument followed by a newline (unless it already ends with `\n`).
     * Writes a single `\n` if called with no arguments. Returns `null`.
     *
     * @example
     *
     * tf.puts('line 1', 'line 2'); // => null
     *
     * @param {...*} args
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-puts
     */
    puts(...args) {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        if (args.length === 0) {
            this.write('\n');
            return null;
        }
        for (const arg of args) {
            if (Array.isArray(arg)) {
                this.puts(...arg);
            } else {
                const str = String(arg);
                this.write(str.endsWith('\n') ? str : `${str}\n`);
            }
        }
        return null;
    }

    /**
     * Writes each argument sequentially without adding newlines. Returns `null`.
     *
     * @example
     *
     * tf.print('a', 'b'); // => null
     *
     * @param {...*} args
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-print
     */
    print(...args) {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        for (const arg of args) {
            this.write(String(arg));
        }
        return null;
    }

    /**
     * Reads `length` bytes (or all remaining bytes when `length` is omitted/`null`) from the current position.
     *
     * Returns `null` if `length > 0` and the stream is already at EOF; returns `""` when
     * `length` is `0` or omitted at EOF.
     *
     * @example
     *
     * tf.rewind();
     * tf.read(); // => 'hello'
     *
     * @param {number|null} [length=null]
     * @returns {string|Buffer|null}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-read
     */
    read(length = null) {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        const st = Fs.fstatSync(this._record.fd);
        const remaining = Math.max(0, st.size - this._pos);
        if (length !== null && typeof length !== 'undefined') {
            const len = Tempfile._assertInt(length);
            if (len < 0) {
                throw new Error(`ArgumentError (negative length ${len} given)`);
            }
            if (len === 0) {
                return this._encoding === 'buffer' ? Buffer.alloc(0) : '';
            }
            if (remaining === 0) {
                return null;
            }
            const to_read = Math.min(len, remaining);
            const buf = Buffer.alloc(to_read);
            const bytes_read = Fs.readSync(this._record.fd, buf, 0, to_read, this._pos);
            this._pos += bytes_read;
            const sliced = buf.subarray(0, bytes_read);
            return this._encoding === 'buffer' ? sliced : sliced.toString(this._encoding);
        }
        if (remaining === 0) {
            return this._encoding === 'buffer' ? Buffer.alloc(0) : '';
        }
        const buf = Buffer.alloc(remaining);
        const bytes_read = Fs.readSync(this._record.fd, buf, 0, remaining, this._pos);
        this._pos += bytes_read;
        const sliced = buf.subarray(0, bytes_read);
        return this._encoding === 'buffer' ? sliced : sliced.toString(this._encoding);
    }

    /**
     * Reads the next line (delimited by `sep`, default `"\n"`) from the current position,
     * or returns `null` at EOF.
     *
     * Passing `sep = null` reads the entire remaining content; passing `sep = ""` reads in paragraph mode.
     *
     * @example
     *
     * tf.rewind();
     * tf.gets(); // => 'line 1\n'
     *
     * @param {string|null} [sep='\n']
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-gets
     */
    gets(sep = '\n') {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        if (sep !== null && typeof sep !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(sep)} into String)`);
        }
        const st = Fs.fstatSync(this._record.fd);
        const remaining = st.size - this._pos;
        if (remaining <= 0) {
            return null;
        }
        const buf = Buffer.alloc(remaining);
        const bytes_read = Fs.readSync(this._record.fd, buf, 0, remaining, this._pos);
        const slice = buf.subarray(0, bytes_read);
        const enc = this._encoding === 'buffer' ? 'utf8' : this._encoding;

        if (sep === null) {
            this._pos += bytes_read;
            return slice.toString(enc);
        }
        if (sep === '') {
            let start = 0;
            while (start < slice.length && slice[start] === 0x0a) {
                start += 1;
            }
            if (start >= slice.length) {
                this._pos += bytes_read;
                return slice.toString(enc);
            }
            const sep_idx = slice.indexOf(Buffer.from('\n\n'), start);
            if (sep_idx === -1) {
                this._pos += bytes_read;
                return slice.toString(enc);
            }
            let end_idx = sep_idx + 2;
            while (end_idx < slice.length && slice[end_idx] === 0x0a) {
                end_idx += 1;
            }
            this._pos += end_idx;
            return slice.subarray(0, end_idx).toString(enc);
        }
        const sep_buf = Buffer.from(sep, enc);
        const idx = slice.indexOf(sep_buf);
        if (idx === -1) {
            this._pos += bytes_read;
            return slice.toString(enc);
        }
        const end_byte = idx + sep_buf.length;
        this._pos += end_byte;
        return slice.subarray(0, end_byte).toString(enc);
    }

    /**
     * Reads all remaining lines using `sep` and returns them in an array.
     *
     * @example
     *
     * tf.rewind();
     * tf.readlines(); // => ['line 1\n', 'line 2\n']
     *
     * @param {string|null} [sep='\n']
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-readlines
     */
    readlines(sep = '\n') {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        const lines = [];
        let line;
        while ((line = this.gets(sep)) !== null) {
            lines.push(line);
        }
        return lines;
    }

    /**
     * Iterates over each line remaining in the stream, calling `fn(line)`.
     * Returning `false` from `fn` breaks iteration early.
     *
     * **Difference to Ruby:** Requires a callback function.
     *
     * @example
     *
     * tf.rewind();
     * tf.eachLine((line) => { console.log(line); });
     *
     * @param {string|null|Function} sep_or_fn
     * @param {Function} [fn]
     * @returns {Tempfile}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-each_line
     */
    eachLine(sep_or_fn, fn) {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        let sep = '\n';
        let callback = fn;
        if (typeof sep_or_fn === 'function') {
            callback = sep_or_fn;
        } else if (typeof sep_or_fn !== 'undefined') {
            sep = sep_or_fn;
        }
        if (typeof callback !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(callback)})`);
        }
        let line;
        while ((line = this.gets(sep)) !== null) {
            if (callback(line) === false) {
                break;
            }
        }
        return this;
    }

    /**
     * Positions the stream back to offset `0` and returns `0`.
     *
     * @example
     *
     * tf.rewind(); // => 0
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-rewind
     */
    rewind() {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        this._pos = 0;
        return 0;
    }

    /**
     * Seeks to a given byte `offset` according to `whence` (`0`/`'SET'`, `1`/`'CUR'`, `2`/`'END'`).
     * Returns `0`.
     *
     * @example
     *
     * tf.seek(2, 'SET'); // => 0
     * tf.tell(); // => 2
     *
     * @param {number} offset
     * @param {number|string} [whence=0]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-seek
     */
    seek(offset, whence = 0) {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        const off = Tempfile._assertInt(offset);
        let new_pos;
        if (whence === 0 || whence === 'SET' || whence === 'SEEK_SET') {
            new_pos = off;
        } else if (whence === 1 || whence === 'CUR' || whence === 'SEEK_CUR') {
            new_pos = this._pos + off;
        } else if (whence === 2 || whence === 'END' || whence === 'SEEK_END') {
            const size = Fs.fstatSync(this._record.fd).size;
            new_pos = size + off;
        } else {
            throw new Error(`ArgumentError (invalid whence: ${whence})`);
        }
        if (new_pos < 0) {
            const err = new Error('EINVAL: invalid argument, seek');
            err.code = 'EINVAL';
            throw err;
        }
        this._pos = new_pos;
        return 0;
    }

    /**
     * Returns the current byte offset in the temporary file.
     *
     * @example
     *
     * tf.write('abc');
     * tf.tell(); // => 3
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-tell
     */
    tell() {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        return this._pos;
    }

    /**
     * Returns the current byte offset in the temporary file (alias of {@link Tempfile#tell}).
     *
     * @example
     *
     * tf.getPos(); // => 3
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-pos
     */
    getPos() {
        RubyNice.ensureRunningInNodeJs();
        return this.tell();
    }

    /**
     * Flushes any buffered data to the OS and returns `this`.
     *
     * @example
     *
     * tf.flush();
     *
     * @returns {Tempfile}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-flush
     */
    flush() {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        return this;
    }

    /**
     * Immediately writes all buffered file data to disk via `fsync`, returning `0`.
     *
     * @example
     *
     * tf.fsync(); // => 0
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-fsync
     */
    fsync() {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        Fs.fsyncSync(this._record.fd);
        return 0;
    }

    /**
     * Truncates (or extends) the temporary file to `length` bytes, returning `0`.
     *
     * @example
     *
     * tf.truncate(5); // => 0
     *
     * @param {number} length
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-truncate
     */
    truncate(length) {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        const len = Tempfile._assertInt(length);
        if (len < 0) {
            const err = new Error('EINVAL: invalid argument, truncate');
            err.code = 'EINVAL';
            throw err;
        }
        Fs.ftruncateSync(this._record.fd, len);
        return 0;
    }

    /**
     * Returns `true` if the current stream position is at or past the end of the file.
     *
     * @example
     *
     * tf.rewind();
     * tf.read();
     * tf.isEof(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-eof-3F
     */
    isEof() {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        return this._pos >= Fs.fstatSync(this._record.fd).size;
    }

    /**
     * Returns the size of the temporary file in bytes (or `0` if closed and unlinked).
     *
     * @example
     *
     * tf.write('hello');
     * tf.getSize(); // => 5
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-size
     */
    getSize() {
        RubyNice.ensureRunningInNodeJs();
        if (this._record.fd !== null) {
            return Fs.fstatSync(this._record.fd).size;
        }
        if (this._record.path !== null) {
            return Fs.statSync(this._record.path).size;
        }
        return 0;
    }

    /**
     * Returns the size of the temporary file in bytes (alias of {@link Tempfile#getSize}).
     *
     * @example
     *
     * tf.getLength(); // => 5
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-length
     */
    getLength() {
        RubyNice.ensureRunningInNodeJs();
        return this.getSize();
    }

    /**
     * Returns `true` if the underlying file descriptor has been closed.
     *
     * @example
     *
     * tf.isClosed(); // => false
     * tf.close();
     * tf.isClosed(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-closed-3F
     */
    isClosed() {
        RubyNice.ensureRunningInNodeJs();
        return this._record.fd === null;
    }

    /**
     * Reopens the temporary file at its existing path and resets position to `0`.
     *
     * @example
     *
     * tf.close();
     * tf.open();
     * tf.isClosed(); // => false
     *
     * @returns {Tempfile}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-open
     */
    open() {
        RubyNice.ensureRunningInNodeJs();
        if (this._record.path === null) {
            throw new Error('IOError (cannot reopen unlinked Tempfile)');
        }
        if (this._record.fd !== null) {
            Fs.closeSync(this._record.fd);
        }
        this._record.fd = Fs.openSync(this._record.path, Fs.constants.O_RDWR);
        this._pos = 0;
        return this;
    }

    /**
     * Closes the file descriptor. If `unlink_now` is `true`, also unlinks the file from disk.
     * Returns `null`.
     *
     * @example
     *
     * tf.close(); // closes fd, keeps file on disk
     * tf.close(true); // closes and unlinks
     *
     * @param {boolean} [unlink_now=false]
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-close
     */
    close(unlink_now = false) {
        RubyNice.ensureRunningInNodeJs();
        if (this._record.fd !== null) {
            Fs.closeSync(this._record.fd);
            this._record.fd = null;
        }
        if (unlink_now) {
            this.unlink();
        }
        return null;
    }

    /**
     * Closes the file descriptor and immediately unlinks the file from disk. Returns `null`.
     *
     * @example
     *
     * tf.closeBang(); // => null
     *
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-close-21
     */
    closeBang() {
        RubyNice.ensureRunningInNodeJs();
        return this.close(true);
    }

    /**
     * Unlinks (deletes) the temporary file from disk and clears its path.
     * Returns `true` if unlinked, or `null` if already unlinked.
     *
     * @example
     *
     * tf.close();
     * tf.unlink(); // => true
     *
     * @returns {boolean|null}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-unlink
     */
    unlink() {
        RubyNice.ensureRunningInNodeJs();
        if (this._record.path === null) {
            return null;
        }
        try {
            Fs.unlinkSync(this._record.path);
        } catch (err) {
            if (!err || err.code !== 'ENOENT') {
                throw err;
            }
        }
        this._record.path = null;
        _active_tempfiles.delete(this._record);
        if (this._record.fd === null && _tempfile_finalizer) {
            _tempfile_finalizer.unregister(this._record);
        }
        return true;
    }

    /**
     * Unlinks (deletes) the temporary file (alias of {@link Tempfile#unlink}).
     *
     * @example
     *
     * tf.delete(); // => true
     *
     * @returns {boolean|null}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-delete
     */
    delete() {
        RubyNice.ensureRunningInNodeJs();
        return this.unlink();
    }

    /**
     * Returns an `fs.Stats` object for the open temporary file.
     *
     * **Difference to Ruby:** Returns a Node.js `fs.Stats` object instead of `File::Stat`.
     *
     * @example
     *
     * tf.stat().mode & 0o777; // => 0o600
     *
     * @returns {Fs.Stats}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-stat
     */
    stat() {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        return Fs.fstatSync(this._record.fd);
    }

    /**
     * Changes permission bits of the open temporary file, returning `0`.
     *
     * @example
     *
     * tf.chmod(0o640); // => 0
     *
     * @param {number} mode
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-chmod
     */
    chmod(mode) {
        RubyNice.ensureRunningInNodeJs();
        this._assertOpen();
        const m = Tempfile._assertInt(mode);
        Fs.fchmodSync(this._record.fd, m);
        return 0;
    }

    /**
     * Returns a string representation `#<Tempfile:/path>` (or `#<Tempfile: (closed)>` when unlinked).
     *
     * @example
     *
     * tf.toS(); // => '#<Tempfile:/tmp/...>'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-to_s
     */
    toS() {
        RubyNice.ensureRunningInNodeJs();
        return this._record.path !== null ? `#<Tempfile:${this._record.path}>` : '#<Tempfile: (closed)>';
    }

    /**
     * Returns a human-readable inspection string (alias of {@link Tempfile#toS}).
     *
     * @example
     *
     * tf.inspect(); // => '#<Tempfile:/tmp/...>'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Tempfile.html#method-i-inspect
     */
    inspect() {
        RubyNice.ensureRunningInNodeJs();
        return this.toS();
    }

    /**
     * Ensures the file descriptor is open, throwing `IOError (closed stream)` otherwise.
     *
     * @private
     */
    _assertOpen() {
        if (this._record.fd === null) {
            throw new Error('IOError (closed stream)');
        }
    }

    /**
     * Parses `basename` (`'prefix'` or `[prefix, suffix]`).
     *
     * @param {*} basename
     * @returns {{ prefix: string, suffix: string }}
     * @private
     */
    static _parseBasename(basename) {
        if (typeof basename === 'string') {
            if (basename.includes('\0')) {
                throw new Error('ArgumentError (path name contains null byte)');
            }
            return { prefix: basename, suffix: '' };
        }
        if (Array.isArray(basename)) {
            if (basename.length < 1 || basename.length > 2) {
                throw new Error(`ArgumentError (unexpected basename array length ${basename.length})`);
            }
            const prefix = Tempfile._assertString(basename[0], 'prefix');
            const suffix = basename.length > 1 && basename[1] !== null && typeof basename[1] !== 'undefined'
                ? Tempfile._assertString(basename[1], 'suffix')
                : '';
            if (prefix.includes('\0') || suffix.includes('\0')) {
                throw new Error('ArgumentError (path name contains null byte)');
            }
            return { prefix, suffix };
        }
        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(basename)} into String)`);
    }

    /**
     * Parses variadic factory arguments `(basename, tmpdir, options, fn)` for `open`/`create`.
     *
     * @param {Array<*>} args
     * @returns {{ basename: *, tmpdir: *, options: Object, fn: Function|null }}
     * @private
     */
    static _parseFactoryArgs(args) {
        const list = args.slice();
        let fn = null;
        if (list.length > 0 && typeof list[list.length - 1] === 'function') {
            fn = list.pop();
        }
        let options = {};
        if (list.length > 0 && Typifier.isObject(list[list.length - 1])) {
            options = list.pop();
        }
        if (list.length > 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${args.length}, expected 0..3))`);
        }
        const basename = list.length >= 1 ? list[0] : '';
        const tmpdir = list.length >= 2 ? list[1] : null;
        return { basename, tmpdir, options, fn };
    }

    /**
     * Validates that `val` is a string.
     *
     * @param {*} val
     * @param {string} name
     * @returns {string}
     * @private
     */
    static _assertString(val, name) {
        if (typeof val !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(val)} into String for ${name})`);
        }
        return val;
    }

    /**
     * Validates that `val` is a finite number and returns its truncated integer value.
     *
     * @param {*} val
     * @returns {number}
     * @private
     */
    static _assertInt(val) {
        if (typeof val !== 'number' || !Number.isFinite(val)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(val)} into Integer)`);
        }
        return Math.trunc(val);
    }
}

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Tempfile;
}
//<!-- /MODULE -->//
