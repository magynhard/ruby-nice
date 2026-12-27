const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const RubyNiceRange = require('../src/ruby-nice/range.js');

describe('RubyNice.Range', function () {
    describe('class surface, constructor, and browser compatibility', function () {
        it('attaches RubyNice.Range and supports new and Range.new', function () {
            expect(RubyNice.Range).toBe(RubyNiceRange);
            expect(RubyNiceRange.name).toBe('RubyNiceRange');

            const r1 = new RubyNiceRange(1, 5);
            const r2 = RubyNiceRange.new(1, 5, false);
            const r3 = RubyNiceRange.new(1, 5, true);

            expect(r1).toBeInstanceOf(RubyNiceRange);
            expect(r2).toBeInstanceOf(RubyNiceRange);
            expect(r1.getBegin()).toBe(1);
            expect(r1.getEnd()).toBe(5);
            expect(r1.isExcludeEnd()).toBe(false);
            expect(r3.isExcludeEnd()).toBe(true);
            expect(r1.isEqual(r2)).toBe(true);
            expect(r1.isEqual(r3)).toBe(false);
        });

        it('has zero rb_ aliases on class or prototype and works in browser mode', function () {
            const static_rb = Object.getOwnPropertyNames(RubyNiceRange).filter((n) => n.startsWith('rb_'));
            const proto_rb = Object.getOwnPropertyNames(RubyNiceRange.prototype).filter((n) => n.startsWith('rb_'));
            expect(static_rb).toEqual([]);
            expect(proto_rb).toEqual([]);

            const spy = vi.spyOn(RubyNice, 'isRunningInNodeJs').mockReturnValue(false);
            try {
                expect(RubyNiceRange.new(1, 4).toA()).toEqual([1, 2, 3, 4]);
                expect(RubyNiceRange.new('a', 'c').toA()).toEqual(['a', 'b', 'c']);
            } finally {
                spy.mockRestore();
            }
        });

        it('validates constructor arity and bound types matching Ruby 4.0', function () {
            expect(() => new RubyNiceRange(1)).toThrow(/ArgumentError/);
            expect(() => RubyNiceRange.new(1)).toThrow(/ArgumentError/);
            expect(() => new RubyNiceRange(1, 2, false, 4)).toThrow(/ArgumentError/);
            expect(() => RubyNiceRange.new(1, 2, false, 4)).toThrow(/ArgumentError/);
            expect(() => new RubyNiceRange(1, 'a')).toThrow(/ArgumentError \(bad value for range\)/);
            expect(() => new RubyNiceRange(1, NaN)).toThrow(/ArgumentError \(bad value for range\)/);
            expect(() => new RubyNiceRange(new Date('invalid'), new Date())).toThrow(/ArgumentError \(bad value for range\)/);
            expect(() => new RubyNiceRange(false, true)).toThrow(/ArgumentError \(bad value for range\)/);
        });
    });

    describe('toA, getEntries, each, step, reverseEach', function () {
        it('converts integer, string, and Date ranges to arrays matching Ruby 4.0', function () {
            expect(RubyNiceRange.new(1, 5).toA()).toEqual([1, 2, 3, 4, 5]);
            expect(RubyNiceRange.new(1, 5, true).toA()).toEqual([1, 2, 3, 4]);
            expect(RubyNiceRange.new(1, 1).toA()).toEqual([1]);
            expect(RubyNiceRange.new(1, 1, true).toA()).toEqual([]);
            expect(RubyNiceRange.new(5, 1).toA()).toEqual([]);
            expect(RubyNiceRange.new(1, 3).getEntries()).toEqual([1, 2, 3]);

            expect(RubyNiceRange.new('a', 'e').toA()).toEqual(['a', 'b', 'c', 'd', 'e']);
            expect(RubyNiceRange.new('a', 'e', true).toA()).toEqual(['a', 'b', 'c', 'd']);
            const a_aa = RubyNiceRange.new('a', 'aa').toA();
            expect(a_aa.length).toBe(27);
            expect(a_aa.slice(0, 3)).toEqual(['a', 'b', 'c']);
            expect(a_aa.slice(-3)).toEqual(['y', 'z', 'aa']);
            expect(RubyNiceRange.new('z', 'aa').toA()).toEqual([]);
            expect(RubyNiceRange.new('9', '10').toA()).toEqual(['9', '10']);
            expect(RubyNiceRange.new('09', '11').toA()).toEqual(['09', '10', '11']);
            expect(RubyNiceRange.new('10', '2').toA()).toEqual([]);
            expect(RubyNiceRange.new('Z', 'a', true).toA()).toEqual(['Z', '[', '\\', ']', '^', '_', '`']);
            // Ruby 4.0: ("Z".."a").to_a => ["Z", "[", "\\", "]", "^", "_", "`", "a"]
            expect(RubyNiceRange.new('Z', 'a').toA()).toEqual(['Z', '[', '\\', ']', '^', '_', '`', 'a']);
            // Ruby 4.0: ("9".."A").to_a => ["9", ":", ";", "<", "=", ">", "?", "@", "A"]
            expect(RubyNiceRange.new('9', 'A').toA()).toEqual(['9', ':', ';', '<', '=', '>', '?', '@', 'A']);

            const d1 = new Date('2024-02-28T00:00:00.000Z');
            const d2 = new Date('2024-03-01T00:00:00.000Z');
            const dates = RubyNiceRange.new(d1, d2).toA().map((d) => d.toISOString().slice(0, 10));
            expect(dates).toEqual(['2024-02-28', '2024-02-29', '2024-03-01']);
        });

        it('throws RangeError/TypeError when converting endless, beginless, or float ranges', function () {
            expect(() => RubyNiceRange.new(1, null).toA()).toThrow(/RangeError/);
            expect(() => RubyNiceRange.new(null, 5).toA()).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1.5, 5.5).toA()).toThrow(/TypeError \(can't iterate from Float\)/);
        });

        it('iterates with each() and supports returning false to break (including endless ranges)', function () {
            const seen = [];
            const r = RubyNiceRange.new(1, null);
            const ret = r.each((x) => {
                seen.push(x);
                if (x >= 3) {
                    return false;
                }
                return true;
            });
            expect(ret).toBe(r);
            expect(seen).toEqual([1, 2, 3]);
            expect(RubyNiceRange.new(1, 3).each()).toEqual([1, 2, 3]);
            expect(() => RubyNiceRange.new(1, 3).each(123)).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(null, 5).each(() => {})).toThrow(/TypeError/);
        });

        it('steps over integer, float, string, and Date ranges with positive/negative steps and break', function () {
            expect(RubyNiceRange.new(1, 10).step(3)).toEqual([1, 4, 7, 10]);
            expect(RubyNiceRange.new(1.0, 3.0).step(0.5)).toEqual([1.0, 1.5, 2.0, 2.5, 3.0]);
            expect(RubyNiceRange.new(5, 1).step(-1)).toEqual([5, 4, 3, 2, 1]);
            expect(RubyNiceRange.new(5, 1, true).step(-1)).toEqual([5, 4, 3, 2]);
            expect(RubyNiceRange.new(1, 5).step(-1)).toEqual([]);
            expect(RubyNiceRange.new('a', 'f').step(2)).toEqual(['a', 'c', 'e']);

            const d1 = new Date('2024-01-01T00:00:00.000Z');
            const d2 = new Date('2024-01-05T00:00:00.000Z');
            expect(RubyNiceRange.new(d1, d2).step(2).map((d) => d.toISOString().slice(0, 10))).toEqual([
                '2024-01-01', '2024-01-03', '2024-01-05',
            ]);

            const stepped = [];
            RubyNiceRange.new(1, null).step(2, (v) => {
                stepped.push(v);
                if (v >= 5) {
                    return false;
                }
                return true;
            });
            expect(stepped).toEqual([1, 3, 5]);

            expect(() => RubyNiceRange.new(1, 5).step(0)).toThrow(/ArgumentError \(step can't be 0\)/);
            expect(() => RubyNiceRange.new(1, null).step(2)).toThrow(/RangeError/);
            expect(() => RubyNiceRange.new(null, 5).step(-1, () => {})).toThrow(/TypeError/);
        });

        it('iterates in reverse with reverseEach() and supports break', function () {
            expect(RubyNiceRange.new(1, 5).reverseEach()).toEqual([5, 4, 3, 2, 1]);
            expect(RubyNiceRange.new(1, 5, true).reverseEach()).toEqual([4, 3, 2, 1]);
            expect(RubyNiceRange.new('a', 'd').reverseEach()).toEqual(['d', 'c', 'b', 'a']);

            const d1 = new Date('2024-01-01T00:00:00.000Z');
            const d2 = new Date('2024-01-03T00:00:00.000Z');
            expect(RubyNiceRange.new(d1, d2).reverseEach().map((d) => d.toISOString().slice(0, 10))).toEqual([
                '2024-01-03', '2024-01-02', '2024-01-01',
            ]);

            const stopped = [];
            RubyNiceRange.new(1, 5).reverseEach((x) => {
                stopped.push(x);
                if (x === 3) {
                    return false;
                }
                return true;
            });
            expect(stopped).toEqual([5, 4, 3]);
            expect(() => RubyNiceRange.new(null, 5).reverseEach()).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1.5, 5.5).reverseEach()).toThrow(/TypeError/);
        });
    });

    describe('first, last, min, max, minmax, size, count', function () {
        it('returns first and last elements matching Ruby 4.0', function () {
            expect(RubyNiceRange.new(1, 5).getFirst()).toBe(1);
            expect(RubyNiceRange.new(1, 5).getFirst(2)).toEqual([1, 2]);
            expect(RubyNiceRange.new(1, null).getFirst(3)).toEqual([1, 2, 3]);
            expect(RubyNiceRange.new(1, 5).getFirst(0)).toEqual([]);
            expect(() => RubyNiceRange.new(null, 5).getFirst()).toThrow(/RangeError/);
            expect(() => RubyNiceRange.new(1, 5).getFirst(-1)).toThrow(/ArgumentError/);

            expect(RubyNiceRange.new(1, 5).getLast()).toBe(5);
            expect(RubyNiceRange.new(1, 5, true).getLast()).toBe(5);
            expect(RubyNiceRange.new(1, 5, true).getLast(1)).toEqual([4]);
            expect(RubyNiceRange.new(1, 5, true).getLast(2)).toEqual([3, 4]);
            expect(RubyNiceRange.new('a', 'e', true).getLast()).toBe('e');
            expect(RubyNiceRange.new('a', 'e', true).getLast(2)).toEqual(['c', 'd']);
            expect(RubyNiceRange.new(null, 5).getLast(2)).toEqual([4, 5]);
            expect(() => RubyNiceRange.new(1, null).getLast()).toThrow(/RangeError/);
        });

        it('computes min, max, and minmax with optional count and comparator', function () {
            expect(RubyNiceRange.new(1, 5).getMin()).toBe(1);
            expect(RubyNiceRange.new(1, 5).getMin(2)).toEqual([1, 2]);
            expect(RubyNiceRange.new(5, 1).getMin()).toBeNull();
            expect(RubyNiceRange.new(1, 5).getMin((a, b) => b - a)).toBe(5);
            expect(RubyNiceRange.new(1, 5).getMin(2, (a, b) => b - a)).toEqual([5, 4]);

            expect(RubyNiceRange.new(1, 5).getMax()).toBe(5);
            expect(RubyNiceRange.new(1, 5, true).getMax()).toBe(4);
            expect(RubyNiceRange.new(1, 5).getMax(2)).toEqual([5, 4]);
            expect(RubyNiceRange.new(5, 1).getMax()).toBeNull();
            expect(RubyNiceRange.new(1.0, 5.0).getMax()).toBe(5.0);
            expect(() => RubyNiceRange.new(1.5, 5.5, true).getMax()).toThrow(/TypeError \(cannot exclude non Integer end value\)/);
            expect(() => RubyNiceRange.new(1, null).getMax()).toThrow(/RangeError/);
            expect(() => RubyNiceRange.new(null, 5).getMin()).toThrow(/RangeError/);

            expect(RubyNiceRange.new(1, 5).minmax()).toEqual([1, 5]);
            expect(RubyNiceRange.new(1, 5, true).minmax()).toEqual([1, 4]);
            expect(RubyNiceRange.new(5, 1).minmax()).toEqual([null, null]);
            expect(RubyNiceRange.new(1, 5).minmax((a, b) => b - a)).toEqual([5, 1]);
        });

        it('computes getSize() and count() matching Ruby 4.0', function () {
            expect(RubyNiceRange.new(1, 5).getSize()).toBe(5);
            expect(RubyNiceRange.new(1, 5, true).getSize()).toBe(4);
            expect(RubyNiceRange.new(5, 1).getSize()).toBe(0);
            expect(RubyNiceRange.new(1, 1, true).getSize()).toBe(0);
            expect(RubyNiceRange.new(1, 1).getSize()).toBe(1);
            expect(RubyNiceRange.new(1, null).getSize()).toBe(Infinity);
            expect(RubyNiceRange.new('a', 'z').getSize()).toBeNull();

            const d1 = new Date('2024-01-01T00:00:00.000Z');
            const d2 = new Date('2024-01-04T00:00:00.000Z');
            expect(RubyNiceRange.new(d1, d2).getSize()).toBeNull();
            expect(() => RubyNiceRange.new(1.5, 5.5).getSize()).toThrow(/TypeError \(can't iterate from Float\)/);
            expect(() => RubyNiceRange.new(null, 5).getSize()).toThrow(/TypeError \(can't iterate from NilClass\)/);

            expect(RubyNiceRange.new('a', 'c').count()).toBe(3);
            expect(RubyNiceRange.new(1, 5).count(3)).toBe(1);
            expect(RubyNiceRange.new(1, 5).count(9)).toBe(0);
            expect(RubyNiceRange.new(1, 5).count((x) => x % 2 === 0)).toBe(2);
            expect(RubyNiceRange.new(1, null).count()).toBe(Infinity);
        });
    });

    describe('isInclude, isMember, isCover, isOverlap, bsearch, functional helpers, toS, toSet', function () {
        it('evaluates isInclude, isMember, and isCover matching Ruby 4.0', function () {
            expect(RubyNiceRange.new(1.5, 5.5).isInclude(3.0)).toBe(true);
            expect(RubyNiceRange.new(1.5, 5.5).isMember(3.0)).toBe(true);
            expect(RubyNiceRange.new(1.5, 5.5).isCover(3.0)).toBe(true);
            expect(RubyNiceRange.new(1, 5, true).isInclude(5)).toBe(false);

            expect(RubyNiceRange.new('a', 'e').isInclude('cc')).toBe(false);
            expect(RubyNiceRange.new('a', 'e').isCover('cc')).toBe(true);
            expect(RubyNiceRange.new('a', 'aa').isInclude('z')).toBe(true);
            expect(RubyNiceRange.new('a', 'e').isCover(RubyNiceRange.new('b', 'd'))).toBe(true);
            expect(RubyNiceRange.new(1, 5, true).isCover(RubyNiceRange.new(1, 5))).toBe(false);
            expect(RubyNiceRange.new(1, 5, true).isCover(RubyNiceRange.new(1, 5, true))).toBe(true);
            expect(RubyNiceRange.new(1, 5).isCover(RubyNiceRange.new(3, 2))).toBe(false);

            expect(RubyNiceRange.new(1, null).isInclude(10)).toBe(true);
            expect(RubyNiceRange.new(1, null).isCover(0)).toBe(false);
            expect(RubyNiceRange.new(null, 5).isCover(5)).toBe(true);
            expect(RubyNiceRange.new(null, null).isCover(999)).toBe(true);

            const d1 = new Date('2024-01-01T00:00:00.000Z');
            const d2 = new Date('2024-01-05T00:00:00.000Z');
            expect(RubyNiceRange.new(d1, d2).isInclude(new Date('2024-01-03T00:00:00.000Z'))).toBe(true);
            expect(RubyNiceRange.new(d1, d2).isInclude(new Date('2024-01-06T00:00:00.000Z'))).toBe(false);
        });

        it('evaluates isOverlap() matching Ruby 4.0', function () {
            expect(RubyNiceRange.new(1, 5).isOverlap(RubyNiceRange.new(5, 10))).toBe(true);
            expect(RubyNiceRange.new(1, 5, true).isOverlap(RubyNiceRange.new(5, 10))).toBe(false);
            expect(RubyNiceRange.new(1, 5).isOverlap(RubyNiceRange.new(3, 4))).toBe(true);
            expect(RubyNiceRange.new(1, 5).isOverlap(RubyNiceRange.new(6, 10))).toBe(false);
            expect(RubyNiceRange.new(null, 5).isOverlap(RubyNiceRange.new(5, null))).toBe(true);
            expect(RubyNiceRange.new(null, 5, true).isOverlap(RubyNiceRange.new(5, null))).toBe(false);
            expect(RubyNiceRange.new(5, 1).isOverlap(RubyNiceRange.new(1, 5))).toBe(false);
            expect(RubyNiceRange.new(1, 5).isOverlap(RubyNiceRange.new('a', 'z'))).toBe(false);
            expect(() => RubyNiceRange.new(1, 5).isOverlap([1, 5])).toThrow(/TypeError/);
        });

        it('performs binary search with bsearch() in find-min and find-any modes', function () {
            expect(RubyNiceRange.new(1, 10).bsearch((x) => x >= 7)).toBe(7);
            expect(RubyNiceRange.new(1, 10).bsearch((x) => 7 - x)).toBe(7);
            expect(RubyNiceRange.new(1, 10).bsearch((x) => x >= 11)).toBeNull();
            expect(RubyNiceRange.new(1, 10).bsearch((x) => 0 - x)).toBeNull();

            const float_res = RubyNiceRange.new(1.5, 5.5).bsearch((x) => x >= 2.5);
            expect(float_res).toBeCloseTo(2.5, 10);

            expect(RubyNiceRange.new(1, null).bsearch((x) => x >= 100)).toBe(100);
            expect(RubyNiceRange.new(null, 10).bsearch((x) => x >= -5)).toBe(-5);
            expect(() => RubyNiceRange.new('a', 'z').bsearch(() => true)).toThrow(/TypeError/);
        });

        it('supports map, select, filter, reject, toS, and toSet', function () {
            const r = RubyNiceRange.new(1, 5);
            expect(r.map((x) => x * 2)).toEqual([2, 4, 6, 8, 10]);
            expect(r.select((x) => x % 2 === 0)).toEqual([2, 4]);
            expect(r.filter((x) => x > 3)).toEqual([4, 5]);
            expect(r.reject((x) => x % 2 === 0)).toEqual([1, 3, 5]);

            expect(r.toS()).toBe('1..5');
            expect(RubyNiceRange.new(1, 5, true).toS()).toBe('1...5');
            expect(RubyNiceRange.new(1, null).toS()).toBe('1..');
            expect(RubyNiceRange.new(null, 5).toS()).toBe('..5');
            expect(RubyNiceRange.new(null, null).toS()).toBe('..');

            const set = RubyNiceRange.new(1, 3).toSet();
            expect(set).toBeInstanceOf(Set);
            expect(Array.from(set)).toEqual([1, 2, 3]);
        });

        it('covers additional edge cases across step, getMin, getMax, count, bsearch, and string succ', function () {
            // String succ edge cases: Z carry, 9 carry, non-alnum separator, unicode non-alnum, empty bounds
            expect(RubyNiceRange.new('AZ', 'BA').toA()).toEqual(['AZ', 'BA']);
            expect(RubyNiceRange.new('a9', 'b0').toA()).toEqual(['a9', 'b0']);
            expect(RubyNiceRange.new('a-z', 'b-a').toA()).toEqual(['a-z', 'b-a']);
            expect(RubyNiceRange.new('α', 'γ').toA()).toEqual(['α', 'β', 'γ']);
            expect(RubyNiceRange.new('', 'a').toA()).toEqual(['']);
            expect(RubyNiceRange.new('', 'a', true).toA()).toEqual([]);

            // step edge cases
            expect(RubyNiceRange.new(1, 5).step()).toEqual([1, 2, 3, 4, 5]);
            expect(RubyNiceRange.new('a', 'c').step(-1)).toEqual(['a']);
            expect(RubyNiceRange.new(5, 1).step(-1, (v) => v > 3)).toEqual(RubyNiceRange.new(5, 1));
            const date_steps = [];
            RubyNiceRange.new(new Date('2024-01-01T00:00:00Z'), new Date('2024-01-05T00:00:00Z')).step(1, (d) => {
                date_steps.push(d.getUTCDate());
                return d.getUTCDate() < 2;
            });
            expect(date_steps).toEqual([1, 2]);
            expect(() => RubyNiceRange.new(1, 5).step('2')).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1, 5).step(1, 'bad')).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new('a', 'c').step(0.5)).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(new Date('2024-01-01'), new Date('2024-01-03')).step(0.5)).toThrow(/TypeError/);

            // reverseEach / map / select / reject / first / last error paths
            expect(() => RubyNiceRange.new(1, 5).reverseEach('bad')).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1, 5).map('bad')).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1, 5).select('bad')).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1, 5).reject('bad')).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1, 5).getFirst('bad')).toThrow(/TypeError/);
            expect(RubyNiceRange.new(1, 5).getLast(0)).toEqual([]);
            expect(RubyNiceRange.new(5, 1).getLast(2)).toEqual([]);
            expect(() => RubyNiceRange.new(1.5, 5.5).getLast(2)).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(null, 'e').getLast(2)).toThrow(/TypeError/);
            expect(RubyNiceRange.new('a', 'd').getLast(2)).toEqual(['c', 'd']);

            // getMin / getMax / minmax additional paths
            expect(RubyNiceRange.new(1, 5).getMin(null, (a, b) => b - a)).toBe(5);
            expect(RubyNiceRange.new(5, 1).getMin(2)).toEqual([]);
            expect(RubyNiceRange.new(5, 1).getMin((a, b) => a - b)).toBeNull();
            expect(RubyNiceRange.new(5, 1).getMin(2, (a, b) => a - b)).toEqual([]);
            expect(() => RubyNiceRange.new(1, 5).getMin(2, 'bad')).toThrow(/TypeError/);

            expect(RubyNiceRange.new(1, 5).getMax(0)).toEqual([]);
            expect(RubyNiceRange.new(5, 1).getMax(2)).toEqual([]);
            expect(RubyNiceRange.new(null, 5).getMax(2)).toEqual([5, 4]);
            expect(RubyNiceRange.new('a', 'd', true).getMax()).toBe('c');
            expect(RubyNiceRange.new('a', 'd').getMax(2)).toEqual(['d', 'c']);
            expect(RubyNiceRange.new('z', 'a').getMax((a, b) => a.localeCompare(b))).toBeNull();
            expect(RubyNiceRange.new('z', 'a').getMax(2, (a, b) => a.localeCompare(b))).toEqual([]);
            expect(RubyNiceRange.new(1, 5).getMax(null, (a, b) => b - a)).toBe(1);
            expect(RubyNiceRange.new(1, 5).getMax(2, (a, b) => b - a)).toEqual([1, 2]);
            expect(() => RubyNiceRange.new(1.5, 5.5).getMax(2)).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1, 5).getMax(2, 'bad')).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1, 5).minmax('bad')).toThrow(/TypeError/);

            // getSize & count
            expect(RubyNiceRange.new(1, Infinity).getSize()).toBe(Infinity);
            expect(RubyNiceRange.new(1, -Infinity).getSize()).toBe(0);
            expect(RubyNiceRange.new(1, 5).count('x')).toBe(0);
            expect(RubyNiceRange.new('a', 'c').count('b')).toBe(1);
            expect(() => RubyNiceRange.new(null, 5).count()).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(null, 5).count(1)).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1.5, 5.5).count(2)).toThrow(/TypeError/);

            // isInclude / isCover / isOverlap / isEqual / toS
            expect(RubyNiceRange.new(1, 5).isInclude('bad')).toBe(false);
            expect(RubyNiceRange.new(1, 5).isInclude(null)).toBe(false);
            expect(RubyNiceRange.new('a', 'e').isInclude('ab')).toBe(false);
            expect(RubyNiceRange.new('a', 'aa').isInclude('aaa')).toBe(false);
            expect(RubyNiceRange.new('a', 'e').isCover(RubyNiceRange.new('a', null))).toBe(false);
            expect(RubyNiceRange.new('a', 'e').isCover(RubyNiceRange.new('a', 'f'))).toBe(false);
            expect(RubyNiceRange.new(1, 5).isOverlap(RubyNiceRange.new(10, 20))).toBe(false);
            expect(RubyNiceRange.new(10, 20).isOverlap(RubyNiceRange.new(1, 5))).toBe(false);
            expect(RubyNiceRange.new(1, 5).isEqual('not-a-range')).toBe(false);
            const d1 = new Date('2024-01-01T00:00:00.000Z');
            const d2 = new Date('2024-01-02T00:00:00.000Z');
            expect(RubyNiceRange.new(d1, d2).isEqual(RubyNiceRange.new(new Date(d1.getTime()), new Date(d2.getTime())))).toBe(true);
            expect(RubyNiceRange.new(d1, d2).toS()).toContain('..');

            // bsearch edge cases
            expect(RubyNiceRange.new(5, 1).bsearch(() => true)).toBeNull();
            expect(RubyNiceRange.new(1, 10).bsearch((x) => (x > 5 ? null : false))).toBeNull();
            expect(RubyNiceRange.new(null, 10).bsearch((x) => -5 - x)).toBe(-5);
            expect(RubyNiceRange.new(1, null).bsearch((x) => 10 - x)).toBe(10);
            expect(RubyNiceRange.new(1.5, 5.5).bsearch((x) => (Math.abs(x - 3.5) < 1e-12 ? 0 : 3.5 - x))).toBeCloseTo(3.5, 10);
            expect(RubyNiceRange.new(1.5, 5.5).bsearch((x) => x >= 10)).toBeNull();
            expect(() => RubyNiceRange.new(1, 5).bsearch('bad')).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(null, null).bsearch(() => true)).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1.5, null).bsearch(() => true)).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1, 5).bsearch(() => 'invalid')).toThrow(/TypeError/);

            // Additional branch coverage for Date/String iterators, step(fn), reverseEach(fn), isInclude, bsearch
            const d_break = [];
            RubyNiceRange.new(d1, new Date('2024-01-05T00:00:00.000Z')).each((d) => {
                d_break.push(d.getUTCDate());
                return d.getUTCDate() < 2;
            });
            expect(d_break).toEqual([1, 2]);

            const step_fn_vals = [];
            RubyNiceRange.new(1, 5).step((v) => { step_fn_vals.push(v); });
            expect(step_fn_vals).toEqual([1, 2, 3, 4, 5]);
            expect(RubyNiceRange.new(1, 2.5, true).step(0.5)).toEqual([1, 1.5, 2]);

            const str_step_break = [];
            RubyNiceRange.new('a', 'f').step(2, (s) => {
                str_step_break.push(s);
                return s !== 'c';
            });
            expect(str_step_break).toEqual(['a', 'c']);

            const d_rev_step = RubyNiceRange.new(new Date('2024-01-03T00:00:00.000Z'), d1).step(-1);
            expect(d_rev_step.map((d) => d.getUTCDate())).toEqual([3, 2, 1]);
            expect(RubyNiceRange.new(new Date('2024-01-03T00:00:00.000Z'), d1, true).step(-1).map((d) => d.getUTCDate())).toEqual([3, 2]);

            const str_rev_break = [];
            RubyNiceRange.new('a', 'd').reverseEach((s) => {
                str_rev_break.push(s);
                return s !== 'b';
            });
            expect(str_rev_break).toEqual(['d', 'c', 'b']);

            expect(RubyNiceRange.new(null, null).isInclude(5)).toBe(true);
            expect(RubyNiceRange.new(null, null).isInclude(d1)).toBe(true);
            expect(RubyNiceRange.new(null, null).isInclude('abc')).toBe(true);
            expect(RubyNiceRange.new('a', 'e').isInclude(123)).toBe(false);
            expect(RubyNiceRange.new('a', null).isInclude('z')).toBe(true);

            expect(RubyNiceRange.new(null, 10).bsearch((x) => 10 - x)).toBe(10);
            expect(RubyNiceRange.new(null, 10).bsearch((x) => 11 - x)).toBeNull();
            expect(RubyNiceRange.new(1, null).bsearch((x) => 1 - x)).toBe(1);
            expect(RubyNiceRange.new(1, null).bsearch((x) => -5 - x)).toBeNull();
            expect(RubyNiceRange.new(1.5, 5.5).bsearch((x) => x >= 1.5)).toBeCloseTo(1.5, 10);
            expect(RubyNiceRange.new(1.5, 5.5).bsearch((x) => (x === 1.5 ? 0 : 1.5 - x))).toBeCloseTo(1.5, 10);
            expect(RubyNiceRange.new(1.5, 5.5, true).bsearch((x) => x >= 5.5)).toBeNull();
            expect(RubyNiceRange.new(1.5, 5.5).bsearch((x) => (Math.abs(x - 3.5) < 1e-15 ? 0 : 3.5 - x))).toBeCloseTo(3.5, 10);

            expect(RubyNiceRange.new('1-a', '1-aa').toA().slice(-2)).toEqual(['1-z', '1-aa']);
            expect(RubyNiceRange.new('1-a', '1-aa').isInclude('1-b')).toBe(true);
            expect(RubyNiceRange.new('09', '12').isInclude('10')).toBe(true);
            expect(RubyNiceRange.new('09', '12').isInclude('99')).toBe(false);
            expect(RubyNiceRange.new('a', null).count()).toBe(Infinity);
            expect(() => RubyNiceRange.new(null, 'z').count()).toThrow(/TypeError/);
            expect(() => RubyNiceRange.new(1.5, 5.5).count()).toThrow(/TypeError/);
            expect(RubyNiceRange.new(null, 'z').isCover('a')).toBe(true);
            expect(RubyNiceRange.new('a', null).isCover(RubyNiceRange.new('b', null))).toBe(true);
            expect(RubyNiceRange.new(1, 5).isCover(RubyNiceRange.new(null, 3))).toBe(false);

            // Additional branch coverage: undefined bounds, Date/String min/max/last/count, isEqual, empty strings
            expect(RubyNiceRange.new(undefined, 3).isEqual(RubyNiceRange.new(null, 3))).toBe(true);
            expect(RubyNiceRange.new(1, undefined).isEqual(RubyNiceRange.new(1, null))).toBe(true);
            expect(RubyNiceRange.new(1, 5).isEqual(RubyNiceRange.new(2, 5))).toBe(false);
            expect(RubyNiceRange.new(1, 5).isEqual(RubyNiceRange.new(1, 6))).toBe(false);
            expect(RubyNiceRange.new(1, 5).getFirst(10)).toEqual([1, 2, 3, 4, 5]);
            expect(RubyNiceRange.new('a', 'e').getMin()).toBe('a');
            expect(RubyNiceRange.new('a', 'e').getMin(2)).toEqual(['a', 'b']);
            expect(RubyNiceRange.new('a', 'e').getMax()).toBe('e');
            expect(RubyNiceRange.new('a', 'e').getMax(2)).toEqual(['e', 'd']);
            expect(RubyNiceRange.new('a', 'e').minmax()).toEqual(['a', 'e']);
            expect(RubyNiceRange.new(d1, d2).getMin()).toBe(d1);
            expect(RubyNiceRange.new(d1, d2).getMax()).toBe(d2);
            expect(RubyNiceRange.new(d1, d2).getLast(2).length).toBe(2);
            expect(RubyNiceRange.new('a', 'c').count((s) => s === 'b')).toBe(1);
            expect(RubyNiceRange.new('08', '10', true).toA()).toEqual(['08', '09']);
            expect(RubyNiceRange.new('', '').toA()).toEqual([]);
            expect(RubyNiceRange.new('a', '').toA()).toEqual([]);
            expect(RubyNiceRange.new(1, 5).isCover(RubyNiceRange.new(2, 4, true))).toBe(true);
            expect(RubyNiceRange.new(1, 5).isOverlap(RubyNiceRange.new(1, 5, true))).toBe(true);
            expect(RubyNiceRange.new(1, 5).bsearch((x) => x >= 0)).toBe(1);
            expect(RubyNiceRange.new(1, 5).bsearch((x) => x <= 0)).toBeNull();
        });
    });
});
