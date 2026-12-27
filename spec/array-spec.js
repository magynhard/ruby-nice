
const native_array_methods = {
    at: Array.prototype.at,
    concat: Array.prototype.concat,
    entries: Array.prototype.entries,
    every: Array.prototype.every,
    fill: Array.prototype.fill,
    filter: Array.prototype.filter,
    find: Array.prototype.find,
    findIndex: Array.prototype.findIndex,
    findLast: Array.prototype.findLast,
    flat: Array.prototype.flat,
    flatMap: Array.prototype.flatMap,
    forEach: Array.prototype.forEach,
    includes: Array.prototype.includes,
    indexOf: Array.prototype.indexOf,
    join: Array.prototype.join,
    lastIndexOf: Array.prototype.lastIndexOf,
    map: Array.prototype.map,
    pop: Array.prototype.pop,
    push: Array.prototype.push,
    reduce: Array.prototype.reduce,
    reverse: Array.prototype.reverse,
    shift: Array.prototype.shift,
    slice: Array.prototype.slice,
    some: Array.prototype.some,
    sort: Array.prototype.sort,
    unshift: Array.prototype.unshift,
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
        it('returns the max element in array ([2,55,77,13,0].max => 77)', function () {
            expect([2,55,77,13,0].getMax()).toEqual(77);
            expect([2,55,77,13,0].rb_max()).toEqual(77);
        });
        it('returns null when empty array ([].max => null)', function () {
            expect([].getMax()).toEqual(null);
            expect([].rb_max()).toEqual(null);
        });
        it('handles strings, single NaN, and null count like Ruby 4.0', function () {
            expect(['b', 'c', 'a'].getMax()).toBe('c');
            expect(Number.isNaN([NaN].getMax())).toBe(true);
            expect([1, 2].getMax(null)).toBe(2);
            expect([].getMax(null)).toBe(null);
            expect([1, 2].getMax(null, (a, b) => b - a)).toBe(1);
        });
        it('returns top n elements for integer count ([3,1,2].max(2) => [3,2])', function () {
            expect([3, 1, 2].getMax(2)).toEqual([3, 2]);
            expect([3, 1, 2, 3].getMax(3)).toEqual([3, 3, 2]);
            expect([1, 2, 3].getMax(1.9)).toEqual([3]);
            expect([3, 1, 2].getMax(0)).toEqual([]);
            expect([].getMax(2)).toEqual([]);
            expect([].getMax(0)).toEqual([]);
            expect([3, 1, 2].rb_max(2)).toEqual([3, 2]);
        });
        it('supports comparator callbacks with and without n', function () {
            expect(['a', 'ccc', 'bb'].getMax((a, b) => a.length - b.length)).toBe('ccc');
            expect(['a', 'ccc', 'bb'].getMax(2, (a, b) => a.length - b.length)).toEqual(['ccc', 'bb']);
            expect(['aa', 'b', 'cc', 'd'].getMax(2, (a, b) => a.length - b.length)).toEqual(['aa', 'cc']);
            expect(['a', 'ccc', 'bb'].rb_max(2, (a, b) => a.length - b.length)).toEqual(['ccc', 'bb']);
            expect([].getMax((a, b) => a - b)).toBe(null);
            expect([].getMax(2, (a, b) => a - b)).toEqual([]);
        });
        it('throws Ruby-style errors on invalid arguments', function () {
            expect(() => [1, 2].getMax(-1)).toThrow(/^ArgumentError \(negative size \(-1\)\)/);
            expect(() => [1, 2].getMax('x')).toThrow(/^TypeError/);
            expect(() => [1, 2].getMax(1, 'not-a-fn')).toThrow(/^TypeError/);
            expect(() => [1, 2].getMax(1, (a, b) => a - b, 'extra')).toThrow(/^ArgumentError \(wrong number of arguments \(given 3, expected 0\.\.2\)\)/);
            expect(() => [1, 'a'].getMax()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].getMax(() => null)).toThrow(/^ArgumentError/);
        });
    });
});


