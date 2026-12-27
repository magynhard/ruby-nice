const native_number_methods = {
    toExponential: Number.prototype.toExponential,
    toFixed: Number.prototype.toFixed,
    toLocaleString: Number.prototype.toLocaleString,
    toPrecision: Number.prototype.toPrecision,
    toString: Number.prototype.toString,
    valueOf: Number.prototype.valueOf,
};

describe('Number', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/number.js');
    });

    describe('timesWithIndex()', function () {
        it('function is defined', function () {
            expect(typeof (3).timesWithIndex).toEqual('function');
            expect(typeof (3.3).timesWithIndex).toEqual('function');
        });
        it('breaks inside the loop', function () {
            const sample = 5;
            let collection = [];
            sample.timesWithIndex((index) => {
                collection.push('A');
                if (index === 2) return false;
            });
            expect(collection).toEqual(['A', 'A', 'A']);
        });
        it('loops over all elements', function () {
            const sample = 7;
            let collection = [];
            sample.timesWithIndex((index) => {
                collection.push('B');
            });
            expect(collection).toEqual(['B', 'B', 'B', 'B', 'B', 'B', 'B']);
        });
        it('throws ArgumentError when callback is missing', function () {
            expect(() => (3).timesWithIndex()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
        });
        it('throws TypeError when callback is not a function', function () {
            expect(() => (3).timesWithIndex('nope')).toThrow(new Error('TypeError (expected a function, got string)'));
        });
    });

    describe('isEven()', function () {
        it('function is defined', function () {
            expect(typeof (4).isEven).toEqual('function');
        });
        it('"4.even?" → true', function () {
            expect((4).isEven()).toBe(true);
        });
        it('"(-4).even?" → true', function () {
            expect((-4).isEven()).toBe(true);
        });
        it('"0.even?" → true', function () {
            expect((0).isEven()).toBe(true);
            expect((-0).isEven()).toBe(true);
        });
        it('"(-3).even?" → false', function () {
            expect((-3).isEven()).toBe(false);
            expect((3).isEven()).toBe(false);
        });
        it('"4.5.even?" → throws NoMethodError for non-integer Float', function () {
            expect(() => (4.5).isEven()).toThrow(new Error("NoMethodError (undefined method 'isEven' for an instance of Float)"));
            expect(() => NaN.isEven()).toThrow(new Error("NoMethodError (undefined method 'isEven' for an instance of Float)"));
            expect(() => Infinity.isEven()).toThrow(new Error("NoMethodError (undefined method 'isEven' for an instance of Float)"));
        });
    });

    describe('isOdd()', function () {
        it('function is defined', function () {
            expect(typeof (3).isOdd).toEqual('function');
        });
        it('"3.odd?" → true', function () {
            expect((3).isOdd()).toBe(true);
        });
        it('"(-3).odd?" → true', function () {
            expect((-3).isOdd()).toBe(true);
        });
        it('"0.odd?" → false', function () {
            expect((0).isOdd()).toBe(false);
            expect((-0).isOdd()).toBe(false);
        });
        it('"4.odd?" → false', function () {
            expect((4).isOdd()).toBe(false);
            expect((-4).isOdd()).toBe(false);
        });
        it('"3.5.odd?" → throws NoMethodError for non-integer Float', function () {
            expect(() => (3.5).isOdd()).toThrow(new Error("NoMethodError (undefined method 'isOdd' for an instance of Float)"));
            expect(() => NaN.isOdd()).toThrow(new Error("NoMethodError (undefined method 'isOdd' for an instance of Float)"));
            expect(() => (-Infinity).isOdd()).toThrow(new Error("NoMethodError (undefined method 'isOdd' for an instance of Float)"));
        });
    });

    describe('isZero()', function () {
        it('function is defined', function () {
            expect(typeof (0).isZero).toEqual('function');
        });
        it('"0.zero?" → true', function () {
            expect((0).isZero()).toBe(true);
        });
        it('"(-0.0).zero?" → true', function () {
            expect((-0).isZero()).toBe(true);
        });
        it('"1.zero?" and "0.5.zero?" → false', function () {
            expect((1).isZero()).toBe(false);
            expect((-1).isZero()).toBe(false);
            expect((0.5).isZero()).toBe(false);
        });
        it('"Float::NAN.zero?" and "Float::INFINITY.zero?" → false', function () {
            expect(NaN.isZero()).toBe(false);
            expect(Infinity.isZero()).toBe(false);
            expect((-Infinity).isZero()).toBe(false);
        });
    });

    describe('isPositive()', function () {
        it('function is defined', function () {
            expect(typeof (1).isPositive).toEqual('function');
        });
        it('"1.positive?" and "Float::INFINITY.positive?" → true', function () {
            expect((1).isPositive()).toBe(true);
            expect((0.1).isPositive()).toBe(true);
            expect(Infinity.isPositive()).toBe(true);
        });
        it('"0.positive?", "(-0.0).positive?", "(-1).positive?", "Float::NAN.positive?" → false', function () {
            expect((0).isPositive()).toBe(false);
            expect((-0).isPositive()).toBe(false);
            expect((-1).isPositive()).toBe(false);
            expect((-0.1).isPositive()).toBe(false);
            expect((-Infinity).isPositive()).toBe(false);
            expect(NaN.isPositive()).toBe(false);
        });
    });

    describe('isNegative()', function () {
        it('function is defined', function () {
            expect(typeof (-1).isNegative).toEqual('function');
        });
        it('"(-1).negative?" and "(-Float::INFINITY).negative?" → true', function () {
            expect((-1).isNegative()).toBe(true);
            expect((-0.1).isNegative()).toBe(true);
            expect((-Infinity).isNegative()).toBe(true);
        });
        it('"0.negative?", "(-0.0).negative?", "1.negative?", "Float::NAN.negative?" → false', function () {
            expect((0).isNegative()).toBe(false);
            expect((-0).isNegative()).toBe(false);
            expect((1).isNegative()).toBe(false);
            expect((0.1).isNegative()).toBe(false);
            expect(Infinity.isNegative()).toBe(false);
            expect(NaN.isNegative()).toBe(false);
        });
    });

    describe('upto()', function () {
        it('function is defined', function () {
            expect(typeof (3).upto).toEqual('function');
        });
        it('"3.upto(5).to_a" → [3, 4, 5] and returns 3', function () {
            const collected = [];
            const ret = (3).upto(5, (i) => collected.push(i));
            expect(collected).toEqual([3, 4, 5]);
            expect(ret).toBe(3);
        });
        it('"(-2).upto(1).to_a" → [-2, -1, 0, 1]', function () {
            const collected = [];
            const ret = (-2).upto(1, (i) => collected.push(i));
            expect(collected).toEqual([-2, -1, 0, 1]);
            expect(ret).toBe(-2);
        });
        it('"3.upto(5.5).to_a" → [3, 4, 5]', function () {
            const collected = [];
            (3).upto(5.5, (i) => collected.push(i));
            expect(collected).toEqual([3, 4, 5]);
        });
        it('"5.upto(3).to_a" → [] and returns 5', function () {
            const collected = [];
            const ret = (5).upto(3, (i) => collected.push(i));
            expect(collected).toEqual([]);
            expect(ret).toBe(5);
        });
        it('breaks on return false and returns starting integer', function () {
            const collected = [];
            const ret = (3).upto(6, (i) => {
                collected.push(i);
                if (i === 4) return false;
            });
            expect(collected).toEqual([3, 4]);
            expect(ret).toBe(3);
        });
        it('throws NoMethodError on non-integer Float, NaN, Infinity', function () {
            expect(() => (3.5).upto(5, () => {})).toThrow(new Error("NoMethodError (undefined method 'upto' for an instance of Float)"));
            expect(() => NaN.upto(5, () => {})).toThrow(new Error("NoMethodError (undefined method 'upto' for an instance of Float)"));
            expect(() => Infinity.upto(5, () => {})).toThrow(new Error("NoMethodError (undefined method 'upto' for an instance of Float)"));
        });
        it('throws ArgumentError / TypeError on missing or invalid arguments', function () {
            expect(() => (3).upto()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 2))'));
            expect(() => (3).upto(5)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => (3).upto('a', () => {})).toThrow(new Error('ArgumentError (comparison of Integer with string failed)'));
            expect(() => (3).upto(NaN, () => {})).toThrow(new Error('ArgumentError (comparison of Integer with NaN failed)'));
            expect(() => (3).upto(5, 'nope')).toThrow(new Error('TypeError (expected a function, got string)'));
        });
    });

    describe('downto()', function () {
        it('function is defined', function () {
            expect(typeof (5).downto).toEqual('function');
        });
        it('"5.downto(3).to_a" → [5, 4, 3] and returns 5', function () {
            const collected = [];
            const ret = (5).downto(3, (i) => collected.push(i));
            expect(collected).toEqual([5, 4, 3]);
            expect(ret).toBe(5);
        });
        it('"1.downto(-2).to_a" → [1, 0, -1, -2]', function () {
            const collected = [];
            const ret = (1).downto(-2, (i) => collected.push(i));
            expect(collected).toEqual([1, 0, -1, -2]);
            expect(ret).toBe(1);
        });
        it('"5.downto(2.5).to_a" → [5, 4, 3]', function () {
            const collected = [];
            (5).downto(2.5, (i) => collected.push(i));
            expect(collected).toEqual([5, 4, 3]);
        });
        it('"3.downto(5).to_a" → [] and returns 3', function () {
            const collected = [];
            const ret = (3).downto(5, (i) => collected.push(i));
            expect(collected).toEqual([]);
            expect(ret).toBe(3);
        });
        it('breaks on return false and returns starting integer', function () {
            const collected = [];
            const ret = (5).downto(1, (i) => {
                collected.push(i);
                if (i === 4) return false;
            });
            expect(collected).toEqual([5, 4]);
            expect(ret).toBe(5);
        });
        it('throws NoMethodError on non-integer Float, NaN, Infinity', function () {
            expect(() => (5.5).downto(3, () => {})).toThrow(new Error("NoMethodError (undefined method 'downto' for an instance of Float)"));
            expect(() => NaN.downto(3, () => {})).toThrow(new Error("NoMethodError (undefined method 'downto' for an instance of Float)"));
            expect(() => (-Infinity).downto(3, () => {})).toThrow(new Error("NoMethodError (undefined method 'downto' for an instance of Float)"));
        });
        it('throws ArgumentError / TypeError on missing or invalid arguments', function () {
            expect(() => (5).downto()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 2))'));
            expect(() => (5).downto(3)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => (5).downto('a', () => {})).toThrow(new Error('ArgumentError (comparison of Integer with string failed)'));
            expect(() => (5).downto(NaN, () => {})).toThrow(new Error('ArgumentError (comparison of Integer with NaN failed)'));
            expect(() => (5).downto(3, 'nope')).toThrow(new Error('TypeError (expected a function, got string)'));
        });
    });

    describe('digits()', function () {
        it('function is defined', function () {
            expect(typeof (123).digits).toEqual('function');
        });
        it('"0.digits" → [0]', function () {
            expect((0).digits()).toEqual([0]);
            expect((-0).digits()).toEqual([0]);
        });
        it('"12345.digits" → [5, 4, 3, 2, 1]', function () {
            expect((12345).digits()).toEqual([5, 4, 3, 2, 1]);
        });
        it('"255.digits(16)" → [15, 15]', function () {
            expect((255).digits(16)).toEqual([15, 15]);
        });
        it('"255.digits(2)" → [1, 1, 1, 1, 1, 1, 1, 1]', function () {
            expect((255).digits(2)).toEqual([1, 1, 1, 1, 1, 1, 1, 1]);
        });
        it('"10.digits(2.9)" → [0, 1, 0, 1] (truncates base)', function () {
            expect((10).digits(2.9)).toEqual([0, 1, 0, 1]);
        });
        it('throws NoMethodError for non-integer Float', function () {
            expect(() => (5.5).digits()).toThrow(new Error("NoMethodError (undefined method 'digits' for an instance of Float)"));
            expect(() => NaN.digits()).toThrow(new Error("NoMethodError (undefined method 'digits' for an instance of Float)"));
            expect(() => Infinity.digits()).toThrow(new Error("NoMethodError (undefined method 'digits' for an instance of Float)"));
        });
        it('throws Math::DomainError for negative integer', function () {
            expect(() => (-1).digits()).toThrow(new Error('Math::DomainError (out of domain)'));
            expect(() => (-1).digits(1)).toThrow(new Error('Math::DomainError (out of domain)'));
        });
        it('throws ArgumentError / TypeError / RangeError for invalid base', function () {
            expect(() => (5).digits(1)).toThrow(new Error('ArgumentError (invalid radix 1)'));
            expect(() => (5).digits(0)).toThrow(new Error('ArgumentError (invalid radix 0)'));
            expect(() => (5).digits(-2)).toThrow(new Error('ArgumentError (invalid radix -2)'));
            expect(() => (5).digits('10')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => (5).digits(Infinity)).toThrow(new Error('RangeError (float Inf out of range of integer)'));
            expect(() => (5).digits(NaN)).toThrow(new Error('RangeError (float NaN out of range of integer)'));
        });
    });

    describe('round()', function () {
        it('function is defined', function () {
            expect(typeof (5.5).round).toEqual('function');
        });
        it('rounds a number', function () {
            expect((5.5).round()).toEqual(6);
        });
        it('"2.5.round" → 3', function () {
            expect((2.5).round()).toBe(3);
        });
        it('"(-2.5).round" → -3 (half away from zero)', function () {
            expect((-2.5).round()).toBe(-3);
        });
        it('"(-2.4).round" → -2', function () {
            expect((-2.4).round()).toBe(-2);
        });
        it('"(-0.4).round" → 0 (not -0)', function () {
            expect(Object.is((-0.4).round(), 0)).toBe(true);
            expect(Object.is((-0).round(), 0)).toBe(true);
        });
        it('"5.round" → 5', function () {
            expect((5).round()).toBe(5);
        });
        it('"1.005.round(2)" → 1.01 and "(-1.005).round(2)" → -1.01', function () {
            expect((1.005).round(2)).toBe(1.01);
            expect((-1.005).round(2)).toBe(-1.01);
            expect((2.675).round(2)).toBe(2.68);
            expect((1.2345).round(2)).toBe(1.23);
            expect((1.999).round(2)).toBe(2);
            expect((1.2345).round(2.9)).toBe(1.23);
        });
        it('supports negative ndigits', function () {
            expect((1234.5).round(-2)).toBe(1200);
            expect((15).round(-1)).toBe(20);
            expect((-15).round(-1)).toBe(-20);
            expect((5).round(-2)).toBe(0);
            expect((5000).round(-4)).toBe(10000);
            expect((0).round(-2)).toBe(0);
        });
        it('handles scientific-notation numbers and normalizes -0', function () {
            expect((1e-7).round(7)).toBe(1e-7);
            expect((1e-7).round(6)).toBe(0);
            expect((5e-7).round(6)).toBe(1e-6);
            expect((-5e-7).round(6)).toBe(-1e-6);
            expect((1e-7).round(5)).toBe(0);
            expect((1e21).round(2)).toBe(1e21);
            expect((1.5e21).round(-21)).toBe(2e21);
            expect(Object.is((-0.004).round(2), 0)).toBe(true);
            expect(Object.is((-0).round(2), 0)).toBe(true);
        });
        it('returns special floats unchanged when ndigits > 0', function () {
            expect(Infinity.round(2)).toBe(Infinity);
            expect((-Infinity).round(2)).toBe(-Infinity);
            expect(Number.isNaN(NaN.round(2))).toBe(true);
        });
        it('"Float::NAN.round" → throws FloatDomainError (NaN) when ndigits <= 0', function () {
            expect(() => NaN.round()).toThrow(new Error('FloatDomainError (NaN)'));
            expect(() => NaN.round(-1)).toThrow(new Error('FloatDomainError (NaN)'));
        });
        it('"Float::INFINITY.round" → throws FloatDomainError (Infinity) when ndigits <= 0', function () {
            expect(() => Infinity.round()).toThrow(new Error('FloatDomainError (Infinity)'));
            expect(() => Infinity.round(-1)).toThrow(new Error('FloatDomainError (Infinity)'));
        });
        it('"(-Float::INFINITY).round" → throws FloatDomainError (-Infinity) when ndigits <= 0', function () {
            expect(() => (-Infinity).round()).toThrow(new Error('FloatDomainError (-Infinity)'));
            expect(() => (-Infinity).round(-1)).toThrow(new Error('FloatDomainError (-Infinity)'));
        });
        it('throws TypeError / RangeError for invalid ndigits', function () {
            expect(() => (5).round('1')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => (5).round(null)).toThrow(new Error('TypeError (no implicit conversion of object into Integer)'));
            expect(() => (5).round(Infinity)).toThrow(new Error('RangeError (float Inf out of range of integer)'));
            expect(() => (5).round(-Infinity)).toThrow(new Error('RangeError (float -Inf out of range of integer)'));
            expect(() => (1.23).round(NaN)).toThrow(new Error('RangeError (float NaN out of range of integer)'));
        });
    });

    describe('ceil()', function () {
        it('function is defined', function () {
            expect(typeof (5.1).ceil).toEqual('function');
        });
        it('ceils a number', function () {
            expect((5.1).ceil()).toEqual(6);
        });
        it('"(-0.5).ceil" → 0 (not -0)', function () {
            expect(Object.is((-0.5).ceil(), 0)).toBe(true);
            expect(Object.is((-0).ceil(), 0)).toBe(true);
        });
        it('supports positive ndigits', function () {
            expect((1.2345).ceil(2)).toBe(1.24);
            expect((-1.2345).ceil(2)).toBe(-1.23);
            expect((1.005).ceil(2)).toBe(1.01);
            expect((-1.005).ceil(2)).toBe(-1);
            expect(Object.is((-0.004).ceil(2), 0)).toBe(true);
        });
        it('supports negative ndigits', function () {
            expect((1234.5).ceil(-2)).toBe(1300);
            expect((-1234.5).ceil(-2)).toBe(-1200);
            expect((1200).ceil(-2)).toBe(1200);
            expect((-1200).ceil(-2)).toBe(-1200);
            expect((1).ceil(-1)).toBe(10);
            expect((-1).ceil(-1)).toBe(0);
        });
        it('handles scientific-notation numbers', function () {
            expect((1e-7).ceil(7)).toBe(1e-7);
            expect((1e-7).ceil(6)).toBe(1e-6);
            expect((1e-7).ceil(5)).toBe(1e-5);
            expect((-1e-7).ceil(5)).toBe(0);
            expect((1e21).ceil(2)).toBe(1e21);
        });
        it('returns special floats unchanged when ndigits > 0', function () {
            expect(Infinity.ceil(2)).toBe(Infinity);
            expect((-Infinity).ceil(2)).toBe(-Infinity);
            expect(Number.isNaN(NaN.ceil(2))).toBe(true);
        });
        it('"Float::NAN.ceil" → throws FloatDomainError (NaN) when ndigits <= 0', function () {
            expect(() => NaN.ceil()).toThrow(new Error('FloatDomainError (NaN)'));
            expect(() => NaN.ceil(-1)).toThrow(new Error('FloatDomainError (NaN)'));
        });
        it('"Float::INFINITY.ceil" → throws FloatDomainError (Infinity) when ndigits <= 0', function () {
            expect(() => Infinity.ceil()).toThrow(new Error('FloatDomainError (Infinity)'));
            expect(() => Infinity.ceil(-1)).toThrow(new Error('FloatDomainError (Infinity)'));
        });
        it('"(-Float::INFINITY).ceil" → throws FloatDomainError (-Infinity) when ndigits <= 0', function () {
            expect(() => (-Infinity).ceil()).toThrow(new Error('FloatDomainError (-Infinity)'));
            expect(() => (-Infinity).ceil(-1)).toThrow(new Error('FloatDomainError (-Infinity)'));
        });
        it('throws TypeError / RangeError for invalid ndigits', function () {
            expect(() => (5).ceil('1')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => (5).ceil(Infinity)).toThrow(new Error('RangeError (float Inf out of range of integer)'));
            expect(() => (5).ceil(NaN)).toThrow(new Error('RangeError (float NaN out of range of integer)'));
        });
    });

    describe('floor()', function () {
        it('function is defined', function () {
            expect(typeof (5.7).floor).toEqual('function');
        });
        it('floors a number', function () {
            expect((5.7).floor()).toEqual(5);
        });
        it('"(-0.5).floor" → -1', function () {
            expect((-0.5).floor()).toBe(-1);
            expect(Object.is((-0).floor(), 0)).toBe(true);
        });
        it('supports positive ndigits', function () {
            expect((1.2345).floor(2)).toBe(1.23);
            expect((-1.2345).floor(2)).toBe(-1.24);
            expect((1.005).floor(2)).toBe(1);
            expect((-1.005).floor(2)).toBe(-1.01);
            expect((-0.004).floor(2)).toBe(-0.01);
            expect(Object.is((-0).floor(2), 0)).toBe(true);
        });
        it('supports negative ndigits', function () {
            expect((1234.5).floor(-2)).toBe(1200);
            expect((-1234.5).floor(-2)).toBe(-1300);
            expect((1200).floor(-2)).toBe(1200);
            expect((-1200).floor(-2)).toBe(-1200);
            expect((1).floor(-1)).toBe(0);
            expect((-1).floor(-1)).toBe(-10);
        });
        it('handles scientific-notation numbers', function () {
            expect((1e-7).floor(7)).toBe(1e-7);
            expect((1e-7).floor(6)).toBe(0);
            expect((-1e-7).floor(6)).toBe(-1e-6);
            expect((1e-7).floor(5)).toBe(0);
            expect((-1e-7).floor(5)).toBe(-1e-5);
            expect((1e21).floor(2)).toBe(1e21);
        });
        it('returns special floats unchanged when ndigits > 0', function () {
            expect(Infinity.floor(2)).toBe(Infinity);
            expect((-Infinity).floor(2)).toBe(-Infinity);
            expect(Number.isNaN(NaN.floor(2))).toBe(true);
        });
        it('"Float::NAN.floor" → throws FloatDomainError (NaN) when ndigits <= 0', function () {
            expect(() => NaN.floor()).toThrow(new Error('FloatDomainError (NaN)'));
            expect(() => NaN.floor(-1)).toThrow(new Error('FloatDomainError (NaN)'));
        });
        it('"Float::INFINITY.floor" → throws FloatDomainError (Infinity) when ndigits <= 0', function () {
            expect(() => Infinity.floor()).toThrow(new Error('FloatDomainError (Infinity)'));
            expect(() => Infinity.floor(-1)).toThrow(new Error('FloatDomainError (Infinity)'));
        });
        it('"(-Float::INFINITY).floor" → throws FloatDomainError (-Infinity) when ndigits <= 0', function () {
            expect(() => (-Infinity).floor()).toThrow(new Error('FloatDomainError (-Infinity)'));
            expect(() => (-Infinity).floor(-1)).toThrow(new Error('FloatDomainError (-Infinity)'));
        });
        it('throws TypeError / RangeError for invalid ndigits', function () {
            expect(() => (5).floor('1')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => (5).floor(-Infinity)).toThrow(new Error('RangeError (float -Inf out of range of integer)'));
            expect(() => (5).floor(NaN)).toThrow(new Error('RangeError (float NaN out of range of integer)'));
        });
    });

    describe('rb_* mirrors, descriptors, and No-Override guard', function () {
        const number_mirrors = [
            ['timesWithIndex', 'rb_times'],
            ['isEven', 'rb_even__q'],
            ['isOdd', 'rb_odd__q'],
            ['isZero', 'rb_zero__q'],
            ['isPositive', 'rb_positive__q'],
            ['isNegative', 'rb_negative__q'],
            ['upto', 'rb_upto'],
            ['downto', 'rb_downto'],
            ['digits', 'rb_digits'],
            ['round', 'rb_round'],
            ['ceil', 'rb_ceil'],
            ['floor', 'rb_floor'],
        ];

        it('registers every Number.prototype rb_* mirror with exact function identity and non-enumerable descriptor', function () {
            for (const [js_name, rb_name] of number_mirrors) {
                expect(Number.prototype[rb_name]).toBe(Number.prototype[js_name]);
                for (const prop of [js_name, rb_name]) {
                    const desc = Object.getOwnPropertyDescriptor(Number.prototype, prop);
                    expect(desc).toBeDefined();
                    expect(desc.writable).toBe(true);
                    expect(desc.configurable).toBe(true);
                    expect(desc.enumerable).toBe(false);
                }
            }
        });

        it('behaves identically through all Number rb_* mirrors', function () {
            const times_out = [];
            (3).rb_times((i) => times_out.push(i));
            expect(times_out).toEqual([0, 1, 2]);
            expect((4).rb_even__q()).toBe(true);
            expect((3).rb_odd__q()).toBe(true);
            expect((0).rb_zero__q()).toBe(true);
            expect((1).rb_positive__q()).toBe(true);
            expect((-1).rb_negative__q()).toBe(true);
            const up = [];
            (2).rb_upto(4, (i) => up.push(i));
            expect(up).toEqual([2, 3, 4]);
            const down = [];
            (4).rb_downto(2, (i) => down.push(i));
            expect(down).toEqual([4, 3, 2]);
            expect((123).rb_digits()).toEqual([3, 2, 1]);
            expect((-2.5).rb_round()).toBe(-3);
            expect((1.234).rb_ceil(2)).toBe(1.24);
            expect((1.239).rb_floor(2)).toBe(1.23);
        });

        it('leaves native Number.prototype methods 100% untouched and guards pre-existing direct properties', function () {
            for (const [name, original] of Object.entries(native_number_methods)) {
                expect(Number.prototype[name]).toBe(original);
            }
            const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
            const pre_existing = function () { return 'native-round'; };
            const mock_proto = { round: pre_existing };
            RubyNice.definePatchMethod(mock_proto, 'round', 'round', Number.prototype.round);
            expect(mock_proto.round).toBe(pre_existing);
            expect(mock_proto.rb_round).toBe(Number.prototype.round);
        });
    });
});
