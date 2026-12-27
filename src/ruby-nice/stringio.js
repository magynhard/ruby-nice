//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
}
//<!-- /MODULE -->//

/**
 * In-memory pseudo-I/O object mirroring Ruby 4.0 `StringIO`.
 *
 * Works in both Node.js and browser environments and integrates directly with
 * `FileUtils.compareStream()` and `FileUtils.copyStream()` via synchronous `read(size)` and `write(chunk)`.
 *
 */
class StringIO {
    /**
     * Creates a new `StringIO` instance backed by `str`.
     *
     * @example
     *
     * const sio = new RubyNice.StringIO('hello\nworld\n');
     * sio.gets(); // => 'hello\n'
     *
     * @param {string|Uint8Array} [str='']
     * @param {string} [mode='r+']
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-c-new
     */
    constructor(str = '', mode = 'r+') {
        this._buffer = StringIO._normalizeInput(str);
        this._pos = 0;
        this._lineno = 0;
        this._closed_read = false;
        this._closed_write = false;
        this._sync = true;
        this._applyMode(mode);
    }

    /**
     * Ruby-idiomatic factory alias for `new RubyNice.StringIO(...)`.
     *
     * @param {string|Uint8Array} [str='']
     * @param {string} [mode='r+']
     * @returns {StringIO}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-c-new
     */
    static new(str = '', mode = 'r+') {
        return new StringIO(str, mode);
    }

    /**
     * Creates a `StringIO` instance; if `fn` is provided, invokes `fn(sio)`, closes the stream
     * in a `finally` block, and returns the callback result.
     *
     * @example
     *
     * RubyNice.StringIO.open('abc', 'r', (sio) => sio.read()); // => 'abc'
     *
     * @param {string|Uint8Array} [str='']
     * @param {string|Function} [mode='r+']
     * @param {Function} [fn]
     * @returns {StringIO|any}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-c-open
     */
    static open(str = '', mode = 'r+', fn) {
        let actual_mode = mode;
        let callback = fn;
        if (typeof mode === 'function') {
            callback = mode;
            actual_mode = 'r+';
        }
        const sio = new StringIO(str, actual_mode);
        if (typeof callback === 'function') {
            try {
                return callback(sio);
            } finally {
                sio.close();
            }
        } else {
            return sio;
        }
    }

