const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const Shellwords = require('../src/ruby-nice/shellwords.js');

describe('Shellwords', function () {
    describe('World 2 surface and browser compatibility', function () {
        it('attaches RubyNice.Shellwords, has zero rb_* methods, and works without Node-only guard', function () {
            expect(RubyNice.Shellwords).toBe(Shellwords);
            const rb_props = Object.getOwnPropertyNames(Shellwords).filter((k) => k.startsWith('rb_'));
            expect(rb_props).toEqual([]);

            const original_is_node = RubyNice.isRunningInNodeJs;
            RubyNice.isRunningInNodeJs = () => false;
            try {
                expect(Shellwords.escape('a b')).toBe('a\\ b');
                expect(Shellwords.split('a "b c"')).toEqual(['a', 'b c']);
            } finally {
                RubyNice.isRunningInNodeJs = original_is_node;
            }
        });

        it('works when static methods are destructured', function () {
            const { escape, shellescape, join, shelljoin, split, shellsplit, shellwords } = Shellwords;
            expect(escape('a b')).toBe('a\\ b');
            expect(shellescape('a b')).toBe('a\\ b');
            expect(join(['a', 'b c'])).toBe('a b\\ c');
            expect(shelljoin(['a', 'b c'])).toBe('a b\\ c');
            expect(split('a b\\ c')).toEqual(['a', 'b c']);
            expect(shellsplit('a b\\ c')).toEqual(['a', 'b c']);
            expect(shellwords('a b\\ c')).toEqual(['a', 'b c']);
        });
    });

    describe('escape() / shellescape()', function () {
        it('matches Ruby 4.0 escaping rules across empty, safe, special, newline, Unicode, and non-string inputs', function () {
            expect(Shellwords.escape('')).toBe("''");
            expect(Shellwords.escape(null)).toBe("''");
            expect(Shellwords.escape(undefined)).toBe("''");
            expect(Shellwords.escape(123)).toBe('123');
            expect(Shellwords.escape('abc123_.,:/@+-')).toBe('abc123_.,:/@+-');
            expect(Shellwords.escape('a b')).toBe('a\\ b');
            expect(Shellwords.escape(' ')).toBe('\\ ');
            expect(Shellwords.escape('\t')).toBe('\\\t');
            expect(Shellwords.escape('\r')).toBe('\\\r');
            expect(Shellwords.escape('\n')).toBe("'\n'");
            expect(Shellwords.escape('a\nb')).toBe("a'\n'b");
            expect(Shellwords.escape("It's better to give than to receive")).toBe("It\\'s\\ better\\ to\\ give\\ than\\ to\\ receive");
            expect(Shellwords.escape('a"b\'c\\d$e`f')).toBe('a\\"b\\\'c\\\\d\\$e\\`f');
            expect(Shellwords.escape('café 🚀')).toBe('caf\\é\\ \\🚀');
            expect(Shellwords.shellescape('Funny GIFs')).toBe('Funny\\ GIFs');
        });

        it('throws ArgumentError when input contains NUL character', function () {
            expect(() => Shellwords.escape('a\0b')).toThrow(new Error('ArgumentError (NUL character)'));
            expect(() => Shellwords.shellescape('\0')).toThrow(new Error('ArgumentError (NUL character)'));
        });
    });

    describe('join() / shelljoin()', function () {
        it('joins escaped elements with spaces matching Ruby 4.0', function () {
            expect(Shellwords.join([])).toBe('');
            expect(Shellwords.join(['a b', '', 123, 'c\nd'])).toBe("a\\ b '' 123 c'\n'd");
            expect(Shellwords.shelljoin(['ls', '-lta', '--', 'Funny GIFs'])).toBe('ls -lta -- Funny\\ GIFs');
        });

        it('throws TypeError when argument is not an Array', function () {
            expect(() => Shellwords.join('abc')).toThrow(new Error('TypeError (no implicit conversion of string into Array)'));
            expect(() => Shellwords.shelljoin(null)).toThrow(new Error('TypeError (no implicit conversion of nil into Array)'));
        });
    });

    describe('split() / shellsplit() / shellwords()', function () {
        it('splits Bourne shell tokens matching Ruby 4.0', function () {
            expect(Shellwords.split('')).toEqual([]);
            expect(Shellwords.split('  \t\n  ')).toEqual([]);
            expect(Shellwords.split('a b  c')).toEqual(['a', 'b', 'c']);
            expect(Shellwords.split('a   ')).toEqual(['a']);
            expect(Shellwords.split('three blind "mice"')).toEqual(['three', 'blind', 'mice']);
            expect(Shellwords.split('a "b c" \'d e\' f\\ g')).toEqual(['a', 'b c', 'd e', 'f g']);
            expect(Shellwords.split('a"b"c')).toEqual(['abc']);
            expect(Shellwords.split("foo''bar")).toEqual(['foobar']);
            expect(Shellwords.split("'' \"\"")).toEqual(['', '']);
            expect(Shellwords.split('ruby my_prog.rb | less')).toEqual(['ruby', 'my_prog.rb', '|', 'less']);
            expect(Shellwords.split('"a\\$b\\`c\\"d\\\\e\\\nf\\x"')).toEqual(['a$b`c"d\\e\nf\\x']);
            expect(Shellwords.split('a\\\nb')).toEqual(['a\\\nb']);
            expect(Shellwords.split('"a\\\nb"')).toEqual(['a\nb']);
            expect(Shellwords.split("'a\nb'")).toEqual(['a\nb']);
            expect(Shellwords.split('foo\\')).toEqual(['foo\\']);
            expect(Shellwords.split('a\\nb')).toEqual(['anb']);
            expect(Shellwords.shellsplit('café "naïve 🚀"')).toEqual(['café', 'naïve 🚀']);
            expect(Shellwords.shellwords('one "two three"')).toEqual(['one', 'two three']);
        });

        it('round-trips arbitrary arguments through join -> split', function () {
            const args = ['', 'simple', 'with spaces', "single'quote", 'double"quote', 'line\nbreak', 'back\\slash', 'café 🚀'];
            const joined = Shellwords.join(args);
            expect(Shellwords.split(joined)).toEqual(args);
        });

        it('throws ArgumentError on unmatched quotes or NUL characters and TypeError/NoMethodError on non-strings', function () {
            expect(() => Shellwords.split("foo 'bar")).toThrow(/ArgumentError \(Unmatched quote at 4:/);
            expect(() => Shellwords.split('foo "bar')).toThrow(/ArgumentError \(Unmatched quote at 4:/);
            expect(() => Shellwords.split("'unclosed")).toThrow(/ArgumentError \(Unmatched quote at 0:/);
            expect(() => Shellwords.split('foo\0bar')).toThrow(/ArgumentError \(Nul character at 3:/);
            expect(() => Shellwords.split(null)).toThrow(new Error("NoMethodError (undefined method 'scan' for nil)"));
            expect(() => Shellwords.split(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
        });
    });
});