describe('Array', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/array.js');
    });
    describe('getMin()', function () {
        it('returns the min element in array ([2,55,1,13,3].min => 1)', function () {
            expect([2,55,1,13,3].getMin()).toEqual(1);
            expect([2,55,1,13,3].rb_min()).toEqual(1);
        });
        it('returns null when empty array ([].min => null)', function () {
            expect([].getMin()).toEqual(null);
            expect([].rb_min()).toEqual(null);
        });
        it('handles strings, single NaN, and null count like Ruby 4.0', function () {
            expect(['b', 'c', 'a'].getMin()).toBe('a');
            expect(Number.isNaN([NaN].getMin())).toBe(true);
            expect([1, 2].getMin(null)).toBe(1);
            expect([].getMin(null)).toBe(null);
            expect([1, 2].getMin(null, (a, b) => b - a)).toBe(2);
        });
        it('returns bottom n elements for integer count ([3,1,2].min(2) => [1,2])', function () {
            expect([3, 1, 2].getMin(2)).toEqual([1, 2]);
            expect([3, 1, 2, 1].getMin(3)).toEqual([1, 1, 2]);
            expect([1, 2, 3].getMin(1.9)).toEqual([1]);
            expect([3, 1, 2].getMin(0)).toEqual([]);
            expect([].getMin(2)).toEqual([]);
            expect([].getMin(0)).toEqual([]);
            expect([3, 1, 2].rb_min(2)).toEqual([1, 2]);
        });
        it('supports comparator callbacks with and without n', function () {
            expect(['a', 'ccc', 'bb'].getMin((a, b) => a.length - b.length)).toBe('a');
            expect(['a', 'ccc', 'bb'].getMin(2, (a, b) => a.length - b.length)).toEqual(['a', 'bb']);
            expect(['aa', 'b', 'cc', 'd'].getMin(2, (a, b) => a.length - b.length)).toEqual(['b', 'd']);
            expect(['a', 'ccc', 'bb'].rb_min(2, (a, b) => a.length - b.length)).toEqual(['a', 'bb']);
            expect([].getMin((a, b) => a - b)).toBe(null);
            expect([].getMin(2, (a, b) => a - b)).toEqual([]);
        });
        it('throws Ruby-style errors on invalid arguments', function () {
            expect(() => [1, 2].getMin(-1)).toThrow(/^ArgumentError \(negative size \(-1\)\)/);
            expect(() => [1, 2].getMin('x')).toThrow(/^TypeError/);
            expect(() => [1, 2].getMin(1, 'not-a-fn')).toThrow(/^TypeError/);
            expect(() => [1, 2].getMin(1, (a, b) => a - b, 'extra')).toThrow(/^ArgumentError \(wrong number of arguments \(given 3, expected 0\.\.2\)\)/);
            expect(() => [1, 'a'].getMin()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].getMin(() => null)).toThrow(/^ArgumentError/);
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
                'maxBy', 'minBy', 'minmax', 'minmaxBy', 'sortBy', 'sortByBang',
                'filterMap', 'count', 'hasNone', 'hasOne', 'eachWithObject',
                'takeWhile', 'dropWhile', 'reverseEach', 'dig', 'fetch', 'valuesAt',
                'fetchValues', 'deleteAt', 'delete', 'deleteIf', 'keepIf',
                'transpose', 'union', 'intersection', 'difference', 'isIntersecting',
                'combination', 'repeatedCombination', 'permutation', 'repeatedPermutation',
                'product', 'bsearch', 'bsearchIndex', 'flattenBang', 'rotateBang',
                'shuffleBang', 'mapBang', 'collectBang', 'filterBang', 'selectBang',
                'rejectBang', 'sliceBang', 'assoc', 'rassoc', 'clear', 'insert',
                'replace', 'cycle', 'eachIndex', 'grep', 'grepV', 'chunkWhile',
                'sliceBefore', 'sliceAfter', 'sliceWhen', 'chain', 'eachEntry',
                'toA', 'toH', 'toS',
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
            expect(() => ['a', null].sum('')).toThrow(/^TypeError/);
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
            expect(() => [1, 2].take(null)).toThrow('TypeError (no implicit conversion of nil into Integer)');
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
            ['flattenBang', 'rb_flatten__b'],
            ['getMax', 'rb_max'],
            ['getMin', 'rb_min'],
            ['maxBy', 'rb_max_by'],
            ['minBy', 'rb_min_by'],
            ['minmax', 'rb_minmax'],
            ['minmaxBy', 'rb_minmax_by'],
            ['sortBy', 'rb_sort_by'],
            ['sortByBang', 'rb_sort_by__b'],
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
            ['shuffleBang', 'rb_shuffle__b'],
            ['rotate', 'rb_rotate'],
            ['rotateBang', 'rb_rotate__b'],
            ['filterMap', 'rb_filter_map'],
            ['count', 'rb_count'],
            ['hasNone', 'rb_none__q'],
            ['hasOne', 'rb_one__q'],
            ['eachWithObject', 'rb_each_with_object'],
            ['takeWhile', 'rb_take_while'],
            ['dropWhile', 'rb_drop_while'],
            ['reverseEach', 'rb_reverse_each'],
            ['dig', 'rb_dig'],
            ['fetch', 'rb_fetch'],
            ['valuesAt', 'rb_values_at'],
            ['fetchValues', 'rb_fetch_values'],
            ['deleteAt', 'rb_delete_at'],
            ['delete', 'rb_delete'],
            ['deleteIf', 'rb_delete_if'],
            ['keepIf', 'rb_keep_if'],
            ['transpose', 'rb_transpose'],
            ['union', 'rb_union'],
            ['intersection', 'rb_intersection'],
            ['difference', 'rb_difference'],
            ['isIntersecting', 'rb_intersect__q'],
            ['combination', 'rb_combination'],
            ['repeatedCombination', 'rb_repeated_combination'],
            ['permutation', 'rb_permutation'],
            ['repeatedPermutation', 'rb_repeated_permutation'],
            ['product', 'rb_product'],
            ['bsearch', 'rb_bsearch'],
            ['bsearchIndex', 'rb_bsearch_index'],
            ['mapBang', 'rb_map__b'],
            ['collectBang', 'rb_collect__b'],
            ['filterBang', 'rb_filter__b'],
            ['selectBang', 'rb_select__b'],
            ['rejectBang', 'rb_reject__b'],
            ['sliceBang', 'rb_slice__b'],
            ['assoc', 'rb_assoc'],
            ['rassoc', 'rb_rassoc'],
            ['clear', 'rb_clear'],
            ['insert', 'rb_insert'],
            ['replace', 'rb_replace'],
            ['cycle', 'rb_cycle'],
            ['eachIndex', 'rb_each_index'],
            ['grep', 'rb_grep'],
            ['grepV', 'rb_grep_v'],
            ['chunkWhile', 'rb_chunk_while'],
            ['sliceBefore', 'rb_slice_before'],
            ['sliceAfter', 'rb_slice_after'],
            ['sliceWhen', 'rb_slice_when'],
            ['chain', 'rb_chain'],
            ['eachEntry', 'rb_each_entry'],
            ['toA', 'rb_to_a'],
            ['toH', 'rb_to_h'],
            ['toS', 'rb_to_s'],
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
            const colliding_rb_names = [
                'rb_reverse', 'rb_reverse__b', 'rb_sort', 'rb_sort__b', 'rb_each',
                'rb_map', 'rb_collect', 'rb_filter', 'rb_select', 'rb_find_all',
                'rb_find', 'rb_detect', 'rb_find_index', 'rb_index', 'rb_rindex',
                'rb_rfind', 'rb_include__q', 'rb_member__q', 'rb_all__q', 'rb_any__q',
                'rb_slice', 'rb_flat_map', 'rb_collect_concat', 'rb_reduce', 'rb_inject',
                'rb_entries', 'rb_length', 'rb_size', 'rb_join', 'rb_concat',
                'rb_push', 'rb_append', 'rb_pop', 'rb_shift', 'rb_unshift', 'rb_prepend',
                'rb_fill', 'rb_at',
            ];
            for (const prop of colliding_rb_names) {
                const desc = Object.getOwnPropertyDescriptor(Array.prototype, prop);
                expect(desc).toBeDefined();
                expect(typeof desc.value).toBe('function');
                expect(desc.writable).toBe(true);
                expect(desc.configurable).toBe(true);
                expect(desc.enumerable).toBe(false);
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

    describe('flatten(level) and flattenBang()', function () {
        it('[1, [2, [3]]].flatten(level) supports optional depth', function () {
            expect([1, [2, [3]]].flatten(0)).toEqual([1, [2, [3]]]);
            expect([1, [2, [3]]].flatten(1)).toEqual([1, 2, [3]]);
            expect([1, [2, [3]]].flatten(-1)).toEqual([1, 2, 3]);
            expect([1, [2, [3]]].flatten(null)).toEqual([1, 2, 3]);
            expect(() => [1, [2]].flatten('1')).toThrow(/^TypeError/);
            expect(() => [1, [2]].flatten(Infinity)).toThrow(/^RangeError/);
        });
        it('[1, [2, [3]]].flatten! mutates in place and returns self or null', function () {
            const arr = [1, [2, [3]]];
            expect(arr.flattenBang(0)).toBe(null);
            expect(arr).toEqual([1, [2, [3]]]);
            expect(arr.flattenBang(1)).toBe(arr);
            expect(arr).toEqual([1, 2, [3]]);
            expect(arr.flattenBang(-1)).toBe(arr);
            expect(arr).toEqual([1, 2, 3]);
            expect(arr.flattenBang()).toBe(null);
            expect([].flattenBang()).toBe(null);
        });
    });

    describe('maxBy(), minBy(), minmax(), minmaxBy(), sortBy(), sortByBang()', function () {
        it('maxBy() and rb_max_by() match Ruby 4.0', function () {
            expect([].maxBy((x) => x)).toBe(null);
            expect(['a', 'bbb', 'cc'].maxBy((s) => s.length)).toBe('bbb');
            expect(['aa', 'bb', 'cc'].maxBy((s) => s.length)).toBe('aa');
            expect(['aa', 'bb', 'cc'].maxBy(2, (s) => s.length)).toEqual(['aa', 'bb']);
            expect(['a', 'bbb', 'cc'].maxBy(2, (s) => s.length)).toEqual(['bbb', 'cc']);
            expect(['a', 'bbb', 'cc'].maxBy(0, (s) => s.length)).toEqual([]);
            expect([].maxBy(2, (s) => s)).toEqual([]);
            expect(['a', 'bbb'].rb_max_by((s) => s.length)).toBe('bbb');
            expect(() => [1, 2].maxBy()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].maxBy(() => 1, 'extra')).toThrow(/^ArgumentError/);
            expect(() => [1, 2].maxBy(-1, (x) => x)).toThrow(/^ArgumentError/);
            expect(() => [1, 2].maxBy(1)).toThrow(/^ArgumentError/);
            expect(() => [1, 2].maxBy(1, 'bad')).toThrow(/^TypeError/);
            expect(() => [1, 'a'].maxBy((x) => x)).toThrow(/^ArgumentError/);
        });

        it('minBy() and rb_min_by() match Ruby 4.0', function () {
            expect([].minBy((x) => x)).toBe(null);
            expect(['bbb', 'a', 'cc'].minBy((s) => s.length)).toBe('a');
            expect(['aa', 'bb', 'cc'].minBy((s) => s.length)).toBe('aa');
            expect(['aa', 'bb', 'cc'].minBy(2, (s) => s.length)).toEqual(['aa', 'bb']);
            expect(['bbb', 'a', 'cc'].minBy(2, (s) => s.length)).toEqual(['a', 'cc']);
            expect(['bbb', 'a', 'cc'].minBy(0, (s) => s.length)).toEqual([]);
            expect(['bbb', 'a'].rb_min_by((s) => s.length)).toBe('a');
            expect(() => [1, 2].minBy()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].minBy((x) => x, 'extra')).toThrow(/^ArgumentError/);
            expect(() => [1, 2].minBy(-1, (x) => x)).toThrow(/^ArgumentError/);
            expect(() => [1, 2].minBy(1)).toThrow(/^ArgumentError/);
            expect(() => [1, 2].minBy(1, 'bad')).toThrow(/^TypeError/);
        });

        it('minmax() and rb_minmax() match Ruby 4.0 and throw on mixed types without comparator', function () {
            expect([].minmax()).toEqual([null, null]);
            expect([1].minmax()).toEqual([1, 1]);
            expect([3, 1, 2].minmax()).toEqual([1, 3]);
            expect(['b', 'a', 'c'].minmax()).toEqual(['a', 'c']);
            const d1 = new Date(1000);
            const d2 = new Date(2000);
            expect([d2, d1, d1].minmax()).toEqual([d1, d2]);
            expect([d1, d2, d1].minmax()).toEqual([d1, d2]);
            expect([[1, 2], [1], [1, 1]].minmax()).toEqual([[1], [1, 2]]);
            expect(['a', 'bbb', 'cc'].minmax((a, b) => a.length - b.length)).toEqual(['a', 'bbb']);
            expect([3, 1, 2].rb_minmax()).toEqual([1, 3]);
            expect(() => [1, 'a'].minmax()).toThrow(/^ArgumentError/);
            expect(() => [NaN, 1].minmax()).toThrow(/^ArgumentError/);
            expect(() => [new Date('invalid'), d1].minmax()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].minmax('bad')).toThrow(/^TypeError/);
            expect(() => [1, 2].minmax(() => null)).toThrow(/^ArgumentError/);
        });

        it('minmaxBy() and rb_minmax_by() match Ruby 4.0', function () {
            expect([].minmaxBy((x) => x)).toEqual([null, null]);
            expect(['bbb', 'a', 'cc'].minmaxBy((s) => s.length)).toEqual(['a', 'bbb']);
            expect(['a', 'bbb', 'cc'].minmaxBy((s) => s.length)).toEqual(['a', 'bbb']);
            expect([5, 1, 9, 3].minmaxBy((x) => x)).toEqual([1, 9]);
            expect(['aa', 'bb', 'cc'].minmaxBy((s) => s.length)).toEqual(['aa', 'aa']);
            expect(['bbb', 'a', 'cc'].rb_minmax_by((s) => s.length)).toEqual(['a', 'bbb']);
            expect(() => [1].minmaxBy()).toThrow(/^ArgumentError/);
            expect(() => [1].minmaxBy('bad')).toThrow(/^TypeError/);
        });

        it('sortBy() and sortByBang() match Ruby 4.0', function () {
            const orig = ['apple', 'pear', 'fig'];
            expect(orig.sortBy((s) => s.length)).toEqual(['fig', 'pear', 'apple']);
            expect(orig).toEqual(['apple', 'pear', 'fig']);
            expect(orig.rb_sort_by((s) => s.length)).toEqual(['fig', 'pear', 'apple']);

            const mut = [3, 1, 2];
            const ret = mut.sortByBang((x) => -x);
            expect(ret).toBe(mut);
            expect(mut).toEqual([3, 2, 1]);
            expect([].sortByBang((x) => x)).toEqual([]);
            expect([2, 1].rb_sort_by__b((x) => x)).toEqual([1, 2]);
            expect(() => [1].sortBy()).toThrow(/^ArgumentError/);
            expect(() => [1].sortBy('bad')).toThrow(/^TypeError/);
            expect(() => [1].sortByBang()).toThrow(/^ArgumentError/);
            expect(() => [1].sortByBang('bad')).toThrow(/^TypeError/);
        });
    });

    describe('filterMap(), count(), hasNone(), hasOne()', function () {
        it('filterMap() keeps values not false, null, or undefined', function () {
            expect([1, 2, 3, 4].filterMap((n) => (n % 2 === 0 ? n * 10 : null))).toEqual([20, 40]);
            expect([0, 1, 2, 3].filterMap((n) => (n === 1 ? false : (n === 2 ? undefined : n)))).toEqual([0, 3]);
            expect([1, 2].rb_filter_map((n) => n * 2)).toEqual([2, 4]);
            expect(() => [1].filterMap()).toThrow(/^ArgumentError/);
            expect(() => [1].filterMap('bad')).toThrow(/^TypeError/);
        });

        it('count() counts length, matching value (SameValueZero), or predicate matches', function () {
            expect([1, 2, 4, 2].count()).toBe(4);
            expect([1, 2, 4, 2].count(2)).toBe(2);
            expect([NaN, 1, NaN].count(NaN)).toBe(2);
            expect([1, 2, 4, 2].count((n) => n % 2 === 0)).toBe(3);
            expect([1, 2, 2].rb_count(2)).toBe(2);
        });

        it('hasNone() / rb_none__q() matches Ruby 4.0', function () {
            expect([].hasNone()).toBe(true);
            expect([null, undefined, false].hasNone()).toBe(true);
            expect([0].hasNone()).toBe(false);
            expect([null, true].hasNone()).toBe(false);
            expect([1, 2].hasNone(3)).toBe(true);
            expect([1, 2].hasNone(2)).toBe(false);
            expect(['foo', 'bar'].hasNone(/z/g)).toBe(true);
            expect(['foo', 'bar'].hasNone(/ba/g)).toBe(false);
            expect([1, 2, 3].hasNone((x) => x > 5)).toBe(true);
            expect([1, 2, 3].hasNone((x) => x > 2)).toBe(false);
            expect([1, 2, 3].rb_none__q((x) => x > 5)).toBe(true);
        });

        it('hasOne() / rb_one__q() matches Ruby 4.0', function () {
            expect([].hasOne()).toBe(false);
            expect([true].hasOne()).toBe(true);
            expect([0].hasOne()).toBe(true);
            expect([true, true].hasOne()).toBe(false);
            expect([null, true, false].hasOne()).toBe(true);
            expect([1, 2, 2].hasOne(1)).toBe(true);
            expect([1, 2, 2].hasOne(2)).toBe(false);
            expect(['a', 'b', 'c'].hasOne(/b/)).toBe(true);
            expect(['a', 'b', 'b'].hasOne(/b/)).toBe(false);
            expect([1, 2, 3].hasOne((x) => x > 2)).toBe(true);
            expect([1, 2, 3].hasOne((x) => x > 0)).toBe(false);
            expect([1, 2, 3].rb_one__q((x) => x > 2)).toBe(true);
        });
    });

    describe('eachWithObject(), takeWhile(), dropWhile(), reverseEach()', function () {
        it('eachWithObject() accumulates into obj and breaks on return false', function () {
            const acc = {};
            const ret = [1, 2, 3].eachWithObject(acc, (x, h) => {
                h[x] = x * 2;
            });
            expect(ret).toBe(acc);
            expect(acc).toEqual({ '1': 2, '2': 4, '3': 6 });

            const out = [];
            [1, 2, 3, 4].rb_each_with_object(out, (x, arr) => {
                arr.push(x);
                if (x === 2) return false;
            });
            expect(out).toEqual([1, 2]);
            expect(() => [1].eachWithObject({})).toThrow(/^ArgumentError/);
            expect(() => [1].eachWithObject({}, 'bad')).toThrow(/^TypeError/);
        });

        it('takeWhile() and dropWhile() match Ruby 4.0', function () {
            expect([1, 2, 3, 4, 0].takeWhile((x) => x < 3)).toEqual([1, 2]);
            expect([1, 2, 3, 4, 0].dropWhile((x) => x < 3)).toEqual([3, 4, 0]);
            expect([1, 2].rb_take_while((x) => x < 2)).toEqual([1]);
            expect([1, 2].rb_drop_while((x) => x < 2)).toEqual([2]);
            expect(() => [1].takeWhile()).toThrow(/^ArgumentError/);
            expect(() => [1].takeWhile('bad')).toThrow(/^TypeError/);
            expect(() => [1].dropWhile()).toThrow(/^ArgumentError/);
            expect(() => [1].dropWhile('bad')).toThrow(/^TypeError/);
        });

        it('reverseEach() iterates backwards, breaks on return false, and returns self', function () {
            const arr = [1, 2, 3, 4];
            const collected = [];
            const ret = arr.reverseEach((x) => {
                collected.push(x);
                if (x === 2) return false;
            });
            expect(ret).toBe(arr);
            expect(collected).toEqual([4, 3, 2]);
            const all = [];
            arr.rb_reverse_each((x) => all.push(x));
            expect(all).toEqual([4, 3, 2, 1]);
            expect(() => [1].reverseEach()).toThrow(/^ArgumentError/);
            expect(() => [1].reverseEach('bad')).toThrow(/^TypeError/);
        });
    });

    describe('dig(), fetch(), valuesAt(), fetchValues()', function () {
        it('dig() extracts nested values with negative indices and plain objects', function () {
            expect([1, [2, [3, 4]]].dig(1, 1, 0)).toBe(3);
            expect([1, { a: [10, 20] }].dig(1, 'a', -1)).toBe(20);
            expect([1, 2].dig(5)).toBe(null);
            expect([1, 2].dig(-5)).toBe(null);
            expect([1, null].dig(1, 0)).toBe(null);
            expect([1, { a: 2 }].dig(1, 'missing')).toBe(null);
            expect([1, [2]].rb_dig(1, 0)).toBe(2);
            expect(() => [1].dig()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].dig(0, 0)).toThrow(/^TypeError/);
            expect(() => [1, 2].dig('a')).toThrow(/^TypeError/);
            expect(() => [1, 2].dig(Infinity)).toThrow(/^RangeError/);
        });

        it('fetch() returns element or default/fallback, or throws IndexError', function () {
            expect([10, 20, 30].fetch(1)).toBe(20);
            expect([10, 20, 30].fetch(-1)).toBe(30);
            expect([10, 20, 30].fetch(5, 'def')).toBe('def');
            expect([10, 20, 30].fetch(5, (i) => i * 2)).toBe(10);
            expect([10, 20, 30].fetch(5, 'ignored', (i) => i + 1)).toBe(6);
            expect([10, 20].rb_fetch(-2)).toBe(10);
            expect(() => [10, 20].fetch()).toThrow(/^ArgumentError/);
            expect(() => [10, 20].fetch(5)).toThrow(/^IndexError/);
            expect(() => [10, 20].fetch(-3)).toThrow(/^IndexError/);
            expect(() => [10, 20].fetch('0')).toThrow(/^TypeError/);
            expect(() => [10, 20].fetch(5, 'a', 'not_fn')).toThrow(/^TypeError/);
        });

        it('valuesAt() and fetchValues() match Ruby 4.0', function () {
            expect([10, 20, 30].valuesAt(0, -1, 5, -5)).toEqual([10, 30, null, null]);
            expect([10, 20, 30].rb_values_at(1, -1)).toEqual([20, 30]);
            expect([10, 20, 30].fetchValues(0, -1)).toEqual([10, 30]);
            expect([10, 20, 30].fetchValues(0, 5, (i) => `miss:${i}`)).toEqual([10, 'miss:5']);
            expect([10, 20, 30].rb_fetch_values(0, -1)).toEqual([10, 30]);
            expect(() => [10, 20].fetchValues(0, 5)).toThrow(/^IndexError/);
        });
    });

    describe('deleteAt(), delete(), deleteIf(), keepIf()', function () {
        it('deleteAt() removes at index and returns deleted element or null', function () {
            const a = [1, 2, 3];
            expect(a.deleteAt(1)).toBe(2);
            expect(a).toEqual([1, 3]);
            expect(a.deleteAt(5)).toBe(null);
            expect(a.deleteAt(-1)).toBe(3);
            expect(a).toEqual([1]);
            expect(a.rb_delete_at(0)).toBe(1);
            expect(a).toEqual([]);
            expect(() => a.deleteAt()).toThrow(/^ArgumentError/);
        });

        it('delete() removes all matching elements in place and returns deleted or fallback', function () {
            const b = [1, 2, 3, 2];
            expect(b.delete(2)).toBe(2);
            expect(b).toEqual([1, 3]);
            expect(b.delete(9)).toBe(null);
            expect(b.delete(9, () => 'not found')).toBe('not found');
            expect(b.rb_delete(1)).toBe(1);
            expect(b).toEqual([3]);
            expect(() => b.delete()).toThrow(/^ArgumentError/);
            expect(() => b.delete(3, 'bad')).toThrow(/^TypeError/);
        });

        it('deleteIf() and keepIf() mutate in place and always return self', function () {
            const c = [1, 2, 3, 4];
            expect(c.deleteIf((x) => x % 2 === 0)).toBe(c);
            expect(c).toEqual([1, 3]);
            expect(c.rb_delete_if((x) => x > 10)).toBe(c);
            expect(() => c.deleteIf()).toThrow(/^ArgumentError/);
            expect(() => c.deleteIf('bad')).toThrow(/^TypeError/);

            const d = [1, 2, 3, 4];
            expect(d.keepIf((x) => x % 2 === 0)).toBe(d);
            expect(d).toEqual([2, 4]);
            expect(d.rb_keep_if(() => true)).toBe(d);
            expect(() => d.keepIf()).toThrow(/^ArgumentError/);
            expect(() => d.keepIf('bad')).toThrow(/^TypeError/);
        });
    });

    describe('transpose(), union(), intersection(), difference(), isIntersecting()', function () {
        it('transpose() transposes rows and columns or throws on jagged/non-array', function () {
            expect([[1, 2], [3, 4], [5, 6]].transpose()).toEqual([[1, 3, 5], [2, 4, 6]]);
            expect([].transpose()).toEqual([]);
            expect([[], []].transpose()).toEqual([]);
            expect([[1, 2], [3, 4]].rb_transpose()).toEqual([[1, 3], [2, 4]]);
            expect(() => [[1, 2], [3]].transpose()).toThrow(/^IndexError/);
            expect(() => [1, 2].transpose()).toThrow(/^TypeError/);
        });

        it('union(), intersection(), difference(), isIntersecting() match Ruby 4.0', function () {
            expect([1, 2, 2].union([2, 3], [4, 1])).toEqual([1, 2, 3, 4]);
            expect([1, 2, 2].union()).toEqual([1, 2]);
            expect([1, 2].rb_union([2, 3])).toEqual([1, 2, 3]);
            expect(() => [1].union('bad')).toThrow(/^TypeError/);

            expect([1, 2, 2, 3].intersection([2, 3, 4], [2, 5])).toEqual([2]);
            expect([1, 2, 2].intersection()).toEqual([1, 2]);
            expect([1, 2, 3].rb_intersection([2, 3])).toEqual([2, 3]);
            expect(() => [1].intersection('bad')).toThrow(/^TypeError/);

            expect([1, 2, 2, 3, 4].difference([2, 4], [3])).toEqual([1]);
            expect([1, 1, 2].difference([2])).toEqual([1, 1]);
            expect([1, 2, 3].rb_difference([2])).toEqual([1, 3]);
            expect(() => [1].difference('bad')).toThrow(/^TypeError/);

            expect([1, 2, 3].isIntersecting([3, 4])).toBe(true);
            expect([1, 2].isIntersecting([3, 4])).toBe(false);
            expect([].isIntersecting([])).toBe(false);
            expect([1, 2, 3].rb_intersect__q([2, 5])).toBe(true);
            expect(() => [1].isIntersecting()).toThrow(/^ArgumentError/);
            expect(() => [1].isIntersecting('bad')).toThrow(/^TypeError/);
        });
    });

    describe('combination(), repeatedCombination(), permutation(), repeatedPermutation(), product()', function () {
        it('combination() supports return array and callback with break', function () {
            expect([1, 2, 3].combination(2)).toEqual([[1, 2], [1, 3], [2, 3]]);
            expect([1, 2].combination(0)).toEqual([[]]);
            expect([1, 2].combination(3)).toEqual([]);
            expect([1, 2].combination(-1)).toEqual([]);
            const zero_cb = [];
            expect([1, 2].combination(0, (c) => zero_cb.push(c))).toEqual([1, 2]);
            expect(zero_cb).toEqual([[]]);
            expect([1, 2].combination(3, () => {})).toEqual([1, 2]);

            const arr = [1, 2, 3];
            const out = [];
            expect(arr.combination(2, (c) => {
                out.push(c);
                if (out.length === 2) return false;
            })).toBe(arr);
            expect(out).toEqual([[1, 2], [1, 3]]);
            expect([1, 2].rb_combination(1)).toEqual([[1], [2]]);
            expect(() => [1].combination()).toThrow(/^ArgumentError/);
            expect(() => [1].combination(1, 'bad')).toThrow(/^TypeError/);
        });

        it('repeatedCombination() supports return array and callback with break', function () {
            expect([1, 2, 3].repeatedCombination(2)).toEqual([[1, 1], [1, 2], [1, 3], [2, 2], [2, 3], [3, 3]]);
            expect([1, 2].repeatedCombination(0)).toEqual([[]]);
            expect([1, 2].repeatedCombination(-1)).toEqual([]);
            expect([1, 2].repeatedCombination(-1, () => {})).toEqual([1, 2]);
            expect([].repeatedCombination(0)).toEqual([[]]);
            expect([].repeatedCombination(2)).toEqual([]);
            expect([].repeatedCombination(2, () => {})).toEqual([]);
            const zero_cb = [];
            expect([1, 2].repeatedCombination(0, (c) => zero_cb.push(c))).toEqual([1, 2]);
            expect(zero_cb).toEqual([[]]);
            const out = [];
            const arr = [1, 2];
            expect(arr.repeatedCombination(2, (c) => {
                out.push(c);
                if (out.length === 2) return false;
            })).toBe(arr);
            expect(out).toEqual([[1, 1], [1, 2]]);
            expect([1, 2].rb_repeated_combination(2)).toEqual([[1, 1], [1, 2], [2, 2]]);
            expect(() => [1].repeatedCombination()).toThrow(/^ArgumentError/);
            expect(() => [1].repeatedCombination(1, 'bad')).toThrow(/^TypeError/);
        });

        it('permutation() supports optional n, callback with break, and rb_permutation()', function () {
            expect([1, 2, 3].permutation(2)).toEqual([[1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 2]]);
            expect([1, 2].permutation()).toEqual([[1, 2], [2, 1]]);
            expect([1, 2].permutation(null)).toEqual([[1, 2], [2, 1]]);
            expect([1, 2].permutation(0)).toEqual([[]]);
            expect([1, 2].permutation(3)).toEqual([]);
            expect([1, 2].permutation(-1)).toEqual([]);
            expect([1, 2].permutation(-1, () => {})).toEqual([1, 2]);
            const zero_cb = [];
            expect([1, 2].permutation(0, (p) => zero_cb.push(p))).toEqual([1, 2]);
            expect(zero_cb).toEqual([[]]);
            const out = [];
            const arr = [1, 2];
            expect(arr.permutation((p) => {
                out.push(p);
                return false;
            })).toBe(arr);
            expect(out).toEqual([[1, 2]]);
            expect([1, 2].rb_permutation(2)).toEqual([[1, 2], [2, 1]]);
            expect(() => [1, 2].permutation(() => {}, 'extra')).toThrow(/^ArgumentError/);
            expect(() => [1, 2].permutation(1, 'bad')).toThrow(/^TypeError/);
        });

        it('repeatedPermutation() supports return array and callback with break', function () {
            expect([1, 2].repeatedPermutation(2)).toEqual([[1, 1], [1, 2], [2, 1], [2, 2]]);
            expect([1, 2].repeatedPermutation(0)).toEqual([[]]);
            expect([1, 2].repeatedPermutation(-1)).toEqual([]);
            expect([1, 2].repeatedPermutation(-1, () => {})).toEqual([1, 2]);
            expect([].repeatedPermutation(0)).toEqual([[]]);
            expect([].repeatedPermutation(2)).toEqual([]);
            expect([].repeatedPermutation(2, () => {})).toEqual([]);
            const zero_cb = [];
            expect([1, 2].repeatedPermutation(0, (p) => zero_cb.push(p))).toEqual([1, 2]);
            expect(zero_cb).toEqual([[]]);
            const out = [];
            const arr = [1, 2];
            expect(arr.repeatedPermutation(2, (p) => {
                out.push(p);
                if (out.length === 2) return false;
            })).toBe(arr);
            expect(out).toEqual([[1, 1], [1, 2]]);
            expect([1, 2].rb_repeated_permutation(1)).toEqual([[1], [2]]);
            expect(() => [1].repeatedPermutation()).toThrow(/^ArgumentError/);
            expect(() => [1].repeatedPermutation(1, 'bad')).toThrow(/^TypeError/);
        });

        it('product() returns array of arrays or yields with break and returns self', function () {
            expect([1, 2].product([3, 4], [5])).toEqual([[1, 3, 5], [1, 4, 5], [2, 3, 5], [2, 4, 5]]);
            expect([1, 2].product()).toEqual([[1], [2]]);
            expect([1, 2].product([])).toEqual([]);
            const arr = [1, 2];
            const out = [];
            expect(arr.product([3, 4], (row) => {
                out.push(row);
                if (out.length === 2) return false;
            })).toBe(arr);
            expect(out).toEqual([[1, 3], [1, 4]]);
            expect([1, 2].rb_product([3])).toEqual([[1, 3], [2, 3]]);
            expect(() => [1].product('bad')).toThrow(/^TypeError/);
        });
    });

    describe('bsearch() and bsearchIndex()', function () {
        it('supports find-minimum (boolean) and find-any (number) modes', function () {
            const ary = [0, 4, 7, 10, 12];
            expect(ary.bsearch((x) => x >= 4)).toBe(4);
            expect(ary.bsearch((x) => x >= 6)).toBe(7);
            expect(ary.bsearch((x) => x >= 100)).toBe(null);
            expect(ary.bsearch((x) => 7 - x)).toBe(7);
            expect(ary.bsearch((x) => 5 - x)).toBe(null);
            expect(ary.bsearch(() => null)).toBe(null);

            expect(ary.bsearchIndex((x) => x >= 4)).toBe(1);
            expect(ary.bsearchIndex((x) => x >= 100)).toBe(null);
            expect(ary.bsearchIndex((x) => 7 - x)).toBe(2);
            expect(ary.rb_bsearch((x) => x >= 4)).toBe(4);
            expect(ary.rb_bsearch_index((x) => x >= 4)).toBe(1);

            expect(() => ary.bsearch()).toThrow(/^ArgumentError/);
            expect(() => ary.bsearch('bad')).toThrow(/^TypeError/);
            expect(() => ary.bsearch(() => 'bad')).toThrow(/^TypeError/);
            expect(() => ary.bsearch(() => NaN)).toThrow(/^TypeError/);
            let toggle1 = false;
            expect(() => ary.bsearch(() => {
                toggle1 = !toggle1;
                return toggle1 ? true : 0;
            })).toThrow(/^TypeError/);
            let toggle2 = false;
            expect(() => ary.bsearch(() => {
                toggle2 = !toggle2;
                return toggle2 ? 1 : true;
            })).toThrow(/^TypeError/);
        });
    });

    describe('Bang mutators: mapBang, collectBang, filterBang, selectBang, rejectBang, sliceBang, rotateBang, shuffleBang', function () {
        it('mapBang() and collectBang() mutate in place and return self', function () {
            const a = [1, 2, 3];
            expect(a.mapBang((x) => x * 2)).toBe(a);
            expect(a).toEqual([2, 4, 6]);
            expect(a.collectBang((x) => x + 1)).toBe(a);
            expect(a).toEqual([3, 5, 7]);
            expect(a.rb_map__b((x) => x - 1)).toBe(a);
            expect(a.rb_collect__b((x) => x)).toBe(a);
            expect(() => a.mapBang()).toThrow(/^ArgumentError/);
            expect(() => a.mapBang('bad')).toThrow(/^TypeError/);
        });

        it('filterBang() and selectBang() mutate in place and return self or null if unchanged', function () {
            const a = [1, 2, 3, 4];
            expect(a.filterBang((x) => x % 2 === 0)).toBe(a);
            expect(a).toEqual([2, 4]);
            expect(a.filterBang((x) => x % 2 === 0)).toBe(null);
            const b = [1, 2, 3];
            expect(b.selectBang((x) => x > 1)).toBe(b);
            expect(b).toEqual([2, 3]);
            expect(b.selectBang(() => true)).toBe(null);
            expect([1, 2].rb_filter__b((x) => x === 2)).toEqual([2]);
            expect([1, 2].rb_select__b((x) => x === 2)).toEqual([2]);
            expect(() => [1].filterBang()).toThrow(/^ArgumentError/);
            expect(() => [1].filterBang('bad')).toThrow(/^TypeError/);
        });

        it('rejectBang() mutates in place and returns self or null if unchanged', function () {
            const a = [1, 2, 3, 4];
            expect(a.rejectBang((x) => x % 2 === 0)).toBe(a);
            expect(a).toEqual([1, 3]);
            expect(a.rejectBang(() => false)).toBe(null);
            expect([1, 2].rb_reject__b((x) => x === 1)).toEqual([2]);
            expect(() => [1].rejectBang()).toThrow(/^ArgumentError/);
            expect(() => [1].rejectBang('bad')).toThrow(/^TypeError/);
        });

        it('sliceBang() mutates in place and matches Ruby 4.0', function () {
            const g = [1, 2, 3, 4, 5];
            expect(g.sliceBang(1)).toBe(2);
            expect(g).toEqual([1, 3, 4, 5]);
            expect(g.sliceBang(1, 2)).toEqual([3, 4]);
            expect(g).toEqual([1, 5]);
            expect(g.sliceBang(10)).toBe(null);
            expect(g.sliceBang(-10)).toBe(null);
            expect(g.sliceBang(-10, 2)).toBe(null);
            expect(g.sliceBang(-1, 2)).toEqual([5]);
            expect(g).toEqual([1]);

            const h = [1, 2, 3];
            expect(h.sliceBang(1, 0)).toEqual([]);
            expect(h.sliceBang(3, 0)).toEqual([]);
            expect(h.sliceBang(5, 0)).toBe(null);
            expect(h.sliceBang(1, -1)).toBe(null);
            expect(h.rb_slice__b(0)).toBe(1);
            expect(() => h.sliceBang()).toThrow(/^ArgumentError/);
        });

        it('rotateBang() and shuffleBang() mutate in place and always return self', function () {
            const r = [1, 2, 3, 4];
            expect(r.rotateBang(2)).toBe(r);
            expect(r).toEqual([3, 4, 1, 2]);
            expect(r.rotateBang(0)).toBe(r);
            expect([].rotateBang(1)).toEqual([]);
            expect(r.rb_rotate__b(-2)).toEqual([1, 2, 3, 4]);

            const s = [1, 2, 3, 4, 5];
            expect(s.shuffleBang()).toBe(s);
            expect(s.slice().sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5]);
            expect(s.rb_shuffle__b()).toBe(s);
        });
    });

    describe('assoc, rassoc, clear, insert, replace, cycle, eachIndex, grep, grepV, chunkWhile, slice*, chain, eachEntry, toA, toH, toS', function () {
        it('assoc() and rassoc() find first matching pair', function () {
            const arr = ['x', [], ['z'], ['a', 1], ['b', 2]];
            expect(arr.assoc('b')).toEqual(['b', 2]);
            expect(arr.assoc('c')).toBe(null);
            expect(arr.rassoc(2)).toEqual(['b', 2]);
            expect(arr.rassoc(3)).toBe(null);
            expect(arr.rb_assoc('a')).toEqual(['a', 1]);
            expect(arr.rb_rassoc(1)).toEqual(['a', 1]);
        });

        it('clear(), insert(), replace() mutate in place and match Ruby 4.0', function () {
            const a = [1, 2, 3];
            expect(a.clear()).toBe(a);
            expect(a).toEqual([]);
            expect([1].rb_clear()).toEqual([]);

            const b = ['a', 'b', 'c'];
            expect(b.insert(1, 'x', 'y')).toBe(b);
            expect(b).toEqual(['a', 'x', 'y', 'b', 'c']);
            expect(b.insert(-1, 'z')).toEqual(['a', 'x', 'y', 'b', 'c', 'z']);
            expect(b.insert(-2, 'w')).toEqual(['a', 'x', 'y', 'b', 'c', 'w', 'z']);

            const c = ['a'];
            expect(c.insert(3, 'd')).toEqual(['a', null, null, 'd']);
            const e = [1];
            expect(e.insert(5)).toEqual([1]);
            expect(['a'].rb_insert(0, '0')).toEqual(['0', 'a']);
            expect(() => ['a'].insert(-5, 'd')).toThrow(/^IndexError/);
            expect(() => ['a'].insert()).toThrow(/^ArgumentError/);

            const d = [1, 2];
            expect(d.replace([3, 4, 5])).toBe(d);
            expect(d).toEqual([3, 4, 5]);
            expect(d.rb_replace([9])).toEqual([9]);
            expect(() => d.replace('bad')).toThrow(/^TypeError/);
        });

        it('cycle() supports 1-arg (fn) and 2-arg (n, fn) with break on false', function () {
            const out1 = [];
            expect([1, 2].cycle(2, (x) => { out1.push(x); })).toBe(null);
            expect(out1).toEqual([1, 2, 1, 2]);

            const out2 = [];
            expect([1, 2].cycle(0, (x) => { out2.push(x); })).toBe(null);
            expect(out2).toEqual([]);
            expect([].cycle(2, (x) => { out2.push(x); })).toBe(null);
            expect([].cycle(() => {})).toBe(null);

            const out3 = [];
            expect([10, 20].cycle((x) => {
                out3.push(x);
                if (out3.length === 5) return false;
            })).toBe(null);
            expect(out3).toEqual([10, 20, 10, 20, 10]);

            const out4 = [];
            [1, 2].rb_cycle(2, (x) => { out4.push(x); });
            expect(out4).toEqual([1, 2, 1, 2]);
            const out5 = [];
            [1, 2].cycle(2, (x) => {
                out5.push(x);
                if (out5.length === 2) return false;
            });
            expect(out5).toEqual([1, 2]);
            const out6 = [];
            [1, 2].cycle(null, (x) => {
                out6.push(x);
                if (out6.length === 3) return false;
            });
            expect(out6).toEqual([1, 2, 1]);
            expect(() => [1].cycle(() => {}, 'extra')).toThrow(/^ArgumentError/);
            expect(() => [1].cycle(2)).toThrow(/^ArgumentError/);
            expect(() => [1].cycle(2, 'bad')).toThrow(/^TypeError/);
        });

        it('eachIndex() iterates indices with break on false', function () {
            const arr = ['a', 'b', 'c'];
            const idx = [];
            expect(arr.eachIndex((i) => {
                idx.push(i);
                if (i === 1) return false;
            })).toBe(arr);
            expect(idx).toEqual([0, 1]);
            const all = [];
            arr.rb_each_index((i) => all.push(i));
            expect(all).toEqual([0, 1, 2]);
            expect(() => arr.eachIndex()).toThrow(/^ArgumentError/);
            expect(() => arr.eachIndex('bad')).toThrow(/^TypeError/);
        });

        it('grep() and grepV() match RegExp or values with optional mapper', function () {
            expect(['foo', 'bar', 'baz'].grep(/^ba/)).toEqual(['bar', 'baz']);
            expect(['foo', 'bar'].grep(/^ba/, (s) => s.toUpperCase())).toEqual(['BAR']);
            expect([1, '1', 2].grep(/1/)).toEqual(['1']);
            expect([1, 2, 3, 2].grep(2)).toEqual([2, 2]);
            expect(['foo', 'bar'].rb_grep(/ba/)).toEqual(['bar']);

            expect(['foo', 'bar', 'baz'].grepV(/^ba/)).toEqual(['foo']);
            expect(['foo', 'bar'].grepV(/^ba/, (s) => s.toUpperCase())).toEqual(['FOO']);
            expect(['foo', 'bar'].rb_grep_v(/ba/)).toEqual(['foo']);
            expect(() => [1].grep()).toThrow(/^ArgumentError/);
            expect(() => [1].grep(1, 'bad')).toThrow(/^TypeError/);
            expect(() => [1].grepV()).toThrow(/^ArgumentError/);
            expect(() => [1].grepV(1, 'bad')).toThrow(/^TypeError/);
        });

        it('chunkWhile(), sliceBefore(), sliceAfter(), sliceWhen() match Ruby 4.0', function () {
            const seq = [1, 2, 4, 9, 10, 11, 12, 15, 16, 19, 20, 21];
            const expected_chunks = [[1, 2], [4], [9, 10, 11, 12], [15, 16], [19, 20, 21]];
            expect(seq.chunkWhile((a, b) => a + 1 === b)).toEqual(expected_chunks);
            expect([].chunkWhile(() => true)).toEqual([]);
            expect([1].chunkWhile(() => true)).toEqual([[1]]);
            expect([1, 2].rb_chunk_while((a, b) => a + 1 === b)).toEqual([[1, 2]]);

            expect(['a', 'b', 'c', 'a', 'd'].sliceBefore('a')).toEqual([['a', 'b', 'c'], ['a', 'd']]);
            expect([1, 2, 3, 4, 5].sliceBefore((x) => x % 2 === 0)).toEqual([[1], [2, 3], [4, 5]]);
            expect([].sliceBefore('a')).toEqual([]);
            expect([1, 2, 3].rb_slice_before(2)).toEqual([[1], [2, 3]]);

            expect([1, 2, 3, 4, 5].sliceAfter((x) => x % 2 === 0)).toEqual([[1, 2], [3, 4], [5]]);
            expect([].sliceAfter((x) => x)).toEqual([]);
            expect([1, 2, 3].rb_slice_after(2)).toEqual([[1, 2], [3]]);

            expect(seq.sliceWhen((a, b) => a + 1 !== b)).toEqual(expected_chunks);
            expect([].sliceWhen(() => true)).toEqual([]);
            expect([1].sliceWhen(() => true)).toEqual([[1]]);
            expect([1, 2, 4].rb_slice_when((a, b) => a + 1 !== b)).toEqual([[1, 2], [4]]);
            expect(() => [1].chunkWhile()).toThrow(/^ArgumentError/);
            expect(() => [1].chunkWhile('bad')).toThrow(/^TypeError/);
            expect(() => [1].sliceBefore()).toThrow(/^ArgumentError/);
            expect(() => [1].sliceAfter()).toThrow(/^ArgumentError/);
            expect(() => [1].sliceWhen()).toThrow(/^ArgumentError/);
            expect(() => [1].sliceWhen('bad')).toThrow(/^TypeError/);
        });

        it('chain(), eachEntry(), toA(), toH(), toS() match Ruby 4.0', function () {
            expect([1, 2].chain([3, 4], [5])).toEqual([1, 2, 3, 4, 5]);
            expect([1, 2].rb_chain([3])).toEqual([1, 2, 3]);
            expect(() => [1].chain('bad')).toThrow(/^TypeError/);

            const entries = [];
            const arr = [1, [2], [3, 4]];
            expect(arr.eachEntry((x) => entries.push(x))).toBe(arr);
            expect(entries).toEqual([1, [2], [3, 4]]);
            expect(arr.rb_each_entry((x) => { if (Array.isArray(x)) return false; })).toBe(arr);
            expect(() => arr.eachEntry()).toThrow(/^ArgumentError/);
            expect(() => arr.eachEntry('bad')).toThrow(/^TypeError/);

            expect(arr.toA()).toBe(arr);
            expect(arr.rb_to_a()).toBe(arr);

            expect([['a', 1], ['b', 2]].toH()).toEqual({ a: 1, b: 2 });
            const sym = Symbol('k');
            expect([[sym, 99]].toH()[sym]).toBe(99);
            expect([1, 2].toH((x) => [String(x), x * 2])).toEqual({ '1': 2, '2': 4 });
            expect([['a', 1]].rb_to_h()).toEqual({ a: 1 });
            expect(() => [1, 2].toH()).toThrow(/^TypeError/);
            expect(() => [[1]].toH()).toThrow(/^ArgumentError/);
            expect(() => [1].toH('bad')).toThrow(/^TypeError/);

            const circ = [1];
            circ.push(circ);
            const bad_obj = { x: 1n };
            expect([1, 'a', null, undefined, { k: 1 }, bad_obj, [2]].toS()).toBe('[1, "a", null, undefined, {"k":1}, [object Object], [2]]');
            expect(circ.toS()).toBe('[1, [...]]');
            expect([1, 2].rb_to_s()).toBe('[1, 2]');
        });
    });

    describe('Colliding rb_* mirrors leave native Array.prototype methods untouched', function () {
        it('rb_reverse and rb_reverse__b match Ruby without altering native reverse', function () {
            const a = [1, 2, 3];
            expect(a.rb_reverse()).toEqual([3, 2, 1]);
            expect(a).toEqual([1, 2, 3]);
            expect(a.rb_reverse__b()).toBe(a);
            expect(a).toEqual([3, 2, 1]);
            expect(Array.prototype.reverse).toBe(native_array_methods.reverse);
        });

        it('rb_sort and rb_sort__b match Ruby comparison semantics and leave native sort untouched', function () {
            const nums = [10, 2, 1];
            expect(nums.rb_sort()).toEqual([1, 2, 10]);
            expect(nums).toEqual([10, 2, 1]);
            expect(['b', 'a', 'c'].rb_sort()).toEqual(['a', 'b', 'c']);
            expect([[1, 2], [1], [1, 1]].rb_sort()).toEqual([[1], [1, 1], [1, 2]]);
            expect(nums.rb_sort((a, b) => b - a)).toEqual([10, 2, 1]);
            expect([].rb_sort()).toEqual([]);
            expect([42].rb_sort()).toEqual([42]);
            expect(nums.rb_sort__b()).toBe(nums);
            expect(nums).toEqual([1, 2, 10]);
            expect([].rb_sort__b()).toEqual([]);
            expect([42].rb_sort__b()).toEqual([42]);
            expect(() => [1, 'a'].rb_sort()).toThrow(/^ArgumentError/);
            expect(() => [1, 'a'].rb_sort__b()).toThrow(/^ArgumentError/);
            expect(() => [1, 2].rb_sort('bad')).toThrow(/^TypeError/);
            expect(() => [1, 2].rb_sort(() => 'bad')).toThrow(/^ArgumentError/);
            expect(Array.prototype.sort).toBe(native_array_methods.sort);
        });

        it('rb_each, rb_map/rb_collect, rb_filter/rb_select/rb_find_all, rb_flat_map/rb_collect_concat, rb_reduce/rb_inject', function () {
            const seen = [];
            const a = [1, 2, 3];
            expect(a.rb_each((x) => {
                seen.push(x);
                if (x === 2) return false;
            })).toBe(a);
            expect(seen).toEqual([1, 2]);

            expect([1, 2, 3].rb_map((x) => x * 2)).toEqual([2, 4, 6]);
            expect([1, 2, 3].rb_collect((x) => x * 2)).toEqual([2, 4, 6]);
            expect(Array.prototype.rb_collect).toBe(Array.prototype.rb_map);

            expect([1, 2, 3, 4].rb_filter((x) => x % 2 === 0)).toEqual([2, 4]);
            expect([1, 2, 3, 4].rb_select((x) => x % 2 === 0)).toEqual([2, 4]);
            expect([1, 2, 3, 4].rb_find_all((x) => x % 2 === 0)).toEqual([2, 4]);
            expect(Array.prototype.rb_select).toBe(Array.prototype.rb_filter);
            expect(Array.prototype.rb_find_all).toBe(Array.prototype.rb_filter);

            expect([1, 2, 3].rb_flat_map((x) => [x, -x])).toEqual([1, -1, 2, -2, 3, -3]);
            expect([1, 2, 3].rb_collect_concat((x) => [x, -x])).toEqual([1, -1, 2, -2, 3, -3]);
            expect(Array.prototype.rb_collect_concat).toBe(Array.prototype.rb_flat_map);

            expect([1, 2, 3].rb_reduce((acc, x) => acc + x)).toBe(6);
            expect([1, 2, 3].rb_reduce(10, (acc, x) => acc + x)).toBe(16);
            expect([1, 2, 3].rb_reduce('+')).toBe(6);
            expect([10, 3, 2].rb_reduce('-')).toBe(5);
            expect([2, 3, 4].rb_reduce('*')).toBe(24);
            expect([24, 3, 2].rb_reduce('/')).toBe(4);
            expect([1, 2, 3].rb_inject(10, '+')).toBe(16);
            expect([].rb_reduce((acc, x) => acc + x)).toBe(null);
            expect([].rb_reduce(10, '+')).toBe(10);
            expect([42].rb_reduce((acc, x) => acc + x)).toBe(42);
            expect(Array.prototype.rb_inject).toBe(Array.prototype.rb_reduce);
            expect(() => [1].rb_each()).toThrow(/^ArgumentError/);
            expect(() => [1].rb_each('bad')).toThrow(/^TypeError/);
            expect(() => [1].rb_map()).toThrow(/^ArgumentError/);
            expect(() => [1].rb_map('bad')).toThrow(/^TypeError/);
            expect(() => [1].rb_filter()).toThrow(/^ArgumentError/);
            expect(() => [1].rb_filter('bad')).toThrow(/^TypeError/);
            expect(() => [1].rb_flat_map()).toThrow(/^ArgumentError/);
            expect(() => [1].rb_flat_map('bad')).toThrow(/^TypeError/);
            expect(() => [1].rb_reduce()).toThrow(/^ArgumentError/);
            expect(() => [1].rb_reduce(123)).toThrow(/^TypeError/);
            expect(() => [1].rb_reduce(10, 'bad')).toThrow(/^TypeError/);
        });

        it('rb_find/rb_detect, rb_find_index/rb_index, rb_rindex, rb_rfind, rb_include__q/rb_member__q, rb_all__q, rb_any__q', function () {
            expect([1, 2, 3].rb_find((x) => x > 1)).toBe(2);
            expect([1, 2].rb_find(() => 'none', (x) => x > 5)).toBe('none');
            expect([1, 2].rb_find(null, (x) => x > 5)).toBe(null);
            expect([1, 2].rb_detect((x) => x > 5)).toBe(null);
            expect(Array.prototype.rb_detect).toBe(Array.prototype.rb_find);
            expect(() => [1].rb_find()).toThrow(/^ArgumentError/);
            expect(() => [1].rb_find('bad', () => true)).toThrow(/^TypeError/);
            expect(() => [1].rb_find('bad')).toThrow(/^TypeError/);

            expect([10, 20, 30].rb_find_index(20)).toBe(1);
            expect([10, 20, 30].rb_find_index((x) => x > 15)).toBe(1);
            expect([10, 20, 30].rb_find_index((x) => x > 99)).toBe(null);
            expect([10, 20, 30].rb_index(99)).toBe(null);
            expect(Array.prototype.rb_index).toBe(Array.prototype.rb_find_index);
            expect(() => [1].rb_find_index()).toThrow(/^ArgumentError/);

            expect([10, 20, 10].rb_rindex(10)).toBe(2);
            expect([10, 20, 30].rb_rindex((x) => x < 25)).toBe(1);
            expect([10, 20].rb_rindex((x) => x > 99)).toBe(null);
            expect([10, 20].rb_rindex(99)).toBe(null);
            expect(() => [1].rb_rindex()).toThrow(/^ArgumentError/);

            expect([1, 2, 3, 2].rb_rfind((x) => x % 2 === 0)).toBe(2);
            expect([1, 2, 3].rb_rfind(() => 'none', (x) => x > 5)).toBe('none');
            expect([1, 2].rb_rfind(null, (x) => x > 5)).toBe(null);
            expect([1, 2].rb_rfind((x) => x > 5)).toBe(null);
            expect(() => [1].rb_rfind()).toThrow(/^ArgumentError/);
            expect(() => [1].rb_rfind('bad', () => true)).toThrow(/^TypeError/);
            expect(() => [1].rb_rfind('bad')).toThrow(/^TypeError/);

            expect([1, 2, NaN].rb_include__q(NaN)).toBe(true);
            expect([1, 2, 3].rb_member__q(2)).toBe(true);
            expect([1, 2, 3].rb_include__q(9)).toBe(false);
            expect(Array.prototype.rb_member__q).toBe(Array.prototype.rb_include__q);
            expect(() => [1].rb_include__q()).toThrow(/^ArgumentError/);

            expect([1, 2, 3].rb_all__q()).toBe(true);
            expect([1, null, 3].rb_all__q()).toBe(false);
            expect([0].rb_all__q()).toBe(true);
            expect([2, 2].rb_all__q(2)).toBe(true);
            expect([2, 3].rb_all__q(2)).toBe(false);
            expect([1, 2].rb_all__q((x) => x > 0)).toBe(true);
            expect([1, 2].rb_all__q((x) => x > 1)).toBe(false);

            expect([].rb_any__q()).toBe(false);
            expect([false, null].rb_any__q()).toBe(false);
            expect([false, 0].rb_any__q()).toBe(true);
            expect(['foo', 'bar'].rb_any__q(/ba/)).toBe(true);
            expect(['foo', 'bar'].rb_any__q(/zz/)).toBe(false);
            expect([1, 2].rb_any__q((x) => x > 1)).toBe(true);
            expect([1, 2].rb_any__q((x) => x > 5)).toBe(false);
        });

        it('rb_slice, rb_entries, rb_length/rb_size, rb_join, rb_concat, rb_push/rb_append, rb_pop, rb_shift, rb_unshift/rb_prepend, rb_fill, rb_at', function () {
            expect([1, 2, 3, 4].rb_slice(1)).toBe(2);
            expect([1, 2, 3, 4].rb_slice(-1)).toBe(4);
            expect([1, 2, 3, 4].rb_slice(10)).toBe(null);
            expect([1, 2, 3, 4].rb_slice(-10)).toBe(null);
            expect([1, 2, 3, 4].rb_slice(1, 2)).toEqual([2, 3]);
            expect([1, 2, 3, 4].rb_slice(4, 2)).toEqual([]);
            expect([1, 2, 3, 4].rb_slice(5, 2)).toBe(null);
            expect([1, 2, 3, 4].rb_slice(-10, 2)).toBe(null);
            expect([1, 2, 3, 4].rb_slice(1, -1)).toBe(null);
            expect(() => [1].rb_slice()).toThrow(/^ArgumentError/);

            const orig = [1, 2, 3];
            const ent = orig.rb_entries();
            expect(ent).toEqual([1, 2, 3]);
            expect(ent).not.toBe(orig);
            expect(orig.rb_length()).toBe(3);
            expect(orig.rb_size()).toBe(3);
            expect(Array.prototype.rb_size).toBe(Array.prototype.rb_length);

            expect([1, 2, 3].rb_join()).toBe('123');
            expect([1, [2, [3]]].rb_join('-')).toBe('1-2-3');
            expect([1, null, 3].rb_join('-')).toBe('1--3');
            const rec = [1];
            rec.push(rec);
            expect(() => rec.rb_join('-')).toThrow(/^ArgumentError/);
            expect(() => [1, 2].rb_join(123)).toThrow(/^TypeError/);

            const c = [1, 2];
            expect(c.rb_concat([3, 4], [5])).toBe(c);
            expect(c).toEqual([1, 2, 3, 4, 5]);
            const self_c = [1, 2];
            expect(self_c.rb_concat(self_c)).toEqual([1, 2, 1, 2]);
            expect(() => [1].rb_concat('bad')).toThrow(/^TypeError/);

            const p = [1, 2];
            expect(p.rb_push(3, 4)).toBe(p);
            expect(p.rb_append(5)).toBe(p);
            expect(p).toEqual([1, 2, 3, 4, 5]);
            expect(p.rb_pop()).toBe(5);
            expect(p.rb_pop(0)).toEqual([]);
            expect(p.rb_pop(2)).toEqual([3, 4]);
            expect([].rb_pop()).toBe(null);
            expect([].rb_pop(2)).toEqual([]);
            expect(() => [1].rb_pop(-1)).toThrow(/^ArgumentError/);

            const s = [1, 2, 3, 4];
            expect(s.rb_shift()).toBe(1);
            expect(s.rb_shift(0)).toEqual([]);
            expect(s.rb_shift(2)).toEqual([2, 3]);
            expect(s).toEqual([4]);
            expect([].rb_shift()).toBe(null);
            expect([].rb_shift(2)).toEqual([]);
            expect(() => [1].rb_shift(-1)).toThrow(/^ArgumentError/);
            expect(s.rb_unshift(0, -1)).toBe(s);
            expect(s.rb_prepend(-2)).toBe(s);
            expect(s).toEqual([-2, 0, -1, 4]);

            const f1 = [1, 2, 3];
            expect(f1.rb_fill('x')).toBe(f1);
            expect(f1).toEqual(['x', 'x', 'x']);
            expect([1, 2, 3].rb_fill('x', -2, 4)).toEqual([1, 'x', 'x', 'x', 'x']);
            expect([1, 2, 3].rb_fill('x', -10)).toEqual(['x', 'x', 'x']);
            expect([1, 2, 3].rb_fill('x', 1, 0)).toEqual([1, 2, 3]);
            expect([1, 2, 3].rb_fill((i) => i * 10)).toEqual([0, 10, 20]);
            expect([1, 2, 3].rb_fill(1, 2, (i) => i * 10)).toEqual([1, 10, 20]);
            expect(() => [1].rb_fill()).toThrow(/^ArgumentError/);
            expect(() => [1].rb_fill(1, 2, 3, () => 0)).toThrow(/^ArgumentError/);
            expect(() => [1].rb_fill(1, 2, 3, 4)).toThrow(/^ArgumentError/);

            expect([1, 2, 3].rb_at(5)).toBe(null);
            expect([1, 2, 3].rb_at(1)).toBe(2);
            expect([1, 2, 3].rb_at(-1)).toBe(3);
            expect([1, 2, 3].rb_at(-5)).toBe(null);
            expect(() => [1].rb_at()).toThrow(/^ArgumentError/);

            for (const [name, original] of Object.entries(native_array_methods)) {
                expect(Array.prototype[name]).toBe(original);
            }
        });

        it('matches Ruby 4.0 when sorting or finding minmax of equal nil/boolean elements ([nil, nil].sort => [nil, nil])', function () {
            expect([null, null].rb_sort()).toEqual([null, null]);
            const nil_arr = [null, null];
            expect(nil_arr.rb_sort__b()).toBe(nil_arr);
            expect(nil_arr).toEqual([null, null]);
            expect([null, null].minmax()).toEqual([null, null]);
            expect([true, true].rb_sort()).toEqual([true, true]);
            expect(() => [null, 1].rb_sort()).toThrow(/^ArgumentError/);
            expect(() => [true, false].rb_sort()).toThrow(/^ArgumentError/);
            expect(() => [NaN, NaN].rb_sort()).toThrow(/^ArgumentError/);
        });
    });
});