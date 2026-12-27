const native_object_methods = {
    hasOwnProperty: Object.prototype.hasOwnProperty,
    isPrototypeOf: Object.prototype.isPrototypeOf,
    propertyIsEnumerable: Object.prototype.propertyIsEnumerable,
    toLocaleString: Object.prototype.toLocaleString,
    toString: Object.prototype.toString,
    valueOf: Object.prototype.valueOf,
};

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
        it('preserves shallow object, function, and symbol references without structuredClone', function () {
            const fn = () => 42;
            const sym = Symbol('s');
            const nested = { b: 1 };
            const sample = {a: 'one', object: nested, fn, sym};
            const mapped_result = sample.mapObject((key, value) => value);
            expect(mapped_result[1]).toBe(nested);
            expect(mapped_result[2]).toBe(fn);
            expect(mapped_result[3]).toBe(sym);
            mapped_result[1].b = 2;
            expect(sample.object.b).toEqual(2);
        });
        it('Ruby: {a: 1, b: 2}.map { false } == [false, false] and handles __proto__ keys safely', function () {
            expect({a: 1, b: 2}.mapObject(() => false)).toEqual([false, false]);
            const with_proto = JSON.parse('{"__proto__": 1, "a": 2}');
            expect(with_proto.mapObject((key, value, index) => [key, value, index])).toEqual([['__proto__', 1, 0], ['a', 2, 1]]);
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
        it('Ruby: {obj: nested}.select preserves shallow object, function, and symbol references (top-level result !== this)', function () {
            const fn = () => 42;
            const sym = Symbol('s');
            const nested = { b: 1 };
            const sample = {a: 'one', object: nested, fn, sym, drop: 'no'};
            const filtered_result = sample.filterObject((key) => key !== 'drop');
            expect(filtered_result).not.toBe(sample);
            expect(filtered_result.object).toBe(nested);
            expect(filtered_result.fn).toBe(fn);
            expect(filtered_result.sym).toBe(sym);
            filtered_result.object.b = 2;
            expect(sample.object.b).toEqual(2);
        });
        it('handles __proto__ keys safely without mutating Object prototype and treats false as predicate result', function () {
            const sample = JSON.parse('{"__proto__": 1, "a": 2}');
            const result = sample.filterObject((key) => key === '__proto__');
            expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
            expect(Object.hasOwn(result, '__proto__')).toBe(true);
            expect(result['__proto__']).toBe(1);
            expect(Object.keys(result)).toEqual(['__proto__']);
            const seen = [];
            const empty = {a: 1, b: 2}.filterObject((key, value, index) => {
                seen.push([key, value, index]);
                return false;
            });
            expect(seen).toEqual([['a', 1, 0], ['b', 2, 1]]);
            expect(empty).toEqual({});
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
        require('../src/ruby-nice/object.js');
    });
    describe('rejectObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 1}.rejectObject).toEqual('function');
        });
        it('Ruby: {a: 1, b: 2, c: 3}.reject { |k, v| v > 1 } == {a: 1}', function () {
            const sample = {a: 1, b: 2, c: 3};
            const result = sample.rejectObject((key, value) => value > 1);
            expect(result).toEqual({a: 1});
            expect(sample).toEqual({a: 1, b: 2, c: 3});
        });
        it('passes (key, value, index) and treats false as predicate result (does not break)', function () {
            const seen = [];
            const result = {a: 1, b: 2, c: 3}.rejectObject((key, value, index) => {
                seen.push([key, value, index]);
                return false;
            });
            expect(seen).toEqual([['a', 1, 0], ['b', 2, 1], ['c', 3, 2]]);
            expect(result).toEqual({a: 1, b: 2, c: 3});
        });
        it('handles empty objects, Unicode keys, function values, and shallow copies without structuredClone', function () {
            expect({}.rejectObject(() => true)).toEqual({});
            const fn = () => 42;
            const nested = {x: 1};
            const sample = {'ä': fn, '🚀': nested, drop: null};
            const result = sample.rejectObject((key) => key === 'drop');
            expect(result['ä']).toBe(fn);
            expect(result['🚀']).toBe(nested);
            expect(Object.keys(result)).toEqual(['ä', '🚀']);
        });
        it('handles __proto__ keys safely without mutating Object prototype', function () {
            const sample = JSON.parse('{"__proto__": 1, "a": 2}');
            const result = sample.rejectObject((key) => key === 'a');
            expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
            expect(Object.hasOwn(result, '__proto__')).toBe(true);
            expect(result['__proto__']).toBe(1);
            expect(Object.keys(result)).toEqual(['__proto__']);
        });
        it('throws NoMethodError on non-plain-object receivers', function () {
            class User {}
            expect(() => new User().rejectObject(() => false)).toThrow(new Error("NoMethodError (undefined method 'rejectObject' for an instance of User)"));
            expect(() => new Map().rejectObject(() => false)).toThrow(new Error("NoMethodError (undefined method 'rejectObject' for an instance of Map)"));
            expect(() => [1, 2].rejectObject(() => false)).toThrow(new Error("NoMethodError (undefined method 'rejectObject' for an instance of Array)"));
        });
        it('throws ArgumentError when callback is missing and TypeError when not a function', function () {
            expect(() => ({a: 1}).rejectObject()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
            expect(() => ({a: 1}).rejectObject('x')).toThrow(new Error('TypeError (expected a function, got string)'));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        require('../src/ruby-nice/object.js');
    });
    describe('compactObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 1}.compactObject).toEqual('function');
        });
        it('Ruby: {a: 1, b: nil, c: false, d: 0}.compact == {a: 1, c: false, d: 0} (plus undefined)', function () {
            const fn = () => 1;
            const nested = {x: 1};
            const sample = {a: 1, b: null, c: false, d: 0, e: '', f: undefined, g: fn, h: nested};
            const result = sample.compactObject();
            expect(result).toEqual({a: 1, c: false, d: 0, e: '', g: fn, h: nested});
            expect(result.g).toBe(fn);
            expect(result.h).toBe(nested);
            expect(Object.hasOwn(result, 'b')).toBe(false);
            expect(Object.hasOwn(result, 'f')).toBe(false);
        });
        it('handles empty objects and __proto__ keys safely', function () {
            expect({}.compactObject()).toEqual({});
            const sample = JSON.parse('{"__proto__": null, "keep": 1}');
            expect(sample.compactObject()).toEqual({keep: 1});
            const keep_proto = JSON.parse('{"__proto__": 42, "drop": null}');
            const res = keep_proto.compactObject();
            expect(Object.getPrototypeOf(res)).toBe(Object.prototype);
            expect(Object.hasOwn(res, '__proto__')).toBe(true);
            expect(res['__proto__']).toBe(42);
        });
        it('throws NoMethodError on non-plain-object receivers', function () {
            class User {}
            expect(() => new User().compactObject()).toThrow(new Error("NoMethodError (undefined method 'compactObject' for an instance of User)"));
            expect(() => [1, null].compactObject()).toThrow(new Error("NoMethodError (undefined method 'compactObject' for an instance of Array)"));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        require('../src/ruby-nice/object.js');
    });
    describe('isEmptyObject()', function () {
        it('function is defined', function () {
            expect(typeof {}.isEmptyObject).toEqual('function');
        });
        it('Ruby: {}.empty? == true and {a: nil}.empty? == false', function () {
            expect({}.isEmptyObject()).toBe(true);
            expect({a: null}.isEmptyObject()).toBe(false);
            expect({a: undefined}.isEmptyObject()).toBe(false);
            expect(JSON.parse('{"__proto__": 1}').isEmptyObject()).toBe(false);
        });
        it('throws NoMethodError on non-plain-object receivers', function () {
            class User {}
            expect(() => new User().isEmptyObject()).toThrow(new Error("NoMethodError (undefined method 'isEmptyObject' for an instance of User)"));
            expect(() => [].isEmptyObject()).toThrow(new Error("NoMethodError (undefined method 'isEmptyObject' for an instance of Array)"));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        require('../src/ruby-nice/object.js');
    });
    describe('sliceObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 1}.sliceObject).toEqual('function');
        });
        it('Ruby: {a: 1, b: 2, c: 3}.slice(:c, :a, :missing) == {c: 3, a: 1}', function () {
            const fn = () => 'hi';
            const sample = {a: 1, b: fn, c: 3, d: undefined};
            const result = sample.sliceObject('c', 'a', 'missing', 'd');
            expect(result).toEqual({c: 3, a: 1, d: undefined});
            expect(Object.keys(result)).toEqual(['c', 'a', 'd']);
            expect(sample.sliceObject('b').b).toBe(fn);
        });
        it('Ruby: {a: 1}.slice == {} and ignores inherited prototype keys', function () {
            expect({a: 1}.sliceObject()).toEqual({});
            expect({a: 1}.sliceObject('toString', 'valueOf', 'eachWithIndex')).toEqual({});
        });
        it('handles __proto__ keys safely', function () {
            const sample = JSON.parse('{"__proto__": 99, "a": 1}');
            const result = sample.sliceObject('__proto__');
            expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
            expect(Object.hasOwn(result, '__proto__')).toBe(true);
            expect(result['__proto__']).toBe(99);
        });
        it('throws NoMethodError on non-plain-object receivers', function () {
            class User {}
            expect(() => new User().sliceObject('a')).toThrow(new Error("NoMethodError (undefined method 'sliceObject' for an instance of User)"));
            expect(() => [1, 2].sliceObject(0)).toThrow(new Error("NoMethodError (undefined method 'sliceObject' for an instance of Array)"));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        require('../src/ruby-nice/object.js');
    });
    describe('exceptObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 1}.exceptObject).toEqual('function');
        });
        it('Ruby: {a: 1, b: 2, c: 3}.except(:b, :missing) == {a: 1, c: 3}', function () {
            const fn = () => 1;
            const sample = {a: 1, b: 2, c: fn};
            const result = sample.exceptObject('b', 'missing');
            expect(result).toEqual({a: 1, c: fn});
            expect(result.c).toBe(fn);
        });
        it('Ruby: {a: 1}.except == {a: 1} and handles __proto__', function () {
            expect({a: 1}.exceptObject()).toEqual({a: 1});
            const sample = JSON.parse('{"__proto__": 1, "a": 2}');
            expect(sample.exceptObject('__proto__')).toEqual({a: 2});
            const keep_proto = sample.exceptObject('a');
            expect(Object.getPrototypeOf(keep_proto)).toBe(Object.prototype);
            expect(Object.hasOwn(keep_proto, '__proto__')).toBe(true);
            expect(keep_proto['__proto__']).toBe(1);
        });
        it('throws NoMethodError on non-plain-object receivers', function () {
            class User {}
            expect(() => new User().exceptObject('a')).toThrow(new Error("NoMethodError (undefined method 'exceptObject' for an instance of User)"));
            expect(() => [1, 2].exceptObject(0)).toThrow(new Error("NoMethodError (undefined method 'exceptObject' for an instance of Array)"));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        require('../src/ruby-nice/object.js');
    });
    describe('invertObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 1}.invertObject).toEqual('function');
        });
        it('Ruby: {a: 1, b: 2, c: 1}.invert == {"1" => "c", "2" => "b"}', function () {
            expect({a: 1, b: 2, c: 1}.invertObject()).toEqual({'1': 'c', '2': 'b'});
            expect({a: null, b: true, '🚀': 'ä'}.invertObject()).toEqual({'null': 'a', 'true': 'b', 'ä': '🚀'});
            expect({}.invertObject()).toEqual({});
        });
        it('handles __proto__ values safely as inverted keys', function () {
            const result = {a: '__proto__', b: 2}.invertObject();
            expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
            expect(Object.hasOwn(result, '__proto__')).toBe(true);
            expect(result['__proto__']).toBe('a');
            expect(result['2']).toBe('b');
        });
        it('throws NoMethodError on non-plain-object receivers', function () {
            class User {}
            expect(() => new User().invertObject()).toThrow(new Error("NoMethodError (undefined method 'invertObject' for an instance of User)"));
            expect(() => [1, 2].invertObject()).toThrow(new Error("NoMethodError (undefined method 'invertObject' for an instance of Array)"));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        require('../src/ruby-nice/object.js');
    });
    describe('digObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 1}.digObject).toEqual('function');
        });
        it('Ruby: {a: {b: [10, 20, 30]}}.dig(:a, :b, ...) across positive, negative, float, and missing paths', function () {
            const sample = {a: {b: [10, 20, 30]}};
            expect(sample.digObject('a', 'b', 1)).toBe(20);
            expect(sample.digObject('a', 'b', -1)).toBe(30);
            expect(sample.digObject('a', 'b', 1.9)).toBe(20);
            expect(sample.digObject('a', 'b', -1.9)).toBe(30);
            expect(sample.digObject('a', 'b', 5)).toBeNull();
            expect(sample.digObject('a', 'b', -5)).toBeNull();
            expect(sample.digObject('a', 'c', 0)).toBeNull();
            expect({a: null}.digObject('a', 'b')).toBeNull();
            expect({a: undefined}.digObject('a', 'b')).toBeNull();
            expect({a: undefined}.digObject('a')).toBeNull();
            expect({a: false}.digObject('a')).toBe(false);
            expect({a: 0}.digObject('a')).toBe(0);
        });
        it('preserves function values and handles __proto__ and inherited keys safely', function () {
            const fn = () => 'ok';
            const with_proto = JSON.parse('{"__proto__": {"x": 7}}');
            expect({a: {fn}}.digObject('a', 'fn')).toBe(fn);
            expect(with_proto.digObject('__proto__', 'x')).toBe(7);
            expect({a: 1}.digObject('__proto__')).toBeNull();
            expect({a: 1}.digObject('toString')).toBeNull();
        });
        it('throws ArgumentError, TypeError, RangeError, and NoMethodError matching Ruby', function () {
            class User {}
            expect(() => new User().digObject('a')).toThrow(new Error("NoMethodError (undefined method 'digObject' for an instance of User)"));
            expect(() => [1, 2].digObject(0)).toThrow(new Error("NoMethodError (undefined method 'digObject' for an instance of Array)"));
            expect(() => ({}).digObject()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1+))'));
            expect(() => ({a: 'str'}).digObject('a', 0)).toThrow(new Error('TypeError (string does not have #dig method)'));
            expect(() => ({a: 123}).digObject('a', 0)).toThrow(new Error('TypeError (number does not have #dig method)'));
            expect(() => ({a: new User()}).digObject('a', 'x')).toThrow(new Error('TypeError (User does not have #dig method)'));
            expect(() => ({a: [1, 2]}).digObject('a', '0')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => ({a: [1, 2]}).digObject('a', NaN)).toThrow(new Error('TypeError (no implicit conversion of number into Integer)'));
            expect(() => ({a: [1, 2]}).digObject('a', Infinity)).toThrow(new Error('RangeError (float Infinity out of range of integer)'));
            expect(() => ({a: [1, 2]}).digObject('a', -Infinity)).toThrow(new Error('RangeError (float -Infinity out of range of integer)'));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        require('../src/ruby-nice/object.js');
    });
    describe('transformKeysObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 1}.transformKeysObject).toEqual('function');
        });
        it('Ruby: transform_keys with callback, mapping object, and both', function () {
            expect({a: 1, b: 2}.transformKeysObject((key) => key.toUpperCase())).toEqual({A: 1, B: 2});
            expect({a: 1, b: 2, c: 3}.transformKeysObject({a: 'x', b: 'y'})).toEqual({x: 1, y: 2, c: 3});
            expect({a: 1, b: 2, c: 3}.transformKeysObject({a: 'x'}, (key, value) => `${key}:${value}`)).toEqual({x: 1, 'b:2': 2, 'c:3': 3});
            expect({a: 1, b: 2}.transformKeysObject(() => 'same')).toEqual({same: 2});
            expect({a: 1, b: 2}.transformKeysObject({a: 'b', b: 'a'})).toEqual({b: 1, a: 2});
            expect({}.transformKeysObject((k) => k)).toEqual({});
        });
        it('preserves function/object references and handles __proto__ safely', function () {
            const fn = () => 1;
            const res = {a: fn}.transformKeysObject(() => '__proto__');
            expect(Object.getPrototypeOf(res)).toBe(Object.prototype);
            expect(Object.hasOwn(res, '__proto__')).toBe(true);
            expect(res['__proto__']).toBe(fn);
        });
        it('throws NoMethodError, ArgumentError, and TypeError on invalid receivers or arguments', function () {
            class User {}
            expect(() => new User().transformKeysObject((k) => k)).toThrow(new Error("NoMethodError (undefined method 'transformKeysObject' for an instance of User)"));
            expect(() => [1, 2].transformKeysObject((k) => k)).toThrow(new Error("NoMethodError (undefined method 'transformKeysObject' for an instance of Array)"));
            expect(() => ({a: 1}).transformKeysObject()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => ({a: 1}).transformKeysObject((k) => k, 'extra')).toThrow(new Error('ArgumentError (wrong number of arguments (given 2, expected 1))'));
            expect(() => ({a: 1}).transformKeysObject('bad')).toThrow(new Error('TypeError (no implicit conversion of string into Hash or Function)'));
            expect(() => ({a: 1}).transformKeysObject(null)).toThrow(new Error('TypeError (no implicit conversion of null into Hash or Function)'));
            expect(() => ({a: 1}).transformKeysObject({a: 'x'}, 'bad')).toThrow(new Error('TypeError (expected a function, got string)'));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        require('../src/ruby-nice/object.js');
    });
    describe('transformValuesObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 1}.transformValuesObject).toEqual('function');
        });
        it('Ruby: {a: 1, b: 2}.transform_values { |v| v * 10 } == {a: 10, b: 20}', function () {
            const seen = [];
            const result = {a: 1, b: 2}.transformValuesObject((value, key, index) => {
                seen.push([value, key, index]);
                return value * 10;
            });
            expect(result).toEqual({a: 10, b: 20});
            expect(seen).toEqual([[1, 'a', 0], [2, 'b', 1]]);
            expect({}.transformValuesObject((v) => v)).toEqual({});
        });
        it('handles __proto__ keys and function values safely', function () {
            const fn = () => 99;
            const sample = JSON.parse('{"__proto__": 5}');
            const result = sample.transformValuesObject(() => fn);
            expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
            expect(Object.hasOwn(result, '__proto__')).toBe(true);
            expect(result['__proto__']).toBe(fn);
        });
        it('throws NoMethodError, ArgumentError, and TypeError on invalid receivers or arguments', function () {
            class User {}
            expect(() => new User().transformValuesObject((v) => v)).toThrow(new Error("NoMethodError (undefined method 'transformValuesObject' for an instance of User)"));
            expect(() => [1, 2].transformValuesObject((v) => v)).toThrow(new Error("NoMethodError (undefined method 'transformValuesObject' for an instance of Array)"));
            expect(() => ({a: 1}).transformValuesObject()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1))'));
            expect(() => ({a: 1}).transformValuesObject('x')).toThrow(new Error('TypeError (expected a function, got string)'));
        });
    });
});

