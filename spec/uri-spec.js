const URI = require('../src/ruby-nice/uri.js');

describe('URI', function () {
    it('exposes zero rb_ aliases on static and instance surfaces', function () {
        expect(Object.getOwnPropertyNames(URI).filter((k) => k.startsWith('rb_'))).toEqual([]);
        expect(Object.getOwnPropertyNames(URI.prototype).filter((k) => k.startsWith('rb_'))).toEqual([]);
    });

    it('split() matches Ruby 4.0 9-element tuples', function () {
        expect(URI.split('http://user:pass@example.com:8080/a/b?k=1#frag'))
            .toEqual(['http', 'user:pass', 'example.com', '8080', null, '/a/b', null, 'k=1', 'frag']);
        expect(URI.split('http://[::1]:8080/x'))
            .toEqual(['http', null, '[::1]', '8080', null, '/x', null, null, null]);
        expect(URI.split('mailto:user@example.com'))
            .toEqual(['mailto', null, nilOrNull(), nilOrNull(), nilOrNull(), nilOrNull(), 'user@example.com', nilOrNull(), nilOrNull()]);
        expect(URI.split('/a/b?x=1'))
            .toEqual([null, null, null, null, null, '/a/b', null, 'x=1', null]);
        expect(() => URI.split(123)).toThrow(/^TypeError/);
        expect(() => URI.split('http://[::1/x')).toThrow(/^ArgumentError/);
    });

    function nilOrNull() { return null; }

    it('join(), merge(), mergeBang(), normalize(), routeFrom(), and routeTo() match Ruby 4.0', function () {
        expect(URI.join('https://example.com/a/b', '../c', 'd').toS()).toBe('https://example.com/d');
        expect(URI.parse('https://example.com/a/b').merge('c?q=1').toS()).toBe('https://example.com/a/c?q=1');
        expect(URI.parse('https://example.com/a/b').merge('/root').toS()).toBe('https://example.com/root');
        expect(URI.parse('https://example.com/a/b').merge('?only=q').toS()).toBe('https://example.com/a/b?only=q');
        expect(URI.parse('https://example.com/a/b').merge('//other.org/x').toS()).toBe('https://other.org/x');
        expect(URI.parse('https://example.com/a/b').merge('http://new.org/z').toS()).toBe('http://new.org/z');

        const mut = URI.parse('https://example.com/a/b');
        expect(mut.mergeBang('c')).toBe(mut);
        expect(mut.toS()).toBe('https://example.com/a/c');

        expect(URI.parse('HTTPS://Example.COM:443').normalize().toS()).toBe('https://example.com/');
        expect(URI.parse('http://example.com').normalize().toS()).toBe('http://example.com/');

        expect(URI.parse('https://example.com/a/b/c').routeFrom('https://example.com/a/d').toS()).toBe('b/c');
        expect(URI.parse('https://example.com/a/d').routeTo('https://example.com/a/b/c').toS()).toBe('b/c');
        expect(URI.parse('https://a.com/x').routeFrom('https://b.com/x').toS()).toBe('https://a.com/x');
        expect(() => URI.join()).toThrow(/^ArgumentError/);
    });

    it('form and component encoders/decoders match Ruby 4.0', function () {
        expect(URI.encodeWwwForm([['q', 'ruby nice'], ['tag', 'a'], ['tag', null]])).toBe('q=ruby+nice&tag=a&tag');
        expect(URI.encodeWwwForm({ a: 1, b: [2, 3], c: null })).toBe('a=1&b=2&b=3&c');
        expect(URI.decodeWwwForm('q=ruby+nice&flag&tag=a&tag=b'))
            .toEqual([['q', 'ruby nice'], ['flag', ''], ['tag', 'a'], ['tag', 'b']]);
        expect(URI.decodeWwwForm('')).toEqual([]);
        expect(URI.encodeWwwFormComponent('a b+c/d*e')).toBe('a+b%2Bc%2Fd*e');
        expect(URI.decodeWwwFormComponent('a+b%2Bc%2Fd')).toBe('a b+c/d');
        expect(URI.encodeUriComponent('a b+c/d*e')).toBe('a%20b%2Bc%2Fd*e');
        expect(URI.decodeUriComponent('a%20b%2Bc+e')).toBe('a b+c+e');
        expect(() => URI.encodeWwwForm(42)).toThrow(/^TypeError/);
        expect(() => URI.decodeWwwForm(42)).toThrow(/^TypeError/);
    });

    it('supports component getters/setters, predicates, extract(), regexp(), schemeList(), select(), and for()', function () {
        const u = URI.for({ scheme: 'https', user: 'u%201', password: 'p%21', host: 'example.com', port: 8443, path: '/a', query: 'k=1', fragment: 'f' });
        expect(u.getScheme()).toBe('https');
        expect(u.getUser()).toBe('u%201');
        expect(u.getDecodedUser()).toBe('u 1');
        expect(u.getPassword()).toBe('p%21');
        expect(u.getDecodedPassword()).toBe('p!');
        expect(u.getHost()).toBe('example.com');
        expect(u.getHostname()).toBe('example.com');
        expect(u.getPort()).toBe(8443);
        expect(u.getDefaultPort()).toBe(443);
        expect(u.getAuthority()).toBe('u%201:p%21@example.com:8443');
        expect(u.isAbsolute()).toBe(true);
        expect(u.absolute()).toBe(true);
        expect(u.isRelative()).toBe(false);
        expect(u.isHierarchical()).toBe(true);
        expect(u.select('scheme', 'host', 'path')).toEqual(['https', 'example.com', '/a']);
        expect(u.isEqual(URI.parse(u.toS()))).toBe(true);
        expect(u.toStr()).toBe(u.toS());
        expect(u.getComponent()).toHaveLength(9);
        expect(() => u.select('bogus')).toThrow(/^ArgumentError/);

        u.setScheme('http');
        u.setUser('alice');
        u.setPassword('secret');
        u.setHostname('::1');
        u.setPort(null);
        u.setPath('/p');
        u.setQuery('q=2');
        u.setFragment('top');
        u.setRegistry(null);
        u.setOpaque(null);
        expect(u.getHost()).toBe('[::1]');
        expect(u.getHostname()).toBe('::1');
        expect(u.getPort()).toBe(80);
        expect(u.getUserinfo()).toBe('alice:secret');
        u.setUserinfo(null);
        expect(u.getUser()).toBe(null);
        expect(u.getPassword()).toBe(null);
        expect(u.getDecodedUser()).toBe(null);
        expect(u.getDecodedPassword()).toBe(null);

        expect(URI.extract('see https://a.com and http://b.org/x!', ['http', 'https']))
            .toEqual(['https://a.com', 'http://b.org/x!']);
        expect(URI.extract('no links here')).toEqual([]);
        expect(URI.regexp().test('ftp://host/file')).toBe(true);
        expect(Object.keys(URI.schemeList())).toContain('HTTPS');
        expect(URI.getEncoding()).toBe('UTF-8');
        expect(URI.new({ path: '/rel' }).getDefaultPort()).toBe(null);
        expect(URI.new({ path: '/rel' }).getAuthority()).toBe(null);
        expect(URI.new({ path: '/rel' }).getHostname()).toBe(null);
        expect(URI.new({ path: '/rel' }).getPath()).toBe('/rel');
        expect(URI.new({ scheme: 'mailto', opaque: 'a@b.c' }).getOpaque()).toBe('a@b.c');
        expect(URI.new({ scheme: 'mailto', opaque: 'a@b.c' }).toS()).toBe('mailto:a@b.c');
        expect(URI.new({ scheme: 'https', host: 'x.com', query: 'a=1', fragment: 'h', registry: 'r' }).getRegistry()).toBe('r');
        expect(URI.new({ scheme: 'https', host: 'x.com', query: 'a=1', fragment: 'h' }).getQuery()).toBe('a=1');
        expect(URI.new({ scheme: 'https', host: 'x.com', query: 'a=1', fragment: 'h' }).getFragment()).toBe('h');
        const h_mut = URI.new({ host: 'old.com', user: 'a' });
        h_mut.setHost('new.com');
        h_mut.setHostname('plain.org');
        h_mut.setUser(null);
        expect(h_mut.getHost()).toBe('plain.org');
        expect(h_mut.getUserinfo()).toBe(null);
        expect(URI.split('http:///only/path')[2]).toBe(null);
        expect(URI.encodeWwwForm([['k', ['v1', null]]])).toBe('k=v1&k');
        expect(URI.parse('https://example.com/a/b/').merge('../c/').toS()).toBe('https://example.com/a/c/');
        expect(URI.parse('a/b').merge('../../c').toS()).toBe('../c');
        expect(() => URI.extract(123)).toThrow(/^TypeError/);
        expect(() => URI.new(123)).toThrow(/^TypeError/);
    });
});
