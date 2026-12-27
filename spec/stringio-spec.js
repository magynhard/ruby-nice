const StringIO = require('../src/ruby-nice/stringio.js');
const FileUtils = require('../src/ruby-nice/file-utils.js');

describe('StringIO', function () {
    it('exposes zero rb_ aliases on static and instance surfaces', function () {
        expect(Object.getOwnPropertyNames(StringIO).filter((k) => k.startsWith('rb_'))).toEqual([]);
        expect(Object.getOwnPropertyNames(StringIO.prototype).filter((k) => k.startsWith('rb_'))).toEqual([]);
    });

    it('matches Ruby 4.0 reading, positioning, rewind, seek, and eof', function () {
        const sio = StringIO.new('hello\nworld\n');
        expect(sio.gets()).toBe('hello\n');
        expect(sio.getLineno()).toBe(1);
        expect(sio.getPos()).toBe(6);
        expect(sio.isEof()).toBe(false);
        expect(sio.eof()).toBe(false);
        expect(sio.read()).toBe('world\n');
        expect(sio.isEof()).toBe(true);
        expect(sio.gets()).toBe(null);

        sio.rewind();
        expect(sio.read(5)).toBe('hello');
        expect(sio.getc()).toBe('\n');
        expect(sio.tell()).toBe(6);
        expect(sio.getbyte()).toBe(119);
        expect(sio.pread(3, 0)).toBe('hel');
        expect(sio.getSize()).toBe(12);
        expect(sio.getLength()).toBe(12);

        sio.seek(-2, StringIO.SEEK_END);
        expect(sio.read()).toBe('d\n');
        sio.seek(0, StringIO.SEEK_SET);
        sio.seek(2, StringIO.SEEK_CUR);
        expect(sio.getPos()).toBe(2);
    });

    it('supports writing, puts, print, putc, ungetc/ungetbyte, truncate, reopen, and open()', function () {
        const sio = new StringIO();
        expect(sio.write('ab', new Uint8Array([99]))).toBe(3);
        expect(sio.puts('de', 'fg\n')).toBe(null);
        sio.puts();
        sio.print('!');
        sio.putc(65);
        sio.putc('Z');
        expect(sio.getString()).toBe('abcde\nfg\n\n!AZ');

        sio.setPos(0);
        sio.ungetc('X');
        expect(sio.getString().startsWith('X')).toBe(true);
        sio.setPos(2);
        sio.ungetbyte(89);
        expect(sio.getString()[1]).toBe('Y');

        sio.truncate(3);
        expect(sio.getString()).toBe('XYb');
        sio.truncate(5);
        expect(sio.getString().length).toBe(5);
        sio.setString('one\ntwo\n');
        expect(sio.readlines()).toEqual(['one\n', 'two\n']);
        sio.setLineno(7);
        expect(sio.getLineno()).toBe(7);

        expect(StringIO.open('abc', 'r', (s) => s.read())).toBe('abc');
        expect(StringIO.open('def', (s) => s.read())).toBe('def');
        const wp = StringIO.new('drop', 'w+');
        expect(wp.getString()).toBe('');
        const ap = StringIO.new('hi', 'a');
        expect(ap.isClosedRead()).toBe(true);
        ap.write('!');
        expect(ap.getString()).toBe('hi!');
        const sio_edge = StringIO.new('abcdef');
        expect(sio_edge.read(0)).toBe('');
        expect(sio_edge.gets(null)).toBe('abcdef');
        sio_edge.rewind();
        expect(sio_edge.gets('\n', 3)).toBe('abc');
        sio_edge.read();
        expect(sio_edge.getc()).toBe(null);
        sio_edge.setPos(10);
        sio_edge.write('z');
        expect(sio_edge.getString().length).toBe(11);
        expect(StringIO.new(null).getString()).toBe('');
        expect(StringIO.new(42).getString()).toBe('42');
        const opened = StringIO.open('xy');
        expect(opened.isClosed()).toBe(false);
        const clone = StringIO.new();
        clone.reopen(opened);
        expect(clone.getString()).toBe('xy');
        clone.reopen('zz', 'w');
        expect(clone.getString()).toBe('');
        expect(clone.isClosedRead()).toBe(true);
        clone.closeWrite();
        expect(clone.isClosedWrite()).toBe(true);
        expect(clone.isClosed()).toBe(true);

        const app = StringIO.new('hi', 'a+');
        expect(app.getPos()).toBe(2);
        expect(app.flush()).toBe(app);
        expect(app.fsync()).toBe(0);
        expect(app.binmode()).toBe(app);
        expect(app.isSync()).toBe(true);
        expect(app.setSync(false)).toBe(false);
        expect(app.isTty()).toBe(false);
        expect(app.isIsatty()).toBe(false);
        expect(app.fileno()).toBe(null);
        expect(app.pid()).toBe(null);
    });

    it('supports iterators with early break on false', function () {
        const sio = StringIO.new('a\nb\nc\n');
        const lines = [];
        sio.each((line) => { lines.push(line); if (line === 'b\n') return false; });
        expect(lines).toEqual(['a\n', 'b\n']);

        sio.rewind();
        expect(sio.eachLine()).toEqual(['a\n', 'b\n', 'c\n']);

        sio.rewind();
        const bytes = [];
        sio.eachByte((b) => { bytes.push(b); if (bytes.length === 2) return false; });
        expect(bytes).toEqual([97, 10]);

        sio.rewind();
        const chars = [];
        sio.eachChar((c) => { chars.push(c); if (chars.length === 2) return false; });
        expect(chars).toEqual(['a', '\n']);

        sio.rewind();
        const cps = [];
        sio.eachCodepoint((cp) => { cps.push(cp); if (cps.length === 2) return false; });
        expect(cps).toEqual([97, 10]);
        sio.rewind();
        expect(sio.eachByte().length).toBe(6);
        sio.rewind();
        expect(sio.eachChar().length).toBe(6);
        sio.rewind();
        expect(sio.eachCodepoint().length).toBe(6);
    });

    it('integrates directly with FileUtils.compareStream() and copyStream()', function () {
        expect(FileUtils.compareStream(StringIO.new('abc'), StringIO.new('abc'))).toBe(true);
        expect(FileUtils.compareStream(StringIO.new('abc'), StringIO.new('abd'))).toBe(false);
        const dst = StringIO.new();
        expect(FileUtils.copyStream(StringIO.new('hello world'), dst)).toBe(11);
        expect(dst.getString()).toBe('hello world');
    });

    it('throws Ruby-style errors on invalid states and arguments', function () {
        const ro = StringIO.new('abc', 'r');
        expect(() => ro.write('x')).toThrow(/^IOError/);
        ro.closeRead();
        expect(() => ro.read()).toThrow(/^IOError/);
        expect(() => ro.seek(0)).toThrow(/^IOError/);

        const s = StringIO.new('abc');
        expect(() => s.setPos(-1)).toThrow(/^RangeError/);
        expect(() => s.seek(-10, StringIO.SEEK_SET)).toThrow(/^RangeError/);
        expect(() => s.seek(0, 99)).toThrow(/^ArgumentError/);
        expect(() => s.read(-1)).toThrow(/^ArgumentError/);
        expect(() => s.pread(2, 10)).toThrow(/^EOFError/);
        expect(() => s.pread(-1, 0)).toThrow(/^ArgumentError/);
        expect(() => s.truncate(-1)).toThrow(/^ArgumentError/);
    });
});
