const CGI = require('../src/ruby-nice/cgi.js');

describe('CGI', function () {
    it('exposes zero rb_ aliases (World 2 invariant)', function () {
        expect(Object.getOwnPropertyNames(CGI).filter((k) => k.startsWith('rb_'))).toEqual([]);
    });

    it('escapeHTML() / escapeHtml() / h() match Ruby 4.0', function () {
        const expected = 'a&lt;b&gt;c&amp;&quot;d&quot;&#39;e';
        expect(CGI.escapeHTML('a<b>c&"d"\'e')).toBe(expected);
        expect(CGI.escapeHtml('a<b>c&"d"\'e')).toBe(expected);
        expect(CGI.h('a<b>c&"d"\'e')).toBe(expected);
        expect(CGI.escapeHTML('')).toBe('');
        expect(() => CGI.escapeHTML(123)).toThrow(/^TypeError/);
    });

    it('unescapeHTML() / unescapeHtml() match Ruby 4.0 including numeric and hex entities', function () {
        expect(CGI.unescapeHTML('&lt;b&gt;&amp;&quot;&apos;&#39;&#x27;&#65;&#x1F600;')).toBe('<b>&"\'\'\'A😀');
        expect(CGI.unescapeHtml('&lt;a&gt;')).toBe('<a>');
        expect(CGI.unescapeHTML('&#99999999;&unknown;')).toBe('&#99999999;&unknown;');
        expect(() => CGI.unescapeHTML(null)).toThrow(/^TypeError/);
    });

    it('escapeElement() and unescapeElement() match Ruby 4.0', function () {
        expect(CGI.escapeElement('<BR><A HREF="url">x</A><IMG>', 'A', 'IMG'))
            .toBe('<BR>&lt;A HREF=&quot;url&quot;&gt;x&lt;/A&gt;&lt;IMG&gt;');
        expect(CGI.escapeElement('<BR>', )).toBe('<BR>');
        expect(CGI.unescapeElement('<BR>&lt;A HREF=&quot;url&quot;&gt;x&lt;/A&gt;', 'A'))
            .toBe('<BR><A HREF="url">x</A>');
        expect(CGI.unescapeElement('&lt;BR&gt;')).toBe('&lt;BR&gt;');
        expect(() => CGI.escapeElement(1, 'A')).toThrow(/^TypeError/);
        expect(() => CGI.unescapeElement(1, 'A')).toThrow(/^TypeError/);
    });

    it('escape() / unescape() and escapeURIComponent() / unescapeURIComponent() match Ruby 4.0', function () {
        expect(CGI.escape('a b+c/d~e-f_g.h!')).toBe('a+b%2Bc%2Fd~e-f_g.h%21');
        expect(CGI.unescape('a+b%2Bc%2Fd%C3%A4')).toBe('a b+c/dä');
        expect(CGI.unescape('bad%ZZok')).toBe('bad%ZZok');
        expect(CGI.escapeURIComponent('a b+c/d~e-f_g.h!')).toBe('a%20b%2Bc%2Fd~e-f_g.h%21');
        expect(CGI.escapeUriComponent('a b/c')).toBe('a%20b%2Fc');
        expect(CGI.unescapeURIComponent('a%20b%2Bc%2Fd+e')).toBe('a b+c/d+e');
        expect(CGI.unescapeUriComponent('a%20b+c')).toBe('a b+c');
        expect(CGI.unescape('ä')).toBe('ä');
    });

    it('parse() groups repeated query parameters and handles __proto__ safely', function () {
        expect(CGI.parse('')).toEqual({});
        expect(CGI.parse('a=1&b=2&a=3&flag;c=hi+there&')).toEqual({
            a: ['1', '3'],
            b: ['2'],
            flag: [''],
            c: ['hi there'],
        });
        const proto_res = CGI.parse('__proto__=x');
        expect(Object.hasOwn(proto_res, '__proto__')).toBe(true);
        expect(proto_res['__proto__']).toEqual(['x']);
    });
});
