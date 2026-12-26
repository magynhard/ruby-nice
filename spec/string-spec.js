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
});