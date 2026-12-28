const NATIVE_REGEXP_PROTO_PROPS = Object.getOwnPropertyNames(RegExp.prototype);
const native_proto_descriptors = {};
for (const name of NATIVE_REGEXP_PROTO_PROPS) {
    native_proto_descriptors[name] = Object.getOwnPropertyDescriptor(RegExp.prototype, name);
}
const native_last_match_descriptor = Object.getOwnPropertyDescriptor(globalThis.RegExp, 'lastMatch');

const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const RubyNiceRegexp = require('../src/ruby-nice/regexp.js');

describe('Regexp', function () {
    describe('World 1 / World 2 surface, constants, and No-Override guard', function () {
        it('exposes RubyNice.Regexp and Ruby 4.0 constants with zero rb_* on World 2 class', function () {
            expect(RubyNice.Regexp).toBe(RubyNiceRegexp);
            expect(RubyNiceRegexp.IGNORECASE).toBe(1);
            expect(RubyNiceRegexp.EXTENDED).toBe(2);
            expect(RubyNiceRegexp.MULTILINE).toBe(4);
            expect(RubyNiceRegexp.FIXEDENCODING).toBe(16);
            expect(RubyNiceRegexp.NOENCODING).toBe(32);

            const rb_props = Object.getOwnPropertyNames(RubyNiceRegexp).filter((k) => k.startsWith('rb_'));
            expect(rb_props).toEqual([]);

            const orig_is_node = RubyNice.isRunningInNodeJs;
            RubyNice.isRunningInNodeJs = () => false;
            try {
                expect(RubyNiceRegexp.escape('a.b')).toBe('a\\.b');
                expect(/abc/.matches('abc')).toBe(true);
            } finally {
                RubyNice.isRunningInNodeJs = orig_is_node;
            }
        });

        it('leaves native RegExp.lastMatch and all native RegExp.prototype properties untouched', function () {
            expect(Object.getOwnPropertyDescriptor(globalThis.RegExp, 'lastMatch')).toEqual(native_last_match_descriptor);

            for (const name of NATIVE_REGEXP_PROTO_PROPS) {
                expect(Object.getOwnPropertyDescriptor(RegExp.prototype, name)).toEqual(native_proto_descriptors[name]);
            }
        });

        it('registers non-enumerable, writable, configurable properties on globalThis.RegExp and RegExp.prototype', function () {
            const static_rb = ['rb_escape', 'rb_quote', 'rb_union', 'rb_compile', 'rb_try_convert', 'rb_linear_time__q', 'rb_last_match'];
            for (const prop of static_rb) {
                const desc = Object.getOwnPropertyDescriptor(globalThis.RegExp, prop);
                expect(desc).toBeDefined();
                expect(desc.enumerable).toBe(false);
                expect(desc.writable).toBe(true);
                expect(desc.configurable).toBe(true);
            }

            const proto_props = [
                'matches', 'rb_match__q', 'match', 'rb_match',
                'getNamedCaptures', 'rb_named_captures', 'getNames', 'rb_names',
                'isCasefold', 'rb_casefold__q', 'getSource', 'rb_source',
                'getOptions', 'rb_options', 'toS', 'rb_to_s',
                'hasFixedEncoding', 'rb_fixed_encoding__q', 'getEncoding', 'rb_encoding',
            ];
            for (const prop of proto_props) {
                const desc = Object.getOwnPropertyDescriptor(RegExp.prototype, prop);
                expect(desc).toBeDefined();
                expect(desc.enumerable).toBe(false);
                expect(desc.writable).toBe(true);
                expect(desc.configurable).toBe(true);
            }

            const pre_existing = function () { return 'native'; };
            const mock_re = { escape: pre_existing };
            RubyNice.definePatchMethod(mock_re, 'escape', 'escape', RubyNiceRegexp.escape);
            expect(mock_re.escape).toBe(pre_existing);
            expect(mock_re.rb_escape).toBe(RubyNiceRegexp.escape);
        });

        it('throws NoMethodError when prototype methods are called on non-RegExp receiver', function () {
            expect(() => RegExp.prototype.matches.call({}, 'a')).toThrow(
                new Error('NoMethodError (undefined method called on non-RegExp)')
            );
            expect(() => RegExp.prototype.getSource.call('abc')).toThrow(
                new Error('NoMethodError (undefined method called on non-RegExp)')
            );
        });
    });

    describe('static / singleton Regexp methods', function () {
        it('escape() / quote() / rb_escape() / rb_quote() match Ruby 4.0', function () {
            expect(RubyNiceRegexp.escape('a.b+c? (d)[e]{f}|\\^$-# \t\n\r\f\v')).toBe(
                'a\\.b\\+c\\?\\ \\(d\\)\\[e\\]\\{f\\}\\|\\\\\\^\\$\\-\\#\\ \\t\\n\\r\\f\\v'
            );
            expect(RubyNiceRegexp.quote('foo.bar')).toBe('foo\\.bar');
            expect(globalThis.RegExp.rb_escape('a.b')).toBe('a\\.b');
            expect(globalThis.RegExp.rb_quote('a+b')).toBe('a\\+b');
            expect(globalThis.RegExp.quote('a*b')).toBe('a\\*b');

            expect(() => RubyNiceRegexp.escape(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => RubyNiceRegexp.escape(null)).toThrow(new Error('TypeError (no implicit conversion of nil into String)'));
        });

        it('union() / rb_union() combines strings and RegExps compatibly with Node 22', function () {
            expect(RubyNiceRegexp.union().source).toBe('(?!)');
            expect(RubyNiceRegexp.union([]).source).toBe('(?!)');

            const u1 = RubyNiceRegexp.union('a.b');
            expect(u1.test('a.b')).toBe(true);
            expect(u1.test('axb')).toBe(false);

            const u2 = RubyNiceRegexp.union('a.b', /c/i);
            expect(u2.test('a.b')).toBe(true);
            expect(u2.test('C')).toBe(true);
            expect(u2.ignoreCase).toBe(true);

            const u3 = globalThis.RegExp.rb_union(['foo.bar', /baz/m, /qux/gy]);
            expect(u3.global).toBe(false);
            expect(u3.sticky).toBe(false);
            expect(u3.multiline).toBe(true);
            expect(u3.test('foo.bar')).toBe(true);

            const u_uv = RubyNiceRegexp.union(/a/u, new RegExp('\\p{ASCII}', 'v'));
            expect(u_uv.unicodeSets).toBe(true);

            expect(() => RubyNiceRegexp.union(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => RubyNiceRegexp.union(null)).toThrow(new Error('TypeError (no implicit conversion of nil into String)'));
        });

        it('compile() / rb_compile() compiles patterns with bitmasks, booleans, strings, or RegExp', function () {
            const r1 = RubyNiceRegexp.compile('abc', RubyNiceRegexp.IGNORECASE | RubyNiceRegexp.MULTILINE);
            expect(r1.ignoreCase).toBe(true);
            expect(r1.dotAll).toBe(true);
            expect(r1.test('A\nB')).toBe(false);
            expect(r1.test('ABC')).toBe(true);
            expect(/a.b/s.test('a\nb')).toBe(true);
            expect(RubyNiceRegexp.compile('a.b', RubyNiceRegexp.MULTILINE).test('a\nb')).toBe(true);

            const r_ext = RubyNiceRegexp.compile('a # comment\n [b c]\\ d', RubyNiceRegexp.EXTENDED);
            expect(r_ext.test('ab d')).toBe(true);
            expect(r_ext.test('a b d')).toBe(false);

            const r_ext_str = RubyNiceRegexp.compile('x # c\n y', 'ix');
            expect(r_ext_str.ignoreCase).toBe(true);
            expect(r_ext_str.test('XY')).toBe(true);

            expect(RubyNiceRegexp.compile('abc', true).ignoreCase).toBe(true);
            expect(RubyNiceRegexp.compile('abc', false).flags).toBe('');
            expect(RubyNiceRegexp.compile('abc', 'im').flags).toBe('im');
            expect(RubyNiceRegexp.compile('abc', {}).ignoreCase).toBe(true);

            const orig = /xyz/i;
            const copied = globalThis.RegExp.rb_compile(orig);
            expect(copied).not.toBe(orig);
            expect(copied.source).toBe('xyz');
            expect(copied.ignoreCase).toBe(true);

            expect(() => RubyNiceRegexp.compile(42)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => RubyNiceRegexp.compile(null)).toThrow(new Error('TypeError (no implicit conversion of nil into String)'));
        });

        it('tryConvert() / rb_try_convert() converts only RegExp instances', function () {
            const re = /abc/;
            expect(RubyNiceRegexp.tryConvert(re)).toBe(re);
            expect(globalThis.RegExp.rb_try_convert(re)).toBe(re);
            expect(RubyNiceRegexp.tryConvert('abc')).toBeNull();
            expect(RubyNiceRegexp.tryConvert(null)).toBeNull();
        });

        it('isLinearTime() / rb_linear_time__q() detects backreferences', function () {
            expect(RubyNiceRegexp.isLinearTime(/abc/)).toBe(true);
            expect(RubyNiceRegexp.isLinearTime('^[a-z]+$', 'i')).toBe(true);
            expect(RubyNiceRegexp.isLinearTime(/[\1]/)).toBe(true);
            expect(RubyNiceRegexp.isLinearTime(/\\1/)).toBe(true);
            expect(RubyNiceRegexp.isLinearTime(/(a+)\1/)).toBe(false);
            expect(globalThis.RegExp.rb_linear_time__q(/(?<x>a)\k<x>/)).toBe(false);

            expect(() => RubyNiceRegexp.isLinearTime(123)).toThrow(new Error('TypeError (no implicit conversion of number into Regexp)'));
            expect(() => RubyNiceRegexp.isLinearTime(null)).toThrow(new Error('TypeError (no implicit conversion of nil into Regexp)'));
        });

        it('lastMatch() / rb_last_match() tracks Ruby match() results and falls back to native matches', function () {
            const m = /(?<word>h\w+) (\w+)/.match('hello world');
            expect(m).not.toBeNull();
            expect(RubyNiceRegexp.lastMatch()).toBe(m);
            expect(globalThis.RegExp.rb_last_match(0)).toBe('hello world');
            expect(RubyNiceRegexp.lastMatch(1)).toBe('hello');
            expect(RubyNiceRegexp.lastMatch(2)).toBe('world');
            expect(RubyNiceRegexp.lastMatch(-1)).toBe('world');
            expect(RubyNiceRegexp.lastMatch(99)).toBeNull();
            expect(RubyNiceRegexp.lastMatch('word')).toBe('hello');
            expect(RubyNiceRegexp.lastMatch('missing')).toBeNull();

            // matches() does not clobber lastMatch (matching Ruby 4.0 match? behavior)
            expect(/zzz/.matches('zzz')).toBe(true);
            expect(RubyNiceRegexp.lastMatch(0)).toBe('hello world');

            // Failed match() clears lastMatch
            expect(/nomatch/.match('abc')).toBeNull();
            expect(RubyNiceRegexp.lastMatch()).toBeNull();
            expect(RubyNiceRegexp.lastMatch(0)).toBeNull();

            // Native JS exec fallback
            /(foo)(bar)/.exec('foobarbaz');
            expect(RubyNiceRegexp.lastMatch(0)).toBe('foobar');
            expect(RubyNiceRegexp.lastMatch(1)).toBe('foo');
            expect(RubyNiceRegexp.lastMatch(2)).toBe('bar');

            expect(() => RubyNiceRegexp.lastMatch({})).toThrow(new Error('TypeError (no implicit conversion of Object into Integer)'));

            // Empty native match returns null when no match string captured
            /(?:)/.exec('');
            expect(RubyNiceRegexp.lastMatch()).toBeNull();
        });
    });

    describe('RegExp.prototype instance methods', function () {
        it('matches() / rb_match__q() handles pos, negative pos, null, and non-mutating lastIndex', function () {
            expect(/abc/.matches('xabc', 1)).toBe(true);
            expect(/abc/.matches('xabc', 2)).toBe(false);
            expect(/abc/.matches('xabc', -3)).toBe(true);
            expect(/abc/.matches('xabc', 10)).toBe(false);
            expect(/abc/.matches('xabc', -10)).toBe(false);
            expect(/abc/.matches(null)).toBe(false);
            expect(/abc/.rb_match__q(undefined)).toBe(false);

            const re_g = /a/g;
            re_g.lastIndex = 3;
            expect(re_g.matches('ababa', 0)).toBe(true);
            expect(re_g.lastIndex).toBe(3);

            const re_y = /b/y;
            re_y.lastIndex = 0;
            expect(re_y.matches('abc', 1)).toBe(true);
            expect(re_y.matches('abc', 0)).toBe(false);
            expect(re_y.lastIndex).toBe(0);

            expect(() => /a/.matches(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => /a/.matches('a', '0')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
        });

        it('match() / rb_match() supports pos, negative pos, callbacks, and non-mutating lastIndex', function () {
            const r = /(?<word>\w+)\s+(?<num>\d+)/i;
            const m = r.match('hello 42 world');
            expect(m[0]).toBe('hello 42');
            expect(m.groups.word).toBe('hello');
            expect(m.groups.num).toBe('42');

            expect(/b/.match('abba', 2).index).toBe(2);
            expect(/b/.rb_match('abba', -2).index).toBe(2);
            expect(/b/.match('abba', 10)).toBeNull();
            expect(/b/.match('abba', -10)).toBeNull();
            expect(/a/.match(null)).toBeNull();

            expect(/(\w+)/.match('hello', (res) => res[1].toUpperCase())).toBe('HELLO');
            expect(/(\w+)/.match('hello 42', 6, (res) => res[1])).toBe('42');
            expect(/xyz/.match('hello', (res) => res[0])).toBeNull();

            const re_g = /\d+/g;
            re_g.lastIndex = 5;
            expect(re_g.match('12 34 56', 3)[0]).toBe('34');
            expect(re_g.lastIndex).toBe(5);

            const re_y = /\d+/y;
            re_y.lastIndex = 2;
            expect(re_y.match('ab12', 2)[0]).toBe('12');
            expect(re_y.match('ab12', 0)).toBeNull();
            expect(re_y.lastIndex).toBe(2);
        });

        it('getNamedCaptures() / rb_named_captures() and getNames() / rb_names()', function () {
            const r = /(?<word>\w+)\s+(?<num>\d+)/;
            expect(r.getNamedCaptures()).toEqual({ word: [1], num: [2] });
            expect(r.rb_named_captures()).toEqual({ word: [1], num: [2] });
            expect(r.getNames()).toEqual(['word', 'num']);
            expect(r.rb_names()).toEqual(['word', 'num']);

            const mixed = /(?<=\()(\w+)(?:[-])[(](?<id>\d+)\((?<tail>z)/;
            expect(mixed.getNamedCaptures()).toEqual({ id: [2], tail: [3] });
            expect(mixed.getNames()).toEqual(['id', 'tail']);

            // Duplicate named capture groups are ES2025 (Node 24+)
            try {
                const dup = new RegExp('(?<a>x)|(?<a>y)');
                expect(dup.getNamedCaptures()).toEqual({ a: [1, 2] });
                expect(dup.getNames()).toEqual(['a']);
            } catch {
                // Node 22 does not support duplicate capture group names
            }

            expect(/abc/.getNamedCaptures()).toEqual({});
            expect(/abc/.getNames()).toEqual([]);
        });

        it('isCasefold, getSource, getOptions, toS, hasFixedEncoding, getEncoding match Ruby 4.0', function () {
            expect(/abc/i.isCasefold()).toBe(true);
            expect(/abc/.rb_casefold__q()).toBe(false);

            expect(/a\d+/.getSource()).toBe('a\\d+');
            expect(/a\d+/.rb_source()).toBe('a\\d+');

            expect(/abc/.getOptions()).toBe(0);
            expect(/abc/i.getOptions()).toBe(1);
            expect(/abc/s.getOptions()).toBe(4);
            expect(/abc/is.rb_options()).toBe(5);

            expect(/abc/.toS()).toBe('(?-mix:abc)');
            expect(/abc/i.toS()).toBe('(?i-mx:abc)');
            expect(/abc/is.rb_to_s()).toBe('(?mi-x:abc)');

            expect(/abc/u.hasFixedEncoding()).toBe(true);
            expect(new RegExp('abc', 'v').hasFixedEncoding()).toBe(true);
            expect(/abc/.rb_fixed_encoding__q()).toBe(false);

            expect(/abc/.getEncoding()).toBe('UTF-16');
            expect(/abc/.rb_encoding()).toBe('UTF-16');
        });
    });
});
