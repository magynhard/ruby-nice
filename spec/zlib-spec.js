const Zlib = require('../src/ruby-nice/zlib.js');
const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');

describe('Zlib', function () {
    it('exposes zero rb_ aliases and calls ensureRunningInNodeJs() on every public method', function () {
        expect(Object.getOwnPropertyNames(Zlib).filter((k) => k.startsWith('rb_'))).toEqual([]);
        const spy = vi.spyOn(RubyNice, 'ensureRunningInNodeJs').mockImplementation(() => {
            throw new Error('NotNode');
        });
        try {
            const calls = [
                () => Zlib.deflate('a'),
                () => Zlib.inflate(Buffer.alloc(0)),
                () => Zlib.gzip('a'),
                () => Zlib.gunzip(Buffer.alloc(0)),
                () => Zlib.crc32('a'),
                () => Zlib.crc32Combine(0, 0, 0),
                () => Zlib.adler32('a'),
                () => Zlib.adler32Combine(1, 1, 0),
                () => Zlib.crcTable(),
                () => Zlib.zlibVersion(),
                () => Zlib.Deflate.deflate('a'),
                () => Zlib.Inflate.inflate(Buffer.alloc(0)),
            ];
            for (const fn of calls) {
                expect(fn).toThrow('NotNode');
            }
        } finally {
            spy.mockRestore();
        }
    });

    it('deflate()/inflate() and Deflate/Inflate facades round-trip strings and binary', function () {
        const compressed = Zlib.deflate('hello world');
        expect(Zlib.inflate(compressed)).toBe('hello world');
        const raw = Zlib.inflate(compressed, { encoding: 'binary' });
        expect(Buffer.from(raw).toString('utf8')).toBe('hello world');
        const c2 = Zlib.Deflate.deflate(new Uint8Array([104, 105]), Zlib.BEST_COMPRESSION);
        expect(Zlib.Inflate.inflate(c2)).toBe('hi');
        expect(Zlib.inflate(Buffer.from(compressed))).toBe('hello world');
        expect(() => Zlib.deflate('hi', 99)).toThrow(/^ArgumentError/);
        expect(() => Zlib.deflate(123)).toThrow(/^TypeError/);
    });

    it('gzip()/gunzip() round-trip UTF-8 text and binary options', function () {
        const gz = Zlib.gzip('hello über world', { level: Zlib.BEST_SPEED, strategy: Zlib.DEFAULT_STRATEGY });
        expect(Zlib.gunzip(gz)).toBe('hello über world');
        const raw = Zlib.gunzip(gz, { encoding: 'binary' });
        expect(Buffer.from(raw).toString('utf8')).toBe('hello über world');
    });

    it('crc32(), crc32Combine(), adler32(), adler32Combine(), crcTable(), zlibVersion() match Ruby 4.0', function () {
        expect(Zlib.crc32()).toBe(0);
        expect(Zlib.crc32('hello')).toBe(907060870);
        expect(Zlib.crc32('lo', Zlib.crc32('hel'))).toBe(907060870);
        expect(Zlib.crc32Combine(Zlib.crc32('hel'), Zlib.crc32('lo'), 2)).toBe(907060870);
        expect(Zlib.crc32Combine(Zlib.crc32('hello'), Zlib.crc32(' world!'), 7)).toBe(Zlib.crc32('hello world!'));
        expect(Zlib.crc32Combine(123, 456, 0)).toBe(123);

        expect(Zlib.adler32()).toBe(1);
        expect(Zlib.adler32('hello')).toBe(103547413);
        expect(Zlib.adler32('lo', Zlib.adler32('hel'))).toBe(103547413);
        expect(Zlib.adler32Combine(Zlib.adler32('hel'), Zlib.adler32('lo'), 2)).toBe(103547413);

        const table = Zlib.crcTable();
        expect(table.length).toBe(256);
        expect(table[0]).toBe(0);
        expect(table[1]).toBe(1996959894);
        expect(typeof Zlib.zlibVersion()).toBe('string');
        expect(Zlib.NO_COMPRESSION).toBe(0);
        expect(Zlib.BEST_SPEED).toBe(1);
        expect(Zlib.BEST_COMPRESSION).toBe(9);
        expect(Zlib.DEFAULT_COMPRESSION).toBe(-1);
        expect(Zlib.MAX_WBITS).toBe(15);
        expect(Zlib.DEF_MEM_LEVEL).toBe(8);
    });
});
