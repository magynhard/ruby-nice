const Fs = require('fs');
const Path = require('path');
const Crypto = require('crypto');
const { useTmpDir } = require('./helpers/tmp-dir');
const RubyNice = require('../src/ruby-nice/ruby-nice-class');
const Digest = require('../src/ruby-nice/digest');

describe('Digest', function () {
    const tmp = useTmpDir();

    afterEach(function () {
        vi.restoreAllMocks();
    });

    describe('World 2 Node-only & naming invariants', function () {
        it('has no rb_ aliases on Digest or Digest.SHA256', function () {
            const static_props = Object.getOwnPropertyNames(Digest);
            const sha_static_props = Object.getOwnPropertyNames(Digest.SHA256);
            const sha_proto_props = Object.getOwnPropertyNames(Object.getPrototypeOf(Digest.SHA256.new()));
            expect(static_props.some((p) => p.startsWith('rb_'))).toBe(false);
            expect(sha_static_props.some((p) => p.startsWith('rb_'))).toBe(false);
            expect(sha_proto_props.some((p) => p.startsWith('rb_'))).toBe(false);
        });

        it('throws when not running in Node.js', function () {
            vi.spyOn(RubyNice, 'isRunningInNodeJs').mockReturnValue(false);
            expect(() => Digest.hexencode('abc')).toThrow('only be used when running with node js');
            expect(() => Digest.sha256('abc')).toThrow('only be used when running with node js');
            expect(() => Digest.SHA256.new()).toThrow('only be used when running with node js');
            expect(() => new Digest.SHA256()).toThrow('only be used when running with node js');
        });
    });

    describe('Digest.hexencode()', function () {
        it('encodes empty and ASCII strings (Ruby: Digest.hexencode("abc"))', function () {
            expect(Digest.hexencode('')).toBe('');
            expect(Digest.hexencode('abc')).toBe('616263');
        });

        it('encodes binary Buffers, Uint8Arrays, DataViews, and ArrayBuffers', function () {
            const bytes = Uint8Array.from([0x00, 0xff, 0x10]);
            expect(Digest.hexencode(bytes)).toBe('00ff10');
            expect(Digest.hexencode(Buffer.from([0x00, 0xff, 0x10]))).toBe('00ff10');
            expect(Digest.hexencode(bytes.buffer)).toBe('00ff10');
            expect(Digest.hexencode(new DataView(bytes.buffer))).toBe('00ff10');
        });

        it('encodes UTF-8 strings', function () {
            expect(Digest.hexencode('ä')).toBe('c3a4');
        });

        it('throws TypeError for null, undefined, or non-string/buffer inputs', function () {
            expect(() => Digest.hexencode(null)).toThrow('TypeError');
            expect(() => Digest.hexencode(undefined)).toThrow('TypeError');
            expect(() => Digest.hexencode(123)).toThrow('TypeError');
        });
    });

    describe('Static convenience methods on Digest', function () {
        it('computes sha256, sha512, sha384, sha1, and md5 hex digests matching Ruby 4.0', function () {
            expect(Digest.sha256('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
            expect(Digest.sha512('abc')).toBe('ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f');
            expect(Digest.sha384('abc')).toBe('cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7');
            expect(Digest.sha1('abc')).toBe('a9993e364706816aba3e25717850c26c9cd0d89d');
            expect(Digest.md5('abc')).toBe('900150983cd24fb0d6963f7d28e17f72');
        });

        it('computes hexdigest, base64digest, and digest Buffer for a given algorithm', function () {
            expect(Digest.hexdigest('SHA-256', 'abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
            expect(Digest.base64digest('sha256', 'abc')).toBe('ungWv48Bz+pBQUDeXa4iI7ADYaOWF3qctBD/YfIAFa0=');
            const raw = Digest.digest('sha256', 'abc');
            expect(Buffer.isBuffer(raw)).toBe(true);
            expect(raw.toString('hex')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
        });

        it('supports additional OpenSSL algorithms exposed by Node crypto', function () {
            const available = Crypto.getHashes();
            const fallback_algo = available.includes('sha3-256') ? 'sha3-256' : 'sha224';
            const expected = Crypto.createHash(fallback_algo).update('abc').digest('hex');
            expect(Digest.hexdigest(fallback_algo, 'abc')).toBe(expected);

            const DigestBase = Object.getPrototypeOf(Digest.SHA256);
            const custom = new DigestBase(fallback_algo);
            expect(custom.getDigestLength()).toBe(Crypto.createHash(fallback_algo).digest().length);
            expect(custom.getBlockLength()).toBe(64);
            expect(custom.inspect()).toContain(`Digest::${fallback_algo.toUpperCase()}`);
        });

        it('throws ArgumentError on missing args or invalid/unsupported algorithms', function () {
            expect(() => Digest.hexdigest('sha256')).toThrow('ArgumentError');
            expect(() => Digest.base64digest('sha256')).toThrow('ArgumentError');
            expect(() => Digest.digest('sha256')).toThrow('ArgumentError');
            expect(() => Digest.hexdigest('', 'abc')).toThrow('ArgumentError');
            expect(() => Digest.hexdigest(null, 'abc')).toThrow('ArgumentError');
            expect(() => Digest.hexdigest('no-such-algo-xyz', 'abc')).toThrow('ArgumentError');
        });

        it('computes file hex digest via Digest.file(path, algorithm)', function () {
            const file_path = Path.join(tmp.path, 'sample.txt');
            Fs.writeFileSync(file_path, 'abc', 'utf8');
            expect(Digest.file(file_path)).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
            expect(Digest.file(file_path, 'md5')).toBe('900150983cd24fb0d6963f7d28e17f72');
        });
    });

    describe('Algorithm classes (SHA256, SHA512, SHA384, SHA1, MD5)', function () {
        it('matches Ruby 4.0 empty digests, digest_length, and block_length', function () {
            const cases = [
                [Digest.SHA256, 32, 64, 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
                [Digest.SHA512, 64, 128, 'cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce47d0d13c5d85f2b0ff8318d2877eec2f63b931bd47417a81a538327af927da3e'],
                [Digest.SHA384, 48, 128, '38b060a751ac96384cd9327eb1b1e36a21fdb71114be07434c0cc7bf63f6e1da274edebfe76f65fbd51ad2f14898b95b'],
                [Digest.SHA1, 20, 64, 'da39a3ee5e6b4b0d3255bfef95601890afd80709'],
                [Digest.MD5, 16, 64, 'd41d8cd98f00b204e9800998ecf8427e'],
            ];
            for (const [Klass, dlen, blen, empty_hex] of cases) {
                const d = Klass.new();
                expect(d.getDigestLength()).toBe(dlen);
                expect(d.getLength()).toBe(dlen);
                expect(d.getSize()).toBe(dlen);
                expect(d.getBlockLength()).toBe(blen);
                expect(d.hexdigest()).toBe(empty_hex);
            }
        });

        it('supports static digest, hexdigest, base64digest, and file on algorithm classes', function () {
            expect(Digest.SHA256.hexdigest('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
            expect(Digest.SHA256.base64digest('abc')).toBe('ungWv48Bz+pBQUDeXa4iI7ADYaOWF3qctBD/YfIAFa0=');
            const raw = Digest.SHA256.digest('abc');
            expect(Buffer.isBuffer(raw)).toBe(true);
            expect(raw.toString('hex')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');

            expect(() => Digest.SHA256.digest()).toThrow('ArgumentError');
            expect(() => Digest.SHA256.hexdigest()).toThrow('ArgumentError');
            expect(() => Digest.SHA256.base64digest()).toThrow('ArgumentError');
            expect(() => Digest.SHA256.hexdigest(null)).toThrow('TypeError');

            const file_path = Path.join(tmp.path, 'data.bin');
            Fs.writeFileSync(file_path, 'abc', 'utf8');
            const inst = Digest.SHA256.file(file_path);
            expect(inst).toBeInstanceOf(Digest.SHA256);
            expect(inst.hexdigest()).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
        });

        it('reads non-destructively via copy() so update() can continue after digest/hexdigest/base64digest', function () {
            const d = new Digest.SHA256();
            expect(d.update('abc')).toBe(d);
            expect(d.hexdigest()).toBe(Digest.SHA256.hexdigest('abc'));
            expect(d.base64digest()).toBe(Digest.SHA256.base64digest('abc'));
            expect(d.digest().toString('hex')).toBe(Digest.SHA256.hexdigest('abc'));

            d.update('def');
            expect(d.hexdigest()).toBe(Digest.SHA256.hexdigest('abcdef'));
        });

        it('resets and computes when data argument is passed to digest/hexdigest/base64digest', function () {
            const d = Digest.SHA256.new().update('abc');
            expect(d.hexdigest('xyz')).toBe(Digest.SHA256.hexdigest('xyz'));
            expect(d.hexdigest()).toBe(Digest.SHA256.hexdigest(''));

            d.update('abc');
            expect(d.base64digest('xyz')).toBe(Digest.SHA256.base64digest('xyz'));
            expect(d.hexdigest()).toBe(Digest.SHA256.hexdigest(''));

            d.update('abc');
            expect(d.digest('xyz').toString('hex')).toBe(Digest.SHA256.hexdigest('xyz'));
            expect(d.hexdigest()).toBe(Digest.SHA256.hexdigest(''));
        });

        it('supports destructive bang methods digestBang, hexdigestBang, and base64digestBang', function () {
            const d = Digest.SHA256.new().update('abc');
            expect(d.hexdigestBang()).toBe(Digest.SHA256.hexdigest('abc'));
            expect(d.hexdigest()).toBe(Digest.SHA256.hexdigest(''));

            d.update('abc');
            expect(d.base64digestBang()).toBe(Digest.SHA256.base64digest('abc'));
            expect(d.hexdigest()).toBe(Digest.SHA256.hexdigest(''));

            d.update('abc');
            expect(d.digestBang().toString('hex')).toBe(Digest.SHA256.hexdigest('abc'));
            expect(d.hexdigest()).toBe(Digest.SHA256.hexdigest(''));
        });

        it('supports reset(), instance new(), file() on large files, toS(), inspect(), and isEqual()', function () {
            const d1 = Digest.SHA256.new().update('abc');
            const d2 = Digest.SHA256.new().update('abc');
            const d3 = Digest.SHA256.new().update('xyz');
            expect(d1.toS()).toBe(d1.hexdigest());
            expect(d1.inspect()).toBe(`#<Digest::SHA256: ${d1.hexdigest()}>`);
            expect(d1.isEqual(d2)).toBe(true);
            expect(d1.isEqual(d3)).toBe(false);
            expect(d1.isEqual(d1.hexdigest())).toBe(true);
            expect(d1.isEqual(123)).toBe(false);

            const fresh = d1.new();
            expect(fresh).toBeInstanceOf(Digest.SHA256);
            expect(fresh.hexdigest()).toBe(Digest.SHA256.hexdigest(''));

            expect(d1.reset()).toBe(d1);
            expect(d1.hexdigest()).toBe(Digest.SHA256.hexdigest(''));

            // Large (>65536 bytes) file streaming test
            const big_path = Path.join(tmp.path, 'large.bin');
            const big_buf = Buffer.alloc(150000, 0x41);
            Fs.writeFileSync(big_path, big_buf);
            const expected_big = Crypto.createHash('sha256').update(big_buf).digest('hex');
            expect(Digest.SHA256.new().file(big_path).hexdigest()).toBe(expected_big);
        });

        it('throws ENOENT for missing file and TypeError for non-string file path', function () {
            expect(() => Digest.SHA256.file(Path.join(tmp.path, 'missing.txt'))).toThrow(/ENOENT/);
            expect(() => Digest.SHA256.file(null)).toThrow('TypeError');
        });
    });
});
