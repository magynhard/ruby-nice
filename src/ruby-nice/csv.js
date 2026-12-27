//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Fs = require('fs');
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
}
//<!-- /MODULE -->//

/**
 * CSV class port of Ruby 4.0 `CSV`.
 *
 * Provides RFC 4180-compliant CSV parsing, generation, filtering, header mapping,
 * and type converters. String and in-memory APIs work in both Node.js and browser
 * environments; file-system methods (`read`, `readlines`, `foreach`, `table`, `open`)
 * are Node.js-only.
 */
class CSV {
    /**
     * Creates a new `CSV` parser/generator wrapping `data` (a string or writable buffer).
     *
     * @example
     *
     * const csv = new CSV("a,b\n1,2\n", { headers: true });
     * csv.read(); // => [{ a: '1', b: '2' }]
     *
     * @param {string} [data='']
     * @param {Object} [options={}]
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-new
     */
    constructor(data = '', options = {}) {
        let resolved_data = data;
        let resolved_options = options;
        if (arguments.length === 1 && Typifier.isObject(data)) {
            resolved_options = data;
            resolved_data = '';
        }
        if (resolved_data === null || typeof resolved_data === 'undefined') {
            resolved_data = '';
        }
        if (typeof resolved_data !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(resolved_data)} into String)`);
        }
        if (resolved_options === null || typeof resolved_options === 'undefined') {
            resolved_options = {};
        }
        if (!Typifier.isObject(resolved_options)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(resolved_options)} into Hash)`);
        }

        this._options = CSV._normalizeOptions(resolved_options);
        this._source = resolved_data;
        this._pos = 0;
        this._output = resolved_data;
        this._lineno = 0;
        this._line = null;
        this._closed = false;
        this._eof = false;
        this._file_path = null;
        this._file_mode = null;
        this._headers_written = false;

        this._initHeadersState();
    }

    /**
     * Creates a new `CSV` instance (Ruby-idiomatic factory alias for `new CSV(...)`).
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.shift(); // => ['a', 'b']
     *
     * @param {string|Object} [data='']
     * @param {Object} [options={}]
     * @returns {CSV}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-new
     */
    static new(data = '', options = {}) {
        if (arguments.length === 1 && Typifier.isObject(data)) {
            return new CSV('', data);
        }
        return new CSV(data, options);
    }

    /**
     * Returns a `CSV` instance wrapping `data` with the given `options`.
     *
     * @example
     *
     * const csv = CSV.instance("a,b\n1,2");
     * csv.read(); // => [['a', 'b'], ['1', '2']]
     *
     * @param {string} [data='']
     * @param {Object} [options={}]
     * @returns {CSV}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-instance
     */
    static instance(data = '', options = {}) {
        return CSV.new(data, options);
    }

    /**
     * Parses a CSV string into an array of rows, or streams rows into `fn`.
     *
     * **Difference to Ruby:** When `headers: true` (or a header array) is given, returns
     * an array of plain objects (`Array<Record<string, any>>`) instead of `CSV::Table`.
     *
     * @example
     *
     * CSV.parse("a,b\n1,2"); // => [['a', 'b'], ['1', '2']]
     * CSV.parse("a,b\n1,2", { headers: true }); // => [{ a: '1', b: '2' }]
     *
     * @param {string} str
     * @param {Object|Function} [options_or_fn={}]
     * @param {Function} [fn]
     * @returns {Array<Array<*>|Record<string, *>>|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-parse
     */
    static parse(str, options_or_fn, fn) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..3))');
        }
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
        let options = {};
        let callback = null;
        if (typeof options_or_fn === 'function') {
            callback = options_or_fn;
        } else if (typeof options_or_fn !== 'undefined' && options_or_fn !== null) {
            options = options_or_fn;
        }
        if (typeof fn === 'function') {
            callback = fn;
        } else if (typeof fn !== 'undefined' && fn !== null) {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        const csv = new CSV(str, options);
        if (callback !== null) {
            csv.each(callback);
            return null;
        }
        return csv.read();
    }

    /**
     * Parses the first row from `str` and returns it as an array, object, or `null` if empty.
     *
     * @example
     *
     * CSV.parseLine("a,b,c"); // => ['a', 'b', 'c']
     * CSV.parseLine(""); // => null
     *
     * @param {string} str
     * @param {Object} [options={}]
     * @returns {Array<*>|Record<string, *>|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-parse_line
     */
    static parseLine(str, options = {}) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (typeof str !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(str)} into String)`);
        }
        const csv = new CSV(str, options);
        return csv.shift();
    }

    /**
     * Generates a CSV string by passing a writable `CSV` instance to `fn`.
     *
     * @example
     *
     * CSV.generate((csv) => {
     *     csv.addRow(['a', 'b']);
     *     csv.addRow([1, 2]);
     * }); // => "a,b\n1,2\n"
     *
     * @param {string|Object|Function} [str_or_opts_or_fn]
     * @param {Object|Function} [options_or_fn]
     * @param {Function} [fn]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-generate
     */
    static generate(str_or_opts_or_fn, options_or_fn, fn) {
        let initial_str = '';
        let options = {};
        let callback = null;

        const args = Array.from(arguments);
        if (args.length > 0 && typeof args[args.length - 1] === 'function') {
            callback = args.pop();
        }
        if (args.length >= 1) {
            if (typeof args[0] === 'string') {
                initial_str = args[0];
            } else if (args.length === 1 && Typifier.isObject(args[0])) {
                options = args[0];
            } else if (args.length === 2 && Typifier.isObject(args[0])) {
                throw new Error(`TypeError (expected a function, got ${typeof args[1]})`);
            } else {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(args[0])} into String)`);
            }
        }
        if (args.length >= 2 && args[1] !== null && typeof args[1] !== 'undefined') {
            if (args.length >= 3) {
                throw new Error(`TypeError (expected a function, got ${typeof args[2]})`);
            }
            if (!Typifier.isObject(args[1])) {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(args[1])} into Hash)`);
            }
            options = args[1];
        }

        const csv = new CSV(initial_str, options);
        if (callback !== null) {
            callback(csv);
        } else if (csv._options.write_headers && Array.isArray(csv._resolved_headers)) {
            csv._writeHeaderIfNeeded();
        }
        return csv.string();
    }

    /**
     * Converts a single `row` array (or object) into a CSV-formatted line ending with `row_sep`.
     *
     * @example
     *
     * CSV.generateLine(['a', 'b,c', 'd"e', null]); // => 'a,"b,c","d""e",\n'
     *
     * @param {Array<*>|Record<string, *>} row
     * @param {Object} [options={}]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-generate_line
     */
    static generateLine(row, options = {}) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (!Array.isArray(row) && !Typifier.isObject(row)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(row)} into Array)`);
        }
        const csv = new CSV('', options);
        return csv._formatRow(row);
    }

    /**
     * Converts an array of rows into a multi-line CSV string.
     *
     * @example
     *
     * CSV.generateLines([['a', 'b'], [1, 2]]); // => "a,b\n1,2\n"
     *
     * @param {Array<Array<*>|Record<string, *>>} rows
     * @param {Object} [options={}]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-generate_lines
     */
    static generateLines(rows, options = {}) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (!Array.isArray(rows)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(rows)} into Array)`);
        }
        const csv = new CSV('', options);
        for (let i = 0; i < rows.length; i += 1) {
            csv.addRow(rows[i]);
        }
        return csv.string();
    }

    /**
     * Parses `input` row by row, passes each row to `fn` for in-place mutation or transformation,
     * and writes resulting rows to `output` (or returns the filtered CSV string).
     *
     * If `fn` returns `false`, iteration breaks early. If `fn` returns an array or object, that
     * value is written; otherwise the mutated `row` is written.
     *
     * **Difference to Ruby:** When `output` is omitted (or a string/options), returns the
     * generated CSV string directly because JavaScript strings are immutable.
     *
     * @example
     *
     * CSV.filter("1,2\n3,4\n", (row) => {
     *     row.push(String(Number(row[0]) + Number(row[1])));
     * }); // => "1,2,3\n3,4,7\n"
     *
     * @param {string} input
     * @param {CSV|Array|Object|Function} [output_or_opts_or_fn]
     * @param {Object|Function} [options_or_fn]
     * @param {Function} [fn]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-filter
     */
    static filter(input, output_or_opts_or_fn, options_or_fn, fn) {
        if (typeof input !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(input)} into String)`);
        }
        let target_output = null;
        let options = {};
        let callback = null;

        if (arguments.length < 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2..4))`);
        }
        const args = Array.prototype.slice.call(arguments, 1);
        const maybe_fn = args.pop();
        if (typeof maybe_fn !== 'function') {
            throw new Error(arguments.length === 2 ? 'ArgumentError (CSV.filter requires a callback function)' : `TypeError (expected a function, got ${typeof maybe_fn})`);
        }
        callback = maybe_fn;
        if (args.length >= 1) {
            const first = args[0];
            if (first instanceof CSV || Array.isArray(first)) {
                target_output = first;
            } else if (args.length === 1 && Typifier.isObject(first)) {
                options = first;
            } else if (first !== null && typeof first !== 'undefined') {
                throw new Error(`TypeError (unexpected output type ${Typifier.getType(first)})`);
            }
        }
        if (args.length >= 2 && args[1] !== null && typeof args[1] !== 'undefined') {
            if (!Typifier.isObject(args[1])) {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(args[1])} into Hash)`);
            }
            options = args[1];
        }

        const reader = new CSV(input, options);
        const writer = target_output instanceof CSV ? target_output : new CSV('', options);
        reader.each((row) => {
            const ret = callback(row);
            if (ret === false) {
                return false;
            }
            const out_row = (Array.isArray(ret) || Typifier.isObject(ret)) ? ret : row;
            if (Array.isArray(target_output)) {
                target_output.push(out_row);
            }
            writer.addRow(out_row);
            return true;
        });
        return writer.string();
    }

    /**
     * Reads an entire CSV file from disk and returns the parsed rows.
     *
     * For Node.js only, does not work inside a browser.
     *
     * **Difference to Ruby:** Returns `Array<Record<string, any>>` instead of `CSV::Table` when `headers` is enabled.
     *
     * @example
     *
     * const rows = CSV.read('data.csv');
     *
     * @param {string} file_path
     * @param {Object} [options={}]
     * @returns {Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-read
     */
    static read(file_path, options = {}) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        const resolved_path = CSV._assertPath(file_path);
        const opts = CSV._normalizeOptions(options);
        const content = Fs.readFileSync(resolved_path, opts.encoding);
        return CSV.parse(content, options);
    }

    /**
     * Alias of {@link CSV.read}.
     *
     * For Node.js only, does not work inside a browser.
     *
     * @example
     *
     * const rows = CSV.readlines('data.csv');
     *
     * @param {string} file_path
     * @param {Object} [options={}]
     * @returns {Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-readlines
     */
    static readlines(file_path, options = {}) {
        RubyNice.ensureRunningInNodeJs();
        return CSV.read(file_path, options);
    }

    /**
     * Reads a CSV file from disk and yields each parsed row to `fn`.
     *
     * Breaks early if `fn` returns `false`. For Node.js only, does not work inside a browser.
     *
     * @example
     *
     * CSV.foreach('data.csv', { headers: true }, (row) => {
     *     console.log(row);
     * });
     *
     * @param {string} file_path
     * @param {Object|Function} [options_or_fn={}]
     * @param {Function} [fn]
     * @returns {null|Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-foreach
     */
    static foreach(file_path, options_or_fn, fn) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..3))');
        }
        const resolved_path = CSV._assertPath(file_path);
        let options = {};
        let callback = null;
        if (typeof options_or_fn === 'function') {
            callback = options_or_fn;
        } else if (typeof options_or_fn !== 'undefined' && options_or_fn !== null) {
            options = options_or_fn;
        }
        if (typeof fn === 'function') {
            callback = fn;
        } else if (typeof fn !== 'undefined' && fn !== null) {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        const opts = CSV._normalizeOptions(options);
        const content = Fs.readFileSync(resolved_path, opts.encoding);
        if (callback !== null) {
            return CSV.parse(content, options, callback);
        }
        return CSV.parse(content, options);
    }

    /**
     * Reads a CSV file with `{ headers: true, converters: 'numeric', header_converters: 'downcase_underscore' }`
     * defaults and returns an array of row objects.
     *
     * For Node.js only, does not work inside a browser.
     *
     * **Difference to Ruby:** Returns `Array<Record<string, any>>` with string keys instead of
     * a `CSV::Table` with Symbol keys.
     *
     * @example
     *
     * const rows = CSV.table('users.csv');
     * // => [{ user_name: 'Alice', age: 30 }]
     *
     * @param {string} file_path
     * @param {Object} [options={}]
     * @returns {Array<Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-table
     */
    static table(file_path, options = {}) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        const resolved_opts = Object.assign({
            headers: true,
            converters: 'numeric',
            header_converters: 'downcase_underscore',
        }, options || {});
        return CSV.read(file_path, resolved_opts);
    }

    /**
     * Opens a CSV file for reading or writing.
     *
     * If `fn` is provided, passes the `CSV` instance to `fn`, ensures `close()` is called
     * in a `finally` block (flushing writes to disk), and returns the callback result.
     * For Node.js only, does not work inside a browser.
     *
     * @example
     *
     * CSV.open('out.csv', 'w', (csv) => {
     *     csv.addRow(['a', 'b']);
     *     csv.addRow([1, 2]);
     * });
     *
     * @param {string} file_path
     * @param {string|Object|Function} [mode_or_opts_or_fn='r']
     * @param {Object|Function} [options_or_fn={}]
     * @param {Function} [fn]
     * @returns {CSV|*}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-c-open
     */
    static open(file_path, mode_or_opts_or_fn = 'r', options_or_fn = {}, fn) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..4))');
        }
        const resolved_path = CSV._assertPath(file_path);
        let mode = 'r';
        let options = {};
        let callback = null;

        const rest = Array.prototype.slice.call(arguments, 1);
        if (rest.length > 0 && typeof rest[rest.length - 1] === 'function') {
            callback = rest.pop();
        }
        if (rest.length >= 1) {
            if (typeof rest[0] === 'string') {
                mode = rest[0];
            } else if (Typifier.isObject(rest[0])) {
                options = rest[0];
            }
        }
        if (rest.length >= 2 && Typifier.isObject(rest[1])) {
            options = rest[1];
        }

        const norm_opts = CSV._normalizeOptions(options);
        const is_write = mode.startsWith('w') || mode.startsWith('a');
        const initial_content = is_write ? '' : Fs.readFileSync(resolved_path, norm_opts.encoding);
        const csv = new CSV(initial_content, options);
        csv._file_path = resolved_path;
        csv._file_mode = mode;

        if (callback !== null) {
            try {
                return callback(csv);
            } finally {
                csv.close();
            }
        }
        return csv;
    }

    /**
     * Reads all remaining rows from the CSV input and returns them as an array.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.read(); // => [['a', 'b'], ['1', '2']]
     *
     * @returns {Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-read
     */
    read() {
        this._assertNotClosed();
        const rows = [];
        let row = this.shift();
        while (row !== null) {
            rows.push(row);
            row = this.shift();
        }
        return rows;
    }

    /**
     * Alias of {@link CSV#read}.
     *
     * @example
     *
     * CSV.new("a,b\n1,2").readlines(); // => [['a', 'b'], ['1', '2']]
     *
     * @returns {Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-readlines
     */
    readlines() {
        return this.read();
    }

    /**
     * Reads and returns the next row from the CSV input, or `null` at EOF.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.shift(); // => ['a', 'b']
     * csv.shift(); // => ['1', '2']
     * csv.shift(); // => null
     *
     * @returns {Array<*>|Record<string, *>|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-shift
     */
    shift() {
        this._assertNotClosed();
        while (true) {
            const parsed = this._readRawRecord();
            if (parsed === null) {
                this._eof = true;
                return null;
            }
            const raw_fields = parsed.fields;
            this._lineno += 1;
            this._line = parsed.raw_line;

            if (this._options.skip_blanks && raw_fields.length === 0) {
                continue;
            }

            if (this._header_row_pending) {
                this._resolved_headers = this._convertHeaders(raw_fields);
                this._header_row_pending = false;
                if (this._options.return_headers) {
                    const header_obj = {};
                    for (let i = 0; i < this._resolved_headers.length; i += 1) {
                        header_obj[this._resolved_headers[i]] = this._resolved_headers[i];
                    }
                    return header_obj;
                }
                continue;
            }

            const converted = this._convertFields(raw_fields);
            if (Array.isArray(this._resolved_headers)) {
                const obj = {};
                const max_len = Math.max(this._resolved_headers.length, converted.length);
                for (let i = 0; i < max_len; i += 1) {
                    const key = i < this._resolved_headers.length ? String(this._resolved_headers[i]) : 'null';
                    obj[key] = i < converted.length ? converted[i] : null;
                }
                return obj;
            }
            return converted;
        }
    }

    /**
     * Alias of {@link CSV#shift}.
     *
     * @example
     *
     * CSV.new("a,b\n1,2").gets(); // => ['a', 'b']
     *
     * @returns {Array<*>|Record<string, *>|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-gets
     */
    gets() {
        return this.shift();
    }

    /**
     * Alias of {@link CSV#shift}.
     *
     * @example
     *
     * CSV.new("a,b\n1,2").readline(); // => ['a', 'b']
     *
     * @returns {Array<*>|Record<string, *>|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-readline
     */
    readline() {
        return this.shift();
    }

    /**
     * Iterates over each remaining row, passing it to `fn`.
     *
     * Breaks early if `fn` returns `false`. When `fn` is omitted, returns `read()`.
     *
     * @example
     *
     * const rows = [];
     * CSV.new("a,b\n1,2").each((row) => { rows.push(row); });
     *
     * @param {Function} [fn]
     * @returns {CSV|Array<Array<*>|Record<string, *>>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-each
     */
    each(fn) {
        this._assertNotClosed();
        if (arguments.length === 0 || typeof fn === 'undefined') {
            return this.read();
        }
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof fn})`);
        }
        let row = this.shift();
        while (row !== null) {
            if (fn(row) === false) {
                break;
            }
            row = this.shift();
        }
        return this;
    }

    /**
     * Appends a row (array or object) to the CSV output buffer.
     *
     * @example
     *
     * const csv = new CSV('');
     * csv.addRow(['a', 'b']).addRow([1, 2]);
     * csv.string(); // => "a,b\n1,2\n"
     *
     * @param {Array<*>|Record<string, *>} row
     * @returns {CSV}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-add_row
     */
    addRow(row) {
        this._assertNotClosed();
        if (!Array.isArray(row) && !Typifier.isObject(row)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(row)} into Array)`);
        }
        if (Typifier.isObject(row) && this._resolved_headers === null && this._options.write_headers) {
            this._resolved_headers = this._convertHeaders(Object.keys(row));
        }
        this._writeHeaderIfNeeded();
        this._output += this._formatRow(row);
        this._lineno += 1;
        return this;
    }

    /**
     * Alias of {@link CSV#addRow}.
     *
     * @example
     *
     * const csv = new CSV('');
     * csv.puts(['a', 'b']);
     * csv.string(); // => "a,b\n"
     *
     * @param {Array<*>|Record<string, *>} row
     * @returns {CSV}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-puts
     */
    puts(row) {
        return this.addRow(row);
    }

    /**
     * Resets the input cursor, `lineno`, `line`, and header state back to the beginning.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.read();
     * csv.rewind();
     * csv.shift(); // => ['a', 'b']
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-rewind
     */
    rewind() {
        this._assertNotClosed();
        this._pos = 0;
        this._lineno = 0;
        this._line = null;
        this._eof = false;
        this._initHeadersState();
        return 0;
    }

    /**
     * Closes the `CSV` instance (flushing output to disk if opened for write/append in Node.js).
     *
     * @example
     *
     * const csv = CSV.new("a,b");
     * csv.close();
     * csv.isClosed(); // => true
     *
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-close
     */
    close() {
        if (!this._closed && this._file_path !== null && this._file_mode !== null) {
            if (this._file_mode.startsWith('w')) {
                Fs.writeFileSync(this._file_path, this._output, this._options.encoding);
            } else if (this._file_mode.startsWith('a')) {
                Fs.appendFileSync(this._file_path, this._output, this._options.encoding);
            }
        }
        this._closed = true;
        return null;
    }

    /**
     * Returns `true` if `close()` has been called, `false` otherwise.
     *
     * @example
     *
     * const csv = CSV.new("a,b");
     * csv.isClosed(); // => false
     * csv.close();
     * csv.isClosed(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-closed-3F
     */
    isClosed() {
        return this._closed;
    }

    /**
     * Returns `true` if the parser has reached the end of input, `false` otherwise.
     *
     * @example
     *
     * const csv = CSV.new("a,b");
     * csv.isEof(); // => false
     * csv.read();
     * csv.isEof(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-eof-3F
     */
    isEof() {
        return this._eof || this._pos >= this._source.length;
    }

    /**
     * Returns the parsed header names, `true` if `headers: true` and not yet parsed, or `null`.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2", { headers: true });
     * csv.getHeaders(); // => true
     * csv.shift();
     * csv.getHeaders(); // => ['a', 'b']
     *
     * @returns {Array<string>|boolean|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-headers
     */
    getHeaders() {
        if (this._header_row_pending) {
            return true;
        }
        return this._resolved_headers;
    }

    /**
     * Returns the 1-based line/record number of the last parsed or written row (`0` initially).
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.getLineno(); // => 0
     * csv.shift();
     * csv.getLineno(); // => 1
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-lineno
     */
    getLineno() {
        return this._lineno;
    }

    /**
     * Returns the raw source line string of the last parsed row, or `null` if none read yet.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.getLine(); // => null
     * csv.shift();
     * csv.getLine(); // => "a,b\n"
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-line
     */
    getLine() {
        return this._line;
    }

    /**
     * Returns the generated CSV string (or underlying buffer string).
     *
     * @example
     *
     * const csv = new CSV('');
     * csv.addRow(['x', 'y']);
     * csv.string(); // => "x,y\n"
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-string
     */
    string() {
        return this._output;
    }

    /**
     * Alias of {@link CSV#string}.
     *
     * @example
     *
     * CSV.new("a,b\n").toS(); // => "a,b\n"
     *
     * @returns {string}
     */
    toS() {
        return this._output;
    }

    /**
     * Returns the column separator string (`col_sep`).
     *
     * @example
     *
     * CSV.new('', { col_sep: ';' }).getColSep(); // => ';'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-col_sep
     */
    getColSep() {
        return this._options.col_sep;
    }

    /**
     * Returns the row separator string (`row_sep`).
     *
     * @example
     *
     * CSV.new('').getRowSep(); // => '\n'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-row_sep
     */
    getRowSep() {
        return this._options.row_sep === 'auto' ? '\n' : this._options.row_sep;
    }

    /**
     * Returns the quote character (`quote_char`), or `null` if quoting is disabled.
     *
     * @example
     *
     * CSV.new('').getQuoteChar(); // => '"'
     *
     * @returns {string|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-quote_char
     */
    getQuoteChar() {
        return this._options.quote_char;
    }

    /**
     * Returns `true` if the next row to be read is a header row, `false` otherwise.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2", { headers: true });
     * csv.isHeaderRow(); // => true
     * csv.shift();
     * csv.isHeaderRow(); // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-header_row-3F
     */
    isHeaderRow() {
        return this._header_row_pending;
    }

    /**
     * Returns `true` if `return_headers` is enabled.
     *
     * @example
     *
     * CSV.new('', { return_headers: true }).isReturnHeaders(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-return_headers-3F
     */
    isReturnHeaders() {
        return this._options.return_headers;
    }

    /**
     * Returns `true` if `write_headers` is enabled.
     *
     * @example
     *
     * CSV.new('', { write_headers: true }).isWriteHeaders(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-write_headers-3F
     */
    isWriteHeaders() {
        return this._options.write_headers;
    }

    /**
     * Returns `true` if `skip_blanks` is enabled.
     *
     * @example
     *
     * CSV.new('', { skip_blanks: true }).isSkipBlanks(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-skip_blanks-3F
     */
    isSkipBlanks() {
        return this._options.skip_blanks;
    }

    /**
     * Returns `true` if `liberal_parsing` is enabled.
     *
     * @example
     *
     * CSV.new('', { liberal_parsing: true }).isLiberalParsing(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-liberal_parsing-3F
     */
    isLiberalParsing() {
        return this._options.liberal_parsing;
    }

    /**
     * Returns `true` if `force_quotes` is enabled.
     *
     * @example
     *
     * CSV.new('', { force_quotes: true }).isForceQuotes(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-force_quotes-3F
     */
    isForceQuotes() {
        return this._options.force_quotes;
    }

    /**
     * Returns `true` if `unconverted_fields` is enabled.
     *
     * @example
     *
     * CSV.new('', { unconverted_fields: true }).isUnconvertedFields(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-unconverted_fields-3F
     */
    isUnconvertedFields() {
        return this._options.unconverted_fields;
    }

    /**
     * Returns the configured field converter list.
     *
     * @example
     *
     * CSV.new('', { converters: 'numeric' }).getConverters(); // => ['numeric']
     *
     * @returns {Array<string|Function>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-converters
     */
    getConverters() {
        return this._options.converters.slice();
    }

    /**
     * Returns the configured header converter list.
     *
     * @example
     *
     * CSV.new('', { header_converters: 'downcase' }).getHeaderConverters(); // => ['downcase']
     *
     * @returns {Array<string|Function>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-header_converters
     */
    getHeaderConverters() {
        return this._options.header_converters.slice();
    }

    /**
     * Registers a field converter name (`'integer'`, `'float'`, `'numeric'`, `'date'`,
     * `'date_time'`, `'all'`) or callback function onto this `CSV` instance for subsequent reads.
     *
     * @example
     *
     * const csv = CSV.new("a,b\n1,2");
     * csv.convert('integer'); // => ['integer']
     * csv.read(); // => [['a', 'b'], [1, 2]]
     *
     * @param {string|Function} converter
     * @returns {Array<string|Function>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-convert
     */
    convert(converter) {
        if (arguments.length === 0 || converter === null || typeof converter === 'undefined') {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        if (typeof converter !== 'function') {
            const name = String(converter);
            if (!['integer', 'float', 'numeric', 'date', 'date_time', 'all'].includes(name)) {
                throw new Error(`ArgumentError (unknown converter: ${name})`);
            }
            this._options.converters.push(name);
        } else {
            this._options.converters.push(converter);
        }
        return this._options.converters.slice();
    }

    /**
     * Registers a header converter name (`'downcase'`, `'symbol'`, `'downcase_underscore'`)
     * or callback function onto this `CSV` instance for subsequent header parsing (and updates
     * any already-resolved headers).
     *
     * @example
     *
     * const csv = CSV.new("A B,C-D\n1,2", { headers: true });
     * csv.headerConvert('downcase_underscore'); // => ['downcase_underscore']
     * csv.read(); // => [{ a_b: '1', cd: '2' }]
     *
     * @param {string|Function} converter
     * @returns {Array<string|Function>}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-header_convert
     */
    headerConvert(converter) {
        if (arguments.length === 0 || converter === null || typeof converter === 'undefined') {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        let resolved_conv;
        if (typeof converter !== 'function') {
            const name = String(converter);
            if (!['downcase', 'symbol', 'downcase_underscore'].includes(name)) {
                throw new Error(`ArgumentError (unknown header converter: ${name})`);
            }
            resolved_conv = name;
        } else {
            resolved_conv = converter;
        }
        this._options.header_converters.push(resolved_conv);
        if (Array.isArray(this._resolved_headers)) {
            this._resolved_headers = this._resolved_headers.map((h, idx) => CSV._applyHeaderConverter(resolved_conv, h, { index: idx, line: this._lineno }));
        }
        return this._options.header_converters.slice();
    }

    /**
     * Returns the `skip_lines` matcher (`RegExp` or `string`), or `null`.
     *
     * @example
     *
     * CSV.new('', { skip_lines: /^#/ }).getSkipLines(); // => /^#/
     *
     * @returns {RegExp|string|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-skip_lines
     */
    getSkipLines() {
        return this._options.skip_lines;
    }

    /**
     * Returns the configured maximum field size (`max_field_size` / `field_size_limit`), or `null`.
     *
     * @example
     *
     * CSV.new('', { max_field_size: 1024 }).getMaxFieldSize(); // => 1024
     *
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-max_field_size
     */
    getMaxFieldSize() {
        return this._options.max_field_size;
    }

    /**
     * Returns the configured `field_size_limit`, or `null`.
     *
     * @example
     *
     * CSV.new('', { field_size_limit: 512 }).getFieldSizeLimit(); // => 512
     *
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/CSV.html#method-i-field_size_limit
     */
    getFieldSizeLimit() {
        return this._options.field_size_limit;
    }

    /**
     * @private
     */
    _initHeadersState() {
        const h = this._options.headers;
        if (h === true) {
            this._resolved_headers = null;
            this._header_row_pending = true;
        } else if (Array.isArray(h)) {
            this._resolved_headers = this._convertHeaders(h.map((x) => String(x)));
            this._header_row_pending = false;
        } else {
            this._resolved_headers = null;
            this._header_row_pending = false;
        }
    }

    /**
     * @private
     */
    _assertNotClosed() {
        if (this._closed) {
            throw new Error('IOError (closed stream)');
        }
    }

    /**
     * @private
     */
    _writeHeaderIfNeeded() {
        if (this._options.write_headers && !this._headers_written && Array.isArray(this._resolved_headers)) {
            this._headers_written = true;
            this._output += this._formatRow(this._resolved_headers);
        }
    }

    /**
     * @private
     */
    _formatRow(row) {
        const col_sep = this._options.col_sep;
        const row_sep = this.getRowSep();
        const quote_char = this._options.quote_char;
        const force_quotes = this._options.force_quotes;

        let fields;
        if (Array.isArray(row)) {
            fields = row;
        } else if (Array.isArray(this._resolved_headers)) {
            fields = this._resolved_headers.map((h) => (Object.prototype.hasOwnProperty.call(row, h) ? row[h] : null));
        } else {
            fields = Object.values(row);
        }

        const formatted = fields.map((val) => {
            if (val === null || typeof val === 'undefined') {
                return '';
            }
            const str = String(val);
            if (quote_char === null) {
                return str;
            }
            const needs_quotes = force_quotes
                || str.length === 0
                || str.includes(col_sep)
                || str.includes(quote_char)
                || str.includes('\n')
                || str.includes('\r')
                || (row_sep && str.includes(row_sep));
            if (needs_quotes) {
                const escaped = str.split(quote_char).join(quote_char + quote_char);
                return quote_char + escaped + quote_char;
            }
            return str;
        });

        return formatted.join(col_sep) + row_sep;
    }

    /**
     * @private
     */
    _convertHeaders(headers) {
        const converters = this._options.header_converters;
        if (converters.length === 0) {
            return headers.slice();
        }
        return headers.map((h, idx) => {
            let val = h;
            for (let c = 0; c < converters.length; c += 1) {
                val = CSV._applyHeaderConverter(converters[c], val, { index: idx, line: this._lineno });
            }
            return val;
        });
    }

    /**
     * @private
     */
    _convertFields(fields) {
        const converters = this._options.converters;
        if (converters.length === 0) {
            return fields;
        }
        const result = new Array(fields.length);
        for (let idx = 0; idx < fields.length; idx += 1) {
            const f = fields[idx];
            if (f === null) {
                result[idx] = null;
                continue;
            }
            let val = f;
            const header = Array.isArray(this._resolved_headers) && idx < this._resolved_headers.length
                ? this._resolved_headers[idx]
                : null;
            for (let c = 0; c < converters.length; c += 1) {
                val = CSV._applyFieldConverter(converters[c], val, { index: idx, line: this._lineno, header });
            }
            result[idx] = val;
        }
        return result;
    }

    /**
     * @private
     */
    _readRawRecord() {
        const src = this._source;
        const len = src.length;
        const col_sep = this._options.col_sep;
        const col_sep_len = col_sep.length;
        const quote_char = this._options.quote_char;
        const row_sep = this._options.row_sep;
        const liberal = this._options.liberal_parsing;
        const max_field = this._options.max_field_size !== null
            ? this._options.max_field_size
            : (this._options.field_size_limit !== null ? this._options.field_size_limit - 1 : null);

        while (true) {
            if (this._pos >= len) {
                return null;
            }

            if (this._options.skip_lines !== null) {
                const line_end_idx = this._findLineBreakPos(this._pos);
                const physical_line = src.slice(this._pos, line_end_idx.line_end);
                if (CSV._matchesSkipLines(physical_line, this._options.skip_lines)) {
                    this._pos = line_end_idx.next_pos;
                    this._lineno += 1;
                    continue;
                }
            }

            const record_start = this._pos;
            const record_lineno = this._lineno + 1;
            const fields = [];
            let physical_lines_in_record = 0;

            // Check immediately for empty line at current pos
            const immediate_eol = this._matchRowSep(this._pos);
            if (immediate_eol > 0) {
                this._pos += immediate_eol;
                return { fields: [], raw_line: src.slice(record_start, this._pos) };
            }
            if (row_sep === '\r\n' && src[this._pos] === '\n') {
                throw new Error(`CSV::MalformedCSVError (New line must be <"\\r\\n"> not <"\\n"> in line ${record_lineno}.)`);
            }

            while (true) {
                let field = '';
                let was_quoted = false;

                if (quote_char !== null && src[this._pos] === quote_char) {
                    was_quoted = true;
                    this._pos += 1;
                    let closed = false;
                    while (this._pos < len) {
                        const ch = src[this._pos];
                        if (ch === quote_char) {
                            if (this._pos + 1 < len && src[this._pos + 1] === quote_char) {
                                field += quote_char;
                                this._pos += 2;
                            } else {
                                this._pos += 1;
                                closed = true;
                                break;
                            }
                        } else {
                            if (ch === '\n') {
                                physical_lines_in_record += 1;
                            }
                            field += ch;
                            this._pos += 1;
                        }
                        if (max_field !== null && field.length > max_field) {
                            throw new Error(`CSV::MalformedCSVError (Field size exceeded: ${field.length} > ${max_field} in line ${record_lineno}.)`);
                        }
                    }
                    if (!closed) {
                        throw new Error(`CSV::MalformedCSVError (Unclosed quoted field in line ${record_lineno}.)`);
                    }

                    // Consume trailing characters after closing quote if liberal_parsing
                    if (this._pos < len && !src.startsWith(col_sep, this._pos) && this._matchRowSep(this._pos) === 0) {
                        if (row_sep === '\r\n' && src[this._pos] === '\n') {
                            throw new Error(`CSV::MalformedCSVError (New line must be <"\\r\\n"> not <"\\n"> in line ${record_lineno}.)`);
                        }
                        if (!liberal) {
                            throw new Error(`CSV::MalformedCSVError (Any value after quoted field isn't allowed in line ${record_lineno}.)`);
                        }
                        let raw_suffix = '';
                        while (this._pos < len && !src.startsWith(col_sep, this._pos) && this._matchRowSep(this._pos) === 0) {
                            raw_suffix += src[this._pos];
                            this._pos += 1;
                        }
                        field = quote_char + field + quote_char + raw_suffix;
                    }
                } else {
                    while (this._pos < len) {
                        if (src.startsWith(col_sep, this._pos)) {
                            break;
                        }
                        if (this._matchRowSep(this._pos) > 0) {
                            break;
                        }
                        if (row_sep === '\r\n' && src[this._pos] === '\n') {
                            throw new Error(`CSV::MalformedCSVError (New line must be <"\\r\\n"> not <"\\n"> in line ${record_lineno}.)`);
                        }
                        const ch = src[this._pos];
                        if (quote_char !== null && ch === quote_char && !liberal) {
                            throw new Error(`CSV::MalformedCSVError (Illegal quoting in line ${record_lineno}.)`);
                        }
                        field += ch;
                        this._pos += 1;
                        if (max_field !== null && field.length > max_field) {
                            throw new Error(`CSV::MalformedCSVError (Field size exceeded: ${field.length} > ${max_field} in line ${record_lineno}.)`);
                        }
                    }
                }

                if (was_quoted) {
                    fields.push(field.length === 0 ? this._options.empty_value : field);
                } else {
                    fields.push(field.length === 0 ? this._options.nil_value : field);
                }

                if (this._pos < len && src.startsWith(col_sep, this._pos)) {
                    this._pos += col_sep_len;
                    if (this._pos >= len || this._matchRowSep(this._pos) > 0) {
                        fields.push(this._options.nil_value);
                        if (this._pos < len) {
                            this._pos += this._matchRowSep(this._pos);
                        }
                        break;
                    }
                    continue;
                }

                const eol_len = this._matchRowSep(this._pos);
                if (eol_len > 0) {
                    this._pos += eol_len;
                    break;
                }

                if (this._pos >= len) {
                    break;
                }
            }

            if (physical_lines_in_record > 0) {
                this._lineno += physical_lines_in_record;
            }
            return {
                fields,
                raw_line: src.slice(record_start, this._pos),
            };
        }
    }

    /**
     * @private
     */
    _matchRowSep(pos) {
        const src = this._source;
        if (pos >= src.length) {
            return 0;
        }
        const row_sep = this._options.row_sep;
        if (row_sep === 'auto') {
            if (src[pos] === '\r') {
                return src[pos + 1] === '\n' ? 2 : 1;
            }
            if (src[pos] === '\n') {
                return 1;
            }
            return 0;
        }
        return src.startsWith(row_sep, pos) ? row_sep.length : 0;
    }

    /**
     * @private
     */
    _findLineBreakPos(pos) {
        const src = this._source;
        const len = src.length;
        let i = pos;
        while (i < len) {
            const eol = this._matchRowSep(i);
            if (eol > 0) {
                return { line_end: i, next_pos: i + eol };
            }
            if (src[i] === '\r') {
                const next = src[i + 1] === '\n' ? i + 2 : i + 1;
                return { line_end: i, next_pos: next };
            }
            if (src[i] === '\n') {
                return { line_end: i, next_pos: i + 1 };
            }
            i += 1;
        }
        return { line_end: len, next_pos: len };
    }

    /**
     * @private
     */
    static _matchesSkipLines(line, matcher) {
        if (matcher instanceof RegExp) {
            const re = matcher.global ? new RegExp(matcher.source, matcher.flags.replace('g', '')) : matcher;
            return re.test(line);
        }
        if (typeof matcher === 'string') {
            return line.includes(matcher);
        }
        return false;
    }

    /**
     * @private
     */
    static _applyHeaderConverter(converter, header, info) {
        if (typeof converter === 'function') {
            return String(converter(header, info));
        }
        const name = String(converter);
        if (name === 'downcase') {
            return String(header).toLowerCase();
        }
        if (name === 'symbol' || name === 'downcase_underscore') {
            return String(header)
                .trim()
                .toLowerCase()
                .replace(/\s+/g, '_')
                .replace(/[^a-z0-9_]/g, '');
        }
        throw new Error(`ArgumentError (unknown header converter: ${name})`);
    }

    /**
     * @private
     */
    static _applyFieldConverter(converter, value, info) {
        if (typeof converter === 'function') {
            return converter(value, info);
        }
        if (typeof value !== 'string') {
            return value;
        }
        const name = String(converter);
        if (name === 'integer') {
            if (/^[+-]?\d+$/.test(value)) {
                return parseInt(value, 10);
            }
            return value;
        }
        if (name === 'float') {
            if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(value)) {
                return parseFloat(value);
            }
            return value;
        }
        if (name === 'numeric') {
            if (/^[+-]?\d+$/.test(value)) {
                return parseInt(value, 10);
            }
            if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(value)) {
                return parseFloat(value);
            }
            return value;
        }
        if (name === 'date') {
            if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                const d = new Date(`${value}T00:00:00.000Z`);
                if (!Number.isNaN(d.getTime())) {
                    return d;
                }
            }
            return value;
        }
        if (name === 'date_time') {
            if (/^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/.test(value)) {
                const d = new Date(value.includes('T') || value.includes(' ') ? value : `${value}T00:00:00.000Z`);
                if (!Number.isNaN(d.getTime())) {
                    return d;
                }
            }
            return value;
        }
        if (name === 'all') {
            const num_val = CSV._applyFieldConverter('numeric', value, info);
            if (num_val !== value) {
                return num_val;
            }
            return CSV._applyFieldConverter('date_time', value, info);
        }
        throw new Error(`ArgumentError (unknown converter: ${name})`);
    }

    /**
     * @private
     */
    static _normalizeListOption(opt) {
        if (opt === null || typeof opt === 'undefined' || opt === false) {
            return [];
        }
        if (Array.isArray(opt)) {
            return opt.slice();
        }
        return [opt];
    }

    /**
     * @private
     */
    static _normalizeOptions(options) {
        const opts = options || {};
        const col_sep = typeof opts.col_sep !== 'undefined' ? String(opts.col_sep) : ',';
        if (col_sep.length === 0) {
            throw new Error('ArgumentError (col_sep must not be empty)');
        }
        const row_sep = typeof opts.row_sep !== 'undefined' ? String(opts.row_sep) : 'auto';
        if (row_sep.length === 0) {
            throw new Error('ArgumentError (row_sep must not be empty)');
        }
        let quote_char = '"';
        if (Object.prototype.hasOwnProperty.call(opts, 'quote_char')) {
            if (opts.quote_char === null) {
                quote_char = null;
            } else {
                quote_char = String(opts.quote_char);
                if (quote_char.length !== 1) {
                    throw new Error('ArgumentError (quote_char has to be a single character String or null)');
                }
            }
        }
        const headers = Object.prototype.hasOwnProperty.call(opts, 'headers') ? opts.headers : false;
        if (headers !== false && headers !== true && !Array.isArray(headers)) {
            throw new Error(`ArgumentError (invalid headers option: ${headers})`);
        }
        const encoding = typeof opts.encoding === 'string' ? opts.encoding : 'utf8';
        return {
            col_sep,
            row_sep,
            quote_char,
            headers,
            return_headers: Boolean(opts.return_headers),
            write_headers: Boolean(opts.write_headers),
            skip_blanks: Boolean(opts.skip_blanks),
            skip_lines: typeof opts.skip_lines !== 'undefined' ? opts.skip_lines : null,
            liberal_parsing: Boolean(opts.liberal_parsing),
            force_quotes: Boolean(opts.force_quotes),
            unconverted_fields: Boolean(opts.unconverted_fields),
            converters: CSV._normalizeListOption(opts.converters),
            header_converters: CSV._normalizeListOption(opts.header_converters),
            max_field_size: typeof opts.max_field_size === 'number' ? opts.max_field_size : null,
            field_size_limit: typeof opts.field_size_limit === 'number' ? opts.field_size_limit : null,
            nil_value: Object.prototype.hasOwnProperty.call(opts, 'nil_value') ? opts.nil_value : null,
            empty_value: Object.prototype.hasOwnProperty.call(opts, 'empty_value') ? opts.empty_value : '',
            encoding,
        };
    }

    /**
     * @private
     */
    static _assertPath(file_path) {
        if (typeof file_path !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(file_path)} into String)`);
        }
        if (file_path.includes('\0')) {
            throw new Error('ArgumentError (path name contains null byte)');
        }
        return file_path;
    }
}

if (typeof RubyNice !== 'undefined') {
    RubyNice.CSV = CSV;
}

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CSV;
}
//<!-- /MODULE -->//