describe('Object', function () {
    beforeEach(function () {
        require('../src/ruby-nice/object.js');
    });
    describe('fetchObject()', function () {
        it('function is defined', function () {
            expect(typeof {a: 1}.fetchObject).toEqual('function');
        });
        it('Ruby: fetch with present keys (including nil/undefined) and default/fallback', function () {
            const fn = () => 123;
            expect({a: 1, b: null, c: undefined, d: fn}.fetchObject('a')).toBe(1);
            expect({a: 1, b: null}.fetchObject('b')).toBeNull();
            expect({c: undefined}.fetchObject('c')).toBeUndefined();
            expect({d: fn}.fetchObject('d')).toBe(fn);
            expect({a: 1}.fetchObject('b', 42)).toBe(42);
            expect({a: 1}.fetchObject('b', null)).toBeNull();
            expect({a: 1}.fetchObject('b', (key) => `missing:${key}`)).toBe('missing:b');
            expect({a: 1}.fetchObject('b', 42, (key) => `block:${key}`)).toBe('block:b');
            expect(JSON.parse('{"__proto__": 7}').fetchObject('__proto__')).toBe(7);
        });
        it('throws KeyError on missing key without fallback and ignores inherited prototype keys', function () {
            expect(() => ({a: 1}).fetchObject('b')).toThrow(new Error('KeyError (key not found: "b")'));
            expect(() => ({a: 1}).fetchObject('toString')).toThrow(new Error('KeyError (key not found: "toString")'));
            expect(() => ({a: 1}).fetchObject('__proto__')).toThrow(new Error('KeyError (key not found: "__proto__")'));
        });
        it('throws NoMethodError, ArgumentError, and TypeError on invalid receivers or arguments', function () {
            class User {}
            expect(() => new User().fetchObject('a')).toThrow(new Error("NoMethodError (undefined method 'fetchObject' for an instance of User)"));
            expect(() => [1, 2].fetchObject(0)).toThrow(new Error("NoMethodError (undefined method 'fetchObject' for an instance of Array)"));
            expect(() => ({a: 1}).fetchObject()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))'));
            expect(() => ({a: 1}).fetchObject('b', 42, 'not_fn')).toThrow(new Error('TypeError (expected a function, got string)'));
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

    describe('rb_* mirrors, descriptors, and No-Override guard', function () {
        const mirror_table = [
            ['eachWithIndex', 'rb_each_with_index'],
            ['mapObject', 'rb_map'],
            ['filterObject', 'rb_filter'],
            ['filterObject', 'rb_select'],
            ['getFirst', 'rb_first'],
            ['rejectObject', 'rb_reject'],
            ['compactObject', 'rb_compact'],
            ['isEmptyObject', 'rb_empty__q'],
            ['sliceObject', 'rb_slice'],
            ['exceptObject', 'rb_except'],
            ['invertObject', 'rb_invert'],
            ['digObject', 'rb_dig'],
            ['transformKeysObject', 'rb_transform_keys'],
            ['transformValuesObject', 'rb_transform_values'],
            ['fetchObject', 'rb_fetch'],
        ];

        it('registers every rb_* mirror with exact function identity and { writable: true, configurable: true, enumerable: false }', function () {
            for (const [js_name, rb_name] of mirror_table) {
                expect(Object.prototype[rb_name]).toBe(Object.prototype[js_name]);
                for (const prop of [js_name, rb_name]) {
                    const desc = Object.getOwnPropertyDescriptor(Object.prototype, prop);
                    expect(desc).toBeDefined();
                    expect(desc.writable).toBe(true);
                    expect(desc.configurable).toBe(true);
                    expect(desc.enumerable).toBe(false);
                }
            }
        });

        it('does not register rb_last or rb_sample on Object.prototype for getLast/getSample', function () {
            expect(Object.hasOwn(Object.prototype, 'rb_last')).toBe(false);
            expect(Object.hasOwn(Object.prototype, 'rb_sample')).toBe(false);
            expect(Object.hasOwn(Object.prototype, 'rb_get_last')).toBe(false);
            expect(Object.hasOwn(Object.prototype, 'rb_get_sample')).toBe(false);
        });

        it('behaves identically through rb_* mirrors', function () {
            const visited = [];
            ({a: 1, b: 2}).rb_each_with_index((k, v, idx) => visited.push([k, v, idx]));
            expect(visited).toEqual([['a', 1, 0], ['b', 2, 1]]);
            expect({a: 1, b: 2}.rb_map((k, v) => `${k}=${v}`)).toEqual(['a=1', 'b=2']);
            expect({a: 1, b: 2}.rb_filter((k, v) => v > 1)).toEqual({b: 2});
            expect({a: 1, b: 2}.rb_select((k, v) => v > 1)).toEqual({b: 2});
            expect({a: 1, b: 2}.rb_first()).toEqual({a: 1});
            expect({a: 1, b: 2}.rb_reject((k, v) => v > 1)).toEqual({a: 1});
            expect({a: 1, b: null, c: undefined}.rb_compact()).toEqual({a: 1});
            expect({}.rb_empty__q()).toBe(true);
            expect({a: 1}.rb_empty__q()).toBe(false);
            expect({a: 1, b: 2, c: 3}.rb_slice('c', 'a')).toEqual({c: 3, a: 1});
            expect({a: 1, b: 2, c: 3}.rb_except('b')).toEqual({a: 1, c: 3});
            expect({a: 1, b: 2}.rb_invert()).toEqual({'1': 'a', '2': 'b'});
            expect({a: {b: [10, 20]}}.rb_dig('a', 'b', -1)).toBe(20);
            expect({a: 1}.rb_transform_keys((k) => k.toUpperCase())).toEqual({A: 1});
            expect({a: 2}.rb_transform_values((v) => v * 3)).toEqual({a: 6});
            expect({a: 1}.rb_fetch('b', 99)).toBe(99);
        });

        it('leaves native Object.prototype methods 100% untouched and guards pre-existing properties', function () {
            for (const [name, original] of Object.entries(native_object_methods)) {
                expect(Object.prototype[name]).toBe(original);
            }
            const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
            const pre_existing = function () { return 'custom'; };
            const mock_proto = { digObject: pre_existing };
            RubyNice.definePatchMethod(mock_proto, 'digObject', 'dig', Object.prototype.digObject);
            expect(mock_proto.digObject).toBe(pre_existing);
            expect(mock_proto.rb_dig).toBe(Object.prototype.digObject);
        });
    });
});