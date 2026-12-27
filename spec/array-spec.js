
const native_array_methods = {
    filter: Array.prototype.filter,
    flat: Array.prototype.flat,
    forEach: Array.prototype.forEach,
    map: Array.prototype.map,
    pop: Array.prototype.pop,
    push: Array.prototype.push,
    reduce: Array.prototype.reduce,
    reverse: Array.prototype.reverse,
    slice: Array.prototype.slice,
    sort: Array.prototype.sort,
};

describe('Array', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/array.js');
    });
    describe('eachWithIndex()', function () {
        it('function is defined', function () {
            expect(typeof ['one','two','three'].eachWithIndex).toEqual('function');
        });
        it('breaks inside the loop', function () {
            const sample = ['one','two','three','four','five'];
            let collection = [];
            sample.eachWithIndex((elem, index) => {
               collection.push(elem);
               if(index === 2) return false;
            });
            expect(collection).toEqual(['one','two','three']);
        });
        it('loops over all elements', function () {
            const sample = ['one','two','three','four','five'];
            let collection = [];
            sample.eachWithIndex((elem, index) => {
               collection.push(elem);
            });
            expect(collection).toEqual(sample);
        });
    });
});



describe('Array', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/array.js');
    });
    describe('flatten()', function () {
        it('flattens 3 dimension array', function () {
            expect(['one','two',['three',['four']]].flatten()).toEqual(['one','two','three','four']);
        });
    });
});



describe('Array', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/array.js');
    });
    describe('getFirst()', function () {
        it('function is defined', function () {
            expect(typeof ['one','two','three'].getFirst).toEqual('function');
        });
        it('returns the first element', function () {
            expect(['one','two','three'].getFirst()).toEqual('one');
        });
    });
});


describe('Array', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/array.js');
    });
    describe('getLast()', function () {
        it('function is defined', function () {
            expect(typeof ['one','two','three'].getLast).toEqual('function');
        });
        it('returns the last element', function () {
            expect(['one','two','three'].getLast()).toEqual('three');
        });
    });
});


describe('Array', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/array.js');
    });
    describe('getSample()', function () {
        it('function is defined', function () {
            expect(typeof ['one','two','three'].getSample).toEqual('function');
        });
        it('returns a random element', function () {
            let samples = [];
            for(let i = 0; i < 999; i++) {
                const sample = ['one','two','three'].getSample();
                expect(['one','two','three']).toContain(sample);
                samples.push(sample);
            }
            // we expect after 999 runs, that all three samples have been included at least once
            expect(samples).toContain('one');
            expect(samples).toContain('two');
            expect(samples).toContain('three');
        });
    });
});


describe('Array', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/array.js');
    });
    describe('getMax()', function () {
        it('returns the max element in array', function () {
            expect([2,55,77,13,0].getMax()).toEqual(77);
        });
        it('returns null when empty array', function () {
            expect([].getMax()).toEqual(null);
        });
    });
});


describe('Array', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/array.js');
    });
    describe('getMin()', function () {
        it('returns the max element in array', function () {
            expect([2,55,1,13,3].getMin()).toEqual(1);
        });
        it('returns null when empty array', function () {
            expect([].getMin()).toEqual(null);
        });
    });
});

