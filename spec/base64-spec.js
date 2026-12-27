const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const Base64 = require('../src/ruby-nice/base64.js');

describe('Base64', function () {
    describe('World 2 surface and browser compatibility', function () {
        it('attaches RubyNice.Base64, has zero rb_* methods, and works without Node-only guard', function () {
            expect(RubyNice.Base64).toBe(Base64);
            const rb_props = Object.getOwnPropertyNames(Base64).filter((k) => k.startsWith('rb_'));
            expect(rb_props).toEqual([]);

            const original_is_node = RubyNice.isRunningInNodeJs;
            RubyNice.isRunningInNodeJs = () => false;
            try {
                expect(Base64.strictEncode64('hi')).toBe('aGk=');
                expect(Base64.strictDecode64('aGk=')).toBe('hi');
            } finally {
                RubyNice.isRunningInNodeJs = original_is_node;
            }
        });

        it('works when static methods are destructured', function () {
            const { encode64, decode64, strictEncode64, strictDecode64, urlsafeEncode64, urlsafeDecode64 } = Base64;
            expect(encode64('a')).toBe('YQ==\n');
            expect(decode64('YQ==\n')).toBe('a');
            expect(strictEncode64('a')).toBe('YQ==');
            expect(strictDecode64('YQ==')).toBe('a');
            expect(urlsafeEncode64('a')).toBe('YQ==');
            expect(urlsafeDecode64('YQ')).toBe('a');
        });
    });

    describe('encode64() and decode64()', function () {
        it('encodes with 60-character line wrapping and trailing newline when non-empty', function () {
            expect(Base64.encode64('')).toBe('');
            expect(Base64.encode64(new Uint8Array(0))).toBe('');
            expect(Base64.encode64('Send reinforcements')).toBe('U2VuZCByZWluZm9yY2VtZW50cw==\n');
            expect(Base64.encode64('*'.repeat(45))).toBe('KioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioq\n');
            expect(Base64.encode64('*'.repeat(46))).toBe('KioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioq\nKg==\n');
            expect(Base64.encode64(new Uint8Array([0xfb, 0xef, 0xbe]))).toBe('++++\n');
            expect(Base64.encode64(new Uint8Array([0xff, 0xff, 0xff]))).toBe('////\n');
        });

        it('decodes RFC 2045 Base64 ignoring non-Base64 characters and padding errors', function () {
            expect(Base64.decode64('')).toBe('');
            expect(Base64.decode64('=')).toBe('');
            expect(Base64.decode64('==')).toBe('');
            expect(Base64.decode64('A')).toBe('');
            expect(Base64.decode64('U2VuZCByZWluZm9yY2VtZW50cw==\n')).toBe('Send reinforcements');
            expect(Base64.decode64('MDEyMzQ1Njc')).toBe('01234567');
            expect(Base64.decode64('MDEyMzQ1Njc=')).toBe('01234567');
            expect(Base64.decode64('MDEyMzQ1Njc==')).toBe('01234567');
            expect(Base64.decode64('!\n@MDEy\tMzQ1Njc=')).toBe('01234567');
            expect(Base64.decode64('MDEy=MzQ1')).toBe('012345');
            expect(Base64.decode64('MDEy==MzQ1')).toBe('012345');
            expect(Base64.decode64('AA=A')).toBe('\x00');
            expect(Base64.decode64('SGVsbG8=')).toBe('Hello');
            expect(Base64.decode64('SGVs🚀bG8=')).toBe('Hello');
            expect(Base64.decode64('SGVsbG8')).toBe('Hello');
            expect(Base64.decode64('YQ')).toBe('a');
            expect(Base64.decode64('U2VuZ\nA==')).toBe('Send');
        });

        it('round-trips UTF-8 strings including multi-byte Unicode and emoji', function () {
            const text = 'Héllo 世界 🚀\nLine 2';
            expect(Base64.decode64(Base64.encode64(text))).toBe(text);
            expect(Base64.strictDecode64(Base64.strictEncode64(text))).toBe(text);
            expect(Base64.urlsafeDecode64(Base64.urlsafeEncode64(text, { padding: false }))).toBe(text);
        });
    });

    describe('strictEncode64() and strictDecode64()', function () {
        it('encodes without line breaks or newlines', function () {
            expect(Base64.strictEncode64('')).toBe('');
            expect(Base64.strictEncode64('*')).toBe('Kg==');
            expect(Base64.strictEncode64('**')).toBe('Kio=');
            expect(Base64.strictEncode64('***')).toBe('Kioq');
            expect(Base64.strictEncode64('*'.repeat(46))).toBe('KioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKg==');
            expect(Base64.strictEncode64('\n\n\n')).toBe('CgoK');
        });

        it('decodes valid strict Base64 and rejects invalid input with ArgumentError', function () {
            expect(Base64.strictDecode64('')).toBe('');
            expect(Base64.strictDecode64('MDEyMzQ1Njc=')).toBe('01234567');
            expect(Base64.strictDecode64('Kg==')).toBe('*');
            expect(Base64.strictDecode64('Kio=')).toBe('**');
            expect(Base64.strictDecode64('Kioq')).toBe('***');

            const invalid_inputs = [
                '=',
                '==',
                '===',
                '====',
                'A===',
                'AB==',
                'AC=',
                'AA=A',
                'AAZ=',
                'AB=',
                'AAAA=',
                'AA==AA==',
                'MDEyMzQ1Njc',
                'MDEyMzQ1Njc==',
                '\n',
                '-',
                '_',
                'abc\ndef=',
                'ab!c',
            ];
            for (const bad of invalid_inputs) {
                expect(() => Base64.strictDecode64(bad)).toThrow(new Error('ArgumentError (invalid base64)'));
            }
        });
    });

    describe('urlsafeEncode64() and urlsafeDecode64()', function () {
        it('encodes using - and _ with padding by default or { padding: false }', function () {
            expect(Base64.urlsafeEncode64('')).toBe('');
            expect(Base64.urlsafeEncode64(new Uint8Array([0xfb, 0xef, 0xbe]))).toBe('----');
            expect(Base64.urlsafeEncode64(new Uint8Array([0xff, 0xff, 0xff]))).toBe('____');
            expect(Base64.urlsafeEncode64('*')).toBe('Kg==');
            expect(Base64.urlsafeEncode64('*', {})).toBe('Kg==');
            expect(Base64.urlsafeEncode64('*', { padding: true })).toBe('Kg==');
            expect(Base64.urlsafeEncode64('*', { padding: false })).toBe('Kg');
            expect(Base64.urlsafeEncode64('*', { padding: null })).toBe('Kg');
            expect(Base64.urlsafeEncode64('*', null)).toBe('Kg');
            expect(Base64.urlsafeEncode64('*', false)).toBe('Kg');
            expect(Base64.urlsafeEncode64('1234', { padding: false })).toBe('MTIzNA');
            expect(Base64.urlsafeEncode64('12345', { padding: false })).toBe('MTIzNDU');
        });

        it('decodes padded and unpadded URL-safe Base64 and rejects invalid inputs', function () {
            expect(Base64.urlsafeDecode64('')).toBe('');
            expect(Base64.urlsafeDecode64('MDEyMzQ1Njc')).toBe('01234567');
            expect(Base64.urlsafeDecode64('MDEyMzQ1Njc=')).toBe('01234567');
            expect(Base64.urlsafeDecode64('Kg')).toBe('*');
            expect(Base64.urlsafeDecode64('Kg==')).toBe('*');
            expect(Base64.urlsafeDecode64('SGVsbG8td29ybGRf')).toBe('Hello-world_');

            for (const bad of ['+', '/', '\n', 'a', 'A=', 'AA=', 'AB', 'MDEyMzQ1Njc==']) {
                expect(() => Base64.urlsafeDecode64(bad)).toThrow(new Error('ArgumentError (invalid base64)'));
            }
        });
    });

    describe('argument type validation', function () {
        it('throws TypeError / NoMethodError on invalid input types', function () {
            expect(() => Base64.encode64(null)).toThrow(new Error('TypeError (no implicit conversion of nil into String)'));
            expect(() => Base64.encode64(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
            expect(() => Base64.strictEncode64(null)).toThrow(new Error('TypeError (no implicit conversion of nil into String)'));
            expect(() => Base64.urlsafeEncode64('a', 'bad')).toThrow(new Error('TypeError (no implicit conversion of string into Hash)'));
            expect(() => Base64.decode64(null)).toThrow(new Error("NoMethodError (undefined method 'unpack1' for nil)"));
            expect(() => Base64.strictDecode64(null)).toThrow(new Error("NoMethodError (undefined method 'unpack1' for nil)"));
            expect(() => Base64.urlsafeDecode64(null)).toThrow(new Error("NoMethodError (undefined method 'end_with?' for nil)"));
            expect(() => Base64.strictDecode64(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
        });
    });
});
