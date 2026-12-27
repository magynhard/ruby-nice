const NATIVE_MATH_NAMES = [
    'acos', 'acosh', 'asin', 'asinh', 'atan', 'atan2', 'atanh', 'cbrt',
    'cos', 'cosh', 'exp', 'expm1', 'hypot', 'log', 'log10', 'log1p', 'log2',
    'sin', 'sinh', 'sqrt', 'tan', 'tanh',
];

const ADDED_MATH_NAMES = ['erf', 'erfc', 'frexp', 'gamma', 'ldexp', 'lgamma'];

const ALL_RUBY_MATH_NAMES = [...NATIVE_MATH_NAMES, ...ADDED_MATH_NAMES].sort();

// Capture native JS Math method references BEFORE loading math.js
const native_math_refs = {};
for (const name of NATIVE_MATH_NAMES) {
    native_math_refs[name] = globalThis.Math[name];
}

const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const RubyNiceMath = require('../src/ruby-nice/math.js');

describe('Math', function () {
    describe('constants, World 1/World 2 surface, and No-Override guard', function () {
        it('exposes RubyNice.Math.E and RubyNice.Math.PI matching Ruby 4.0', function () {
            expect(RubyNice.Math).toBe(RubyNiceMath);
            expect(RubyNiceMath.E).toBe(2.718281828459045);
            expect(RubyNiceMath.PI).toBe(3.141592653589793);
        });

        it('hybrid-patches globalThis.Math with all 28 rb_* mirrors and only the 6 missing direct methods', function () {
            expect(ALL_RUBY_MATH_NAMES.length).toBe(28);

            for (const name of ALL_RUBY_MATH_NAMES) {
                const rb_name = `rb_${name}`;
                expect(typeof RubyNiceMath[name]).toBe('function');
                expect(globalThis.Math[rb_name]).toBe(RubyNiceMath[name]);

                const rb_desc = Object.getOwnPropertyDescriptor(globalThis.Math, rb_name);
                expect(rb_desc).toBeDefined();
                expect(rb_desc.writable).toBe(true);
                expect(rb_desc.configurable).toBe(true);
                expect(rb_desc.enumerable).toBe(false);
            }

            for (const name of ADDED_MATH_NAMES) {
                expect(globalThis.Math[name]).toBe(RubyNiceMath[name]);
                const desc = Object.getOwnPropertyDescriptor(globalThis.Math, name);
                expect(desc).toBeDefined();
                expect(desc.writable).toBe(true);
                expect(desc.configurable).toBe(true);
                expect(desc.enumerable).toBe(false);
            }
        });

        it('leaves all 22 native JS Math methods 100% untouched (===)', function () {
            for (const name of NATIVE_MATH_NAMES) {
                expect(globalThis.Math[name]).toBe(native_math_refs[name]);
                expect(globalThis.Math[name]).not.toBe(RubyNiceMath[name]);
            }
        });

        it('exposes zero rb_* methods on World 2 RubyNice.Math and works without Node-only guard', function () {
            const rb_props = Object.getOwnPropertyNames(RubyNiceMath).filter((k) => k.startsWith('rb_'));
            expect(rb_props).toEqual([]);

            const original_is_node = RubyNice.isRunningInNodeJs;
            RubyNice.isRunningInNodeJs = () => false;
            try {
                expect(RubyNiceMath.sin(0)).toBe(0);
                expect(RubyNiceMath.erf(0)).toBe(0);
                expect(RubyNiceMath.log(8, 2)).toBe(3);
            } finally {
                RubyNice.isRunningInNodeJs = original_is_node;
            }
        });

        it('respects hasOwnProperty existence guard on a pre-populated target', function () {
            const pre_existing = function () { return 'existing'; };
            const mock_math = { erf: pre_existing };
            RubyNice.definePatchMethod(mock_math, 'erf', 'erf', RubyNiceMath.erf);
            expect(mock_math.erf).toBe(pre_existing);
            expect(mock_math.rb_erf).toBe(RubyNiceMath.erf);
        });
    });

    describe('argument validation (ArgumentError & TypeError)', function () {
        it('throws ArgumentError on wrong arity for unary and binary methods', function () {
            expect(() => RubyNiceMath.sin()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
            expect(() => RubyNiceMath.sin(1, 2)).toThrow(new Error('ArgumentError (wrong number of arguments (given 2, expected 1))'));
            expect(() => RubyNiceMath.atan2(1)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => RubyNiceMath.atan2(1, 2, 3)).toThrow(new Error('ArgumentError (wrong number of arguments (given 3, expected 2))'));
            expect(() => RubyNiceMath.hypot(3)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => RubyNiceMath.hypot(1, 2, 3)).toThrow(new Error('ArgumentError (wrong number of arguments (given 3, expected 2))'));
            expect(() => RubyNiceMath.ldexp(1)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => RubyNiceMath.log()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => RubyNiceMath.log(1, 2, 3)).toThrow(new Error('ArgumentError (wrong number of arguments (given 3, expected 1..2))'));
        });

        it('throws TypeError for non-numeric arguments', function () {
            expect(() => RubyNiceMath.sin(null)).toThrow(new Error("TypeError (can't convert nil into Float)"));
            expect(() => RubyNiceMath.sin('1')).toThrow(new Error("TypeError (can't convert string into Float)"));
            expect(() => RubyNiceMath.sin([])).toThrow(new Error("TypeError (can't convert Array into Float)"));
            expect(() => RubyNiceMath.log(8, '2')).toThrow(new Error("TypeError (can't convert string into Float)"));
            expect(() => RubyNiceMath.atan2(1, null)).toThrow(new Error("TypeError (can't convert nil into Float)"));
        });
    });

    describe('trigonometric, hyperbolic, and root functions', function () {
        it('acos() matches Ruby 4.0 and throws Math::DomainError outside [-1, 1]', function () {
            expect(RubyNiceMath.acos(0)).toBeCloseTo(1.5707963267948966, 15);
            expect(RubyNiceMath.acos(1)).toBe(0);
            expect(RubyNiceMath.acos(-1)).toBe(RubyNiceMath.PI);
            expect(Number.isNaN(RubyNiceMath.acos(NaN))).toBe(true);
            expect(() => RubyNiceMath.acos(1.5)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - acos)'));
            expect(() => RubyNiceMath.acos(-1.5)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - acos)'));
            expect(globalThis.Math.rb_acos(1)).toBe(0);
        });

        it('acosh() matches Ruby 4.0 and throws Math::DomainError for x < 1', function () {
            expect(RubyNiceMath.acosh(1)).toBe(0);
            expect(RubyNiceMath.acosh(2)).toBeCloseTo(1.3169578969248166, 15);
            expect(RubyNiceMath.acosh(Infinity)).toBe(Infinity);
            expect(Number.isNaN(RubyNiceMath.acosh(NaN))).toBe(true);
            expect(() => RubyNiceMath.acosh(0.5)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - acosh)'));
            expect(globalThis.Math.rb_acosh(1)).toBe(0);
        });

        it('asin() matches Ruby 4.0 and throws Math::DomainError outside [-1, 1]', function () {
            expect(RubyNiceMath.asin(0)).toBe(0);
            expect(RubyNiceMath.asin(1)).toBeCloseTo(1.5707963267948966, 15);
            expect(RubyNiceMath.asin(-1)).toBeCloseTo(-1.5707963267948966, 15);
            expect(Number.isNaN(RubyNiceMath.asin(NaN))).toBe(true);
            expect(() => RubyNiceMath.asin(1.1)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - asin)'));
            expect(() => RubyNiceMath.asin(-1.1)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - asin)'));
            expect(globalThis.Math.rb_asin(0)).toBe(0);
        });

        it('asinh(), atan(), atan2() match Ruby 4.0', function () {
            expect(RubyNiceMath.asinh(0)).toBe(0);
            expect(RubyNiceMath.asinh(1)).toBeCloseTo(0.881373587019543, 15);
            expect(RubyNiceMath.asinh(-1)).toBeCloseTo(-0.881373587019543, 15);
            expect(RubyNiceMath.atan(0)).toBe(0);
            expect(RubyNiceMath.atan(1)).toBeCloseTo(0.7853981633974483, 15);
            expect(RubyNiceMath.atan(Infinity)).toBeCloseTo(1.5707963267948966, 15);
            expect(RubyNiceMath.atan(-Infinity)).toBeCloseTo(-1.5707963267948966, 15);
            expect(RubyNiceMath.atan2(1, 1)).toBeCloseTo(0.7853981633974483, 15);
            expect(RubyNiceMath.atan2(-0.0, -1.0)).toBe(-RubyNiceMath.PI);
            expect(globalThis.Math.rb_asinh(0)).toBe(0);
            expect(globalThis.Math.rb_atan(0)).toBe(0);
            expect(globalThis.Math.rb_atan2(-0.0, -1.0)).toBe(-RubyNiceMath.PI);
        });

        it('atanh() matches Ruby 4.0 and throws Math::DomainError outside [-1, 1]', function () {
            expect(RubyNiceMath.atanh(0)).toBe(0);
            expect(RubyNiceMath.atanh(0.5)).toBeCloseTo(0.5493061443340548, 15);
            expect(RubyNiceMath.atanh(1)).toBe(Infinity);
            expect(RubyNiceMath.atanh(-1)).toBe(-Infinity);
            expect(Number.isNaN(RubyNiceMath.atanh(NaN))).toBe(true);
            expect(() => RubyNiceMath.atanh(1.5)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - atanh)'));
            expect(() => RubyNiceMath.atanh(-1.5)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - atanh)'));
            expect(globalThis.Math.rb_atanh(1)).toBe(Infinity);
        });

        it('cos(), cosh(), sin(), sinh(), tan(), tanh(), cbrt(), hypot() match Ruby 4.0', function () {
            expect(RubyNiceMath.cos(0)).toBe(1);
            expect(RubyNiceMath.cos(RubyNiceMath.PI)).toBe(-1);
            expect(RubyNiceMath.cosh(0)).toBe(1);
            expect(RubyNiceMath.cosh(1)).toBeCloseTo(1.5430806348152437, 15);
            expect(RubyNiceMath.sin(0)).toBe(0);
            expect(RubyNiceMath.sin(RubyNiceMath.PI / 2)).toBe(1);
            expect(RubyNiceMath.sinh(0)).toBe(0);
            expect(RubyNiceMath.sinh(1)).toBeCloseTo(1.1752011936438014, 15);
            expect(RubyNiceMath.tan(0)).toBe(0);
            expect(RubyNiceMath.tanh(0)).toBe(0);
            expect(RubyNiceMath.cbrt(27)).toBe(3);
            expect(RubyNiceMath.cbrt(-8)).toBe(-2);
            expect(Object.is(RubyNiceMath.cbrt(-0), -0)).toBe(true);
            expect(RubyNiceMath.hypot(3, 4)).toBe(5);

            expect(globalThis.Math.rb_cos(0)).toBe(1);
            expect(globalThis.Math.rb_cosh(0)).toBe(1);
            expect(globalThis.Math.rb_sin(0)).toBe(0);
            expect(globalThis.Math.rb_sinh(0)).toBe(0);
            expect(globalThis.Math.rb_tan(0)).toBe(0);
            expect(globalThis.Math.rb_tanh(0)).toBe(0);
            expect(globalThis.Math.rb_cbrt(27)).toBe(3);
            expect(globalThis.Math.rb_hypot(3, 4)).toBe(5);
        });

        it('sqrt() normalizes -0.0 to +0.0 and throws Math::DomainError for negative x', function () {
            expect(RubyNiceMath.sqrt(9)).toBe(3);
            expect(Object.is(RubyNiceMath.sqrt(-0), 0)).toBe(true);
            expect(Number.isNaN(RubyNiceMath.sqrt(NaN))).toBe(true);
            expect(() => RubyNiceMath.sqrt(-1)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - sqrt)'));
            expect(Object.is(globalThis.Math.rb_sqrt(-0), 0)).toBe(true);
        });
    });

    describe('exponential and logarithmic functions', function () {
        it('exp() and expm1() match Ruby 4.0', function () {
            expect(RubyNiceMath.exp(0)).toBe(1);
            expect(RubyNiceMath.exp(1)).toBeCloseTo(RubyNiceMath.E, 15);
            expect(RubyNiceMath.expm1(0)).toBe(0);
            expect(RubyNiceMath.expm1(1e-10)).toBeCloseTo(1.00000000005e-10, 20);
            expect(globalThis.Math.rb_exp(0)).toBe(1);
            expect(globalThis.Math.rb_expm1(0)).toBe(0);
        });

        it('log(x, base) matches Ruby 4.0 across 1-arg, 2-arg, special values, and DomainError', function () {
            expect(RubyNiceMath.log(1)).toBe(0);
            expect(RubyNiceMath.log(RubyNiceMath.E)).toBe(1);
            expect(RubyNiceMath.log(8, 2)).toBe(3);
            expect(RubyNiceMath.log(1000, 10)).toBe(3);
            expect(RubyNiceMath.log(27, 3)).toBeCloseTo(3, 15);

            expect(Number.isNaN(RubyNiceMath.log(8, 1))).toBe(true);
            expect(Number.isNaN(RubyNiceMath.log(1, 1))).toBe(true);
            expect(RubyNiceMath.log(0, 1)).toBe(-Infinity);

            expect(Object.is(RubyNiceMath.log(Infinity, 0), -0)).toBe(true);
            expect(Object.is(RubyNiceMath.log(1, 0), -0)).toBe(true);
            expect(Object.is(RubyNiceMath.log(NaN, 0), -0)).toBe(true);
            expect(Number.isNaN(RubyNiceMath.log(0, 0))).toBe(true);

            expect(RubyNiceMath.log(0, NaN)).toBe(-Infinity);
            expect(Number.isNaN(RubyNiceMath.log(1, NaN))).toBe(true);
            expect(Object.is(RubyNiceMath.log(0.5, Infinity), 0)).toBe(true);
            expect(Object.is(globalThis.Math.rb_log(0.5, Infinity), 0)).toBe(true);
            expect(RubyNiceMath.log(0, Infinity)).toBe(-Infinity);
            expect(Number.isNaN(RubyNiceMath.log(Infinity, Infinity))).toBe(true);
            expect(Number.isNaN(RubyNiceMath.log(NaN))).toBe(true);

            expect(() => RubyNiceMath.log(-1)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - log)'));
            expect(() => RubyNiceMath.log(8, -2)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - log)'));
            expect(globalThis.Math.rb_log(8, 2)).toBe(3);
        });

        it('log10(), log1p(), log2() match Ruby 4.0 and throw Math::DomainError out of domain', function () {
            expect(RubyNiceMath.log10(1000)).toBe(3);
            expect(RubyNiceMath.log10(0)).toBe(-Infinity);
            expect(Number.isNaN(RubyNiceMath.log10(NaN))).toBe(true);
            expect(() => RubyNiceMath.log10(-1)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - log10)'));

            expect(RubyNiceMath.log1p(0)).toBe(0);
            expect(RubyNiceMath.log1p(-1)).toBe(-Infinity);
            expect(Number.isNaN(RubyNiceMath.log1p(NaN))).toBe(true);
            expect(() => RubyNiceMath.log1p(-2)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - log1p)'));

            expect(RubyNiceMath.log2(8)).toBe(3);
            expect(RubyNiceMath.log2(0)).toBe(-Infinity);
            expect(Number.isNaN(RubyNiceMath.log2(NaN))).toBe(true);
            expect(() => RubyNiceMath.log2(-1)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - log2)'));

            expect(globalThis.Math.rb_log10(1000)).toBe(3);
            expect(globalThis.Math.rb_log1p(0)).toBe(0);
            expect(globalThis.Math.rb_log2(8)).toBe(3);
        });
    });

    describe('frexp() and ldexp()', function () {
        it('frexp() decomposes zero, negative zero, infinities, NaN, normal, and subnormal numbers', function () {
            const z = RubyNiceMath.frexp(0);
            expect(Object.is(z[0], 0)).toBe(true);
            expect(z[1]).toBe(0);

            const nz = RubyNiceMath.frexp(-0);
            expect(Object.is(nz[0], -0)).toBe(true);
            expect(nz[1]).toBe(0);

            expect(RubyNiceMath.frexp(Infinity)).toEqual([Infinity, 0]);
            expect(RubyNiceMath.frexp(-Infinity)).toEqual([-Infinity, 0]);
            const nan_res = RubyNiceMath.frexp(NaN);
            expect(Number.isNaN(nan_res[0])).toBe(true);
            expect(nan_res[1]).toBe(0);

            expect(RubyNiceMath.frexp(1024)).toEqual([0.5, 11]);
            expect(RubyNiceMath.frexp(-1024)).toEqual([-0.5, 11]);
            expect(RubyNiceMath.frexp(12.34)).toEqual([0.77125, 4]);
            expect(RubyNiceMath.frexp(5e-324)).toEqual([0.5, -1073]);
            expect(globalThis.Math.frexp(1024)).toEqual([0.5, 11]);
            expect(globalThis.Math.rb_frexp(5e-324)).toEqual([0.5, -1073]);
        });

        it('ldexp() scales numbers including subnormals and enforces 32-bit RangeError bounds', function () {
            expect(RubyNiceMath.ldexp(0.5, 11)).toBe(1024);
            expect(Object.is(RubyNiceMath.ldexp(0, 10), 0)).toBe(true);
            expect(Object.is(RubyNiceMath.ldexp(-0, 10), -0)).toBe(true);
            expect(RubyNiceMath.ldexp(Infinity, -10)).toBe(Infinity);
            expect(RubyNiceMath.ldexp(-Infinity, 10)).toBe(-Infinity);
            expect(Number.isNaN(RubyNiceMath.ldexp(NaN, 5))).toBe(true);
            expect(RubyNiceMath.ldexp(5e-324, 2048)).toBe(1.596672247627776e+293);
            expect(RubyNiceMath.ldexp(1.0, 2147483647)).toBe(Infinity);
            expect(RubyNiceMath.ldexp(1.0, -2147483648)).toBe(0);

            expect(() => RubyNiceMath.ldexp(1.0, 2147483648)).toThrow(
                new Error("RangeError (integer 2147483648 too big to convert to 'int')")
            );
            expect(() => RubyNiceMath.ldexp(1.0, -2147483649)).toThrow(
                new Error("RangeError (integer -2147483649 too small to convert to 'int')")
            );
            expect(() => RubyNiceMath.ldexp(1.0, Infinity)).toThrow(
                new Error('RangeError (float Inf out of range of integer)')
            );
            expect(() => RubyNiceMath.ldexp(1.0, -Infinity)).toThrow(
                new Error('RangeError (float -Inf out of range of integer)')
            );
            expect(() => RubyNiceMath.ldexp(1.0, NaN)).toThrow(
                new Error('RangeError (float NaN out of range of integer)')
            );
            expect(globalThis.Math.ldexp(0.5, 11)).toBe(1024);
            expect(globalThis.Math.rb_ldexp(0.5, 11)).toBe(1024);
        });
    });

    describe('erf() and erfc()', function () {
        it('erf() matches Ruby 4.0 across zero, negative zero, infinities, NaN, and real inputs', function () {
            expect(Object.is(RubyNiceMath.erf(0), 0)).toBe(true);
            expect(Object.is(RubyNiceMath.erf(-0), -0)).toBe(true);
            expect(RubyNiceMath.erf(Infinity)).toBe(1);
            expect(RubyNiceMath.erf(-Infinity)).toBe(-1);
            expect(Number.isNaN(RubyNiceMath.erf(NaN))).toBe(true);
            expect(RubyNiceMath.erf(0.2)).toBeCloseTo(0.22270258921047847, 14);
            expect(Math.abs(RubyNiceMath.erf(1e-20) - 1.1283791670955125e-20) / 1.1283791670955125e-20).toBeLessThan(1e-12);
            expect(RubyNiceMath.erf(1)).toBeCloseTo(0.8427007929497149, 14);
            expect(RubyNiceMath.erf(-1)).toBeCloseTo(-0.8427007929497149, 14);
            expect(RubyNiceMath.erf(3.5)).toBeCloseTo(0.9999992569016276, 14);
            expect(RubyNiceMath.erf(5)).toBeCloseTo(0.9999999999984626, 11);
            expect(RubyNiceMath.erf(10)).toBe(1);
            expect(globalThis.Math.erf(1)).toBeCloseTo(0.8427007929497149, 14);
            expect(globalThis.Math.rb_erf(1)).toBeCloseTo(0.8427007929497149, 14);
        });

        it('erfc() matches Ruby 4.0 including extreme tail values without cancellation', function () {
            expect(RubyNiceMath.erfc(0)).toBe(1);
            expect(RubyNiceMath.erfc(-0)).toBe(1);
            expect(RubyNiceMath.erfc(Infinity)).toBe(0);
            expect(RubyNiceMath.erfc(-Infinity)).toBe(2);
            expect(Number.isNaN(RubyNiceMath.erfc(NaN))).toBe(true);
            expect(RubyNiceMath.erfc(0.2)).toBeCloseTo(0.7772974107895215, 14);
            expect(RubyNiceMath.erfc(1)).toBeCloseTo(0.15729920705028513, 14);
            expect(RubyNiceMath.erfc(-1)).toBeCloseTo(1.842700792949715, 14);
            expect(RubyNiceMath.erfc(3.5)).toBeCloseTo(7.430983723414128e-7, 14);
            expect(RubyNiceMath.erfc(5)).toBeCloseTo(1.5374597944280351e-12, 14);
            expect(RubyNiceMath.erfc(-5)).toBeCloseTo(2 - 1.5374597944280351e-12, 12);
            expect(Math.abs(RubyNiceMath.erfc(10) - 2.088487583762545e-45) / 2.088487583762545e-45).toBeLessThan(1e-12);
            expect(Math.abs(RubyNiceMath.erfc(26) - 5.663192408856143e-296) / 5.663192408856143e-296).toBeLessThan(1e-11);
            expect(RubyNiceMath.erfc(28)).toBe(0);
            expect(globalThis.Math.erfc(0)).toBe(1);
            expect(globalThis.Math.rb_erfc(0)).toBe(1);
        });
    });

    describe('gamma() and lgamma()', function () {
        it('gamma() matches Ruby 4.0 across positive, negative non-integer, extreme reflection, and error cases', function () {
            expect(RubyNiceMath.gamma(1)).toBe(1);
            expect(RubyNiceMath.gamma(5)).toBe(24);
            expect(RubyNiceMath.gamma(0.5)).toBeCloseTo(1.772453850905516, 13);
            expect(RubyNiceMath.gamma(0.25)).toBeCloseTo(3.625609908221908, 13);
            expect(RubyNiceMath.gamma(0)).toBe(Infinity);
            expect(RubyNiceMath.gamma(-0)).toBe(-Infinity);
            expect(RubyNiceMath.gamma(-0.5)).toBeCloseTo(-3.5449077018110318, 12);
            expect(RubyNiceMath.gamma(-1.5)).toBeCloseTo(2.363271801207355, 12);
            const g_neg_large = RubyNiceMath.gamma(-171.5);
            expect(Math.abs(g_neg_large - 1.9316265431712e-310) / 1.9316265431712e-310).toBeLessThan(1e-9);
            const g_neg_tiny = RubyNiceMath.gamma(-1e-300);
            expect(Math.abs(g_neg_tiny - (-9.999999999999999e+299)) / 1e300).toBeLessThan(1e-12);
            expect(RubyNiceMath.gamma(-5e-324)).toBe(-Infinity);
            expect(RubyNiceMath.gamma(Infinity)).toBe(Infinity);
            expect(Math.abs(RubyNiceMath.gamma(171) - 7.257415615307999e+306) / 7.257415615307999e+306).toBeLessThan(1e-11);
            expect(RubyNiceMath.gamma(200)).toBe(Infinity);
            expect(Number.isNaN(RubyNiceMath.gamma(NaN))).toBe(true);

            expect(() => RubyNiceMath.gamma(-1)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - gamma)'));
            expect(() => RubyNiceMath.gamma(-2)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - gamma)'));
            expect(() => RubyNiceMath.gamma(-Infinity)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - gamma)'));
            expect(globalThis.Math.gamma(5)).toBe(24);
            expect(globalThis.Math.rb_gamma(5)).toBe(24);
        });

        it('lgamma() matches Ruby 4.0 including negative integers returning [Infinity, 1] and signs', function () {
            expect(RubyNiceMath.lgamma(1)).toEqual([0, 1]);
            expect(RubyNiceMath.lgamma(2)).toEqual([0, 1]);
            const lg5 = RubyNiceMath.lgamma(5);
            expect(lg5[0]).toBeCloseTo(3.1780538303479458, 13);
            expect(lg5[1]).toBe(1);

            const lg_quarter = RubyNiceMath.lgamma(0.25);
            expect(lg_quarter[0]).toBeCloseTo(1.2880225246980774, 13);
            expect(lg_quarter[1]).toBe(1);

            expect(RubyNiceMath.lgamma(0)).toEqual([Infinity, 1]);
            expect(RubyNiceMath.lgamma(-0)).toEqual([Infinity, -1]);
            expect(RubyNiceMath.lgamma(-1)).toEqual([Infinity, 1]);
            expect(RubyNiceMath.lgamma(-2)).toEqual([Infinity, 1]);
            expect(RubyNiceMath.lgamma(Infinity)).toEqual([Infinity, 1]);

            const lg_nan = RubyNiceMath.lgamma(NaN);
            expect(Number.isNaN(lg_nan[0])).toBe(true);
            expect(lg_nan[1]).toBe(1);

            const lg_neg_half = RubyNiceMath.lgamma(-0.5);
            expect(lg_neg_half[0]).toBeCloseTo(1.2655121234846454, 12);
            expect(lg_neg_half[1]).toBe(-1);

            const lg_neg_one_half = RubyNiceMath.lgamma(-1.5);
            expect(lg_neg_one_half[0]).toBeCloseTo(0.8600470153764809, 12);
            expect(lg_neg_one_half[1]).toBe(1);

            const lg_neg_two_half = RubyNiceMath.lgamma(-2.5);
            expect(lg_neg_two_half[0]).toBeCloseTo(-0.05624371649767407, 12);
            expect(lg_neg_two_half[1]).toBe(-1);

            const lg_neg_subnormal = RubyNiceMath.lgamma(-5e-324);
            expect(lg_neg_subnormal[0]).toBeCloseTo(744.4400719213812, 10);
            expect(lg_neg_subnormal[1]).toBe(-1);
            const lg_math_subnormal = globalThis.Math.lgamma(-5e-324);
            expect(lg_math_subnormal[0]).toBeCloseTo(744.4400719213812, 10);
            expect(lg_math_subnormal[1]).toBe(-1);

            const lg_neg_tiny1 = RubyNiceMath.lgamma(-1e-315);
            expect(lg_neg_tiny1[0]).toBeCloseTo(725.3143042946427, 10);
            expect(lg_neg_tiny1[1]).toBe(-1);

            const lg_neg_tiny2 = RubyNiceMath.lgamma(-1e-12);
            expect(lg_neg_tiny2[0]).toBeCloseTo(27.631021115929123, 10);
            expect(lg_neg_tiny2[1]).toBe(-1);

            expect(() => RubyNiceMath.lgamma(-Infinity)).toThrow(new Error('Math::DomainError (Numerical argument is out of domain - lgamma)'));
            expect(globalThis.Math.lgamma(1)).toEqual([0, 1]);
            expect(globalThis.Math.rb_lgamma(-1)).toEqual([Infinity, 1]);
        });
    });
});
