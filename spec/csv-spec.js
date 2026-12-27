const Fs = require('fs');
const Path = require('path');
const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const CSV = require('../src/ruby-nice/csv.js');
const { useTmpDir } = require('./helpers/tmp-dir.js');

describe('CSV', function () {
    const tmp = useTmpDir();

    describe('class surface, constructor, and browser/node segregation', function () {
        it('attaches RubyNice.CSV and supports new, CSV.new, and CSV.instance', function () {
            expect(RubyNice.CSV).toBe(CSV);

            const c1 = new CSV('a,b\n1,2');
            const c2 = CSV.new('a,b\n1,2');
            const c3 = CSV.instance('a,b\n1,2');

            expect(c1).toBeInstanceOf(CSV);
            expect(c2).toBeInstanceOf(CSV);
            expect(c3).toBeInstanceOf(CSV);
            expect(c1.read()).toEqual([['a', 'b'], ['1', '2']]);
            expect(c2.readlines()).toEqual([['a', 'b'], ['1', '2']]);
            expect(c3.read()).toEqual([['a', 'b'], ['1', '2']]);
        });

        it('has zero rb_ aliases on class or prototype', function () {
            const static_rb = Object.getOwnPropertyNames(CSV).filter((n) => n.startsWith('rb_'));
            const proto_rb = Object.getOwnPropertyNames(CSV.prototype).filter((n) => n.startsWith('rb_'));
            expect(static_rb).toEqual([]);
            expect(proto_rb).toEqual([]);
        });

        it('runs string/in-memory APIs in browser mode while guarding file methods', function () {
            const spy = vi.spyOn(RubyNice, 'isRunningInNodeJs').mockReturnValue(false);
            try {
                expect(CSV.parse('a,b\n1,2')).toEqual([['a', 'b'], ['1', '2']]);
                expect(CSV.parseLine('x,y,z')).toEqual(['x', 'y', 'z']);
                expect(CSV.generateLine(['a', 'b,c'])).toBe('a,"b,c"\n');
                expect(CSV.generateLines([['a', 'b'], [1, 2]])).toBe('a,b\n1,2\n');
                expect(CSV.generate((c) => { c.addRow(['x', 'y']); })).toBe('x,y\n');
                expect(CSV.filter('1,2\n', (row) => { row.push('3'); })).toBe('1,2,3\n');

                expect(() => CSV.read('a.csv')).toThrow(/node js/i);
                expect(() => CSV.readlines('a.csv')).toThrow(/node js/i);
                expect(() => CSV.foreach('a.csv', () => {})).toThrow(/node js/i);
                expect(() => CSV.table('a.csv')).toThrow(/node js/i);
                expect(() => CSV.open('a.csv')).toThrow(/node js/i);
            } finally {
                spy.mockRestore();
            }
        });
    });

    describe('CSV.parse and CSV.parseLine', function () {
        it('parses standard, quoted, multiline, and empty fields matching Ruby 4.0', function () {
            expect(CSV.parse('a,b,c\n1,2,3')).toEqual([['a', 'b', 'c'], ['1', '2', '3']]);
            expect(CSV.parse('a,b\n"hello, ""world""",2')).toEqual([['a', 'b'], ['hello, "world"', '2']]);
            expect(CSV.parse('a,"b\nc",d\n1,2,3')).toEqual([['a', 'b\nc', 'd'], ['1', '2', '3']]);
            expect(CSV.parse('a,"",c\n1,,3')).toEqual([['a', '', 'c'], ['1', null, '3']]);
            expect(CSV.parse(',,\n')).toEqual([[null, null, null]]);
            expect(CSV.parse('')).toEqual([]);
            expect(CSV.parse('', { headers: true })).toEqual([]);
            expect(CSV.parse('a,b,c\r\n1,2,3\r\n')).toEqual([['a', 'b', 'c'], ['1', '2', '3']]);
        });

        it('supports headers: true, explicit header array, return_headers, and header_converters', function () {
            expect(CSV.parse('a,b\n1,2', { headers: true })).toEqual([{ a: '1', b: '2' }]);
            expect(CSV.parse('a,b\n1\n2,3,4', { headers: true })).toEqual([
                { a: '1', b: null },
                { a: '2', b: '3', null: '4' },
            ]);
            expect(CSV.parse('a,b\n1,2', { headers: true, return_headers: true })).toEqual([
                { a: 'a', b: 'b' },
                { a: '1', b: '2' },
            ]);
            expect(CSV.parse('1,2\n3,4', { headers: ['X', 'Y'] })).toEqual([
                { X: '1', Y: '2' },
                { X: '3', Y: '4' },
            ]);
            expect(CSV.parse('Foo Bar,Baz-Qux\n1,2', { headers: true, header_converters: 'downcase' })).toEqual([
                { 'foo bar': '1', 'baz-qux': '2' },
            ]);
            expect(CSV.parse('Foo Bar,Baz-Qux\n1,2', { headers: true, header_converters: 'downcase_underscore' })).toEqual([
                { foo_bar: '1', bazqux: '2' },
            ]);
        });

        it('supports converters, skip_blanks, skip_lines, col_sep, quote_char, row_sep, and liberal_parsing', function () {
            expect(CSV.parse('1,2.5,hello', { converters: 'numeric' })).toEqual([[1, 2.5, 'hello']]);
            const all_parsed = CSV.parse('1,2.5,2024-01-02,hello', { converters: 'all' });
            expect(all_parsed[0][0]).toBe(1);
            expect(all_parsed[0][1]).toBe(2.5);
            expect(all_parsed[0][2]).toBeInstanceOf(Date);
            expect(all_parsed[0][3]).toBe('hello');

            expect(CSV.parse('a,b\n\n1,2\n\n', { skip_blanks: false })).toEqual([['a', 'b'], [], ['1', '2'], []]);
            expect(CSV.parse('a,b\n\n1,2\n\n', { skip_blanks: true })).toEqual([['a', 'b'], ['1', '2']]);
            expect(CSV.parse('a,b\n#comment\n1,2', { skip_lines: /^#/ })).toEqual([['a', 'b'], ['1', '2']]);
            expect(CSV.parse('a;b;c', { col_sep: ';' })).toEqual([['a', 'b', 'c']]);
            expect(CSV.parse("a,'b,c',d", { quote_char: "'" })).toEqual([['a', 'b,c', 'd']]);
            expect(CSV.parse('a,"b",c', { quote_char: null })).toEqual([['a', '"b"', 'c']]);
            expect(CSV.parse('a,1\r\n3,4', { row_sep: '\r\n' })).toEqual([['a', '1'], ['3', '4']]);
            expect(CSV.parse('a,"b"c,d', { liberal_parsing: true })).toEqual([['a', '"b"c', 'd']]);
        });

        it('streams rows via callback and supports early break on false', function () {
            const collected = [];
            const ret = CSV.parse('a,b\n1,2\n3,4\n', (row) => {
                collected.push(row);
                if (row[0] === '1') {
                    return false;
                }
                return true;
            });
            expect(ret).toBeNull();
            expect(collected).toEqual([['a', 'b'], ['1', '2']]);
        });

        it('parses single lines with CSV.parseLine()', function () {
            expect(CSV.parseLine('a,b,c')).toEqual(['a', 'b', 'c']);
            expect(CSV.parseLine('')).toBeNull();
            expect(CSV.parseLine('a,b\n1,2', { headers: true })).toEqual({ a: '1', b: '2' });
            expect(CSV.parseLine('a,b', { headers: ['X', 'Y'] })).toEqual({ X: 'a', Y: 'b' });
            expect(CSV.parseLine('a;b', { col_sep: ';' })).toEqual(['a', 'b']);
        });

        it('throws CSV::MalformedCSVError on malformed inputs', function () {
            expect(() => CSV.parse('"unclosed')).toThrow(/CSV::MalformedCSVError.*Unclosed quoted field/);
            expect(() => CSV.parse('a,"b"c')).toThrow(/CSV::MalformedCSVError.*Any value after quoted field/);
            expect(() => CSV.parse('a,b"c')).toThrow(/CSV::MalformedCSVError.*Illegal quoting/);
            expect(() => CSV.parse('a,b\n1,2', { row_sep: '\r\n' })).toThrow(/CSV::MalformedCSVError.*New line must be/);
            expect(() => CSV.parse('a,123456', { max_field_size: 3 })).toThrow(/CSV::MalformedCSVError.*Field size exceeded/);
            expect(() => CSV.parse('a,123', { field_size_limit: 3 })).toThrow(/CSV::MalformedCSVError.*Field size exceeded/);
        });
    });

    describe('CSV.generate, generateLine, generateLines, and filter', function () {
        it('generates properly escaped CSV lines and strings', function () {
            expect(CSV.generateLine(['a', 'b,c', 'd"e', null])).toBe('a,"b,c","d""e",\n');
            expect(CSV.generateLine(['', null])).toBe('"",\n');
            expect(CSV.generateLine(['a', 'b'], { force_quotes: true })).toBe('"a","b"\n');
            expect(CSV.generateLine(['a', 'b'], { quote_char: "'", force_quotes: true })).toBe("'a','b'\n");
            expect(CSV.generateLines([['a', 'b'], [1, 2]])).toBe('a,b\n1,2\n');

            const generated = CSV.generate({ headers: ['x', 'y'], write_headers: true, force_quotes: true }, (csv) => {
                csv.addRow([1, 2]);
                csv.puts([3, 'a"b']);
            });
            expect(generated).toBe('"x","y"\n"1","2"\n"3","a""b"\n');
        });

        it('quotes empty strings in generateLine() to distinguish "" from nil matching Ruby 4.0', function () {
            // Ruby 4.0: CSV.generate_line([nil, ""]) => ",\"\"\n"
            const line = CSV.generateLine([null, '']);
            expect(line).toBe(',""\n');
            expect(CSV.parseLine(line)).toEqual([null, '']);
        });

        it('filters CSV rows via CSV.filter()', function () {
            const filtered = CSV.filter('1,2\n3,4\n', (row) => {
                row.push(String(Number(row[0]) + Number(row[1])));
            });
            expect(filtered).toBe('1,2,3\n3,4,7\n');

            const out_csv = new CSV('');
            const res = CSV.filter('1,2\n3,4\n5,6\n', out_csv, (row) => {
                if (row[0] === '5') {
                    return false;
                }
                return [row[1], row[0]];
            });
            expect(res).toBe('2,1\n4,3\n');
            expect(out_csv.toS()).toBe('2,1\n4,3\n');
        });
    });

    describe('instance state, cursor, and option getters', function () {
        it('tracks headers, lineno, line, eof, rewind, and option getters', function () {
            const csv = new CSV('a,b\n1,2\n3,4\n', {
                headers: true,
                converters: 'integer',
                col_sep: ',',
                row_sep: '\n',
                quote_char: '"',
                skip_blanks: false,
                liberal_parsing: false,
                force_quotes: false,
                unconverted_fields: false,
                return_headers: false,
                write_headers: false,
            });
            expect(csv.getColSep()).toBe(',');
            expect(csv.getRowSep()).toBe('\n');
            expect(csv.getQuoteChar()).toBe('"');
            expect(csv.isHeaderRow()).toBe(true);
            expect(csv.getLineno()).toBe(0);
            expect(csv.getLine()).toBeNull();
            expect(csv.getHeaders()).toBe(true);
            expect(csv.isEof()).toBe(false);
            expect(csv.isReturnHeaders()).toBe(false);
            expect(csv.isWriteHeaders()).toBe(false);
            expect(csv.isSkipBlanks()).toBe(false);
            expect(csv.isLiberalParsing()).toBe(false);
            expect(csv.isForceQuotes()).toBe(false);
            expect(csv.isUnconvertedFields()).toBe(false);
            expect(csv.getConverters()).toEqual(['integer']);
            expect(csv.getHeaderConverters()).toEqual([]);
            expect(csv.getSkipLines()).toBeNull();
            expect(csv.getMaxFieldSize()).toBeNull();
            expect(csv.getFieldSizeLimit()).toBeNull();

            expect(csv.shift()).toEqual({ a: 1, b: 2 });
            expect(csv.getLineno()).toBe(2);
            expect(csv.getLine()).toBe('1,2\n');
            expect(csv.getHeaders()).toEqual(['a', 'b']);
            expect(csv.isHeaderRow()).toBe(false);
            expect(csv.isEof()).toBe(false);

            expect(csv.gets()).toEqual({ a: 3, b: 4 });
            expect(csv.readline()).toBeNull();
            expect(csv.isEof()).toBe(true);

            csv.rewind();
            expect(csv.getLineno()).toBe(0);
            expect(csv.getLine()).toBeNull();
            expect(csv.isEof()).toBe(false);
            expect(csv.shift()).toEqual({ a: 1, b: 2 });

            csv.close();
            expect(csv.isClosed()).toBe(true);
            expect(() => csv.shift()).toThrow(/IOError/);
        });
    });

    describe('Node-only file methods (read, readlines, foreach, table, open)', function () {
        it('reads, iterates, and queries tables from CSV files on disk', function () {
            const file_path = Path.join(tmp.path, 'users.csv');
            Fs.writeFileSync(file_path, 'User Name,User Age,Score\nAlice,30,9.5\nBob,25,8\n', 'utf8');

            expect(CSV.read(file_path)).toEqual([
                ['User Name', 'User Age', 'Score'],
                ['Alice', '30', '9.5'],
                ['Bob', '25', '8'],
            ]);
            expect(CSV.readlines(file_path, { headers: true })).toEqual([
                { 'User Name': 'Alice', 'User Age': '30', Score: '9.5' },
                { 'User Name': 'Bob', 'User Age': '25', Score: '8' },
            ]);
            expect(CSV.table(file_path)).toEqual([
                { user_name: 'Alice', user_age: 30, score: 9.5 },
                { user_name: 'Bob', user_age: 25, score: 8 },
            ]);

            const seen = [];
            CSV.foreach(file_path, { headers: true }, (row) => {
                seen.push(row['User Name']);
                return false;
            });
            expect(seen).toEqual(['Alice']);
        });

        it('opens CSV files for writing, appending, and reading via CSV.open()', function () {
            const file_path = Path.join(tmp.path, 'out.csv');
            const write_ret = CSV.open(file_path, 'w', (csv) => {
                csv.addRow(['a', 'b']);
                csv.addRow([1, 2]);
                return 'done';
            });
            expect(write_ret).toBe('done');
            expect(Fs.readFileSync(file_path, 'utf8')).toBe('a,b\n1,2\n');

            CSV.open(file_path, 'a', (csv) => {
                csv.addRow([3, 4]);
            });
            expect(Fs.readFileSync(file_path, 'utf8')).toBe('a,b\n1,2\n3,4\n');

            const handle = CSV.open(file_path, 'r');
            expect(handle.read()).toEqual([['a', 'b'], ['1', '2'], ['3', '4']]);
            handle.close();
            expect(handle.isClosed()).toBe(true);
        });

        it('covers constructor/options validation, converters, filter/generate overloads, and file error paths', function () {
            // Constructor & factory overloads and errors
            const opt_csv = new CSV({ col_sep: ';' });
            expect(opt_csv.getColSep()).toBe(';');
            expect(CSV.new({ col_sep: '|' }).getColSep()).toBe('|');
            expect(new CSV(null, null).toS()).toBe('');
            expect(() => new CSV(123)).toThrow(/TypeError/);
            expect(() => new CSV('', 123)).toThrow(/TypeError/);

            // Options errors
            expect(() => new CSV('', { col_sep: '' })).toThrow(/ArgumentError/);
            expect(() => new CSV('', { row_sep: '' })).toThrow(/ArgumentError/);
            expect(() => new CSV('', { quote_char: '""' })).toThrow(/ArgumentError/);
            expect(() => new CSV('', { headers: 'invalid' })).toThrow(/ArgumentError/);

            // parse / parseLine errors
            expect(() => CSV.parse()).toThrow(/ArgumentError/);
            expect(() => CSV.parse(123)).toThrow(/TypeError/);
            expect(() => CSV.parse('a', {}, 123)).toThrow(/TypeError/);
            expect(() => CSV.parseLine()).toThrow(/ArgumentError/);
            expect(() => CSV.parseLine(123)).toThrow(/TypeError/);

            // generate overloads & errors
            expect(CSV.generate({ headers: ['x', 'y'], write_headers: true })).toBe('x,y\n');
            expect(CSV.generate('a,b\n')).toBe('a,b\n');
            expect(CSV.generate('a,b\n', (c) => { c.addRow([1, 2]); })).toBe('a,b\n1,2\n');
            expect(CSV.generate('a;b\n', { col_sep: ';' }, (c) => { c.addRow([1, 2]); })).toBe('a;b\n1;2\n');
            expect(CSV.generate('a,b\n', { col_sep: ',' })).toBe('a,b\n');
            expect(() => CSV.generate(123)).toThrow(/TypeError/);
            expect(() => CSV.generate('a', 123)).toThrow(/TypeError/);
            expect(() => CSV.generate({}, 123)).toThrow(/TypeError/);
            expect(() => CSV.generate(123, () => {})).toThrow(/TypeError/);
            expect(() => CSV.generate(123, {}, () => {})).toThrow(/TypeError/);
            expect(() => CSV.generate('a', 123, () => {})).toThrow(/TypeError/);
            expect(() => CSV.generate('a', {}, 123)).toThrow(/TypeError/);

            // generateLine / generateLines / addRow / each
            expect(() => CSV.generateLine()).toThrow(/ArgumentError/);
            expect(() => CSV.generateLine(123)).toThrow(/TypeError/);
            expect(CSV.generateLine({ a: 1, b: 2 })).toBe('1,2\n');
            expect(CSV.generateLine(['a', 'b'], { quote_char: null })).toBe('a,b\n');
            expect(() => CSV.generateLines()).toThrow(/ArgumentError/);
            expect(() => CSV.generateLines('bad')).toThrow(/TypeError/);

            const obj_csv = new CSV('', { write_headers: true });
            obj_csv.addRow({ x: 10, y: 20 });
            expect(obj_csv.string()).toBe('x,y\n10,20\n');
            expect(() => obj_csv.addRow(123)).toThrow(/TypeError/);
            expect(new CSV('1,2\n3,4').each()).toEqual([['1', '2'], ['3', '4']]);
            expect(() => new CSV('1,2').each('bad')).toThrow(/TypeError/);

            // filter overloads & errors
            const out_arr = [];
            expect(CSV.filter('1,2\n', out_arr, { converters: 'integer' }, (r) => [r[0] + r[1]])).toBe('3\n');
            expect(out_arr).toEqual([[3]]);
            expect(CSV.filter('1,2\n', { converters: 'integer' }, (r) => [r[0] + r[1]])).toBe('3\n');
            expect(() => CSV.filter(123, () => {})).toThrow(/TypeError/);
            expect(() => CSV.filter('a', 'bad')).toThrow(/ArgumentError/);
            expect(() => CSV.filter('a', 123, () => {})).toThrow(/TypeError/);
            expect(() => CSV.filter('a', {}, 'bad')).toThrow(/TypeError/);
            expect(() => CSV.filter('a', 123, {}, () => {})).toThrow(/TypeError/);
            expect(() => CSV.filter('a', null, 123, () => {})).toThrow(/TypeError/);
            expect(() => CSV.filter('a', null, {}, 'bad')).toThrow(/TypeError/);
            expect(() => CSV.filter('a')).toThrow(/ArgumentError/);

            // Converters & header converters
            expect(CSV.parse('1,abc', { converters: 'integer' })).toEqual([[1, 'abc']]);
            expect(CSV.parse('2.5,abc', { converters: 'float' })).toEqual([[2.5, 'abc']]);
            const d_res = CSV.parse('2024-05-01,bad', { converters: 'date' });
            expect(d_res[0][0]).toBeInstanceOf(Date);
            expect(d_res[0][1]).toBe('bad');
            const dt_res = CSV.parse('2024-05-01T12:30:00Z,bad', { converters: 'date_time' });
            expect(dt_res[0][0]).toBeInstanceOf(Date);
            expect(dt_res[0][1]).toBe('bad');
            expect(CSV.parse('a,b', { converters: (v, info) => `${info.index}:${v}` })).toEqual([['0:a', '1:b']]);
            expect(CSV.parse('A,B\n1,2', { headers: true, header_converters: (h) => `h_${h}` })).toEqual([{ h_A: '1', h_B: '2' }]);
            expect(() => CSV.parse('1', { converters: 'unknown_conv' })).toThrow(/ArgumentError/);
            expect(() => CSV.parse('A\n1', { headers: true, header_converters: 'unknown_hc' })).toThrow(/ArgumentError/);

            // skip_lines (string & global regex), row_sep errors, field size in quoted
            expect(CSV.parse('#skip\r1,2\r\n3,4', { skip_lines: '#skip' })).toEqual([['1', '2'], ['3', '4']]);
            expect(CSV.parse('#skip\n1,2', { skip_lines: /^#/g })).toEqual([['1', '2']]);
            expect(() => CSV.parse('"abcdef"', { max_field_size: 3 })).toThrow(/CSV::MalformedCSVError/);
            expect(() => CSV.parse('"a"\n', { row_sep: '\r\n' })).toThrow(/CSV::MalformedCSVError/);
            expect(() => CSV.parse('a,b\n', { row_sep: '\r\n' })).toThrow(/CSV::MalformedCSVError/);

            // File method argument errors & open overloads
            const file_path = Path.join(tmp.path, 'overloads.csv');
            Fs.writeFileSync(file_path, 'x,y\n1,2\n', 'utf8');
            expect(() => CSV.read()).toThrow(/ArgumentError/);
            expect(() => CSV.read(123)).toThrow(/TypeError/);
            expect(() => CSV.read('a\0b')).toThrow(/ArgumentError/);
            expect(() => CSV.foreach()).toThrow(/ArgumentError/);
            expect(() => CSV.foreach(file_path, {}, 'bad')).toThrow(/TypeError/);
            expect(CSV.foreach(file_path)).toEqual([['x', 'y'], ['1', '2']]);
            expect(() => CSV.table()).toThrow(/ArgumentError/);
            expect(() => CSV.open()).toThrow(/ArgumentError/);

            expect(CSV.open(file_path, (c) => c.read())).toEqual([['x', 'y'], ['1', '2']]);
            expect(CSV.open(file_path, { headers: true }, (c) => c.read())).toEqual([{ x: '1', y: '2' }]);
            CSV.open(file_path, 'w', { col_sep: ';' }, (c) => { c.addRow(['p', 'q']); });
            expect(Fs.readFileSync(file_path, 'utf8')).toBe('p;q\n');

            // Additional CSV.open non-callback overloads and edge cases
            const h_opts = CSV.open(file_path, { col_sep: ';' });
            expect(h_opts.read()).toEqual([['p', 'q']]);
            h_opts.close();

            const h_mode_opts = CSV.open(file_path, 'r', { col_sep: ';' });
            expect(h_mode_opts.read()).toEqual([['p', 'q']]);
            h_mode_opts.close();

            expect(() => CSV.parse('\n', { row_sep: '\r\n' })).toThrow(/CSV::MalformedCSVError.*New line must be/);
            expect(CSV.parse('#skip\r1,2\n3,4', { skip_lines: /^#/, row_sep: '\n' })).toEqual([['1', '2'], ['3', '4']]);
            expect(CSV.parse('#skip\r\n1,2', { skip_lines: /^#/ })).toEqual([['1', '2']]);
            expect(CSV.parse('1,2', { skip_lines: 123 })).toEqual([['1', '2']]);
            expect(CSV.parse('#skip\r\n1,2', { skip_lines: /^#/, row_sep: '|' })).toEqual([['1', '2']]);
            expect(CSV.parse('1,,3', { converters: ['numeric'] })).toEqual([[1, null, 3]]);
            expect(CSV.parse('1,2', { converters: [(v) => (v === '1' ? 10 : v), 'integer'] })).toEqual([[10, 2]]);
            expect(CSV.parse('A,B\n1,2', { headers: true, header_converters: ['downcase', (h) => `${h}_x`] })).toEqual([{ a_x: '1', b_x: '2' }]);
            expect(CSV.filter('1,2\n', null, { converters: 'integer' }, (r) => r)).toBe('1,2\n');
            expect(CSV.generate('a,b\n', null)).toBe('a,b\n');

            const fe_rows = [];
            CSV.foreach(file_path, (r) => { fe_rows.push(r); });
            expect(fe_rows).toEqual([['p;q']]);

            const open_4 = CSV.open(file_path, 'r', {}, (c) => c.read());
            expect(open_4).toEqual([['p;q']]);

            // Additional branch coverage: nil_value/empty_value, \r line endings, non-callback write/append open, date_time date-only
            expect(CSV.parse('a,', { nil_value: 'NIL' })).toEqual([['a', 'NIL']]);
            expect(CSV.parse('""', { empty_value: 'EMPTY' })).toEqual([['EMPTY']]);
            expect(CSV.parse('1,2\r3,4')).toEqual([['1', '2'], ['3', '4']]);
            expect(CSV.parse('2024-05-01', { converters: 'date_time' })[0][0]).toBeInstanceOf(Date);
            expect(CSV.parse('a,"b"c', { liberal_parsing: true })).toEqual([['a', '"b"c']]);

            const hdr_csv = new CSV('a,b\n1,2', { headers: ['a', 'b'], write_headers: true });
            expect(hdr_csv.isHeaderRow()).toBe(false);
            expect(hdr_csv.getHeaders()).toEqual(['a', 'b']);
            hdr_csv.addRow({ a: '9' });
            expect(hdr_csv.string()).toContain('9,\n');

            const w_file = Path.join(tmp.path, 'nocb.csv');
            const w_handle = CSV.open(w_file, 'w');
            w_handle.addRow(['h1', 'h2']);
            w_handle.close();
            const a_handle = CSV.open(w_file, 'a');
            a_handle.addRow(['v1', 'v2']);
            a_handle.close();
            expect(CSV.read(w_file, { headers: true })).toEqual([{ h1: 'v1', h2: 'v2' }]);
            expect(CSV.table(w_file, null)).toEqual([{ h1: 'v1', h2: 'v2' }]);
        });

        it('supports instance convert() and headerConvert() matching Ruby 4.0', function () {
            const c1 = CSV.new('a,b\n1,2\n3,4');
            expect(c1.getConverters()).toEqual([]);
            expect(c1.convert('integer')).toEqual(['integer']);
            expect(c1.getConverters()).toEqual(['integer']);
            expect(c1.read()).toEqual([['a', 'b'], [1, 2], [3, 4]]);

            const c2 = CSV.new('a,b\n1,2', { headers: true });
            expect(c2.convert((v, info) => `${info.header}:${v}`)).toHaveLength(1);
            expect(c2.read()).toEqual([{ a: 'a:1', b: 'b:2' }]);

            const c3 = CSV.new('A B,C-D\n1,2', { headers: true });
            expect(c3.getHeaderConverters()).toEqual([]);
            expect(c3.headerConvert('symbol')).toEqual(['symbol']);
            expect(c3.getHeaderConverters()).toEqual(['symbol']);
            expect(c3.read()).toEqual([{ a_b: '1', cd: '2' }]);

            const c4 = CSV.new('A,B\n1,2', { headers: true });
            c4.headerConvert((h) => `col_${h.toLowerCase()}`);
            expect(c4.read()).toEqual([{ col_a: '1', col_b: '2' }]);

            const c5 = CSV.new('1,2', { headers: ['A', 'B'] });
            c5.headerConvert('downcase');
            expect(c5.getHeaders()).toEqual(['a', 'b']);
            expect(c5.read()).toEqual([{ a: '1', b: '2' }]);

            expect(() => CSV.new('a').convert()).toThrow(/ArgumentError/);
            expect(() => CSV.new('a').convert('unknown')).toThrow(/ArgumentError/);
            expect(() => CSV.new('a').headerConvert()).toThrow(/ArgumentError/);
            expect(() => CSV.new('a').headerConvert('unknown')).toThrow(/ArgumentError/);
        });
    });
});
