describe('Object', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/object.js');
    });
    describe('eachWithIndex()', function () {
        it('function is defined', function () {
            expect(typeof {a: 'one', b: 'two', c: 'three'}.eachWithIndex).toEqual('function');
        });
        it('breaks inside the loop', function () {
            const sample = {a: 'one', b: 'two', c: 'three', d: 'four', e: 'five'};
            let collection = [];
            sample.eachWithIndex((key, value, index) => {
                collection.push([key, value]);
                if (index === 2) return false;
            });
            expect(collection).toEqual([['a', 'one'], ['b', 'two'], ['c', 'three']]);
        });
        it('loops over all elements', function () {
            const sample = {a: 'one', b: 'two', c: 'three', d: 'four', e: 'five'};
            let collection = [];
            sample.eachWithIndex((key, value, index) => {
                collection.push([key, value, index]);
            });
            expect(collection).toEqual([['a', 'one', 0], ['b', 'two', 1], ['c', 'three', 2], ['d', 'four', 3], ['e', 'five', 4]]);
        });
        it('has good performance', function () {
            const sample = {};
            for(let i = 0; i < 1_000_000; ++i) {
                sample["key" + i] = Math.floor(Math.random() * 10001);
            }
            process.stdout.write(`\nBenchmark of eachWithIndex (Object): `);
            const start_benchmark = new Date();
            sample.eachWithIndex((key, value, index) => {
                sample[key] = value*234;
            });
            const end_benchmark = new Date();
            const duration_ms = end_benchmark - start_benchmark;
            console.log(duration_ms + "ms");
            expect(duration_ms).toBeLessThan(1000, `Test should run in less than 1000ms, but took ${duration_ms}ms`);
        });
        it('throws NoMethodError on non-plain-object/non-array receivers', function () {
            class User {}
            expect(() => new User().eachWithIndex(() => {})).toThrow(new Error("NoMethodError (undefined method 'eachWithIndex' for an instance of User)"));
            expect(() => new Map().eachWithIndex(() => {})).toThrow(new Error("NoMethodError (undefined method 'eachWithIndex' for an instance of Map)"));
        });
        it('throws ArgumentError when callback is missing', function () {
            expect(() => ({a: 1}).eachWithIndex()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
        });
        it('throws TypeError when callback is not a function', function () {
            expect(() => ({a: 1}).eachWithIndex('x')).toThrow(new Error('TypeError (expected a function, got string)'));
            expect(() => ({a: 1}).eachWithIndex(123)).toThrow(new Error('TypeError (expected a function, got number)'));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/object.js');
    });
    describe('mapObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 'one', b: 'two', c: 'three'}.mapObject).toEqual('function');
        });
        it('function is not a enumerable key', function () {
            const obi = {a: 'one', b: 'two', c: 'three'};
            let enumerables = [];
            for(let o in obi) {
                enumerables.push(o);
            }
            expect(enumerables).not.toContain('mapObject');
        });
        it('maps over all elements', function () {
            const sample = {a: 'one', b: 'two', c: 'three', d: 'four', e: 'five'};
            const mapped_result = sample.mapObject((key, value, index) => {
                return `${index}:${key}:${value}`;
            });
            expect(mapped_result).toEqual(['0:a:one','1:b:two','2:c:three','3:d:four','4:e:five']);
        });
        it('does not have object references on map result', function () {
            const sample = {a: 'one', object: { b: 1 }, c: 'three', d: 'four', e: 'five'};
            const mapped_result = sample.mapObject((key, value, index) => {
                const a = {};
                return a[key] = value;
            });
            mapped_result[1].b = 2;
            expect(sample.object.b).toEqual(1);
        });
        it('throws NoMethodError on non-plain-object receivers', function () {
            class User {}
            expect(() => new User().mapObject(() => {})).toThrow(new Error("NoMethodError (undefined method 'mapObject' for an instance of User)"));
            expect(() => new Map().mapObject(() => {})).toThrow(new Error("NoMethodError (undefined method 'mapObject' for an instance of Map)"));
            expect(() => [1, 2].mapObject(() => {})).toThrow(new Error("NoMethodError (undefined method 'mapObject' for an instance of Array)"));
        });
        it('throws ArgumentError when callback is missing', function () {
            expect(() => ({a: 1}).mapObject()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
        });
        it('throws TypeError when callback is not a function', function () {
            expect(() => ({a: 1}).mapObject('x')).toThrow(new Error('TypeError (expected a function, got string)'));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/object.js');
    });
    describe('filterObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 'one', b: 'two', c: 'three'}.filterObject).toEqual('function');
        });
        it('function is not a enumerable key', function () {
            const obi = {a: 'one', b: 'two', c: 'three'};
            let enumerables = [];
            for(let o in obi) {
                enumerables.push(o);
            }
            expect(enumerables).not.toContain('filterObject');
        });
        it('filter over all elements', function () {
            const sample = {a: 'one', b: 'two', c: 'three', d: 'four', e: 'five'};
            const filtered_result = sample.filterObject((key, value, index) => {
                return value.length === 3;
            });
            expect(filtered_result).toEqual({a: 'one', b: 'two'});
            const filtered_result_2 = sample.filterObject((key, value, index) => {
                return value.includes("o");
            });
            expect(filtered_result_2).toEqual({a: 'one', b: 'two', d: 'four'});
        });
        it('does not have object references on filter result', function () {
            const sample = {a: 'one', object: { b: 1 }, c: 'three', d: 'four', e: 'five'};
            const filtered_result = sample.filterObject((key, value, index) => {
                return key === 'object';
            });
            filtered_result.object.b = 2;
            expect(sample.object.b).toEqual(1);
        });
        it('throws NoMethodError on non-plain-object receivers', function () {
            class User {}
            expect(() => new User().filterObject(() => {})).toThrow(new Error("NoMethodError (undefined method 'filterObject' for an instance of User)"));
            expect(() => new Map().filterObject(() => {})).toThrow(new Error("NoMethodError (undefined method 'filterObject' for an instance of Map)"));
            expect(() => [1, 2].filterObject(() => {})).toThrow(new Error("NoMethodError (undefined method 'filterObject' for an instance of Array)"));
        });
        it('throws ArgumentError when callback is missing', function () {
            expect(() => ({a: 1}).filterObject()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
        });
        it('throws TypeError when callback is not a function', function () {
            expect(() => ({a: 1}).filterObject('x')).toThrow(new Error('TypeError (expected a function, got string)'));
        });
    });
});