    /** @returns {string} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-string */
    getString() { return this._buffer; }
    /** @param {string} str @returns {string} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-string-3D */
    setString(str) {
        this._buffer = StringIO._normalizeInput(str);
        this._pos = 0;
        this._lineno = 0;
        return this._buffer;
    }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pos */
    getPos() { return this._pos; }
    /** @param {number} p @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pos-3D */
    setPos(p) {
        if (typeof p !== 'number' || p < 0 || !Number.isFinite(p)) {
            throw new Error(`RangeError (negative position ${p})`);
        }
        this._pos = Math.trunc(p);
        return this._pos;
    }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-tell */
    tell() { return this._pos; }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-lineno */
    getLineno() { return this._lineno; }
    /** @param {number} n @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-lineno-3D */
    setLineno(n) { this._lineno = Math.trunc(n); return this._lineno; }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-size */
    getSize() { return this._buffer.length; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-length */
    getLength() { return this._buffer.length; }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-rewind */
    rewind() {
        this._pos = 0;
        this._lineno = 0;
        return 0;
    }

    /**
     * Seeks to `amount` relative to `whence` (`SEEK_SET = 0`, `SEEK_CUR = 1`, `SEEK_END = 2`).
     *
     * @param {number} amount
     * @param {number} [whence=0]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-seek
     */
    seek(amount, whence = StringIO.SEEK_SET) {
        this._assertNotClosed();
        let target;
        if (whence === StringIO.SEEK_SET) {
            target = amount;
        } else if (whence === StringIO.SEEK_CUR) {
            target = this._pos + amount;
        } else if (whence === StringIO.SEEK_END) {
            target = this._buffer.length + amount;
        } else {
            throw new Error(`ArgumentError (invalid whence: ${whence})`);
        }
        if (target < 0) {
            throw new Error('RangeError (EINVAL: negative seek offset)');
        } else {
            this._pos = Math.trunc(target);
            return 0;
        }
    }

    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-eof-3F */
    isEof() { return this._pos >= this._buffer.length; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-eof */
    eof() { return this.isEof(); }

    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-closed-3F */
    isClosed() { return this._closed_read && this._closed_write; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-closed_read-3F */
    isClosedRead() { return this._closed_read; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-closed_write-3F */
    isClosedWrite() { return this._closed_write; }

    /** @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-close */
    close() { this._closed_read = true; this._closed_write = true; return null; }
    /** @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-close_read */
    closeRead() { this._closed_read = true; return null; }
    /** @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-close_write */
    closeWrite() { this._closed_write = true; return null; }

    /**
     * Reopens the `StringIO` with a new string or another `StringIO`.
     *
     * @param {string|StringIO} [other_or_str='']
     * @param {string} [mode='r+']
     * @returns {StringIO}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-reopen
     */
    reopen(other_or_str = '', mode = 'r+') {
        if (other_or_str instanceof StringIO) {
            this._buffer = other_or_str._buffer;
            this._pos = other_or_str._pos;
            this._lineno = other_or_str._lineno;
            this._closed_read = other_or_str._closed_read;
            this._closed_write = other_or_str._closed_write;
        } else {
            this._buffer = StringIO._normalizeInput(other_or_str);
            this._pos = 0;
            this._lineno = 0;
            this._closed_read = false;
            this._closed_write = false;
            this._applyMode(mode);
        }
        return this;
    }

    /** @param {number} len @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-truncate */
    truncate(len) {
        this._assertWritable();
        if (typeof len !== 'number' || len < 0) {
            throw new Error(`ArgumentError (negative length ${len})`);
        } else {
            const target = Math.trunc(len);
            if (target < this._buffer.length) {
                this._buffer = this._buffer.slice(0, target);
            } else if (target > this._buffer.length) {
                this._buffer = this._buffer + '\0'.repeat(target - this._buffer.length);
            }
            return 0;
        }
    }

    /** @returns {StringIO} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-flush */
    flush() { return this; }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-fsync */
    fsync() { return 0; }
    /** @returns {StringIO} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-binmode */
    binmode() { return this; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-sync */
    isSync() { return this._sync; }
    /** @param {boolean} flag @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-sync-3D */
    setSync(flag) { this._sync = Boolean(flag); return this._sync; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-tty-3F */
    isTty() { return false; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-isatty */
    isIsatty() { return false; }
    /** @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-fileno */
    fileno() { return null; }
    /** @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pid */
    pid() { return null; }

    /**
     * Reads up to `length` characters (or the rest of the stream when omitted).
     *
     * @param {number|null} [length]
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-read
     */
    read(length) {
        this._assertReadable();
        if (length === undefined || length === null) {
            const rest = this._buffer.slice(this._pos);
            this._pos = this._buffer.length;
            return rest;
        } else if (typeof length !== 'number' || length < 0) {
            throw new Error(`ArgumentError (negative length ${length} given)`);
        } else if (length === 0) {
            return '';
        } else if (this._pos >= this._buffer.length) {
            return null;
        } else {
            const chunk = this._buffer.slice(this._pos, this._pos + Math.trunc(length));
            this._pos += chunk.length;
            return chunk;
        }
    }

    /**
     * Reads up to `maxlen` characters starting at `offset` without changing `pos`.
     *
     * @param {number} maxlen
     * @param {number} offset
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-pread
     */
    pread(maxlen, offset) {
        this._assertReadable();
        if (offset < 0 || maxlen < 0) {
            throw new Error('ArgumentError (negative length or offset)');
        } else if (offset >= this._buffer.length) {
            throw new Error('EOFError (end of file reached)');
        } else {
            return this._buffer.slice(offset, offset + maxlen);
        }
    }

    /**
     * Reads the next line up to `sep` (default `'\n'`), incrementing `lineno`.
     *
     * @param {string|null} [sep='\n']
     * @param {number} [limit]
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-gets
     */
    gets(sep = '\n', limit) {
        this._assertReadable();
        if (this._pos >= this._buffer.length) {
            return null;
        }
        let end;
        if (sep === null) {
            end = this._buffer.length;
        } else {
            const idx = this._buffer.indexOf(sep, this._pos);
            end = idx === -1 ? this._buffer.length : idx + sep.length;
        }
        if (typeof limit === 'number' && limit > 0 && end - this._pos > limit) {
            end = this._pos + Math.trunc(limit);
        }
        const line = this._buffer.slice(this._pos, end);
        this._pos = end;
        this._lineno += 1;
        return line;
    }

    /** @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-getc */
    getc() {
        this._assertReadable();
        if (this._pos >= this._buffer.length) {
            return null;
        } else {
            const ch = this._buffer[this._pos];
            this._pos += 1;
            return ch;
        }
    }

    /** @returns {number|null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-getbyte */
    getbyte() {
        const ch = this.getc();
        return ch === null ? null : ch.charCodeAt(0) & 0xff;
    }

    /** @param {string|number} ch @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-ungetc */
    ungetc(ch) {
        this._assertReadable();
        const s = typeof ch === 'number' ? String.fromCharCode(ch) : String(ch);
        if (this._pos >= s.length) {
            this._pos -= s.length;
            this._buffer = this._buffer.slice(0, this._pos) + s + this._buffer.slice(this._pos + s.length);
        } else {
            this._buffer = s + this._buffer.slice(this._pos);
            this._pos = 0;
        }
        return null;
    }

    /** @param {number|string} byte @returns {null} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-ungetbyte */
    ungetbyte(byte) {
        return this.ungetc(typeof byte === 'number' ? String.fromCharCode(byte & 0xff) : byte);
    }

    /** @param {string|null} [sep='\n'] @param {number} [limit] @returns {string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-readlines */
    readlines(sep = '\n', limit) {
        const lines = [];
        let line;
        while ((line = this.gets(sep, limit)) !== null) {
            lines.push(line);
        }
        return lines;
    }

    /** @param {string|Function} [sep='\n'] @param {Function} [fn] @returns {StringIO|string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each */
    each(sep = '\n', fn) {
        return this.eachLine(sep, fn);
    }

    /** @param {string|Function} [sep='\n'] @param {Function} [fn] @returns {StringIO|string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_line */
    eachLine(sep = '\n', fn) {
        let actual_sep = sep;
        let callback = fn;
        if (typeof sep === 'function') {
            callback = sep;
            actual_sep = '\n';
        }
        if (typeof callback !== 'function') {
            return this.readlines(actual_sep);
        } else {
            let line;
            while ((line = this.gets(actual_sep)) !== null) {
                if (callback(line) === false) {
                    break;
                }
            }
            return this;
        }
    }

    /** @param {Function} [fn] @returns {StringIO|number[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_byte */
    eachByte(fn) {
        this._assertReadable();
        const bytes = StringIO._TEXT_ENCODER.encode(this._buffer.slice(this._pos));
        this._pos = this._buffer.length;
        if (typeof fn !== 'function') {
            return Array.from(bytes);
        } else {
            for (let i = 0; i < bytes.length; ++i) {
                if (fn(bytes[i]) === false) {
                    break;
                }
            }
            return this;
        }
    }

    /** @param {Function} [fn] @returns {StringIO|string[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_char */
    eachChar(fn) {
        this._assertReadable();
        const chars = Array.from(this._buffer.slice(this._pos));
        this._pos = this._buffer.length;
        if (typeof fn !== 'function') {
            return chars;
        } else {
            for (let i = 0; i < chars.length; ++i) {
                if (fn(chars[i]) === false) {
                    break;
                }
            }
            return this;
        }
    }

    /** @param {Function} [fn] @returns {StringIO|number[]} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-each_codepoint */
    eachCodepoint(fn) {
        this._assertReadable();
        const chars = Array.from(this._buffer.slice(this._pos));
        this._pos = this._buffer.length;
        const cps = chars.map((ch) => ch.codePointAt(0));
        if (typeof fn !== 'function') {
            return cps;
        } else {
            for (let i = 0; i < cps.length; ++i) {
                if (fn(cps[i]) === false) {
                    break;
                }
            }
            return this;
        }
    }

    /**
     * Writes one or more strings or `Uint8Array` chunks at `pos`, advancing `pos`.
     *
     * @param {...(string|Uint8Array|any)} args
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-write
     */
    write(...args) {
        this._assertWritable();
        let written = 0;
        for (let i = 0; i < args.length; ++i) {
            const s = StringIO._normalizeInput(args[i]);
            if (this._pos > this._buffer.length) {
                this._buffer = this._buffer + '\0'.repeat(this._pos - this._buffer.length);
            }
            this._buffer = this._buffer.slice(0, this._pos) + s + this._buffer.slice(this._pos + s.length);
            this._pos += s.length;
            written += s.length;
        }
        return written;
    }

    /**
     * Writes each argument followed by a newline if it does not already end with one.
     *
     * @param {...any} args
     * @returns {null}
     */
    puts(...args) {
        this._assertWritable();
        if (args.length === 0) {
            this.write('\n');
        } else {
            for (let i = 0; i < args.length; ++i) {
                const s = String(args[i]);
                this.write(s.endsWith('\n') ? s : `${s}\n`);
            }
        }
        return null;
    }

    /**
     * Writes arguments without trailing newlines.
     *
     * @param {...any} args
     * @returns {null}
     */
    print(...args) {
        this._assertWritable();
        for (let i = 0; i < args.length; ++i) {
            this.write(String(args[i]));
        }
        return null;
    }

    /** @param {string|number} ch @returns {string|number} @see https://docs.ruby-lang.org/en/4.0/StringIO.html#method-i-putc */
    putc(ch) {
        const s = typeof ch === 'number' ? String.fromCharCode(ch & 0xff) : String(ch).slice(0, 1);
        this.write(s);
        return ch;
    }

    /** @private */
    _applyMode(mode) {
        const m = String(mode || 'r+');
        if (m === 'r') {
            this._closed_write = true;
        } else if (m === 'w') {
            this._buffer = '';
            this._closed_read = true;
        } else if (m === 'w+') {
            this._buffer = '';
        } else if (m === 'a') {
            this._pos = this._buffer.length;
            this._closed_read = true;
        } else if (m === 'a+') {
            this._pos = this._buffer.length;
        }
    }

    /** @private */
    _assertNotClosed() {
        if (this._closed_read && this._closed_write) {
            throw new Error('IOError (closed stream)');
        }
    }

    /** @private */
    _assertReadable() {
        if (this._closed_read) {
            throw new Error('IOError (not opened for reading)');
        }
    }

    /** @private */
    _assertWritable() {
        if (this._closed_write) {
            throw new Error('IOError (not opened for writing)');
        }
    }

    /** @private */
    static _normalizeInput(val) {
        if (typeof val === 'string') {
            return val;
        } else if (val instanceof Uint8Array) {
            return StringIO._TEXT_DECODER.decode(val);
        } else if (val === null || val === undefined) {
            return '';
        } else {
            return String(val);
        }
    }
}

StringIO.SEEK_SET = 0;
StringIO.SEEK_CUR = 1;
StringIO.SEEK_END = 2;

/**
 * @private
 */
StringIO._TEXT_ENCODER = new TextEncoder();

/**
 * @private
 */
StringIO._TEXT_DECODER = new TextDecoder('utf-8');

RubyNice.StringIO = StringIO;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StringIO;
}
//<!-- /MODULE -->//
