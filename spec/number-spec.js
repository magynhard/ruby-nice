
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
               if(index === 2) return false;
            });
            expect(collection).toEqual(['A','A','A']);
        });
        it('loops over all elements', function () {
            const sample = 7;
            let collection = [];
            sample.timesWithIndex((index) => {
               collection.push('B');
            });
            expect(collection).toEqual(['B','B','B','B','B','B','B']);
        });
        it('throws ArgumentError when callback is missing', function () {
            expect(() => (3).timesWithIndex()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
        });
        it('throws TypeError when callback is not a function', function () {
            expect(() => (3).timesWithIndex('nope')).toThrow(new Error('TypeError (expected a function, got string)'));
        });
    });
});


describe('Number', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/number.js');
    });
    describe('round()', function () {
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
        });
        it('"5.round" → 5', function () {
            expect((5).round()).toBe(5);
        });
        it('"Float::NAN.round" → throws FloatDomainError (NaN)', function () {
            expect(() => NaN.round()).toThrow(new Error('FloatDomainError (NaN)'));
        });
        it('"Float::INFINITY.round" → throws FloatDomainError (Infinity)', function () {
            expect(() => Infinity.round()).toThrow(new Error('FloatDomainError (Infinity)'));
        });
        it('"(-Float::INFINITY).round" → throws FloatDomainError (-Infinity)', function () {
            expect(() => (-Infinity).round()).toThrow(new Error('FloatDomainError (-Infinity)'));
        });
    });
});


describe('Number', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/number.js');
    });
    describe('ceil()', function () {
        it('ceils a number', function () {
            expect((5.1).ceil()).toEqual(6);
        });
        it('"(-0.5).ceil" → 0 (not -0)', function () {
            expect(Object.is((-0.5).ceil(), 0)).toBe(true);
        });
        it('"Float::NAN.ceil" → throws FloatDomainError (NaN)', function () {
            expect(() => NaN.ceil()).toThrow(new Error('FloatDomainError (NaN)'));
        });
        it('"Float::INFINITY.ceil" → throws FloatDomainError (Infinity)', function () {
            expect(() => Infinity.ceil()).toThrow(new Error('FloatDomainError (Infinity)'));
        });
        it('"(-Float::INFINITY).ceil" → throws FloatDomainError (-Infinity)', function () {
            expect(() => (-Infinity).ceil()).toThrow(new Error('FloatDomainError (-Infinity)'));
        });
    });
});


describe('Number', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/number.js');
    });
    describe('floor()', function () {
        it('floors a number', function () {
            expect((5.7).floor()).toEqual(5);
        });
        it('"(-0.5).floor" → -1', function () {
            expect((-0.5).floor()).toBe(-1);
        });
        it('"Float::NAN.floor" → throws FloatDomainError (NaN)', function () {
            expect(() => NaN.floor()).toThrow(new Error('FloatDomainError (NaN)'));
        });
        it('"Float::INFINITY.floor" → throws FloatDomainError (Infinity)', function () {
            expect(() => Infinity.floor()).toThrow(new Error('FloatDomainError (Infinity)'));
        });
        it('"(-Float::INFINITY).floor" → throws FloatDomainError (-Infinity)', function () {
            expect(() => (-Infinity).floor()).toThrow(new Error('FloatDomainError (-Infinity)'));
        });
    });
});