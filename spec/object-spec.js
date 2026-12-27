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
            ['hasAnyObject', 'rb_any__q'],
            ['assocObject', 'rb_assoc'],
            ['rassocObject', 'rb_rassoc'],
            ['clearObject', 'rb_clear'],
            ['compactBangObject', 'rb_compact__b'],
            ['deleteIfObject', 'rb_delete_if'],
            ['keepIfObject', 'rb_keep_if'],
            ['filterBangObject', 'rb_filter__b'],
            ['filterBangObject', 'rb_select__b'],
            ['rejectBangObject', 'rb_reject__b'],
            ['eachObject', 'rb_each'],
            ['eachPairObject', 'rb_each_pair'],
            ['eachKeyObject', 'rb_each_key'],
            ['eachValueObject', 'rb_each_value'],
            ['fetchValuesObject', 'rb_fetch_values'],
            ['flattenObject', 'rb_flatten'],
            ['hasValueObject', 'rb_has_value__q'],
            ['hasValueObject', 'rb_value__q'],
            ['keyObject', 'rb_key'],
            ['sizeObject', 'rb_size'],
            ['sizeObject', 'rb_length'],
            ['replaceObject', 'rb_replace'],
            ['shiftObject', 'rb_shift'],
            ['storeObject', 'rb_store'],
            ['toHObject', 'rb_to_h'],
            ['toSObject', 'rb_to_s'],
            ['transformKeysBangObject', 'rb_transform_keys__b'],
            ['transformValuesBangObject', 'rb_transform_values__b'],
            ['valuesAtObject', 'rb_values_at'],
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

        it('keeps Array and String specialized rb_* methods intact alongside Object.prototype Hash mirrors', function () {
            require('../src/ruby-nice/array.js');
            require('../src/ruby-nice/string.js');
            for (const name of [
                'rb_any__q', 'rb_assoc', 'rb_clear', 'rb_compact__b', 'rb_delete_if', 'rb_each',
                'rb_fetch_values', 'rb_filter__b', 'rb_flatten', 'rb_keep_if', 'rb_length',
                'rb_rassoc', 'rb_reject__b', 'rb_replace', 'rb_select__b', 'rb_shift', 'rb_size',
                'rb_to_h', 'rb_to_s', 'rb_values_at',
            ]) {
                expect(Array.prototype[name]).not.toBe(Object.prototype[name]);
            }
            for (const name of ['rb_clear', 'rb_length', 'rb_size', 'rb_to_s']) {
                expect(String.prototype[name]).not.toBe(Object.prototype[name]);
            }
        });
    });

    describe('Hash Ruby 4.0 parity methods', function () {
        it('hasAnyObject() and rb_any__q() match Ruby 4.0', function () {
            expect({}.hasAnyObject()).toBe(false);
            expect({ a: 1 }.hasAnyObject()).toBe(true);
            expect({ a: false }.hasAnyObject()).toBe(true);
            expect({ a: null }.hasAnyObject()).toBe(true);
            expect({}.hasAnyObject(Array)).toBe(false);
            expect({ a: 1 }.hasAnyObject(Array)).toBe(true);
            expect({ a: 1, b: 2 }.hasAnyObject((k, v) => v === 2)).toBe(true);
            expect({ a: 1, b: 2 }.hasAnyObject((k, v) => v > 5)).toBe(false);
            expect({ a: 1, b: 2 }.hasAnyObject(['b', 2])).toBe(true);
            expect({ a: 1 }.hasAnyObject(['a', 2])).toBe(false);
            expect({ a: 1 }.hasAnyObject(['a', 1, 2])).toBe(false);
            expect({ a: 1 }.hasAnyObject('nope')).toBe(false);
            expect({ a: 1 }.rb_any__q(['a', 1])).toBe(true);
            expect(() => [1].hasAnyObject()).toThrow(/^NoMethodError/);
            expect(() => ({ a: 1 }).hasAnyObject(1, 2)).toThrow(/^ArgumentError/);
        });

        it('assocObject() and rassocObject() match Ruby 4.0 including deep equality', function () {
            expect({ a: 1, b: 2 }.assocObject('b')).toEqual(['b', 2]);
            expect({ a: 1, b: 2 }.assocObject('z')).toBe(null);
            expect({ a: 1, b: 2 }.rb_assoc('a')).toEqual(['a', 1]);
            const sym = Symbol('s');
            expect({ [sym]: 9 }.assocObject(sym)).toEqual([sym, 9]);
            expect({ a: 1, b: 2, c: 2 }.rassocObject(2)).toEqual(['b', 2]);
            expect({ a: 1, b: 2 }.rassocObject(9)).toBe(null);
            expect({ a: [1, { x: 2 }] }.rassocObject([1, { x: 2 }])).toEqual(['a', [1, { x: 2 }]]);
            expect({ a: NaN }.rassocObject(NaN)).toEqual(['a', NaN]);
            const d = new Date('2025-01-01T00:00:00Z');
            expect({ a: d }.rassocObject(new Date('2025-01-01T00:00:00Z'))).toEqual(['a', d]);
            expect({ a: 1 }.rb_rassoc(1)).toEqual(['a', 1]);
            expect(() => [1].assocObject('a')).toThrow(/^NoMethodError/);
            expect(() => ({ a: 1 }).assocObject()).toThrow(/^ArgumentError/);
            expect(() => ({ a: 1 }).rassocObject()).toThrow(/^ArgumentError/);
        });

        it('clearObject() and compactBangObject() mutate in place', function () {
            const obj = { a: 1, b: 2 };
            expect(obj.clearObject()).toBe(obj);
            expect(obj).toEqual({});
            const obj2 = { x: 1 };
            expect(obj2.rb_clear()).toBe(obj2);
            expect(obj2).toEqual({});

            const c1 = { a: 1, b: null, c: false, d: undefined };
            expect(c1.compactBangObject()).toBe(c1);
            expect(c1).toEqual({ a: 1, c: false });
            expect(c1.compactBangObject()).toBe(null);
            const c2 = { a: null, b: 2 };
            expect(c2.rb_compact__b()).toBe(c2);
            expect(c2).toEqual({ b: 2 });
            expect(() => 'x'.clearObject()).toThrow(/^NoMethodError/);
            expect(() => [1].compactBangObject()).toThrow(/^NoMethodError/);
        });

        it('deleteIfObject(), keepIfObject(), filterBangObject(), and rejectBangObject() match Ruby 4.0', function () {
            const seen = [];
            const d1 = { a: 1, b: 2 };
            expect(d1.deleteIfObject((k) => { seen.push(k); return false; })).toBe(d1);
            expect(seen).toEqual(['a', 'b']);
            expect(d1).toEqual({ a: 1, b: 2 });
            expect(d1.rb_delete_if((_k, v) => v === 2)).toBe(d1);
            expect(d1).toEqual({ a: 1 });

            const k1 = { a: 1, b: 2, c: 3 };
            expect(k1.keepIfObject((_k, v) => v >= 2)).toBe(k1);
            expect(k1).toEqual({ b: 2, c: 3 });
            expect(k1.rb_keep_if((_k, v) => v >= 2)).toBe(k1);

            const f1 = { a: 1, b: 2 };
            expect(f1.filterBangObject((_k, v) => v > 1)).toBe(f1);
            expect(f1).toEqual({ b: 2 });
            expect(f1.filterBangObject((_k, v) => v > 1)).toBe(null);
            const f2 = { a: 1, b: 2 };
            expect(f2.rb_filter__b((_k, v) => v === 1)).toBe(f2);
            expect(f2).toEqual({ a: 1 });
            expect(f2.rb_select__b(() => true)).toBe(null);

            const r1 = { a: 1, b: 2 };
            expect(r1.rejectBangObject((_k, v) => v > 1)).toBe(r1);
            expect(r1).toEqual({ a: 1 });
            expect(r1.rejectBangObject((_k, v) => v > 1)).toBe(null);
            const r2 = { a: 1, b: 2 };
            expect(r2.rb_reject__b((_k, v) => v === 1)).toBe(r2);
            expect(r2).toEqual({ b: 2 });

            expect(() => ({ a: 1 }).deleteIfObject()).toThrow(/^ArgumentError/);
            expect(() => ({ a: 1 }).keepIfObject('bad')).toThrow(/^TypeError/);
            expect(() => ({ a: 1 }).filterBangObject()).toThrow(/^ArgumentError/);
            expect(() => ({ a: 1 }).rejectBangObject(123)).toThrow(/^TypeError/);
        });

        it('eachObject(), eachPairObject(), eachKeyObject(), and eachValueObject() support break on false', function () {
            const obj = { a: 1, b: 2, c: 3 };
            const pairs = [];
            expect(obj.eachObject((k, v, i) => { pairs.push([k, v, i]); if (i === 1) return false; })).toBe(obj);
            expect(pairs).toEqual([['a', 1, 0], ['b', 2, 1]]);

            const pairs2 = [];
            expect(obj.eachPairObject((k, v, i) => { pairs2.push([k, v, i]); if (k === 'b') return false; })).toBe(obj);
            expect(pairs2).toEqual([['a', 1, 0], ['b', 2, 1]]);
            const pairs_rb = [];
            expect(obj.rb_each((k, v) => pairs_rb.push([k, v]))).toBe(obj);
            expect(pairs_rb).toEqual([['a', 1], ['b', 2], ['c', 3]]);
            const pairs_rb2 = [];
            expect(obj.rb_each_pair((k, v) => pairs_rb2.push([k, v]))).toBe(obj);
            expect(pairs_rb2).toEqual([['a', 1], ['b', 2], ['c', 3]]);

            const keys = [];
            expect(obj.eachKeyObject((k, i) => { keys.push([k, i]); if (i === 1) return false; })).toBe(obj);
            expect(keys).toEqual([['a', 0], ['b', 1]]);
            const keys_rb = [];
            expect(obj.rb_each_key((k) => keys_rb.push(k))).toBe(obj);
            expect(keys_rb).toEqual(['a', 'b', 'c']);

            const vals = [];
            expect(obj.eachValueObject((v, i) => { vals.push([v, i]); if (i === 1) return false; })).toBe(obj);
            expect(vals).toEqual([[1, 0], [2, 1]]);
            const vals_rb = [];
            expect(obj.rb_each_value((v) => vals_rb.push(v))).toBe(obj);
            expect(vals_rb).toEqual([1, 2, 3]);

            expect(() => ({ a: 1 }).eachObject()).toThrow(/^ArgumentError/);
            expect(() => ({ a: 1 }).eachKeyObject(1)).toThrow(/^TypeError/);
            expect(() => ({ a: 1 }).eachValueObject()).toThrow(/^ArgumentError/);
        });

        it('fetchValuesObject() and valuesAtObject() match Ruby 4.0', function () {
            expect({}.fetchValuesObject()).toEqual([]);
            expect({ a: 1, b: 2 }.fetchValuesObject('b', 'a')).toEqual([2, 1]);
            expect({ a: 1, b: 2 }.fetchValuesObject('b', 'z', (k) => `missing:${k}`)).toEqual([2, 'missing:z']);
            expect({ a: 1, b: 2 }.rb_fetch_values('a', 'b')).toEqual([1, 2]);
            expect(() => ({ a: 1 }).fetchValuesObject('missing')).toThrow(/^KeyError \(key not found: "missing"\)/);
            expect(() => [1].fetchValuesObject('a')).toThrow(/^NoMethodError/);

            expect({ a: 1, b: 2 }.valuesAtObject('b', 'missing', 'a')).toEqual([2, null, 1]);
            expect({ a: 1, b: 2 }.valuesAtObject()).toEqual([]);
            expect({ a: 1, b: 2 }.rb_values_at('a', 'z')).toEqual([1, null]);
            expect(() => [1].valuesAtObject('a')).toThrow(/^NoMethodError/);
        });

        it('flattenObject() matches Ruby 4.0 without flattening nested objects', function () {
            const h = { a: 1, b: [2, [3, 4]] };
            expect(h.flattenObject()).toEqual(['a', 1, 'b', [2, [3, 4]]]);
            expect(h.flattenObject(0)).toEqual([['a', 1], ['b', [2, [3, 4]]]]);
            expect(h.flattenObject(1)).toEqual(['a', 1, 'b', [2, [3, 4]]]);
            expect(h.flattenObject(2)).toEqual(['a', 1, 'b', 2, [3, 4]]);
            expect(h.flattenObject(-1)).toEqual(['a', 1, 'b', 2, 3, 4]);
            expect(h.rb_flatten(2)).toEqual(['a', 1, 'b', 2, [3, 4]]);
            expect({ a: { b: 1 }, c: [2, [3]] }.flattenObject(2)).toEqual(['a', { b: 1 }, 'c', 2, [3]]);
            expect(() => h.flattenObject('x')).toThrow(/^TypeError/);
            expect(() => h.flattenObject(null)).toThrow(/^TypeError/);
            expect(() => h.flattenObject(Infinity)).toThrow(/^RangeError/);
            expect(() => h.flattenObject(1, 2)).toThrow(/^ArgumentError/);
        });

        it('hasValueObject(), keyObject(), and sizeObject() match Ruby 4.0', function () {
            const h = { a: 1, b: 2, c: 2, d: [10, 20] };
            expect(h.hasValueObject(2)).toBe(true);
            expect(h.hasValueObject(9)).toBe(false);
            expect(h.hasValueObject([10, 20])).toBe(true);
            expect(h.rb_has_value__q(1)).toBe(true);
            expect(h.rb_value__q(2)).toBe(true);
            expect(h.rb_value__q(9)).toBe(false);
            expect(() => h.hasValueObject()).toThrow(/^ArgumentError/);

            expect(h.keyObject(2)).toBe('b');
            expect(h.keyObject(9)).toBe(null);
            expect(h.keyObject([10, 20])).toBe('d');
            expect(h.rb_key(1)).toBe('a');
            expect(() => h.keyObject()).toThrow(/^ArgumentError/);

            expect({}.sizeObject()).toBe(0);
            expect(h.sizeObject()).toBe(4);
            expect(h.rb_size()).toBe(4);
            expect(h.rb_length()).toBe(4);
            expect(() => [1, 2].sizeObject()).toThrow(/^NoMethodError/);
        });

        it('replaceObject(), shiftObject(), and storeObject() mutate safely', function () {
            const h = { a: 1, b: 2 };
            expect(h.replaceObject(h)).toBe(h);
            expect(h).toEqual({ a: 1, b: 2 });
            expect(h.replaceObject({ x: 9, y: 8 })).toBe(h);
            expect(h).toEqual({ x: 9, y: 8 });
            expect(h.rb_replace({ z: 7 })).toBe(h);
            expect(h).toEqual({ z: 7 });
            expect(() => h.replaceObject(123)).toThrow(/^TypeError/);
            expect(() => h.replaceObject()).toThrow(/^ArgumentError/);

            const s = { a: 1, b: 2 };
            expect(s.shiftObject()).toEqual(['a', 1]);
            expect(s).toEqual({ b: 2 });
            expect(s.rb_shift()).toEqual(['b', 2]);
            expect(s.shiftObject()).toBe(null);

            const st = {};
            expect(st.storeObject('b', 42)).toBe(42);
            expect(st.rb_store('__proto__', 7)).toBe(7);
            expect(Object.hasOwn(st, '__proto__')).toBe(true);
            expect(st.b).toBe(42);
            expect(() => st.storeObject('a')).toThrow(/^ArgumentError/);
        });

        it('toHObject() and toSObject() match Ruby 4.0 and guard cycles', function () {
            const h = { a: 1, b: 2 };
            expect(h.toHObject()).toBe(h);
            expect(h.rb_to_h()).toBe(h);
            expect(h.toHObject((k, v) => [k.toUpperCase(), v * 2])).toEqual({ A: 2, B: 4 });
            expect(h.rb_to_h((k, v) => [`_${k}`, v])).toEqual({ _a: 1, _b: 2 });
            expect(() => h.toHObject('bad')).toThrow(/^TypeError/);
            expect(() => h.toHObject(() => 1)).toThrow(/^TypeError \(wrong element type/);
            expect(() => h.toHObject(() => [1])).toThrow(/^ArgumentError \(element has wrong array length \(expected 2, was 1\)\)/);
            expect(() => h.toHObject(() => {}, () => {})).toThrow(/^ArgumentError/);

            expect({}.toSObject()).toBe('{}');
            expect({ a: 1, b: 'hi', c: null, d: undefined, e: true, f: [1, 'x'], g: { h: 2 } }.toSObject())
                .toBe('{"a" => 1, "b" => "hi", "c" => null, "d" => undefined, "e" => true, "f" => [1, "x"], "g" => {"h" => 2}}');
            expect({ a: 1 }.rb_to_s()).toBe('{"a" => 1}');
            const sym = Symbol('s');
            expect({ a: sym }.toSObject()).toBe('{"a" => Symbol(s)}');
            const cyc_obj = {};
            cyc_obj.self = cyc_obj;
            expect(cyc_obj.toSObject()).toBe('{"self" => {...}}');
            const cyc_arr = [];
            cyc_arr.push(cyc_arr);
            expect({ a: cyc_arr }.toSObject()).toBe('{"a" => [[...]]}');

            // circular equality guard in _rubyEqual
            const a_eq = {};
            a_eq.self = a_eq;
            const b_eq = {};
            b_eq.self = b_eq;
            expect({ x: a_eq }.hasValueObject(b_eq)).toBe(true);
            const arr_eq_1 = [];
            arr_eq_1.push(arr_eq_1);
            const arr_eq_2 = [];
            arr_eq_2.push(arr_eq_2);
            expect({ x: arr_eq_1 }.hasValueObject(arr_eq_2)).toBe(true);
            expect({ x: { a: 1 } }.hasValueObject({ a: 1, b: 2 })).toBe(false);
            expect({ x: [1] }.hasValueObject([1, 2])).toBe(false);
            expect({ x: { a: 1 } }.hasValueObject({ b: 1 })).toBe(false);
        });

        it('transformKeysBangObject() and transformValuesBangObject() mutate in place', function () {
            const empty = {};
            expect(empty.transformKeysBangObject((k) => k.toUpperCase())).toBe(empty);
            expect(empty).toEqual({});

            const t1 = { a: 1, b: 2 };
            expect(t1.transformKeysBangObject(() => 'a')).toBe(t1);
            expect(t1).toEqual({ a: 2 });

            const t2 = { a: 1, b: 2, c: 3 };
            expect(t2.transformKeysBangObject({ a: 'x' }, (k) => `${k}!`)).toBe(t2);
            expect(t2).toEqual({ x: 1, 'b!': 2, 'c!': 3 });

            const t3 = { a: 1, b: 2 };
            expect(t3.rb_transform_keys__b({ a: 'z' })).toBe(t3);
            expect(t3).toEqual({ z: 1, b: 2 });

            expect(() => ({ a: 1 }).transformKeysBangObject()).toThrow(/^ArgumentError/);
            expect(() => ({ a: 1 }).transformKeysBangObject(123)).toThrow(/^TypeError/);
            expect(() => ({ a: 1 }).transformKeysBangObject((k) => k, () => 'x')).toThrow(/^ArgumentError/);
            expect(() => ({ a: 1 }).transformKeysBangObject({}, 'bad')).toThrow(/^TypeError/);

            const v1 = { a: 1, b: 2 };
            expect(v1.transformValuesBangObject((v) => v * 10)).toBe(v1);
            expect(v1).toEqual({ a: 10, b: 20 });
            expect(v1.rb_transform_values__b((v) => v + 1)).toBe(v1);
            expect(v1).toEqual({ a: 11, b: 21 });
            expect(() => v1.transformValuesBangObject()).toThrow(/^ArgumentError/);
            expect(() => v1.transformValuesBangObject('bad')).toThrow(/^TypeError/);
        });
    });
});