describe('Object', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/object.js');
    });
    describe('getFirst()', function () {
        it('function is defined', function () {
            expect(typeof {a: 'one', b: 'two', c: 'three'}.getFirst).toEqual('function');
        });
        it('returns the first element', function () {
            expect({a: 'one', b: 'two', c: 'three'}.getFirst()).toEqual({a: 'one'});
        });
        it('throws NoMethodError on non-plain-object/non-array receivers', function () {
            class User {}
            expect(() => new User().getFirst()).toThrow(new Error("NoMethodError (undefined method 'getFirst' for an instance of User)"));
            expect(() => new Map().getFirst()).toThrow(new Error("NoMethodError (undefined method 'getFirst' for an instance of Map)"));
        });
    });
});


describe('Object', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/object.js');
    });
    describe('getLast()', function () {
        it('function is defined', function () {
            expect(typeof {a: 'one', b: 'two', c: 'three'}.getLast).toEqual('function');
        });
        it('returns the last element', function () {
            expect({a: 'one', b: 'two', c: 'three'}.getLast()).toEqual({c: 'three'});
        });
        it('throws NoMethodError on non-plain-object/non-array receivers', function () {
            class User {}
            expect(() => new User().getLast()).toThrow(new Error("NoMethodError (undefined method 'getLast' for an instance of User)"));
            expect(() => new Map().getLast()).toThrow(new Error("NoMethodError (undefined method 'getLast' for an instance of Map)"));
        });
    });
});


describe('Object', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/object.js');
    });
    describe('getSample()', function () {
        it('function is defined', function () {
            expect(typeof {a: 'one', b: 'two', c: 'three'}.getSample).toEqual('function');
        });
        it('returns a random element', function () {
            let samples = [];
            for (let i = 0; i < 999; i++) {
                const sample = {a: 'one', b: 'two', c: 'three'}.getSample();
                expect([{a: 'one'}, {b: 'two'}, {c: 'three'}]).toContainEqual(sample);
                samples.push(sample);
            }
            // we expect after 999 runs, that all three samples have been included at least once
            expect(samples).toContainEqual({a: 'one'});
            expect(samples).toContainEqual({b: 'two'});
            expect(samples).toContainEqual({c: 'three'});
        });
        it('throws NoMethodError on non-plain-object/non-array receivers', function () {
            class User {}
            expect(() => new User().getSample()).toThrow(new Error("NoMethodError (undefined method 'getSample' for an instance of User)"));
            expect(() => new Map().getSample()).toThrow(new Error("NoMethodError (undefined method 'getSample' for an instance of Map)"));
        });
    });
});


describe('Object', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/ruby-nice/object.js');
    });
    describe('check if there are no additional enumerable keys', function () {
        it('has no additional enumerable keys', function () {
            const obi = {a: 'one', b: 'two', c: 'three'};
            let enumerables = [];
            for(let o in obi) {
                enumerables.push(o);
            }
            expect(Object.keys(obi)).toEqual(enumerables);
        });
    });
});