describe('Array', function () {
    beforeEach(function () {
        require('../src/ruby-nice/array.js');
    });
    describe('property descriptors', function () {
        it('has no additional enumerable keys', function () {
            const keys = [];
            for (const k in [1]) {
                keys.push(k);
            }
            expect(keys).toEqual(['0']);
        });
        it('defines flatten as writable, configurable, non-enumerable', function () {
            const descriptor = Object.getOwnPropertyDescriptor(Array.prototype, 'flatten');
            expect(descriptor.enumerable).toEqual(false);
            expect(descriptor.writable).toEqual(true);
            expect(descriptor.configurable).toEqual(true);
        });
        it('defines all new array methods as writable, configurable, non-enumerable', function () {
            const names = [
                'compact', 'compactBang', 'uniq', 'uniqBang', 'sum', 'isEmpty',
                'eachSlice', 'eachCons', 'groupBy', 'partition', 'tally', 'zip',
                'take', 'drop', 'chunk', 'reject', 'shuffle', 'rotate',
            ];
            for (const name of names) {
                const descriptor = Object.getOwnPropertyDescriptor(Array.prototype, name);
                expect(descriptor).toBeDefined();
                expect(descriptor.enumerable).toEqual(false);
                expect(descriptor.writable).toEqual(true);
                expect(descriptor.configurable).toEqual(true);
            }
        });
    });

    describe('compact()', function () {
        it('function is defined', function () {
            expect(typeof [].compact).toEqual('function');
        });
        it('[1, nil, 2, nil, 3].compact == [1, 2, 3]', function () {
            const orig = [1, null, 2, undefined, 3];
            expect(orig.compact()).toEqual([1, 2, 3]);
            expect(orig).toEqual([1, null, 2, undefined, 3]);
        });
        it('preserves falsy non-nullish values and removes sparse holes', function () {
            const sparse = [0, false, '', NaN, , null, undefined];
            const res = sparse.compact();
            expect(res.slice(0, 3)).toEqual([0, false, '']);
            expect(Number.isNaN(res[3])).toEqual(true);
            expect(res.length).toEqual(4);
        });
        it('[].compact == []', function () {
            expect([].compact()).toEqual([]);
        });
    });

    describe('compactBang()', function () {
        it('function is defined', function () {
            expect(typeof [].compactBang).toEqual('function');
        });
        it('[1, nil, 2].compact! mutates in place and returns self', function () {
            const arr = [1, null, 2, undefined, 3];
            const ret = arr.compactBang();
            expect(ret).toBe(arr);
            expect(arr).toEqual([1, 2, 3]);
        });
        it('[1, 2].compact! == nil when unchanged', function () {
            const arr = [1, 2, false, 0, ''];
            expect(arr.compactBang()).toEqual(null);
            expect(arr).toEqual([1, 2, false, 0, '']);
        });
        it('[].compact! == nil', function () {
            expect([].compactBang()).toEqual(null);
        });
        it('compacts sparse holes in place and returns self', function () {
            const arr = [1, , 2];
            const ret = arr.compactBang();
            expect(ret).toBe(arr);
            expect(arr).toEqual([1, 2]);
        });
    });

    describe('uniq()', function () {
        it('function is defined', function () {
            expect(typeof [].uniq).toEqual('function');
        });
        it('[1, 2, 1, 3, 2].uniq == [1, 2, 3]', function () {
            const orig = [1, 2, 1, 3, 2];
            expect(orig.uniq()).toEqual([1, 2, 3]);
            expect(orig).toEqual([1, 2, 1, 3, 2]);
        });
        it('deduplicates NaN, null, undefined, and unicode strings', function () {
            const res = [NaN, NaN, null, null, undefined, undefined, '🚀', '🚀'].uniq();
            expect(res.length).toEqual(4);
            expect(Number.isNaN(res[0])).toEqual(true);
            expect(res.slice(1)).toEqual([null, undefined, '🚀']);
        });
        it('[1, 2, 3].uniq { |x| x % 2 } == [1, 2]', function () {
            expect([1, 2, 3, 4].uniq((x) => x % 2)).toEqual([1, 2]);
        });
        it('treats false returned from key_function as a normal key', function () {
            expect([1, 2, 3].uniq(() => false)).toEqual([1]);
        });
        it('throws TypeError if key_function is not a function', function () {
            expect(() => [1, 2].uniq('bad')).toThrow(/^TypeError/);
        });
    });

    describe('uniqBang()', function () {
        it('function is defined', function () {
            expect(typeof [].uniqBang).toEqual('function');
        });
        it('[1, 2, 1].uniq! mutates in place and returns self', function () {
            const arr = [1, 2, 1, 3];
            const ret = arr.uniqBang();
            expect(ret).toBe(arr);
            expect(arr).toEqual([1, 2, 3]);
        });
        it('[1, 2].uniq! == nil when unchanged', function () {
            const arr = [1, 2, 3];
            expect(arr.uniqBang()).toEqual(null);
            expect(arr).toEqual([1, 2, 3]);
        });
        it('supports key_function and returns null if unchanged', function () {
            const arr = [1, 2, 3];
            const ret = arr.uniqBang((x) => x % 2);
            expect(ret).toBe(arr);
            expect(arr).toEqual([1, 2]);
            expect([1, 2].uniqBang((x) => x)).toEqual(null);
        });
        it('throws TypeError if key_function is not a function', function () {
            expect(() => [1, 2].uniqBang(123)).toThrow(/^TypeError/);
        });
    });

    describe('sum()', function () {
        it('function is defined', function () {
            expect(typeof [].sum).toEqual('function');
        });
        it('[].sum == 0 and [].sum(10) == 10', function () {
            expect([].sum()).toEqual(0);
            expect([].sum(10)).toEqual(10);
            expect([].sum('')).toEqual('');
        });
        it('[1, 2, 3].sum == 6 and [1, 2, 3].sum(10) { |x| x * 2 } == 22', function () {
            expect([1, 2, 3].sum()).toEqual(6);
            expect([1, 2, 3].sum((x) => x * 2)).toEqual(12);
            expect([1, 2, 3].sum(10, (x) => x * 2)).toEqual(22);
            expect([1, 2, 3].sum(undefined, (x) => x * 2)).toEqual(12);
        });
        it('["a", "b"].sum("") == "ab"', function () {
            expect(['a', 'b'].sum('')).toEqual('ab');
        });
        it('treats callback returning 0/false cleanly without breaking', function () {
            expect([1, 2].sum(() => 0)).toEqual(0);
        });
        it('throws TypeError for incompatible types or bad mapper', function () {
            expect(() => [1, 'a'].sum()).toThrow(/^TypeError/);
            expect(() => [1, null].sum()).toThrow(/^TypeError/);
            expect(() => [1, , 3].sum()).toThrow(/^TypeError/);
            expect(() => [1, 2].sum('a')).toThrow(/^TypeError/);
            expect(() => ['a', 1].sum('')).toThrow(/^TypeError/);
            expect(() => [1, 2].sum(null)).toThrow(/^TypeError/);
            expect(() => [1, 2].sum(0, 'not_fn')).toThrow(/^TypeError/);
        });
    });

    describe('isEmpty()', function () {
        it('function is defined', function () {
            expect(typeof [].isEmpty).toEqual('function');
        });
        it('[].empty? == true and [1].empty? == false', function () {
            expect([].isEmpty()).toEqual(true);
            expect([1].isEmpty()).toEqual(false);
            expect([undefined].isEmpty()).toEqual(false);
        });
    });

    describe('eachSlice()', function () {
        it('function is defined', function () {
            expect(typeof [].eachSlice).toEqual('function');
        });
        it('[1, 2, 3, 4, 5].each_slice(2) returns slices when no callback', function () {
            expect([1, 2, 3, 4, 5].eachSlice(2)).toEqual([[1, 2], [3, 4], [5]]);
            expect([].eachSlice(2)).toEqual([]);
            expect([1, 2, 3, 4].eachSlice(2.9)).toEqual([[1, 2], [3, 4]]);
        });
        it('[1, 2, 3, 4, 5].each_slice(2) {} returns self and supports break on false', function () {
            const arr = [1, 2, 3, 4, 5];
            const collected = [];
            const ret = arr.eachSlice(2, (slice) => {
                collected.push(slice);
                if (collected.length === 2) return false;
            });
            expect(ret).toBe(arr);
            expect(collected).toEqual([[1, 2], [3, 4]]);
        });
        it('throws ArgumentError, TypeError, RangeError for invalid args', function () {
            expect(() => [1, 2].eachSlice()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].eachSlice(0)).toThrow('ArgumentError (invalid slice size)');
            expect(() => [1, 2].eachSlice(-2)).toThrow('ArgumentError (invalid slice size)');
            expect(() => [1, 2].eachSlice('2')).toThrow(/^TypeError/);
            expect(() => [1, 2].eachSlice(Infinity)).toThrow(/^RangeError/);
            expect(() => [1, 2].eachSlice(NaN)).toThrow(/^RangeError/);
            expect(() => [1, 2].eachSlice(2, 'bad')).toThrow(/^TypeError/);
        });
    });

    describe('eachCons()', function () {
        it('function is defined', function () {
            expect(typeof [].eachCons).toEqual('function');
        });
        it('[1, 2, 3, 4].each_cons(2) returns sliding windows when no callback', function () {
            expect([1, 2, 3, 4].eachCons(2)).toEqual([[1, 2], [2, 3], [3, 4]]);
            expect([1].eachCons(2)).toEqual([]);
            expect([1, 2, 3, 4].eachCons(2.9)).toEqual([[1, 2], [2, 3], [3, 4]]);
        });
        it('[1, 2, 3, 4].each_cons(2) {} returns self and supports break on false', function () {
            const arr = [1, 2, 3, 4];
            const collected = [];
            const ret = arr.eachCons(2, (win) => {
                collected.push(win);
                if (win[0] === 2) return false;
            });
            expect(ret).toBe(arr);
            expect(collected).toEqual([[1, 2], [2, 3]]);
        });
        it('throws ArgumentError, TypeError, RangeError for invalid args', function () {
            expect(() => [1, 2].eachCons()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].eachCons(0)).toThrow('ArgumentError (invalid size)');
            expect(() => [1, 2].eachCons(-1)).toThrow('ArgumentError (invalid size)');
            expect(() => [1, 2].eachCons('2')).toThrow(/^TypeError/);
            expect(() => [1, 2].eachCons(Infinity)).toThrow(/^RangeError/);
            expect(() => [1, 2].eachCons(NaN)).toThrow(/^RangeError/);
            expect(() => [1, 2].eachCons(2, 123)).toThrow(/^TypeError/);
        });
    });

    describe('groupBy()', function () {
        it('function is defined', function () {
            expect(typeof [].groupBy).toEqual('function');
        });
        it('[1, 2, 3, 4].group_by { |x| x.even? }', function () {
            expect([1, 2, 3, 4].groupBy((x) => x % 2 === 0)).toEqual({
                false: [1, 3],
                true: [2, 4],
            });
            expect([].groupBy((x) => x)).toEqual({});
        });
        it('handles __proto__ keys safely without mutating prototype', function () {
            const grouped = ['a', 'b', 'c'].groupBy((x) => (x === 'b' ? 'other' : '__proto__'));
            expect(Object.getPrototypeOf(grouped)).toBe(Object.prototype);
            expect(Object.hasOwn(grouped, '__proto__')).toEqual(true);
            expect(grouped['__proto__']).toEqual(['a', 'c']);
            expect(grouped.other).toEqual(['b']);
        });
        it('throws ArgumentError / TypeError for missing or invalid callback', function () {
            expect(() => [1].groupBy()).toThrow(/^ArgumentError/);
            expect(() => [1].groupBy('bad')).toThrow(/^TypeError/);
        });
    });

    describe('partition()', function () {
        it('function is defined', function () {
            expect(typeof [].partition).toEqual('function');
        });
        it('[1, 2, 3, 4].partition { |x| x.even? } == [[2, 4], [1, 3]]', function () {
            expect([1, 2, 3, 4].partition((x) => x % 2 === 0)).toEqual([[2, 4], [1, 3]]);
            expect([].partition((x) => x)).toEqual([[], []]);
        });
        it('treats false return value as falsy partition, not loop break', function () {
            expect([1, 2, 3].partition(() => false)).toEqual([[], [1, 2, 3]]);
        });
        it('throws ArgumentError / TypeError for missing or invalid callback', function () {
            expect(() => [1].partition()).toThrow(/^ArgumentError/);
            expect(() => [1].partition(null)).toThrow(/^TypeError/);
        });
    });

    describe('tally()', function () {
        it('function is defined', function () {
            expect(typeof [].tally).toEqual('function');
        });
        it('["a", "b", "a"].tally == {"a" => 2, "b" => 1}', function () {
            expect(['a', 'b', 'a'].tally()).toEqual({ a: 2, b: 1 });
            expect([].tally()).toEqual({});
        });
        it('["a"].tally({"a" => 2, "c" => 1}) mutates and returns counts_hash', function () {
            const counts = { a: 2, c: 1 };
            const ret = ['a', 'b'].tally(counts);
            expect(ret).toBe(counts);
            expect(counts).toEqual({ a: 3, c: 1, b: 1 });
        });
        it('handles __proto__ elements safely without mutating prototype', function () {
            const res = ['__proto__', '__proto__', 'ok'].tally();
            expect(Object.getPrototypeOf(res)).toBe(Object.prototype);
            expect(Object.hasOwn(res, '__proto__')).toEqual(true);
            expect(res['__proto__']).toEqual(2);
            expect(res.ok).toEqual(1);
        });
        it('throws TypeError when counts_hash is not a plain Object', function () {
            expect(() => ['a'].tally('bad')).toThrow(/^TypeError/);
            expect(() => ['a'].tally([])).toThrow(/^TypeError/);
            expect(() => ['a'].tally(null)).toThrow(/^TypeError/);
        });
    });

    describe('zip()', function () {
        it('function is defined', function () {
            expect(typeof [].zip).toEqual('function');
        });
        it('[1, 2, 3].zip([4, 5], [6]) == [[1, 4, 6], [2, 5, nil], [3, nil, nil]]', function () {
            expect([1, 2, 3].zip([4, 5], [6])).toEqual([[1, 4, 6], [2, 5, null], [3, null, null]]);
            expect([1, 2].zip([3, 4, 5])).toEqual([[1, 3], [2, 4]]);
            expect([1, 2].zip()).toEqual([[1], [2]]);
            expect([].zip([1, 2])).toEqual([]);
        });
        it('[1, 2].zip([3, 4]) {} returns null and supports break on false', function () {
            const rows = [];
            const ret = [1, 2, 3].zip([4, 5, 6], (row) => {
                rows.push(row);
                if (row[0] === 2) return false;
            });
            expect(ret).toEqual(null);
            expect(rows).toEqual([[1, 4], [2, 5]]);
        });
        it('throws TypeError if an argument is not an Array', function () {
            expect(() => [1].zip('not_arr')).toThrow(/^TypeError/);
            expect(() => [1].zip([2], {})).toThrow(/^TypeError/);
        });
    });

    describe('take()', function () {
        it('function is defined', function () {
            expect(typeof [].take).toEqual('function');
        });
        it('[1, 2, 3, 4].take(2) == [1, 2]', function () {
            expect([1, 2, 3, 4].take(2)).toEqual([1, 2]);
            expect([1, 2].take(0)).toEqual([]);
            expect([1, 2].take(10)).toEqual([1, 2]);
            expect([1, 2].take(1.9)).toEqual([1]);
        });
        it('throws ArgumentError, TypeError, RangeError for invalid args', function () {
            expect(() => [1, 2].take()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].take(-1)).toThrow('ArgumentError (attempt to take negative size)');
            expect(() => [1, 2].take('1')).toThrow(/^TypeError/);
            expect(() => [1, 2].take(Infinity)).toThrow(/^RangeError/);
            expect(() => [1, 2].take(NaN)).toThrow(/^RangeError/);
        });
    });

    describe('drop()', function () {
        it('function is defined', function () {
            expect(typeof [].drop).toEqual('function');
        });
        it('[1, 2, 3, 4].drop(2) == [3, 4]', function () {
            expect([1, 2, 3, 4].drop(2)).toEqual([3, 4]);
            expect([1, 2].drop(0)).toEqual([1, 2]);
            expect([1, 2].drop(10)).toEqual([]);
            expect([1, 2].drop(1.9)).toEqual([2]);
        });
        it('throws ArgumentError, TypeError, RangeError for invalid args', function () {
            expect(() => [1, 2].drop()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].drop(-1)).toThrow('ArgumentError (attempt to drop negative size)');
            expect(() => [1, 2].drop('1')).toThrow(/^TypeError/);
            expect(() => [1, 2].drop(Infinity)).toThrow(/^RangeError/);
            expect(() => [1, 2].drop(NaN)).toThrow(/^RangeError/);
        });
    });

    describe('chunk()', function () {
        it('function is defined', function () {
            expect(typeof [].chunk).toEqual('function');
        });
        it('[3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5].chunk { |n| n.even? }', function () {
            expect([3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5].chunk((n) => n % 2 === 0)).toEqual([
                [false, [3, 1]],
                [true, [4]],
                [false, [1, 5, 9]],
                [true, [2, 6]],
                [false, [5, 3, 5]],
            ]);
            expect([].chunk((x) => x)).toEqual([]);
        });
        it('groups consecutive NaN keys with Object.is', function () {
            const res = [1, 2, 3].chunk((n) => (n <= 2 ? NaN : 'end'));
            expect(res.length).toEqual(2);
            expect(Number.isNaN(res[0][0])).toEqual(true);
            expect(res[0][1]).toEqual([1, 2]);
            expect(res[1]).toEqual(['end', [3]]);
        });
        it('drops null/undefined (splitting chunks) and isolates Symbol.for("_alone") / "_alone"', function () {
            const alone_sym = Symbol.for('_alone');
            const res = [1, 2, 3, 4, 5, 6, 7].chunk((n) => {
                if (n === 2) return null;
                if (n === 4) return undefined;
                if (n === 6) return alone_sym;
                return n % 2 === 1;
            });
            expect(res).toEqual([
                [true, [1]],
                [true, [3]],
                [true, [5]],
                [alone_sym, [6]],
                [true, [7]],
            ]);
            expect([1, 2].chunk(() => '_alone')).toEqual([
                ['_alone', [1]],
                ['_alone', [2]],
            ]);
        });
        it('throws ArgumentError / TypeError for missing or invalid callback', function () {
            expect(() => [1].chunk()).toThrow(/^ArgumentError/);
            expect(() => [1].chunk('bad')).toThrow(/^TypeError/);
        });
    });

    describe('reject()', function () {
        it('function is defined', function () {
            expect(typeof [].reject).toEqual('function');
        });
        it('[1, 2, 3, 4].reject { |x| x.even? } == [1, 3]', function () {
            expect([1, 2, 3, 4].reject((x) => x % 2 === 0)).toEqual([1, 3]);
            expect([].reject((x) => x)).toEqual([]);
        });
        it('treats false return value as falsy (keeps element, does not break)', function () {
            expect([1, 2, 3].reject(() => false)).toEqual([1, 2, 3]);
        });
        it('throws ArgumentError / TypeError for missing or invalid callback', function () {
            expect(() => [1].reject()).toThrow(/^ArgumentError/);
            expect(() => [1].reject(123)).toThrow(/^TypeError/);
        });
    });

    describe('shuffle()', function () {
        it('function is defined', function () {
            expect(typeof [].shuffle).toEqual('function');
        });
        it('returns a new shuffled copy without mutating receiver', function () {
            const orig = [1, 2, 3, 4, 5];
            const shuffled = orig.shuffle();
            expect(shuffled).not.toBe(orig);
            expect(orig).toEqual([1, 2, 3, 4, 5]);
            expect(shuffled.slice().sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5]);
            expect([].shuffle()).toEqual([]);
        });
        it('produces different permutations across runs', function () {
            const seen = new Set();
            for (let i = 0; i < 50; ++i) {
                seen.add([1, 2, 3, 4].shuffle().join(','));
            }
            expect(seen.size).toBeGreaterThan(1);
        });
    });

    describe('rotate()', function () {
        it('function is defined', function () {
            expect(typeof [].rotate).toEqual('function');
        });
        it('[1, 2, 3, 4].rotate variants match Ruby', function () {
            const orig = [1, 2, 3, 4];
            expect(orig.rotate()).toEqual([2, 3, 4, 1]);
            expect(orig.rotate(2)).toEqual([3, 4, 1, 2]);
            expect(orig.rotate(-1)).toEqual([4, 1, 2, 3]);
            expect(orig.rotate(-6)).toEqual([3, 4, 1, 2]);
            expect(orig.rotate(6)).toEqual([3, 4, 1, 2]);
            expect(orig.rotate(0)).toEqual([1, 2, 3, 4]);
            expect([1, 2, 3].rotate(1.9)).toEqual([2, 3, 1]);
            expect([].rotate()).toEqual([]);
            expect([].rotate(-5)).toEqual([]);
            expect(orig).toEqual([1, 2, 3, 4]);
        });
        it('throws TypeError / RangeError for invalid count', function () {
            expect(() => [1, 2].rotate('1')).toThrow(/^TypeError/);
            expect(() => [1, 2].rotate(Infinity)).toThrow(/^RangeError/);
            expect(() => [1, 2].rotate(NaN)).toThrow(/^RangeError/);
        });
    });

    describe('rb_* mirrors, Array specialization, descriptors, and No-Override guard', function () {
        const array_mirrors = [
            ['flatten', 'rb_flatten'],
            ['getMax', 'rb_max'],
            ['getMin', 'rb_min'],
            ['compact', 'rb_compact'],
            ['compactBang', 'rb_compact__b'],
            ['uniq', 'rb_uniq'],
            ['uniqBang', 'rb_uniq__b'],
            ['sum', 'rb_sum'],
            ['isEmpty', 'rb_empty__q'],
            ['eachSlice', 'rb_each_slice'],
            ['eachCons', 'rb_each_cons'],
            ['groupBy', 'rb_group_by'],
            ['partition', 'rb_partition'],
            ['tally', 'rb_tally'],
            ['zip', 'rb_zip'],
            ['take', 'rb_take'],
            ['drop', 'rb_drop'],
            ['chunk', 'rb_chunk'],
            ['reject', 'rb_reject'],
            ['shuffle', 'rb_shuffle'],
            ['rotate', 'rb_rotate'],
        ];

        it('registers every Array.prototype rb_* mirror with exact function identity and non-enumerable descriptor', function () {
            for (const [js_name, rb_name] of array_mirrors) {
                expect(Array.prototype[rb_name]).toBe(Array.prototype[js_name]);
                for (const prop of [js_name, rb_name]) {
                    const desc = Object.getOwnPropertyDescriptor(Array.prototype, prop);
                    expect(desc).toBeDefined();
                    expect(desc.writable).toBe(true);
                    expect(desc.configurable).toBe(true);
                    expect(desc.enumerable).toBe(false);
                }
            }
            expect(Array.prototype.rb_last).toBe(Object.prototype.getLast);
            expect(Array.prototype.rb_sample).toBe(Object.prototype.getSample);
            for (const prop of ['rb_last', 'rb_sample']) {
                const desc = Object.getOwnPropertyDescriptor(Array.prototype, prop);
                expect(desc).toBeDefined();
                expect(desc.writable).toBe(true);
                expect(desc.configurable).toBe(true);
                expect(desc.enumerable).toBe(false);
            }
        });

        it('specializes Array.prototype rb_compact, rb_empty__q, rb_reject and adds rb_last/rb_sample only on Array.prototype', function () {
            for (const specialized of ['rb_compact', 'rb_empty__q', 'rb_reject']) {
                expect(Object.hasOwn(Array.prototype, specialized)).toBe(true);
                expect(Object.hasOwn(Object.prototype, specialized)).toBe(true);
                expect(Array.prototype[specialized]).not.toBe(Object.prototype[specialized]);
            }
            expect(Object.hasOwn(Object.prototype, 'rb_last')).toBe(false);
            expect(Object.hasOwn(Object.prototype, 'rb_sample')).toBe(false);
            expect(Object.hasOwn(Array.prototype, 'rb_last')).toBe(true);
            expect(Object.hasOwn(Array.prototype, 'rb_sample')).toBe(true);
        });

        it('behaves identically through all Array rb_* mirrors (plus inherited rb_each_with_index and rb_first)', function () {
            expect([1, [2, [3]]].rb_flatten()).toEqual([1, 2, 3]);
            expect([1, 5, 2].rb_max()).toBe(5);
            expect([1, 5, 2].rb_min()).toBe(1);
            expect([1, null, 2, undefined].rb_compact()).toEqual([1, 2]);
            const a1 = [1, null, 2];
            expect(a1.rb_compact__b()).toBe(a1);
            expect(a1).toEqual([1, 2]);
            expect([1, 1, 2].rb_uniq()).toEqual([1, 2]);
            const a2 = [1, 1, 2];
            expect(a2.rb_uniq__b()).toBe(a2);
            expect(a2).toEqual([1, 2]);
            expect([1, 2, 3].rb_sum()).toBe(6);
            expect([].rb_empty__q()).toBe(true);
            expect([1].rb_empty__q()).toBe(false);
            expect([1, 2, 3, 4].rb_each_slice(2)).toEqual([[1, 2], [3, 4]]);
            expect([1, 2, 3].rb_each_cons(2)).toEqual([[1, 2], [2, 3]]);
            expect([1, 2, 3].rb_group_by((x) => x % 2)).toEqual({'1': [1, 3], '0': [2]});
            expect([1, 2, 3, 4].rb_partition((x) => x % 2 === 0)).toEqual([[2, 4], [1, 3]]);
            expect(['a', 'b', 'a'].rb_tally()).toEqual({a: 2, b: 1});
            expect([1, 2].rb_zip([3, 4])).toEqual([[1, 3], [2, 4]]);
            expect([1, 2, 3].rb_take(2)).toEqual([1, 2]);
            expect([1, 2, 3].rb_drop(1)).toEqual([2, 3]);
            expect([1, 1, 2].rb_chunk((x) => x)).toEqual([[1, [1, 1]], [2, [2]]]);
            expect([1, 2, 3, 4].rb_reject((x) => x % 2 === 0)).toEqual([1, 3]);
            expect([1, 2, 3].rb_shuffle().slice().sort((a, b) => a - b)).toEqual([1, 2, 3]);
            expect([1, 2, 3, 4].rb_rotate(1)).toEqual([2, 3, 4, 1]);
            expect([10, 20, 30].rb_first()).toBe(10);
            expect([10, 20, 30].rb_last()).toBe(30);
            expect([10, 20, 30]).toContain([10, 20, 30].rb_sample());
            const seen = [];
            ['x', 'y'].rb_each_with_index((el, i) => seen.push([el, i]));
            expect(seen).toEqual([['x', 0], ['y', 1]]);
        });

        it('leaves native Array.prototype methods 100% untouched and guards pre-existing direct properties', function () {
            for (const [name, original] of Object.entries(native_array_methods)) {
                expect(Array.prototype[name]).toBe(original);
            }
            const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
            const pre_existing = function () { return 'native-like'; };
            const mock_proto = { uniq: pre_existing };
            RubyNice.definePatchMethod(mock_proto, 'uniq', 'uniq', Array.prototype.uniq);
            expect(mock_proto.uniq).toBe(pre_existing);
            expect(mock_proto.rb_uniq).toBe(Array.prototype.uniq);
        });
    });
});