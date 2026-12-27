//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Fs = require('fs');
    var RubyNice = require('./ruby-nice-class');
    var Typifier = require('typifier');
}
//<!-- /MODULE -->//

/**
 * Simple logging utility mirroring Ruby 4.0 `Logger`.
 *
 * Works in both Node.js and browser environments for console, `{ write(str) }` streams
 * (including `RubyNice.StringIO`), or `null` (silent). File-path destinations require Node.js
 * and guard via `RubyNice.ensureRunningInNodeJs()`.
 *
 */
class Logger {
    /**
     * Creates a new `Logger` writing to `logdev`.
     *
     * @example
     *
     * const log = RubyNice.Logger.new({ write: (s) => console.log(s) }, { level: 'INFO', progname: 'app' });
     * log.info('started');
     *
     * @param {string|null|{write: Function}} [logdev='stdout']
     * @param {Object} [options={}]
     * @param {number|string} [options.level=Logger.DEBUG]
     * @param {string|null} [options.progname=null]
     * @param {string|null} [options.datetime_format=null]
     * @param {Function|null} [options.formatter=null]
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-c-new
     */
    constructor(logdev = 'stdout', options = {}) {
        this._level = Logger.DEBUG;
        this._progname = null;
        this._datetime_format = null;
        this._formatter = null;
        this._logdev = null;
        this._file_path = null;
        this._closed = false;

        if (options && typeof options === 'object') {
            if (options.level !== undefined) {
                this.setLevel(options.level);
            }
            if (options.progname !== undefined) {
                this._progname = options.progname;
            }
            if (options.datetime_format !== undefined) {
                this._datetime_format = options.datetime_format;
            }
            if (typeof options.formatter === 'function') {
                this._formatter = options.formatter;
            }
        }
        this._setLogdev(logdev);
    }

    /**
     * Ruby-idiomatic factory alias for `new RubyNice.Logger(...)`.
     *
     * @param {string|null|{write: Function}} [logdev='stdout']
     * @param {Object} [options={}]
     * @returns {Logger}
     */
    static new(logdev = 'stdout', options = {}) {
        return new Logger(logdev, options);
    }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-level */
    getLevel() { return this._level; }
    /** @param {number|string} level @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-level-3D */
    setLevel(level) {
        this._level = Logger._parseLevel(level);
        return this._level;
    }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-sev_threshold */
    getSevThreshold() { return this._level; }
    /** @param {number|string} level @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-sev_threshold-3D */
    setSevThreshold(level) { return this.setLevel(level); }

    /** @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-progname */
    getProgname() { return this._progname; }
    /** @param {string|null} name @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-progname-3D */
    setProgname(name) { this._progname = name; return this._progname; }

    /** @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-datetime_format */
    getDatetimeFormat() { return this._datetime_format; }
    /** @param {string|null} fmt @returns {string|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-datetime_format-3D */
    setDatetimeFormat(fmt) { this._datetime_format = fmt; return this._datetime_format; }

