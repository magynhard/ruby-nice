const StringScanner = require('../src/ruby-nice/string-scanner.js');

describe('StringScanner', function () {
    it('exposes zero rb_ aliases on static and instance surfaces', function () {
        expect(Object.getOwnPropertyNames(StringScanner).filter((k) => k.startsWith('rb_'))).toEqual([]);
        expect(Object.getOwnPropertyNames(StringScanner.prototype).filter((k) => k.startsWith('rb_'))).toEqual([]);
    });

    it('matches Ruby 4.0 scanning, match?, exist?, skip, check, unscan, bol?, and rest', function () {
        const sc = StringScanner.new('hello 123\nworld');
        expect(sc.match(/\w+/)).toBe(5);
        expect(sc.getPos()).toBe(0);
        expect(sc.match(/\d+/)).toBe(null);
        expect(sc.exist(/\d+/)).toBe(9);
        expect(sc.exist(/zzz/)).toBe(null);
        expect(sc.isBol()).toBe(true);
        expect(sc.isBeginningOfLine()).toBe(true);
        expect(sc.scan('hello')).toBe('hello');
        expect(sc.getMatched()).toBe('hello');
        expect(sc.getMatchedSize()).toBe(5);
        expect(sc.isMatched()).toBe(true);
        expect(sc.getPreMatch()).toBe('');
        expect(sc.getPostMatch()).toBe(' 123\nworld');
        expect(sc.skip(/\s+/)).toBe(1);
        expect(sc.check(/\d+/)).toBe('123');
        expect(sc.scanUntil(/\d+/)).toBe('123');
        expect(sc.unscan()).toBe(sc);
        expect(sc.getPos()).toBe(6);
        expect(sc.skipUntil(/\n/)).toBe(4);
        expect(sc.isBol()).toBe(true);
        expect(sc.checkUntil('world')).toBe('world');
        expect(sc.getRest()).toBe('world');
        expect(sc.getRestSize()).toBe(5);
        expect(sc.hasRest()).toBe(true);
        expect(sc.isEos()).toBe(false);
    });

    it('matches Ruby 4.0 captures, namedCaptures, valuesAt, scanInteger, peek, getch, and bytes', function () {
        const sc = StringScanner.new('ab12');
        expect(sc.scan(/(?<ch>[a-z]+)(\d+)/)).toBe('ab12');
        expect(sc.getCaptures()).toEqual(['ab', '12']);
        expect(sc.getNamedCaptures()).toEqual({ ch: 'ab' });
        expect(sc.getCapture(0)).toBe('ab12');
        expect(sc.getCapture(1)).toBe('ab');
        expect(sc.getCapture(-1)).toBe('12');
        expect(sc.getCapture('ch')).toBe('ab');
        expect(sc.getCapture('missing')).toBe(null);
        expect(sc.valuesAt(0, 1, 'ch')).toEqual(['ab12', 'ab', 'ab']);
        expect(sc.getSize()).toBe(3);

        expect(StringScanner.new('42 abc').scanInteger()).toBe(42);
        expect(StringScanner.new('-0xff x').scanInteger({ base: 16 })).toBe(-255);
        expect(StringScanner.new('0o17').scanInteger({ base: 8 })).toBe(15);
        expect(StringScanner.new('0b101').scanInteger({ base: 2 })).toBe(5);
        expect(StringScanner.new('abc').scanInteger()).toBe(null);

        const s2 = StringScanner.new('xyz');
        expect(s2.peek(2)).toBe('xy');
        expect(s2.peekByte()).toBe(120);
        expect(s2.getch()).toBe('x');
        expect(s2.getByte()).toBe('y');
        expect(s2.scanByte()).toBe(122);
        expect(s2.getByte()).toBe(null);
        expect(s2.peekByte()).toBe(null);
        expect(s2.getCaptures()).toBe(null);
        expect(s2.getCapture(0)).toBe(null);
        expect(s2.getPreMatch()).toBe(null);
        expect(s2.getPostMatch()).toBe(null);

        s2.concat('!');
        expect(s2.getString()).toBe('xyz!');
        s2.setPointer(1);
        expect(s2.getPointer()).toBe(1);
        expect(s2.getCharpos()).toBe(1);
        expect(s2.hasFixedAnchor()).toBe(false);
        expect(s2.inspect()).toContain('#<StringScanner 1/4 "xyz!">');
        s2.reset();
        expect(s2.getPos()).toBe(0);
        s2.terminate();
        expect(s2.isEos()).toBe(true);
        s2.setString('new');
        expect(s2.getString()).toBe('new');
    });

    it('throws Ruby-style errors on invalid inputs and unscan state', function () {
        expect(() => StringScanner.new(123)).toThrow(/^TypeError/);
        const sc = StringScanner.new('abc');
        expect(() => sc.unscan()).toThrow(/^ScanError/);
        expect(() => sc.scan(123)).toThrow(/^TypeError/);
        expect(() => sc.scanUntil(123)).toThrow(/^TypeError/);
        expect(() => sc.scanInteger({ base: 3 })).toThrow(/^ArgumentError/);
        expect(() => sc.peek(-1)).toThrow(/^ArgumentError/);
        expect(() => sc.setPos(99)).toThrow(/^RangeError/);
    });
});
