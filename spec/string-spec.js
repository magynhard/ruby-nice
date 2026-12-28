const native_string_methods = {
    endsWith: String.prototype.endsWith,
    includes: String.prototype.includes,
    indexOf: String.prototype.indexOf,
    lastIndexOf: String.prototype.lastIndexOf,
    match: String.prototype.match,
    replace: String.prototype.replace,
    slice: String.prototype.slice,
    split: String.prototype.split,
    startsWith: String.prototype.startsWith,
    sub: String.prototype.sub,
    toLowerCase: String.prototype.toLowerCase,
    toUpperCase: String.prototype.toUpperCase,
    trim: String.prototype.trim,
};

describe('String', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/string.js');
    });
    describe('additional methods', function () {
        it('has a ruby #upcase', function () {
            expect(typeof "TestCase".toUpCase).toEqual('function');
            expect("TestCase".toUpCase()).toEqual('TESTCASE');
        });
        it('"\\"ß\\".upcase" → "SS"', function () {
            expect("ß".toUpCase()).toEqual('SS');
        });
        it('"\\"straße\\".upcase" → "STRASSE"', function () {
            expect("straße".toUpCase()).toEqual('STRASSE');
        });
        it('has a ruby #downcase', function () {
            expect(typeof "TestCase".toDownCase).toEqual('function');
            expect("TestCase".toDownCase()).toEqual('testcase');
        });
        it('"\\"ÄÖÜ\\".downcase" → "äöü"', function () {
            expect("ÄÖÜ".toDownCase()).toEqual('äöü');
        });
        it('"\\"İ\\".downcase" → "i\\u0307"', function () {
            expect("İ".toDownCase()).toEqual('i\u0307');
        });
        it('has a ruby #capitalize', function () {
            expect(typeof "hELLO".capitalize).toEqual('function');
            expect("hELLO".capitalize()).toEqual('Hello');
        });
        it('"\\"\\".capitalize" → ""', function () {
            expect("".capitalize()).toEqual('');
        });
        it('"\\"123abc\\".capitalize" → "123abc"', function () {
            expect("123abc".capitalize()).toEqual('123abc');
        });
        it('"\\"äBC\\".capitalize" → "Äbc"', function () {
            expect("äBC".capitalize()).toEqual('Äbc');
        });
        it('deviates from Ruby on "ß".capitalize (uppercase "SS" instead of titlecase "Ss")', function () {
            expect("ß".capitalize()).toEqual('SS');
        });
        it('has a ruby #sample', function () {
            expect(typeof "TestCase".getSample).toEqual('function');
            expect("TestCase".getSample().length).toEqual(1);
        });
        it('has a ruby #first', function () {
            expect(typeof "TestCase".getFirst).toEqual('function');
            expect("TestCase".getFirst()).toEqual("T");
        });
        it('has a ruby #last', function () {
            expect(typeof "TestCase".getLast).toEqual('function');
            expect("TestCase".getLast()).toEqual("e");
        });
    });
    describe('scan()', function () {
        it('scan method exists', function () {
            expect(typeof "TestCase".scan).toEqual('function');
        });
        it('scans a regex', function () {
            expect("TestCaseNaseCase".scan(/ase/)).toEqual(["ase", "ase", "ase"]);
        });
        it('scans a string', function () {
            expect("TestCaseNaseCase".scan("ase")).toEqual(["ase", "ase", "ase"]);
        });
        it('scans without parameter', function () {
            expect(() => "TestCaseNaseCase".scan()).toThrow(new Error(`ArgumentError (wrong number of arguments (given 0, expected 1))`));
        });
        it('scans a regex with groups 1', function () {
            expect("TestCaseNaseMase".scan(/(a[a-z])([a-z])/)).toEqual([["as", "e"], ["as", "e"], ["as", "e"]]);
        });
        it('scans a regex with groups 2', function () {
            expect("cruel world".scan(/\w+/)).toEqual(["cruel", "world"]);
        });
        it('scans a regex with groups 3', function () {
            expect("cruel world".scan(/.../)).toEqual(["cru", "el ", "wor"]);
        });
        it('scans a regex with groups 4', function () {
            expect("cruel world".scan(/(...)/)).toEqual([["cru"], ["el "], ["wor"]]);
        });
        it('scans a regex with groups 5', function () {
            expect("cruel world".scan(/(..)(..)/)).toEqual([["cr", "ue"], ["l ", "wo"]]);
        });
    });
    describe('strip(), lstrip(), rstrip()', function () {
        it('methods exist and are non-enumerable', function () {
            expect(typeof "".strip).toEqual('function');
            expect(typeof "".lstrip).toEqual('function');
            expect(typeof "".rstrip).toEqual('function');
            expect(Object.getOwnPropertyDescriptor(String.prototype, 'strip').enumerable).toEqual(false);
            expect(Object.getOwnPropertyDescriptor(String.prototype, 'lstrip').enumerable).toEqual(false);
            expect(Object.getOwnPropertyDescriptor(String.prototype, 'rstrip').enumerable).toEqual(false);
        });
        it('"\\0\\t\\n\\v\\f\\r hello \\0\\t\\n\\v\\f\\r".strip → "hello"', function () {
            expect("\0\t\n\v\f\r hello \0\t\n\v\f\r".strip()).toEqual('hello');
        });
        it('"\\u00a0hello\\u00a0".strip → "\\u00a0hello\\u00a0" (does not strip NBSP)', function () {
            expect("\u00a0hello\u00a0".strip()).toEqual('\u00a0hello\u00a0');
            expect("\u00a0hello\u00a0".lstrip()).toEqual('\u00a0hello\u00a0');
            expect("\u00a0hello\u00a0".rstrip()).toEqual('\u00a0hello\u00a0');
        });
        it('"".strip / "   ".strip → ""', function () {
            expect("".strip()).toEqual('');
            expect("   \t\n\0".strip()).toEqual('');
        });
        it('"\\0  hello  ".lstrip → "hello  "', function () {
            expect("\0  hello  ".lstrip()).toEqual('hello  ');
            expect("".lstrip()).toEqual('');
        });
        it('"  hello\\t\\n\\r\\v\\f\\0".rstrip → "  hello"', function () {
            expect("  hello\t\n\r\v\f\0".rstrip()).toEqual('  hello');
            expect("".rstrip()).toEqual('');
        });
    });
    describe('chomp()', function () {
        it('chomp method exists', function () {
            expect(typeof "".chomp).toEqual('function');
        });
        it('default separator strips one trailing \\r\\n, \\n, or \\r', function () {
            expect("hello".chomp()).toEqual('hello');
            expect("hello\n".chomp()).toEqual('hello');
            expect("hello\r\n".chomp()).toEqual('hello');
            expect("hello\r".chomp()).toEqual('hello');
            expect("hello\n\r".chomp()).toEqual('hello\n');
            expect("hello\r\n\r\n".chomp()).toEqual('hello\r\n');
            expect("".chomp()).toEqual('');
        });
        it('explicit "\\n" separator matches default separator behavior', function () {
            expect("hello\r\n".chomp("\n")).toEqual('hello');
            expect("hello\r".chomp("\n")).toEqual('hello');
            expect("hello\n\r".chomp("\n")).toEqual('hello\n');
        });
        it('"hello\\n".chomp(nil) → "hello\\n"', function () {
            expect("hello\n".chomp(null)).toEqual('hello\n');
        });
        it('paragraph mode chomp("") strips trailing \\n and \\r\\n sequences only', function () {
            expect("hello\n\r\n".chomp("")).toEqual('hello');
            expect("hello\r\r".chomp("")).toEqual('hello\r\r');
            expect("hello\n\r".chomp("")).toEqual('hello\n\r');
            expect("\n\n".chomp("")).toEqual('');
            expect("\r\n\r\n".chomp("")).toEqual('');
        });
        it('custom separator strips exact suffix if present', function () {
            expect("hello".chomp("llo")).toEqual('he');
            expect("hello".chomp("x")).toEqual('hello');
            expect("hello\r\n".chomp("\r")).toEqual('hello\r\n');
        });
        it('throws TypeError on non-string/non-null separator', function () {
            expect(() => "hello".chomp(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
        });
    });
    describe('chop()', function () {
        it('chop method exists', function () {
            expect(typeof "".chop).toEqual('function');
        });
        it('handles empty string, \\r\\n, \\n\\r, and Unicode surrogate pairs', function () {
            expect("".chop()).toEqual('');
            expect("a".chop()).toEqual('');
            expect("hello\r\n".chop()).toEqual('hello');
            expect("hello\n\r".chop()).toEqual('hello\n');
            expect("hello\r".chop()).toEqual('hello');
            expect("hello\n".chop()).toEqual('hello');
            expect("a🚀".chop()).toEqual('a');
            expect("🚀".chop()).toEqual('');
        });
    });
    describe('swapcase()', function () {
        it('swapcase method exists', function () {
            expect(typeof "".swapcase).toEqual('function');
        });
        it('swaps case across ASCII and Unicode characters', function () {
            expect("".swapcase()).toEqual('');
            expect("Hello".swapcase()).toEqual('hELLO');
            expect("123!🚀".swapcase()).toEqual('123!🚀');
            expect("ÄöÜ".swapcase()).toEqual('äÖü');
            expect("ß".swapcase()).toEqual('SS');
            expect("Straße".swapcase()).toEqual('sTRASSE');
            expect("İ".swapcase()).toEqual('i\u0307');
        });
    });
    describe('reverse()', function () {
        it('reverse method exists', function () {
            expect(typeof "".reverse).toEqual('function');
        });
        it('reverses strings preserving Unicode surrogate pairs', function () {
            expect("".reverse()).toEqual('');
            expect("stressed".reverse()).toEqual('desserts');
            expect("a🚀b".reverse()).toEqual('b🚀a');
            expect("🚀🎉".reverse()).toEqual('🎉🚀');
        });
    });
    describe('chars()', function () {
        it('chars method exists', function () {
            expect(typeof "".chars).toEqual('function');
        });
        it('returns array of Unicode code points', function () {
            expect("".chars()).toEqual([]);
            expect("abc".chars()).toEqual(['a', 'b', 'c']);
            expect("a🚀b\0".chars()).toEqual(['a', '🚀', 'b', '\0']);
        });
    });
    describe('lines()', function () {
        it('lines method exists', function () {
            expect(typeof "".lines).toEqual('function');
        });
        it('"".lines → []', function () {
            expect("".lines()).toEqual([]);
            expect("".lines("")).toEqual([]);
            expect("".lines(null)).toEqual([]);
            expect("".lines({ chomp: true })).toEqual([]);
        });
        it('default separator splits on \\n preserving line endings', function () {
            expect("a\nb\nc".lines()).toEqual(['a\n', 'b\n', 'c']);
            expect("a\nb\n".lines()).toEqual(['a\n', 'b\n']);
            expect("a\r\nb\r\n".lines()).toEqual(['a\r\n', 'b\r\n']);
        });
        it('chomp option with default separator strips \\r?\\n but preserves standalone \\r', function () {
            expect("a\r\nb\r\n".lines({ chomp: true })).toEqual(['a', 'b']);
            expect("a\r\nb\r\n".lines("\n", { chomp: true })).toEqual(['a', 'b']);
            expect("a\rb\r".lines({ chomp: true })).toEqual(['a\rb\r']);
            expect("a\n\r".lines({ chomp: true })).toEqual(['a', '\r']);
            expect("\n".lines({ chomp: true })).toEqual(['']);
        });
        it('paragraph mode lines("") splits on 2+ newlines keeping at most 2', function () {
            expect("a\n\nb\n\n\nc\n".lines("")).toEqual(['a\n\n', 'b\n\n', 'c\n']);
            expect("a\n\n\nb".lines("")).toEqual(['a\n\n', 'b']);
            expect("\n\n\n".lines("")).toEqual(['\n\n']);
            expect("\r\n\r\n\r\n".lines("")).toEqual(['\r\n\r\n']);
            expect("a\r\n\nb".lines("")).toEqual(['a\r\n\n', 'b']);
            expect("a\n\r\n\r\nb".lines("")).toEqual(['a\n\r\n', 'b']);
            expect("\n".lines("")).toEqual(['\n']);
        });
        it('paragraph mode with chomp: true strips paragraph boundary newlines while keeping single trailing newline', function () {
            expect("a\n\nb\n".lines("", { chomp: true })).toEqual(['a', 'b\n']);
            expect("a\r\n\r\nb\r\n\r\n\r\nc\r\n".lines("", { chomp: true })).toEqual(['a', 'b', 'c\r\n']);
            expect("\n".lines("", { chomp: true })).toEqual(['\n']);
            expect("\n\n\n".lines("", { chomp: true })).toEqual(['']);
            expect("a\n\n".lines("", { chomp: true })).toEqual(['a']);
            expect("\n\na\n\nb".lines("", { chomp: true })).toEqual(['', 'a', 'b']);
        });
        it('separator = null returns whole string in single-element array', function () {
            expect("a\nb".lines(null)).toEqual(['a\nb']);
            expect("a\nb".lines(null, { chomp: true })).toEqual(['a\nb']);
        });
        it('custom string separator', function () {
            expect("a,b,c".lines(",")).toEqual(['a,', 'b,', 'c']);
            expect("a,b,".lines(",")).toEqual(['a,', 'b,']);
            expect("a,b,".lines(",", { chomp: true })).toEqual(['a', 'b']);
            expect("abc".lines(",")).toEqual(['abc']);
            expect("a\rb\r".lines("\r", { chomp: true })).toEqual(['a', 'b']);
        });
        it('throws TypeError for invalid separator or options', function () {
            expect(() => "a\nb".lines(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => "a\nb".lines("\n", 123)).toThrow(new Error('TypeError (no implicit conversion of number into Hash)'));
        });
    });
    describe('squeeze()', function () {
        it('squeeze method exists', function () {
            expect(typeof "".squeeze).toEqual('function');
        });
        it('collapses runs with and without selectors', function () {
            expect("".squeeze()).toEqual('');
            expect("yellow moon".squeeze()).toEqual('yelow mon');
            expect("  now   is  the".squeeze(" ")).toEqual(' now is the');
            expect("putters shoot balls".squeeze("m-z")).toEqual('puters shot balls');
            expect("aabbccdd".squeeze("a-c", "^b")).toEqual('abbcdd');
            expect("aaabbbccc".squeeze("a-c", "^b")).toEqual('abbbc');
            expect("aabbcc".squeeze("")).toEqual('aabbcc');
        });
        it('handles lone ^, leading/trailing -, escapes, and Unicode', function () {
            expect("^^^aaa".squeeze("^")).toEqual('^aaa');
            expect("a--b".squeeze("-a")).toEqual('a-b');
            expect("a--b".squeeze("a-")).toEqual('a-b');
            expect("he\\lllo".squeeze("\\\\l")).toEqual('he\\lo');
            expect("a-b-c".squeeze("a\\-c")).toEqual('a-b-c');
            expect("a🚀🚀b".squeeze("🚀")).toEqual('a🚀b');
            expect("a🚀🚀b".squeeze()).toEqual('a🚀b');
        });
        it('throws ArgumentError on invalid range and TypeError on non-string', function () {
            expect(() => "abc".squeeze("z-a")).toThrow(new Error('ArgumentError (invalid range "z-a" in string transliteration)'));
            expect(() => "".squeeze("z-a")).toThrow(new Error('ArgumentError (invalid range "z-a" in string transliteration)'));
            expect(() => "abc".squeeze(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
        });
    });
    describe('tr()', function () {
        it('tr method exists', function () {
            expect(typeof "".tr).toEqual('function');
        });
        it('translates characters, ranges, negation, and deletions', function () {
            expect("".tr("a", "b")).toEqual('');
            expect("hello".tr("el", "ip")).toEqual('hippo');
            expect("hello".tr("aeiou", "*")).toEqual('h*ll*');
            expect("hello".tr("aeiou", "AA*")).toEqual('hAll*');
            expect("abcdef".tr("a-f", "xy")).toEqual('xyyyyy');
            expect("hello".tr("a-y", "b-z")).toEqual('ifmmp');
            expect("hello".tr("^aeiou", "*")).toEqual('*e**o');
            expect("hello".tr("^l", "xy")).toEqual('yylly');
            expect("\x00\x01\x02".tr("^z", "xy")).toEqual('yyy');
            expect("hello".tr("el", "")).toEqual('ho');
            expect("abc".tr("", "X")).toEqual('abc');
            expect("abc".tr("abc", "^xy")).toEqual('^xy');
        });
        it('handles lone ^, escapes, chained/leading dashes, duplicates, and Unicode', function () {
            expect("^a".tr("^", "x")).toEqual('xa');
            expect("a^b".tr("^^", "X")).toEqual('X^X');
            expect("abc".tr("^^a", "X")).toEqual('aXX');
            expect(",-./0".tr("--0", "12345")).toEqual(',1234');
            expect("abcde".tr("a-c-e", "123456")).toEqual('123d5');
            expect("abc".tr("a-ba-c", "12345")).toEqual('345');
            expect("a-b".tr("-a", "XY")).toEqual('YXb');
            expect("a-b".tr("a-", "XY")).toEqual('XYb');
            expect("a\\nb".tr("\\n", "X")).toEqual('a\\Xb');
            expect("he\\lo".tr("\\\\", "X")).toEqual('heXlo');
            expect("a🚀b".tr("🚀", "X")).toEqual('aXb');
            expect("abc".tr("abc", "🚀🎉✨")).toEqual('🚀🎉✨');
        });
        it('throws ArgumentError / TypeError on invalid args or reversed range', function () {
            expect(() => "hello".tr()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 2))'));
            expect(() => "hello".tr("a")).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => "hello".tr(123, "a")).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => "hello".tr("a", 123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => "abc".tr("z-a", "x")).toThrow(new Error('ArgumentError (invalid range "z-a" in string transliteration)'));
            expect(() => "a".tr("a", "z-a")).toThrow(new Error('ArgumentError (invalid range "z-a" in string transliteration)'));
        });
    });
    describe('deletePrefix() and deleteSuffix()', function () {
        it('methods exist', function () {
            expect(typeof "".deletePrefix).toEqual('function');
            expect(typeof "".deleteSuffix).toEqual('function');
        });
        it('deletes matching prefix or suffix', function () {
            expect("hello".deletePrefix("hel")).toEqual('lo');
            expect("hello".deletePrefix("lo")).toEqual('hello');
            expect("hello".deletePrefix("")).toEqual('hello');
            expect("".deletePrefix("a")).toEqual('');
            expect("hello".deleteSuffix("llo")).toEqual('he');
            expect("hello".deleteSuffix("hel")).toEqual('hello');
            expect("hello".deleteSuffix("")).toEqual('hello');
            expect("".deleteSuffix("")).toEqual('');
            expect("🚀hello🎉".deletePrefix("🚀")).toEqual('hello🎉');
            expect("🚀hello🎉".deleteSuffix("🎉")).toEqual('🚀hello');
        });
        it('throws ArgumentError / TypeError on missing or non-string arg', function () {
            expect(() => "hello".deletePrefix()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
            expect(() => "hello".deletePrefix(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => "hello".deleteSuffix()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
            expect(() => "hello".deleteSuffix(null)).toThrow(new Error('TypeError (no implicit conversion of null into String)'));
        });
    });
    describe('isEmpty()', function () {
        it('isEmpty method exists', function () {
            expect(typeof "".isEmpty).toEqual('function');
        });
        it('returns true only for empty string', function () {
            expect("".isEmpty()).toEqual(true);
            expect(" ".isEmpty()).toEqual(false);
            expect("\0".isEmpty()).toEqual(false);
            expect("hello".isEmpty()).toEqual(false);
        });
    });
    describe('center(), ljust(), rjust()', function () {
        it('methods exist', function () {
            expect(typeof "".center).toEqual('function');
            expect(typeof "".ljust).toEqual('function');
            expect(typeof "".rjust).toEqual('function');
        });
        it('center() pads symmetrically using code-point length', function () {
            expect("hello".center(4)).toEqual('hello');
            expect("hello".center(-1)).toEqual('hello');
            expect("hello".center(20)).toEqual('       hello        ');
            expect("hello".center(20, '123')).toEqual('1231231hello12312312');
            expect("hello".center(10, '123')).toEqual('12hello123');
            expect("hello".center(10.7, '-')).toEqual('--hello---');
            expect("a🚀".center(5, 'XY')).toEqual('Xa🚀XY');
            expect("".center(4, 'ab')).toEqual('abab');
        });
        it('ljust() pads on the right using code-point length', function () {
            expect("hello".ljust(4)).toEqual('hello');
            expect("hello".ljust(10)).toEqual('hello     ');
            expect("hello".ljust(10, '1234')).toEqual('hello12341');
            expect("hello".ljust(10.7, '12')).toEqual('hello12121');
            expect("a🚀".ljust(4, 'XY')).toEqual('a🚀XY');
        });
        it('rjust() pads on the left using code-point length', function () {
            expect("hello".rjust(4)).toEqual('hello');
            expect("hello".rjust(10)).toEqual('     hello');
            expect("hello".rjust(10, '1234')).toEqual('12341hello');
            expect("hello".rjust(10.7, '12')).toEqual('12121hello');
            expect("a🚀".rjust(4, 'XY')).toEqual('XYa🚀');
        });
        it('throws ArgumentError, TypeError, and RangeError on invalid padding arguments', function () {
            expect(() => "hello".center()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => "hello".ljust()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => "hello".rjust()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => "hello".center('10')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => "hello".ljust(10, 123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => "hello".rjust(Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));
            expect(() => "hello".center(NaN)).toThrow(new Error('RangeError (float NaN out of range of integer)'));
            expect(() => "hello".center(10, '')).toThrow(new Error('ArgumentError (zero width padding)'));
            expect(() => "hello".center(4, '')).toThrow(new Error('ArgumentError (zero width padding)'));
            expect(() => "hello".ljust(10, '')).toThrow(new Error('ArgumentError (zero width padding)'));
            expect(() => "hello".rjust(10, '')).toThrow(new Error('ArgumentError (zero width padding)'));
        });
    });

    describe('rb_* mirrors, descriptors, and No-Override guard', function () {
        const string_mirrors = [
            ['capitalize', 'rb_capitalize'],
            ['toDownCase', 'rb_downcase'],
            ['toUpCase', 'rb_upcase'],
            ['scan', 'rb_scan'],
            ['strip', 'rb_strip'],
            ['lstrip', 'rb_lstrip'],
            ['rstrip', 'rb_rstrip'],
            ['chomp', 'rb_chomp'],
            ['chop', 'rb_chop'],
            ['swapcase', 'rb_swapcase'],
            ['reverse', 'rb_reverse'],
            ['chars', 'rb_chars'],
            ['lines', 'rb_lines'],
            ['squeeze', 'rb_squeeze'],
            ['tr', 'rb_tr'],
            ['deletePrefix', 'rb_delete_prefix'],
            ['deleteSuffix', 'rb_delete_suffix'],
            ['isEmpty', 'rb_empty__q'],
            ['center', 'rb_center'],
            ['ljust', 'rb_ljust'],
            ['rjust', 'rb_rjust'],
            ['gsub', 'rb_gsub'],
            ['partition', 'rb_partition'],
            ['rpartition', 'rb_rpartition'],
            ['count', 'rb_count'],
            ['delete', 'rb_delete'],
            ['trS', 'rb_tr_s'],
            ['casecmp', 'rb_casecmp'],
            ['equalsIgnoreCase', 'rb_casecmp__q'],
            ['ord', 'rb_ord'],
            ['chr', 'rb_chr'],
            ['codepoints', 'rb_codepoints'],
            ['eachCodepoint', 'rb_each_codepoint'],
            ['graphemeClusters', 'rb_grapheme_clusters'],
            ['eachGraphemeCluster', 'rb_each_grapheme_cluster'],
            ['eachChar', 'rb_each_char'],
            ['eachLine', 'rb_each_line'],
            ['toI', 'rb_to_i'],
            ['toF', 'rb_to_f'],
            ['hex', 'rb_hex'],
            ['oct', 'rb_oct'],
            ['insert', 'rb_insert'],
            ['prepend', 'rb_prepend'],
            ['succ', 'rb_succ'],
            ['next', 'rb_next'],
            ['upto', 'rb_upto'],
            ['toS', 'rb_to_s'],
            ['sum', 'rb_sum'],
            ['scrub', 'rb_scrub'],
            ['clear', 'rb_clear'],
        ];

        const colliding_string_mirrors = [
            'rb_sub',
            'rb_split',
            'rb_slice',
            'rb_include__q',
            'rb_start_with__q',
            'rb_end_with__q',
            'rb_index',
            'rb_rindex',
            'rb_match',
            'rb_match__q',
            'rb_length',
            'rb_size',
        ];

        it('registers every String.prototype rb_* mirror with exact function identity and non-enumerable descriptor', function () {
            for (const [js_name, rb_name] of string_mirrors) {
                expect(String.prototype[rb_name]).toBe(String.prototype[js_name]);
                for (const prop of [js_name, rb_name]) {
                    const desc = Object.getOwnPropertyDescriptor(String.prototype, prop);
                    expect(desc).toBeDefined();
                    expect(desc.writable).toBe(true);
                    expect(desc.configurable).toBe(true);
                    expect(desc.enumerable).toBe(false);
                }
            }
            for (const rb_name of colliding_string_mirrors) {
                const desc = Object.getOwnPropertyDescriptor(String.prototype, rb_name);
                expect(desc).toBeDefined();
                expect(typeof desc.value).toBe('function');
                expect(desc.writable).toBe(true);
                expect(desc.configurable).toBe(true);
                expect(desc.enumerable).toBe(false);
            }
        });

        it('does not register rb_* mirrors for JS-only helpers (getFirst, getLast, getSample) or bang methods', function () {
            const forbidden_string_rb = [
                'rb_first', 'rb_last', 'rb_sample',
                'rb_get_first', 'rb_get_last', 'rb_get_sample',
                'rb_strip__b', 'rb_upcase__b', 'rb_downcase__b', 'rb_capitalize__b',
            ];
            for (const prop of forbidden_string_rb) {
                expect(Object.hasOwn(String.prototype, prop)).toBe(false);
            }
        });

        it('behaves identically through all String rb_* mirrors', function () {
            expect('hELLO'.rb_capitalize()).toBe('Hello');
            expect('ABC'.rb_downcase()).toBe('abc');
            expect('abc'.rb_upcase()).toBe('ABC');
            expect('a1b2'.rb_scan(/\d/)).toEqual(['1', '2']);
            expect('  hi  '.rb_strip()).toBe('hi');
            expect('  hi  '.rb_lstrip()).toBe('hi  ');
            expect('  hi  '.rb_rstrip()).toBe('  hi');
            expect('hi\n'.rb_chomp()).toBe('hi');
            expect('hi\r\n'.rb_chop()).toBe('hi');
            expect('AbC'.rb_swapcase()).toBe('aBc');
            expect('abc'.rb_reverse()).toBe('cba');
            expect('ab'.rb_chars()).toEqual(['a', 'b']);
            expect('a\nb'.rb_lines()).toEqual(['a\n', 'b']);
            expect('aaabbb'.rb_squeeze()).toBe('ab');
            expect('hello'.rb_tr('el', 'ip')).toBe('hippo');
            expect('hello'.rb_delete_prefix('he')).toBe('llo');
            expect('hello'.rb_delete_suffix('lo')).toBe('hel');
            expect(''.rb_empty__q()).toBe(true);
            expect('a'.rb_empty__q()).toBe(false);
            expect('hi'.rb_center(6, '-')).toBe('--hi--');
            expect('hi'.rb_ljust(4, '.')).toBe('hi..');
            expect('hi'.rb_rjust(4, '.')).toBe('..hi');
            expect('hello'.rb_gsub('l', 'L')).toBe('heLLo');
            expect('hello'.rb_partition('l')).toEqual(['he', 'l', 'lo']);
            expect('hello'.rb_rpartition('l')).toEqual(['hel', 'l', 'o']);
            expect('hello'.rb_count('l')).toBe(2);
            expect('hello'.rb_delete('l')).toBe('heo');
            expect('hello'.rb_tr_s('el', '*')).toBe('h*o');
            expect('ABC'.rb_casecmp('abc')).toBe(0);
            expect('ABC'.rb_casecmp__q('abc')).toBe(true);
            expect('a'.rb_ord()).toBe(97);
            expect('abc'.rb_chr()).toBe('a');
            expect('ab'.rb_codepoints()).toEqual([97, 98]);
            expect('ab'.rb_grapheme_clusters()).toEqual(['a', 'b']);
            expect('42'.rb_to_i()).toBe(42);
            expect('4.5'.rb_to_f()).toBe(4.5);
            expect('ff'.rb_hex()).toBe(255);
            expect('10'.rb_oct()).toBe(8);
            expect('ab'.rb_insert(1, 'X')).toBe('aXb');
            expect('world'.rb_prepend('hello ')).toBe('hello world');
            expect('a'.rb_succ()).toBe('b');
            expect('a'.rb_next()).toBe('b');
            expect('a'.rb_upto('c')).toEqual(['a', 'b', 'c']);
            expect('hi'.rb_to_s()).toBe('hi');
            expect('a'.rb_sum()).toBe(97);
            expect('abc'.rb_scrub()).toBe('abc');
            expect('abc'.rb_clear()).toBe('');
        });

        it('leaves native String.prototype methods 100% untouched and guards pre-existing direct properties', function () {
            for (const [name, original] of Object.entries(native_string_methods)) {
                expect(String.prototype[name]).toBe(original);
            }
            const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
            const pre_existing = function () { return 'native-reverse'; };
            const mock_proto = { reverse: pre_existing };
            RubyNice.definePatchMethod(mock_proto, 'reverse', 'reverse', String.prototype.reverse);
            expect(mock_proto.reverse).toBe(pre_existing);
            expect(mock_proto.rb_reverse).toBe(String.prototype.reverse);
        });
    });

    describe('gsub() and rb_sub()', function () {
        it('replaces matches using strings, regexes, Ruby backreferences, hash maps, and callbacks', function () {
            expect("hello".gsub(/[aeiou]/, '*')).toEqual('h*ll*');
            expect("hello".gsub(/([aeiou])/, '<\\1>')).toEqual('h<e>ll<o>');
            expect("hello".gsub(/(?<v>[aeiou])/, '<\\k<v>>')).toEqual('h<e>ll<o>');
            expect("hello".gsub(/[eo]/, { e: 'E', o: 'O' })).toEqual('hEllO');
            expect("hello".gsub('l', 'L')).toEqual('heLLo');
            expect("hello".gsub('.', 'X')).toEqual('hello');
            expect("a\\b".gsub('a', '\\&\\&')).toEqual('aa\\b');
            expect("hello".gsub(/l/, '$&')).toEqual('he$&$&o');
            expect("hello".gsub(/l/, "\\`\\'\\+\\0\\\\")).toEqual('hehelol\\helol\\o');
            expect("hello".gsub(/(a)?(l)/, '\\+')).toEqual('hello');
            expect("hello".gsub(/(x)?l/, '\\1')).toEqual('heo');
            expect("hello".gsub(/(?<missing>x)?l/, '\\k<missing>\\k<none')).toEqual('he\\k<none\\k<noneo');
            expect("hello".gsub(/l/, '\\q')).toEqual('he\\q\\qo');
            expect("hello".gsub(/[eo]/, { e: 'E' })).toEqual('hEll');
            expect("hello".gsub('l', (m) => m.toUpperCase())).toEqual('heLLo');
            expect("".gsub('', 'x')).toEqual('x');
            expect("ab".gsub('', '-')).toEqual('-a-b-');
            expect("ab".gsub(/a*/, 'x')).toEqual('xxbx');
            expect("a🚀b".gsub('', '|')).toEqual('|a|🚀|b|');

            expect("hello".rb_sub(/[aeiou]/, '*')).toEqual('h*llo');
            expect("hello".rb_sub(/([aeiou])/, '<\\1>')).toEqual('h<e>llo');
            expect("hello".rb_sub(/[eo]/, { e: 'E', o: 'O' })).toEqual('hEllo');
            expect("hello".rb_sub('l', (m) => m.toUpperCase())).toEqual('heLlo');
            expect("hello".rb_sub(/l/g, 'L')).toEqual('heLlo');
            expect("hello".rb_sub('z', 'Z')).toEqual('hello');
            expect("hello".gsub(/l/, '\\')).toEqual('he\\\\o');
        });

        it('throws ArgumentError / TypeError on invalid arguments', function () {
            expect(() => "hello".gsub()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 2))'));
            expect(() => "hello".gsub('l')).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => "hello".gsub(123, 'x')).toThrow(new Error('TypeError (wrong argument type number (expected Regexp or String))'));
            expect(() => "hello".gsub('l', 123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => "hello".rb_sub('l')).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
        });
    });

    describe('partition() and rpartition()', function () {
        it('partitions string on first or last match', function () {
            expect("hello".partition('l')).toEqual(['he', 'l', 'lo']);
            expect("hello".partition('x')).toEqual(['hello', '', '']);
            expect("hello".partition(/.l/)).toEqual(['h', 'el', 'lo']);
            expect("hello".partition('')).toEqual(['', '', 'hello']);
            expect("".partition('')).toEqual(['', '', '']);

            expect("hello".rpartition('l')).toEqual(['hel', 'l', 'o']);
            expect("hello".rpartition('x')).toEqual(['', '', 'hello']);
            expect("hello".rpartition(/.l/)).toEqual(['he', 'll', 'o']);
            expect("hello".rpartition(/l+/)).toEqual(['hel', 'l', 'o']);
            expect("hello".rpartition('')).toEqual(['hello', '', '']);
            expect("".rpartition('')).toEqual(['', '', '']);
            expect("hello".rpartition(/x?/)).toEqual(['hello', '', '']);
            expect("a🚀b".rpartition(/🚀/)).toEqual(['a', '🚀', 'b']);
        });

        it('throws ArgumentError / TypeError on invalid arguments', function () {
            expect(() => "hello".partition()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
            expect(() => "hello".partition(123)).toThrow(new Error('TypeError (wrong argument type number (expected Regexp or String))'));
            expect(() => "hello".rpartition()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
            expect(() => "hello".rpartition(123)).toThrow(new Error('TypeError (wrong argument type number (expected Regexp or String))'));
        });
    });

    describe('count(), delete(), and trS()', function () {
        it('count() counts characters matching selector intersection', function () {
            const a = "hello world";
            expect(a.count('lo')).toEqual(5);
            expect(a.count('lo', 'o')).toEqual(2);
            expect(a.count('hello', '^l')).toEqual(4);
            expect(a.count('ej-m')).toEqual(4);
            expect(a.count('a', '^a')).toEqual(0);
            expect("a🚀b🚀".count('🚀')).toEqual(2);
        });

        it('delete() removes characters matching selector intersection', function () {
            expect("hello".delete('l', 'lo')).toEqual('heo');
            expect("hello".delete('lo')).toEqual('he');
            expect("hello".delete('aeiou', '^e')).toEqual('hell');
            expect("hello".delete('ej-m')).toEqual('ho');
            expect("a🚀b".delete('🚀')).toEqual('ab');
        });

        it('trS() transliterates and squeezes consecutive replaced characters', function () {
            expect("".trS('a', 'b')).toEqual('');
            expect("hello".trS('l', 'r')).toEqual('hero');
            expect("hello".trS('el', '*')).toEqual('h*o');
            expect("hello".trS('el', 'hx')).toEqual('hhxo');
            expect("hello yellow".trS('el', 'x')).toEqual('hxo yxow');
            expect("hello".trS('el', '')).toEqual('ho');
            expect("aaabbb".trS('a-b', 'x')).toEqual('x');
            expect("aaabbb".trS('a-b', 'xy')).toEqual('xy');
            expect("aabb".trS('a', 'b')).toEqual('bbb');
            expect("bbaa".trS('a', 'b')).toEqual('bbb');
            expect("hello".trS('^el', '*')).toEqual('*ell*');
        });

        it('throws ArgumentError / TypeError on invalid arguments', function () {
            expect(() => "hello".count()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1+))'));
            expect(() => "hello".count(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => "hello".delete()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1+))'));
            expect(() => "hello".delete(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => "hello".trS('a')).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => "hello".trS(123, 'b')).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => "hello".trS('a', 123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
        });
    });

    describe('casecmp() and equalsIgnoreCase()', function () {
        it('compares strings case-insensitively and returns null for non-strings', function () {
            expect("aBcDeF".casecmp('abcdef')).toEqual(0);
            expect("aBcDeF".casecmp('abcdefg')).toEqual(-1);
            expect("aBcDeF".casecmp('abcde')).toEqual(1);
            expect("Ä".casecmp('ä')).toEqual(-1);
            expect("abc".casecmp(123)).toEqual(null);
            expect("abc".casecmp(null)).toEqual(null);

            expect("aBcDeF".equalsIgnoreCase('abcdef')).toEqual(true);
            expect("aBcDeF".equalsIgnoreCase('abcdefg')).toEqual(false);
            expect("Ä".equalsIgnoreCase('ä')).toEqual(true);
            expect("abc".equalsIgnoreCase(123)).toEqual(null);
            expect("abc".equalsIgnoreCase(null)).toEqual(null);
        });

        it('throws ArgumentError when wrong argument count is given', function () {
            expect(() => "abc".casecmp()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
            expect(() => "abc".equalsIgnoreCase()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
        });
    });

    describe('ord(), chr(), codepoints(), eachCodepoint(), graphemeClusters(), eachGraphemeCluster(), eachChar(), eachLine()', function () {
        it('ord() and chr() handle ASCII, emoji, and empty strings', function () {
            expect("a".ord()).toEqual(97);
            expect("🚀b".ord()).toEqual(128640);
            expect(() => "".ord()).toThrow(new Error('ArgumentError (empty string)'));

            expect("abc".chr()).toEqual('a');
            expect("🚀b".chr()).toEqual('🚀');
            expect("".chr()).toEqual('');
        });

        it('codepoints() and eachCodepoint() collect and iterate Unicode code points', function () {
            expect("a🚀b".codepoints()).toEqual([97, 128640, 98]);
            const collected = [];
            expect("a🚀b".codepoints((cp) => { collected.push(cp); })).toEqual('a🚀b');
            expect(collected).toEqual([97, 128640, 98]);

            const stopped = [];
            expect("a🚀b".eachCodepoint((cp) => {
                stopped.push(cp);
                if (cp === 128640) return false;
            })).toEqual('a🚀b');
            expect(stopped).toEqual([97, 128640]);

            expect(() => "a".codepoints(123)).toThrow(new Error('TypeError (wrong argument type number (expected Function))'));
            expect(() => "a".eachCodepoint()).toThrow(new Error('ArgumentError (no block given)'));
        });

        it('graphemeClusters() and eachGraphemeCluster() handle multi-codepoint graphemes and break on false', function () {
            expect("a🇺🇸b\r\nc".graphemeClusters()).toEqual(['a', '🇺🇸', 'b', '\r\n', 'c']);
            const clusters = [];
            expect("a🇺🇸b".graphemeClusters((g) => {
                clusters.push(g);
                if (g === '🇺🇸') return false;
            })).toEqual('a🇺🇸b');
            expect(clusters).toEqual(['a', '🇺🇸']);

            const each_g = [];
            expect("a🇺🇸b".eachGraphemeCluster((g) => {
                each_g.push(g);
                if (g === '🇺🇸') return false;
            })).toEqual('a🇺🇸b');
            expect(each_g).toEqual(['a', '🇺🇸']);

            expect(() => "a".graphemeClusters(123)).toThrow(new Error('TypeError (wrong argument type number (expected Function))'));
            expect(() => "a".eachGraphemeCluster()).toThrow(new Error('ArgumentError (no block given)'));
        });

        it('eachChar() and eachLine() iterate and break on false', function () {
            const chars = [];
            expect("a🚀b".eachChar((ch) => {
                chars.push(ch);
                if (ch === '🚀') return false;
            })).toEqual('a🚀b');
            expect(chars).toEqual(['a', '🚀']);
            expect(() => "a".eachChar()).toThrow(new Error('ArgumentError (no block given)'));

            const lines = [];
            expect("a\r\nb\r\nc\r\n".eachLine({ chomp: true }, (line) => {
                lines.push(line);
                if (line === 'b') return false;
            })).toEqual('a\r\nb\r\nc\r\n');
            expect(lines).toEqual(['a', 'b']);

            const plain_lines = [];
            expect("a\nb\n".eachLine((l) => { plain_lines.push(l); })).toEqual('a\nb\n');
            expect(plain_lines).toEqual(['a\n', 'b\n']);
            expect(() => "a\nb".eachLine()).toThrow(new Error('ArgumentError (no block given)'));
        });
    });

    describe('toI(), toF(), hex(), and oct()', function () {
        it('toI() parses integers with Ruby radix and underscore semantics', function () {
            expect("12345".toI()).toEqual(12345);
            expect("99 red balloons".toI()).toEqual(99);
            expect("0a".toI()).toEqual(0);
            expect("0a".toI(16)).toEqual(10);
            expect("hello".toI()).toEqual(0);
            expect("1100101".toI(2)).toEqual(101);
            expect("1100101".toI(8)).toEqual(294977);
            expect("1100101".toI(10)).toEqual(1100101);
            expect("1100101".toI(16)).toEqual(17826049);
            expect("0x10".toI(0)).toEqual(16);
            expect("0b101".toI(0)).toEqual(5);
            expect("0o17".toI(0)).toEqual(15);
            expect("0d17".toI(0)).toEqual(17);
            expect("017".toI(0)).toEqual(15);
            expect("  -42_000abc".toI()).toEqual(-42000);
            expect("0x10".toI(16)).toEqual(16);
            expect("0b101".toI(2)).toEqual(5);
            expect("0o17".toI(8)).toEqual(15);
            expect("0d17".toI(10)).toEqual(17);
            expect("+12".toI()).toEqual(12);
            expect("".toI()).toEqual(0);
            expect("  ".toI()).toEqual(0);
            expect("-0".toI()).toEqual(0);
            expect("1__2".toI()).toEqual(1);
            expect("_12".toI()).toEqual(0);
            expect("0x_10".toI(0)).toEqual(0);
            expect("+0x10".toI(0)).toEqual(16);
            expect("-0x10".toI(0)).toEqual(-16);
            expect("0x".toI(0)).toEqual(0);
            expect("\0 42".toI()).toEqual(0);
            expect(() => "10".toI(1)).toThrow(new Error('ArgumentError (invalid radix 1)'));
            expect(() => "10".toI(37)).toThrow(new Error('ArgumentError (invalid radix 37)'));
            expect(() => "10".toI(-1)).toThrow(new Error('ArgumentError (invalid radix -1)'));
            expect(() => "10".toI('10')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => "10".toI(Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));
        });

        it('toF() parses floating-point prefixes matching Ruby', function () {
            expect("123.45e1".toF()).toEqual(1234.5);
            expect("45.67 degrees".toF()).toEqual(45.67);
            expect(".5".toF()).toEqual(0.5);
            expect("-.5".toF()).toEqual(-0.5);
            expect("thx1138".toF()).toEqual(0);
            expect("  -1_2.3_4e+2abc".toF()).toEqual(-1234);
            expect("1e".toF()).toEqual(1);
            expect("1e-".toF()).toEqual(1);
            expect("1__2.3".toF()).toEqual(1);
            expect("1._2".toF()).toEqual(1);
            expect("1_.2".toF()).toEqual(1);
            expect("1e_2".toF()).toEqual(1);
            expect("Infinity".toF()).toEqual(0);
            expect("NaN".toF()).toEqual(0);
            expect("0.0".toF()).toEqual(0);
            expect("-0.0".toF()).toEqual(-0);
            expect("\0 42.5".toF()).toEqual(0);
        });

        it('hex() and oct() parse hex and octal strings with prefixes', function () {
            expect("0x0a".hex()).toEqual(10);
            expect("-1234".hex()).toEqual(-4660);
            expect("0".hex()).toEqual(0);
            expect("wombat".hex()).toEqual(0);
            expect("  0x1_aZ".hex()).toEqual(26);
            expect("+0Xff".hex()).toEqual(255);

            expect("123".oct()).toEqual(83);
            expect("-377".oct()).toEqual(-255);
            expect("bad".oct()).toEqual(0);
            expect("0377bad".oct()).toEqual(255);
            expect("0x10".oct()).toEqual(16);
            expect("0b101".oct()).toEqual(5);
            expect("0d10".oct()).toEqual(10);
            expect("0o10".oct()).toEqual(8);
            expect("  -0b1_01z".oct()).toEqual(-5);
        });
    });

    describe('insert(), prepend(), succ(), next(), upto(), toS(), sum(), scrub(), clear()', function () {
        it('insert() and prepend() return new strings with Ruby indexing', function () {
            expect("abcd".insert(0, 'X')).toEqual('Xabcd');
            expect("abcd".insert(3, 'X')).toEqual('abcXd');
            expect("abcd".insert(4, 'X')).toEqual('abcdX');
            expect("abcd".insert(-1, 'X')).toEqual('abcdX');
            expect("abcd".insert(-3, 'X')).toEqual('abXcd');
            expect("abcd".insert(-5, 'X')).toEqual('Xabcd');
            expect("a🚀b".insert(2, 'X')).toEqual('a🚀Xb');
            expect(() => "abcd".insert(5, 'X')).toThrow(new Error('IndexError (index 5 out of string)'));
            expect(() => "abcd".insert(-6, 'X')).toThrow(new Error('IndexError (index -6 out of string)'));
            expect(() => "abcd".insert(0)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => "abcd".insert('0', 'X')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => "abcd".insert(Infinity, 'X')).toThrow(new Error('RangeError (float Infinity out of range of integer)'));
            expect(() => "abcd".insert(0, 123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));

            expect("world".prepend('hello ')).toEqual('hello world');
            expect("world".prepend('a', 'b')).toEqual('abworld');
            expect("world".prepend()).toEqual('world');
            expect(() => "world".prepend(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
        });

        it('succ() and next() increment strings following Ruby carry rules', function () {
            expect("".succ()).toEqual('');
            expect("abcd".succ()).toEqual('abce');
            expect("THX1138".succ()).toEqual('THX1139');
            expect("<<koala>>".succ()).toEqual('<<koalb>>');
            expect("1999zzz".succ()).toEqual('2000aaa');
            expect("ZZZ9999".succ()).toEqual('AAAA0000');
            expect("***".succ()).toEqual('**+');
            expect("9".succ()).toEqual('10');
            expect("09".succ()).toEqual('10');
            expect("zZ".succ()).toEqual('aaA');
            expect("Zz".succ()).toEqual('AAa');
            expect("a-9".succ()).toEqual('a-10');
            expect("9-z".succ()).toEqual('9-aa');
            expect("a-z".succ()).toEqual('b-a');
            expect("a-9z".succ()).toEqual('a-10a');
            expect("1-9".succ()).toEqual('2-0');
            expect("🚀".succ()).toEqual('🚁');
            expect("abcd".next()).toEqual('abce');
        });

        it('upto() collects or iterates string ranges with return false break', function () {
            expect("a".upto('d')).toEqual(['a', 'b', 'c', 'd']);
            expect("a".upto('d', true)).toEqual(['a', 'b', 'c']);
            expect("a8".upto('b2')).toEqual(['a8', 'a9', 'b0', 'b1', 'b2']);
            expect("09".upto('11')).toEqual(['09', '10', '11']);
            expect("9".upto('11')).toEqual(['9', '10', '11']);
            expect("a".upto('a')).toEqual(['a']);
            expect("a".upto('a', true)).toEqual([]);
            expect("b".upto('a')).toEqual([]);
            expect("".upto('')).toEqual([]);
            expect("".upto('a')).toEqual(['']);
            let empty_called = false;
            expect("".upto('a', (v) => { empty_called = v === ''; })).toEqual('');
            expect(empty_called).toEqual(true);
            expect("z".upto('z')).toEqual(['z']);
            expect("a".upto('a', true)).toEqual([]);
            expect("a".upto('a1').length).toEqual(702);
            expect("9".upto('11', true)).toEqual(['9', '10']);
            expect("9".upto('8')).toEqual([]);

            const seen = [];
            expect("a".upto('e', (v) => {
                seen.push(v);
                if (v === 'c') return false;
            })).toEqual('a');
            expect(seen).toEqual(['a', 'b', 'c']);

            const excl_seen = [];
            expect("a".upto('c', true, (v) => { excl_seen.push(v); })).toEqual('a');
            expect(excl_seen).toEqual(['a', 'b']);

            expect(() => "a".upto()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => "a".upto(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => "a".upto('b', false, 123)).toThrow(new Error('TypeError (wrong argument type number (expected Function))'));
        });

        it('toS(), sum(), scrub(), and clear() match Ruby semantics', function () {
            expect("hello".toS()).toEqual('hello');
            expect("".clear()).toEqual('');
            expect("abc".clear()).toEqual('');

            expect("now is the time".sum()).toEqual(1408);
            expect("now is the time".sum(8)).toEqual(128);
            expect("".sum()).toEqual(0);
            expect("abc".sum(0)).toEqual(294);
            expect("a🚀".sum()).toEqual(778);
            expect(() => "abc".sum('8')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => "abc".sum(Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));

            expect("abc".scrub()).toEqual('abc');
            expect("a🚀b".scrub()).toEqual('a🚀b');
            expect("a\uD800b\uDC00c".scrub()).toEqual('a\uFFFDb\uFFFDc');
            expect("a\uD800\uD800b".scrub('?')).toEqual('a??b');
            expect("a\uD800b".scrub(null, (bad) => `[${bad.charCodeAt(0).toString(16)}]`)).toEqual('a[d800]b');
            expect("a\uD800b".scrub('?', (bad) => `[${bad.charCodeAt(0).toString(16)}]`)).toEqual('a[d800]b');
            expect("a\uDC00b".scrub((bad) => `[${bad.charCodeAt(0).toString(16)}]`)).toEqual('a[dc00]b');
            expect(() => "abc".scrub(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
        });
    });

    describe('colliding Ruby rb_* mirrors (split, slice, include?, start_with?, end_with?, index, rindex, match, match?, length, size)', function () {
        it('rb_split() implements Ruby whitespace default and limit semantics', function () {
            expect(" now's  the time".rb_split()).toEqual(["now's", 'the', 'time']);
            expect(" now's  the time ".rb_split(' ')).toEqual(["now's", 'the', 'time']);
            expect(" now's  the time ".rb_split(null)).toEqual(["now's", 'the', 'time']);
            expect(" now's  the time ".rb_split(' ', 1)).toEqual([" now's  the time "]);
            expect(" now's  the time ".rb_split(' ', 2)).toEqual(["now's", 'the time ']);
            expect(" now's  the time ".rb_split(' ', -1)).toEqual(["now's", 'the', 'time', '']);
            expect("\0 a \0".rb_split()).toEqual(['\u0000', 'a', '\u0000']);
            expect("mellow yellow".rb_split('ello')).toEqual(['m', 'w y', 'w']);
            expect("1,2,,3,4,,".rb_split(',')).toEqual(['1', '2', '', '3', '4']);
            expect("1,2,,3,4,,".rb_split(',', 4)).toEqual(['1', '2', '', '3,4,,']);
            expect("1,2,,3,4,,".rb_split(',', -4)).toEqual(['1', '2', '', '3', '4', '', '']);
            expect("hello".rb_split('')).toEqual(['h', 'e', 'l', 'l', 'o']);
            expect("hello".rb_split('', -1)).toEqual(['h', 'e', 'l', 'l', 'o', '']);
            expect("hello".rb_split('', 3)).toEqual(['h', 'e', 'llo']);
            expect("".rb_split()).toEqual([]);
            expect("".rb_split(',', -1)).toEqual([]);
            expect("a,b,c".rb_split(/,/)).toEqual(['a', 'b', 'c']);
            expect("a,b,c".rb_split(/(,)/)).toEqual(['a', ',', 'b', ',', 'c']);
            expect("a,b".rb_split(/(,)|(;)/)).toEqual(['a', ',', 'b']);
            expect("ab".rb_split(/x*/)).toEqual(['a', 'b']);
            expect("ab".rb_split(/x*/, -1)).toEqual(['a', 'b', '']);
            expect("   ".rb_split()).toEqual([]);
            expect("a🚀b".rb_split(/x*/)).toEqual(['a', '🚀', 'b']);
            expect("a,b".rb_split(/,/, 1)).toEqual(['a,b']);
            expect("a,b,c".rb_split(/,/, 2)).toEqual(['a', 'b,c']);
            expect(() => "a,b".rb_split(123)).toThrow(new Error('TypeError (wrong argument type number (expected Regexp or String))'));
            expect(() => "a,b".rb_split(',', '2')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => "a,b".rb_split(',', Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));
        });

        it('rb_slice() handles 1/2-arg indices, regex captures, substrings, and negative indices', function () {
            const a = "hello there";
            expect(a.rb_slice(1)).toEqual('e');
            expect(a.rb_slice(-1)).toEqual('e');
            expect(a.rb_slice(100)).toEqual(null);
            expect(a.rb_slice(-100)).toEqual(null);
            expect(a.rb_slice(2, 3)).toEqual('llo');
            expect(a.rb_slice(-3, 2)).toEqual('er');
            expect(a.rb_slice(11, 0)).toEqual('');
            expect(a.rb_slice(12, 0)).toEqual(null);
            expect(a.rb_slice(2, -1)).toEqual(null);
            expect(a.rb_slice(/ell/)).toEqual('ell');
            expect(a.rb_slice(/xyz/)).toEqual(null);
            expect(a.rb_slice(/(.)(.)/, 1)).toEqual('h');
            expect(a.rb_slice(/(.)(.)/, 2)).toEqual('e');
            expect(a.rb_slice(/(.)(.)/, -1)).toEqual('e');
            expect(a.rb_slice(/(.)(.)/, 9)).toEqual(null);
            expect(a.rb_slice(/(x)?(h)/, 1)).toEqual(null);
            expect(a.rb_slice(/(?<x>.)(.)/, 'x')).toEqual('h');
            expect(a.rb_slice(/(?<x>z)?h/, 'x')).toEqual(null);
            expect(a.rb_slice(/xyz/, 1)).toEqual(null);
            expect(a.rb_slice('lo')).toEqual('lo');
            expect(a.rb_slice('bye')).toEqual(null);
            expect("a🚀b".rb_slice(1)).toEqual('🚀');
            expect("a🚀b".rb_slice(1, 2)).toEqual('🚀b');
            expect(() => a.rb_slice()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => a.rb_slice(Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));
            expect(() => a.rb_slice({})).toThrow(new Error('TypeError (no implicit conversion of Object into Integer)'));
            expect(() => a.rb_slice(0, Infinity)).toThrow(new Error('RangeError (float out of range of integer)'));
            expect(() => a.rb_slice(/(.)/, Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));
            expect(() => a.rb_slice(/(.)/, {})).toThrow(new Error('TypeError (no implicit conversion of Object into Integer)'));
            expect(() => a.rb_slice(0, 'x')).toThrow(new Error('TypeError (no implicit conversion of number into Integer)'));
            expect(() => a.rb_slice(/(?<x>.)/, 'missing')).toThrow(new Error('IndexError (undefined group name reference: missing)'));
        });

        it('rb_include__q(), rb_start_with__q(), rb_end_with__q(), rb_index(), rb_rindex(), rb_match(), rb_match__q(), rb_length(), rb_size()', function () {
            expect("hello".rb_include__q('lo')).toEqual(true);
            expect("hello".rb_include__q('ol')).toEqual(false);
            expect(() => "hello".rb_include__q()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
            expect(() => "hello".rb_include__q(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));

            expect("hello".rb_start_with__q('heaven', 'hell')).toEqual(true);
            expect("hello".rb_start_with__q('heaven', 'paradise')).toEqual(false);
            expect("hello".rb_start_with__q(/h[ea]/)).toEqual(true);
            expect("hello".rb_start_with__q(/xyz/)).toEqual(false);
            expect("hello".rb_start_with__q()).toEqual(false);
            expect(() => "hello".rb_start_with__q(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));

            expect("hello".rb_end_with__q('heaven', 'ello')).toEqual(true);
            expect("hello".rb_end_with__q('heaven', 'paradise')).toEqual(false);
            expect(() => "hello".rb_end_with__q(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));

            expect("hello".rb_index('e')).toEqual(1);
            expect("hello".rb_index('lo')).toEqual(3);
            expect("hello".rb_index('a')).toEqual(null);
            expect("hello".rb_index(/[aeiou]/, -3)).toEqual(4);
            expect("hello".rb_index(/xyz/)).toEqual(null);
            expect("hello".rb_index('l', 3)).toEqual(3);
            expect("hello".rb_index('l', -2)).toEqual(3);
            expect("hello".rb_index('', 2)).toEqual(2);
            expect("hello".rb_index('', 10)).toEqual(null);
            expect("hello".rb_index('e', -10)).toEqual(null);
            expect("a🚀b".rb_index('b')).toEqual(2);
            expect(() => "hello".rb_index()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => "hello".rb_index('e', '0')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => "hello".rb_index('e', Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));
            expect(() => "hello".rb_index(123)).toThrow(new Error('TypeError (type mismatch: number given)'));

            expect("hello".rb_rindex('e')).toEqual(1);
            expect("hello".rb_rindex('l')).toEqual(3);
            expect("hello".rb_rindex('a')).toEqual(null);
            expect("hello".rb_rindex(/[aeiou]/, -2)).toEqual(1);
            expect("hello".rb_rindex(/xyz/)).toEqual(null);
            expect("hello".rb_rindex('l', 2)).toEqual(2);
            expect("hello".rb_rindex('lo', 2)).toEqual(null);
            expect("hello".rb_rindex('lo', 3)).toEqual(3);
            expect("hello".rb_rindex('', 2)).toEqual(2);
            expect("hello".rb_rindex('', 10)).toEqual(5);
            expect("hello".rb_rindex('', -10)).toEqual(null);
            expect("a🚀b".rb_rindex(/🚀/)).toEqual(1);
            expect("a🚀b".rb_rindex('b')).toEqual(2);
            expect(() => "hello".rb_rindex()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => "hello".rb_rindex('e', '0')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => "hello".rb_rindex('e', Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));
            expect(() => "hello".rb_rindex(123)).toThrow(new Error('TypeError (type mismatch: number given)'));

            expect("hello".rb_match(/(.)\1/)).toEqual(['ll', 'l']);
            expect("hello".rb_match(/(.)\1/, 0)).toEqual(['ll', 'l']);
            expect("hello".rb_match('ll')).toEqual(['ll']);
            expect("hello".rb_match('xx')).toEqual(null);
            expect("hello".rb_match(/l/, 3)).toEqual(['l']);
            expect("hello".rb_match(/l/, -2)).toEqual(['l']);
            expect("hello".rb_match(/l/, 10)).toEqual(null);
            expect("hello".rb_match(/l/, -10)).toEqual(null);
            expect("hello".rb_match(/l/, (m) => m[0].toUpperCase())).toEqual('L');
            expect("hello".rb_match(/l/, 2, (m) => m[0].toUpperCase())).toEqual('L');
            expect(() => "hello".rb_match()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => "hello".rb_match(123)).toThrow(new Error('TypeError (wrong argument type number (expected Regexp or String))'));
            expect(() => "hello".rb_match(/l/, '0')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => "hello".rb_match(/l/, Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));

            expect("hello".rb_match__q(/ll/)).toEqual(true);
            expect("hello".rb_match__q(/ll/, 3)).toEqual(false);
            expect("hello".rb_match__q('ll', -3)).toEqual(true);
            expect("hello".rb_match__q('xx')).toEqual(false);
            expect("hello".rb_match__q(/l/, -10)).toEqual(false);
            expect(() => "hello".rb_match__q()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => "hello".rb_match__q(/l/, '0')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => "hello".rb_match__q(/l/, Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));

            expect("a🚀b".rb_length()).toEqual(3);
            expect("a🚀b".rb_size()).toEqual(3);
            expect("".rb_length()).toEqual(0);
            expect("".rb_size()).toEqual(0);
        });
    });
});