    /** @returns {Function|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-formatter */
    getFormatter() { return this._formatter; }
    /** @param {Function|null} fn @returns {Function|null} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-formatter-3D */
    setFormatter(fn) { this._formatter = fn; return this._formatter; }

    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-debug-3F */
    isDebug() { return this._level <= Logger.DEBUG; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-info-3F */
    isInfo() { return this._level <= Logger.INFO; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-warn-3F */
    isWarn() { return this._level <= Logger.WARN; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-error-3F */
    isError() { return this._level <= Logger.ERROR; }
    /** @returns {boolean} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-fatal-3F */
    isFatal() { return this._level <= Logger.FATAL; }

    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-debug-21 */
    debugBang() { return this.setLevel(Logger.DEBUG); }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-info-21 */
    infoBang() { return this.setLevel(Logger.INFO); }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-warn-21 */
    warnBang() { return this.setLevel(Logger.WARN); }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-error-21 */
    errorBang() { return this.setLevel(Logger.ERROR); }
    /** @returns {number} @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-fatal-21 */
    fatalBang() { return this.setLevel(Logger.FATAL); }

    /**
     * Logs a message if `severity` meets the current threshold.
     *
     * @param {number|string|null} severity
     * @param {any} [message]
     * @param {string|null} [progname]
     * @param {Function} [fn]
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-add
     */
    add(severity, message, progname, fn) {
        const sev = severity === null || severity === undefined ? Logger.UNKNOWN : Logger._parseLevel(severity);
        if (this._closed || sev < this._level) {
            return true;
        }
        let actual_progname = progname !== undefined ? progname : this._progname;
        let actual_msg = message;
        if (typeof message === 'function') {
            actual_msg = message();
        } else if (message === undefined && typeof fn === 'function') {
            actual_msg = fn();
        } else if (message === undefined && progname !== undefined) {
            actual_msg = progname;
            actual_progname = this._progname;
        }
        const label = Logger.SEV_LABEL[sev] || 'ANY';
        const now = new Date();
        const line = this._formatMessage(label, now, actual_progname, actual_msg);
        this.append(line);
        return true;
    }

    /**
     * Alias for `add()`.
     *
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-log
     */
    log(severity, message, progname, fn) {
        return this.add(severity, message, progname, fn);
    }

    /**
     * Writes a raw message directly to the log device (mirrors `Logger#<<`).
     *
     * @param {string} msg
     * @returns {number|null}
     */
    append(msg) {
        if (this._closed || this._logdev === null) {
            return null;
        }
        const text = String(msg);
        if (this._file_path !== null) {
            RubyNice.ensureRunningInNodeJs();
            Fs.appendFileSync(this._file_path, text, 'utf8');
            return text.length;
        } else if (typeof this._logdev.write === 'function') {
            this._logdev.write(text);
            return text.length;
        } else {
            return null;
        }
    }

    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-debug */
    debug(progname_or_msg, fn) { return this._logWithHelper(Logger.DEBUG, progname_or_msg, fn); }
    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-info */
    info(progname_or_msg, fn) { return this._logWithHelper(Logger.INFO, progname_or_msg, fn); }
    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-warn */
    warn(progname_or_msg, fn) { return this._logWithHelper(Logger.WARN, progname_or_msg, fn); }
    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-error */
    error(progname_or_msg, fn) { return this._logWithHelper(Logger.ERROR, progname_or_msg, fn); }
    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-fatal */
    fatal(progname_or_msg, fn) { return this._logWithHelper(Logger.FATAL, progname_or_msg, fn); }
    /** @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-unknown */
    unknown(progname_or_msg, fn) { return this._logWithHelper(Logger.UNKNOWN, progname_or_msg, fn); }

    /**
     * Temporarily changes the log level for the duration of `fn()`, restoring it in `finally`.
     *
     * @param {number|string} temp_level
     * @param {Function} fn
     * @returns {any}
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-with_level
     */
    withLevel(temp_level, fn) {
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        const prev = this._level;
        this.setLevel(temp_level);
        try {
            return fn();
        } finally {
            this._level = prev;
        }
    }

    /**
     * Reopens the logger against a new or existing log device.
     *
     * @param {string|null|{write: Function}} [logdev]
     * @returns {Logger}
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-reopen
     */
    reopen(logdev) {
        this._closed = false;
        if (logdev !== undefined) {
            this._setLogdev(logdev);
        }
        return this;
    }

    /**
     * Closes the logger so subsequent writes are ignored.
     *
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Logger.html#method-i-close
     */
    close() {
        this._closed = true;
        return null;
    }

    /** @private */
    _logWithHelper(severity, progname_or_msg, fn) {
        if (typeof fn === 'function') {
            return this.add(severity, undefined, progname_or_msg, fn);
        } else if (typeof progname_or_msg === 'function') {
            return this.add(severity, progname_or_msg, this._progname);
        } else {
            return this.add(severity, progname_or_msg, this._progname);
        }
    }

    /** @private */
    _formatMessage(severity, time, progname, msg) {
        if (typeof this._formatter === 'function') {
            return this._formatter(severity, time, progname, msg);
        } else {
            const sev_char = severity[0];
            const ts = this._datetime_format
                ? this._formatDate(time, this._datetime_format)
                : time.toISOString();
            const text = msg instanceof Error ? `${msg.name}: ${msg.message}` : String(msg);
            const prog = progname ? String(progname) : '';
            return `${sev_char}, [${ts}] ${severity.padStart(5)} -- ${prog}: ${text}\n`;
        }
    }

    /** @private */
    _formatDate(date, fmt) {
        return fmt
            .replace(/%Y/g, String(date.getFullYear()))
            .replace(/%m/g, String(date.getMonth() + 1).padStart(2, '0'))
            .replace(/%d/g, String(date.getDate()).padStart(2, '0'))
            .replace(/%H/g, String(date.getHours()).padStart(2, '0'))
            .replace(/%M/g, String(date.getMinutes()).padStart(2, '0'))
            .replace(/%S/g, String(date.getSeconds()).padStart(2, '0'));
    }

    /** @private */
    _setLogdev(logdev) {
        this._file_path = null;
        if (logdev === null || logdev === undefined) {
            this._logdev = null;
        } else if (logdev === 'stdout') {
            this._logdev = { write: (s) => console.log(s.replace(/\n$/, '')) };
        } else if (logdev === 'stderr') {
            this._logdev = { write: (s) => console.error(s.replace(/\n$/, '')) };
        } else if (typeof logdev === 'string') {
            RubyNice.ensureRunningInNodeJs();
            this._file_path = logdev;
            this._logdev = { file: logdev };
        } else if (typeof logdev === 'object' && typeof logdev.write === 'function') {
            this._logdev = logdev;
        } else {
            throw new Error(`TypeError (invalid log device: ${Typifier.getType(logdev)})`);
        }
    }

    /** @private */
    static _parseLevel(level) {
        if (typeof level === 'number' && Number.isInteger(level)) {
            return level;
        } else if (typeof level === 'string') {
            const key = level.toUpperCase();
            if (Object.prototype.hasOwnProperty.call(Logger._LEVEL_MAP, key)) {
                return Logger._LEVEL_MAP[key];
            } else {
                throw new Error(`ArgumentError (invalid log level: ${level})`);
            }
        } else {
            throw new Error(`ArgumentError (invalid log level: ${String(level)})`);
        }
    }
}

Logger.DEBUG = 0;
Logger.INFO = 1;
Logger.WARN = 2;
Logger.ERROR = 3;
Logger.FATAL = 4;
Logger.UNKNOWN = 5;
Logger.SEV_LABEL = ['DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL', 'ANY'];

/** @private */
Logger._LEVEL_MAP = {
    DEBUG: 0,
    INFO: 1,
    WARN: 2,
    ERROR: 3,
    FATAL: 4,
    UNKNOWN: 5,
    ANY: 5,
};

RubyNice.Logger = Logger;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Logger;
}
//<!-- /MODULE -->//
