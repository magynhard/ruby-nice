const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const SecureRandom = require('../src/ruby-nice/secure-random.js');

describe('SecureRandom', function () {
    describe('World 2 surface and browser compatibility', function () {
        it('attaches RubyNice.SecureRandom, has zero rb_* methods, and works without Node-only guard', function () {
            expect(RubyNice.SecureRandom).toBe(SecureRandom);
            const rb_props = Object.getOwnPropertyNames(SecureRandom).filter((k) => k.startsWith('rb_'));
            expect(rb_props).toEqual([]);

            const original_is_node = RubyNice.isRunningInNodeJs;
            RubyNice.isRunningInNodeJs = () => false;
            try {
                expect(SecureRandom.hex(4).length).toBe(8);
                expect(SecureRandom.uuid()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
            } finally {
                RubyNice.isRunningInNodeJs = original_is_node;
            }
        });

        it('works when static methods are destructured', function () {
            const { bytes, randomBytes, hex, base64, urlsafeBase64, alphanumeric, uuid, uuidV4, uuidV7, randomNumber, rand } = SecureRandom;
            expect(bytes(4).length).toBe(4);
            expect(randomBytes(4).length).toBe(4);
            expect(hex(4).length).toBe(8);
            expect(base64(3).length).toBe(4);
            expect(urlsafeBase64(3).length).toBe(4);
            expect(alphanumeric(5).length).toBe(5);
            expect(uuid().length).toBe(36);
            expect(uuidV4().length).toBe(36);
            expect(uuidV7().length).toBe(36);
            expect(typeof randomNumber()).toBe('number');
            expect(typeof rand()).toBe('number');
        });
    });

    describe('bytes() and randomBytes()', function () {
        it('returns Uint8Array of requested size and defaults to 16', function () {
            const b1 = SecureRandom.bytes();
            expect(b1).toBeInstanceOf(Uint8Array);
            expect(b1.length).toBe(16);

            const b2 = SecureRandom.randomBytes();
            expect(b2).toBeInstanceOf(Uint8Array);
            expect(b2.length).toBe(16);

            const b_null = SecureRandom.randomBytes(null);
            expect(b_null).toBeInstanceOf(Uint8Array);
            expect(b_null.length).toBe(16);

            expect(SecureRandom.bytes(0)).toEqual(new Uint8Array(0));
            expect(SecureRandom.randomBytes(0)).toEqual(new Uint8Array(0));
            expect(SecureRandom.bytes(32).length).toBe(32);
        });

        it('chunks buffers > 65536 bytes without hitting Web Crypto QuotaExceededError', function () {
            const spy = vi.spyOn(globalThis.crypto, 'getRandomValues');
            try {
                const large = SecureRandom.bytes(150000);
                expect(large).toBeInstanceOf(Uint8Array);
                expect(large.length).toBe(150000);
                // 150000 = 65536 + 65536 + 18928 -> 3 calls
                expect(spy).toHaveBeenCalledTimes(3);
                for (const call of spy.mock.calls) {
                    expect(call[0].byteLength).toBeLessThanOrEqual(65536);
                }
            } finally {
                spy.mockRestore();
            }

            const large_rb = SecureRandom.randomBytes(70000);
            expect(large_rb.length).toBe(70000);
        });

        it('throws ArgumentError on negative sizes and TypeError on invalid types', function () {
            expect(() => SecureRandom.bytes(-1)).toThrow(new Error('ArgumentError (negative string size (or size too big))'));
            expect(() => SecureRandom.randomBytes(-1)).toThrow(new Error('ArgumentError (negative string size (or size too big))'));
            expect(() => SecureRandom.bytes(null)).toThrow(new Error('TypeError (no implicit conversion of nil into Integer)'));
            expect(() => SecureRandom.bytes('3')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => SecureRandom.randomBytes('3')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => SecureRandom.bytes(NaN)).toThrow(new Error('TypeError (no implicit conversion of NaN into Integer)'));
        });

        it('throws NotImplementedError if Web Crypto is unavailable', function () {
            const original_crypto = globalThis.crypto;
            vi.stubGlobal('crypto', undefined);
            try {
                expect(() => SecureRandom.randomBytes(4)).toThrow(new Error('NotImplementedError (No random device)'));
            } finally {
                vi.stubGlobal('crypto', original_crypto);
            }
        });
    });

    describe('hex()', function () {
        it('returns 2*n lowercase hex characters (default n=16) and handles > 65536 bytes', function () {
            expect(SecureRandom.hex()).toMatch(/^[0-9a-f]{32}$/);
            expect(SecureRandom.hex(null)).toMatch(/^[0-9a-f]{32}$/);
            expect(SecureRandom.hex(0)).toBe('');
            expect(SecureRandom.hex(3.9)).toMatch(/^[0-9a-f]{6}$/);
            expect(SecureRandom.hex(70000).length).toBe(140000);
        });

        it('throws ArgumentError on negative n', function () {
            expect(() => SecureRandom.hex(-1)).toThrow(new Error('ArgumentError (negative string size (or size too big))'));
        });
    });

    describe('base64() and urlsafeBase64()', function () {
        it('base64() returns strict RFC 2045 Base64 with no newlines', function () {
            const s = SecureRandom.base64();
            expect(s).toMatch(/^[A-Za-z0-9+/]{22}==$/);
            expect(SecureRandom.base64(1)).toMatch(/^[A-Za-z0-9+/]{2}==$/);
            expect(SecureRandom.base64(2)).toMatch(/^[A-Za-z0-9+/]{3}=$/);
            expect(SecureRandom.base64(null).length).toBe(24);
            expect(SecureRandom.base64(0)).toBe('');
            const large = SecureRandom.base64(70000);
            expect(large.includes('\n')).toBe(false);
            expect(large.length).toBe(Math.ceil(70000 / 3) * 4);
            expect(() => SecureRandom.base64(-1)).toThrow(new Error('ArgumentError (negative string size (or size too big))'));
        });

        it('urlsafeBase64() omits padding by default and supports boolean or { padding } option', function () {
            const s = SecureRandom.urlsafeBase64();
            expect(s).toMatch(/^[A-Za-z0-9_-]{22}$/);
            expect(s.includes('=')).toBe(false);

            const padded_bool = SecureRandom.urlsafeBase64(16, true);
            expect(padded_bool).toMatch(/^[A-Za-z0-9_-]{22}==$/);

            const padded_obj = SecureRandom.urlsafeBase64(16, { padding: true });
            expect(padded_obj).toMatch(/^[A-Za-z0-9_-]{22}==$/);

            const unpadded_obj = SecureRandom.urlsafeBase64(16, { padding: false });
            expect(unpadded_obj).toMatch(/^[A-Za-z0-9_-]{22}$/);

            expect(SecureRandom.urlsafeBase64(null, true).length).toBe(24);
            expect(SecureRandom.urlsafeBase64(16, null).length).toBe(22);
            expect(SecureRandom.urlsafeBase64(16, 1).length).toBe(24);
            expect(SecureRandom.urlsafeBase64(0, true)).toBe('');
            expect(() => SecureRandom.urlsafeBase64(-1)).toThrow(new Error('ArgumentError (negative string size (or size too big))'));
        });
    });

    describe('alphanumeric()', function () {
        it('generates alphanumeric strings of length n with default or custom chars', function () {
            expect(SecureRandom.alphanumeric()).toMatch(/^[A-Za-z0-9]{16}$/);
            expect(SecureRandom.alphanumeric(null)).toMatch(/^[A-Za-z0-9]{16}$/);
            expect(SecureRandom.alphanumeric(0)).toBe('');
            expect(SecureRandom.alphanumeric(20, { chars: ['a', 'b'] })).toMatch(/^[ab]{20}$/);
            expect(SecureRandom.alphanumeric(5, { chars: ['x'] })).toBe('xxxxx');
            expect(SecureRandom.alphanumeric(10, { chars: ['α', 'β', '🚀'] })).toMatch(/^[αβ🚀]{10,}$/);
        });

        it('validates n, options, and chars', function () {
            expect(() => SecureRandom.alphanumeric(-1)).toThrow(new Error('ArgumentError (negative string size (or size too big))'));
            expect(() => SecureRandom.alphanumeric(5, { chars: [] })).toThrow(new Error('ArgumentError (chars must not be empty)'));
            expect(() => SecureRandom.alphanumeric(5, { chars: 'ab' })).toThrow(new Error('TypeError (no implicit conversion of string into Array)'));
            expect(() => SecureRandom.alphanumeric(5, 'bad')).toThrow(new Error('TypeError (no implicit conversion of string into Hash)'));
        });
    });

    describe('uuid(), uuidV4(), and uuidV7()', function () {
        it('uuid() and uuidV4() generate RFC 9562 v4 UUIDs (including fallback when randomUUID is absent)', function () {
            const v4_re = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
            expect(SecureRandom.uuid()).toMatch(v4_re);
            expect(SecureRandom.uuidV4()).toMatch(v4_re);

            const orig_random_uuid = globalThis.crypto.randomUUID;
            globalThis.crypto.randomUUID = undefined;
            try {
                expect(SecureRandom.uuid()).toMatch(v4_re);
            } finally {
                globalThis.crypto.randomUUID = orig_random_uuid;
            }
        });

        it('uuidV7() generates RFC 9562 v7 UUIDs with timestamp and optional extra_timestamp_bits', function () {
            const v7_re = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
            const before = Date.now();
            const id0 = SecureRandom.uuidV7();
            const after = Date.now();
            expect(id0).toMatch(v7_re);

            const hex_ms = id0.slice(0, 8) + id0.slice(9, 13);
            const parsed_ms = parseInt(hex_ms, 16);
            expect(parsed_ms).toBeGreaterThanOrEqual(before);
            expect(parsed_ms).toBeLessThanOrEqual(after);

            for (const bits of [0, 4, 8, 12]) {
                expect(SecureRandom.uuidV7({ extra_timestamp_bits: bits })).toMatch(v7_re);
            }

            const batch = [
                SecureRandom.uuidV7({ extra_timestamp_bits: 12 }),
                SecureRandom.uuidV7({ extra_timestamp_bits: 12 }),
                SecureRandom.uuidV7({ extra_timestamp_bits: 12 }),
            ];
            for (let i = 1; i < batch.length; ++i) {
                expect(batch[i] >= batch[i - 1]).toBe(true);
            }

            const orig_perf = globalThis.performance;
            vi.stubGlobal('performance', undefined);
            try {
                expect(SecureRandom.uuidV7()).toMatch(v7_re);
            } finally {
                vi.stubGlobal('performance', orig_perf);
            }
        });

        it('uuidV7() validates extra_timestamp_bits and options', function () {
            expect(() => SecureRandom.uuidV7({ extra_timestamp_bits: -1 })).toThrow(new Error('ArgumentError (extra_timestamp_bits must be in 0..12)'));
            expect(() => SecureRandom.uuidV7({ extra_timestamp_bits: 13 })).toThrow(new Error('ArgumentError (extra_timestamp_bits must be in 0..12)'));
            expect(() => SecureRandom.uuidV7({ extra_timestamp_bits: null })).toThrow(new Error("TypeError (can't convert nil into Integer)"));
            expect(() => SecureRandom.uuidV7({ extra_timestamp_bits: '1' })).toThrow(new Error('ArgumentError (invalid value for Integer(): 1)'));
            expect(() => SecureRandom.uuidV7('bad')).toThrow(new Error('TypeError (no implicit conversion of string into Hash)'));
        });
    });

    describe('randomNumber() and rand()', function () {
        it('supports omitted/0/null/negative limits returning float in [0, 1)', function () {
            for (const arg of [undefined, null, 0, 0.0, -1, -1.5]) {
                const v = arg === undefined ? SecureRandom.randomNumber() : SecureRandom.randomNumber(arg);
                expect(v).toBeGreaterThanOrEqual(0);
                expect(v).toBeLessThan(1);
            }
            const r = SecureRandom.rand();
            expect(r).toBeGreaterThanOrEqual(0);
            expect(r).toBeLessThan(1);
        });

        it('supports positive integers (including > 2^32) and positive floats', function () {
            for (let i = 0; i < 20; ++i) {
                const v = SecureRandom.randomNumber(10);
                expect(Number.isInteger(v)).toBe(true);
                expect(v).toBeGreaterThanOrEqual(0);
                expect(v).toBeLessThan(10);
            }
            expect(SecureRandom.randomNumber(1)).toBe(0);
            expect(SecureRandom.rand(1)).toBe(0);

            const big = SecureRandom.randomNumber(0x1_0000_0000 * 5);
            expect(Number.isInteger(big)).toBe(true);
            expect(big).toBeGreaterThanOrEqual(0);
            expect(big).toBeLessThan(0x1_0000_0000 * 5);

            const f = SecureRandom.randomNumber(2.5);
            expect(f).toBeGreaterThanOrEqual(0);
            expect(f).toBeLessThan(2.5);

            // Verify rejection sampling skips biased tail values (32-bit and 53-bit)
            let call_count_32 = 0;
            const orig_get_random = globalThis.crypto.getRandomValues.bind(globalThis.crypto);
            const spy32 = vi.spyOn(globalThis.crypto, 'getRandomValues').mockImplementation((arr) => {
                if (arr instanceof Uint32Array && arr.length === 1) {
                    call_count_32 += 1;
                    arr[0] = call_count_32 === 1 ? 0xffffffff : 5;
                    return arr;
                }
                if (arr instanceof Uint32Array && arr.length === 2) {
                    call_count_32 += 1;
                    if (call_count_32 === 3) {
                        arr[0] = 0xffffffff;
                        arr[1] = 0xffffffff;
                    } else {
                        arr[0] = 0;
                        arr[1] = 7;
                    }
                    return arr;
                }
                return orig_get_random(arr);
            });
            try {
                expect(SecureRandom.randomNumber(10)).toBe(5);
                expect(SecureRandom.randomNumber(0x1_0000_0000 * 3)).toBe(7);
            } finally {
                spy32.mockRestore();
            }
        });

        it('supports Range-like objects (integer, float, inclusive, exclusive, inverted)', function () {
            for (let i = 0; i < 20; ++i) {
                const inc = SecureRandom.randomNumber({ begin: 1, end: 6, excludeEnd: false });
                expect(Number.isInteger(inc)).toBe(true);
                expect(inc).toBeGreaterThanOrEqual(1);
                expect(inc).toBeLessThanOrEqual(6);

                const exc = SecureRandom.randomNumber({ begin: 1, end: 6, exclude_end: true });
                expect(Number.isInteger(exc)).toBe(true);
                expect(exc).toBeGreaterThanOrEqual(1);
                expect(exc).toBeLessThan(6);
            }

            const method_range = {
                getBegin: () => -5,
                getEnd: () => -5,
                isExcludeEnd: () => false,
            };
            expect(SecureRandom.randomNumber(method_range)).toBe(-5);

            const float_range = SecureRandom.randomNumber({ begin: 1.5, end: 2.5, excludeEnd: true });
            expect(float_range).toBeGreaterThanOrEqual(1.5);
            expect(float_range).toBeLessThan(2.5);

            const inverted = SecureRandom.randomNumber({ begin: 5, end: 1 });
            expect(inverted).toBeGreaterThanOrEqual(0);
            expect(inverted).toBeLessThan(1);

            const empty_exc = SecureRandom.randomNumber({ begin: 5, end: 5, excludeEnd: true });
            expect(empty_exc).toBeGreaterThanOrEqual(0);
            expect(empty_exc).toBeLessThan(1);
        });

        it('supports actual RubyNice.Range instances in randomNumber() and rand()', function () {
            const RubyNiceRange = require('../src/ruby-nice/range.js');
            const r_inc = RubyNiceRange.new(10, 15);
            const r_exc = RubyNiceRange.new(10, 15, true);
            for (let i = 0; i < 20; ++i) {
                const v_inc = SecureRandom.randomNumber(r_inc);
                expect(Number.isInteger(v_inc)).toBe(true);
                expect(v_inc).toBeGreaterThanOrEqual(10);
                expect(v_inc).toBeLessThanOrEqual(15);

                const v_exc = SecureRandom.rand(r_exc);
                expect(Number.isInteger(v_exc)).toBe(true);
                expect(v_exc).toBeGreaterThanOrEqual(10);
                expect(v_exc).toBeLessThan(15);
            }
            expect(SecureRandom.randomNumber(RubyNiceRange.new(7, 7))).toBe(7);
        });

        it('throws RangeError / ArgumentError on NaN, Infinity, open-ended ranges, and invalid types', function () {
            expect(() => SecureRandom.randomNumber(NaN)).toThrow(new Error('RangeError (Numerical argument out of domain)'));
            expect(() => SecureRandom.randomNumber(Infinity)).toThrow(new Error('RangeError (Numerical argument out of domain)'));
            expect(() => SecureRandom.randomNumber({ begin: 1, end: null })).toThrow(new Error('RangeError (Numerical argument out of domain)'));
            expect(() => SecureRandom.randomNumber({})).toThrow(new Error('ArgumentError (invalid argument)'));
            expect(() => SecureRandom.randomNumber('10')).toThrow(new Error('ArgumentError (invalid argument - 10)'));
        });
    });
});
