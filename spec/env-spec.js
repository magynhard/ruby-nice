const Env = require('../src/ruby-nice/env.js');

describe('Env', function () {
    let env_snapshot;

    beforeEach(function () {
        env_snapshot = { ...process.env };
    });

    afterEach(function () {
        for (const key of Object.keys(process.env)) {
            if (!Object.hasOwn(env_snapshot, key)) {
                delete process.env[key];
            }
        }
        for (const [key, value] of Object.entries(env_snapshot)) {
            process.env[key] = value;
        }
    });

    it('has zero rb_ aliases (World 2 static class)', function () {
        const rb_props = Object.getOwnPropertyNames(Env).filter((name) => name.startsWith('rb_'));
        expect(rb_props).toEqual([]);
    });

    describe('get()', function () {
        it('returns the value of an existing environment variable (Ruby: ENV["PATH"])', function () {
            process.env.RUBY_NICE_TEST_EXISTING = 'existing_val';
            expect(Env.get('RUBY_NICE_TEST_EXISTING')).toEqual('existing_val');
        });

        it('returns undefined for a missing environment variable (Difference to Ruby: Ruby ENV["MISSING"] returns nil)', function () {
            delete process.env.RUBY_NICE_MISSING_VAR;
            expect(Env.get('RUBY_NICE_MISSING_VAR')).toBeUndefined();
        });

        it('returns the value previously set via Env.set() (Ruby: ENV["RUBY_NICE_TEST"] = "hello"; ENV["RUBY_NICE_TEST"])', function () {
            Env.set('RUBY_NICE_TEST_VAR', 'hello');
            expect(Env.get('RUBY_NICE_TEST_VAR')).toEqual('hello');
        });
    });

    describe('set()', function () {
        it('sets a new environment variable in process.env (Ruby: ENV["RUBY_NICE_NEW"] = "abc")', function () {
            Env.set('RUBY_NICE_NEW_VAR', 'abc');
            expect(process.env.RUBY_NICE_NEW_VAR).toEqual('abc');
            expect(Env.get('RUBY_NICE_NEW_VAR')).toEqual('abc');
        });

        it('overwrites an existing environment variable (Ruby: ENV["RUBY_NICE_TEST"] = "world")', function () {
            Env.set('RUBY_NICE_OVERWRITE_VAR', 'initial');
            Env.set('RUBY_NICE_OVERWRITE_VAR', 'world');
            expect(Env.get('RUBY_NICE_OVERWRITE_VAR')).toEqual('world');
        });

        it('supports setting an empty string value', function () {
            Env.set('RUBY_NICE_EMPTY_VAR', '');
            expect(Env.get('RUBY_NICE_EMPTY_VAR')).toEqual('');
        });

        it('coerces numeric and boolean values to strings in process.env (Difference to Ruby: Ruby raises TypeError on non-string values and returns the assigned value instead of undefined)', function () {
            const num_ret = Env.set('RUBY_NICE_NUM_VAR', 42);
            expect(num_ret).toBeUndefined();
            expect(Env.get('RUBY_NICE_NUM_VAR')).toEqual('42');

            Env.set('RUBY_NICE_BOOL_VAR', true);
            expect(Env.get('RUBY_NICE_BOOL_VAR')).toEqual('true');
        });
    });

    describe('fetch()', function () {
        it('returns the value when key exists (Ruby: ENV.fetch("A"))', function () {
            Env.replace({ A: '1', EMPTY: '' });
            expect(Env.fetch('A')).toEqual('1');
            expect(Env.fetch('EMPTY')).toEqual('');
        });

        it('returns default value including null/undefined/falsy when key is missing (Ruby: ENV.fetch("Z", "def"))', function () {
            Env.replace({ A: '1' });
            expect(Env.fetch('Z', 'def')).toEqual('def');
            expect(Env.fetch('Z', null)).toBeNull();
            expect(Env.fetch('Z', 0)).toEqual(0);
            expect(Env.fetch('Z', undefined)).toBeUndefined();
        });

        it('calls callback when key is missing and supersedes default value (Ruby: ENV.fetch("Z") { |k| "miss:#{k}" })', function () {
            Env.replace({ A: '1' });
            expect(Env.fetch('Z', (k) => `miss:${k}`)).toEqual('miss:Z');
            expect(Env.fetch('Z', 'def', (k) => `block:${k}`)).toEqual('block:Z');
        });

        it('does not invoke fallback when key exists', function () {
            Env.replace({ A: '1' });
            let called = false;
            expect(Env.fetch('A', () => {
                called = true;
                return 'fallback';
            })).toEqual('1');
            expect(called).toBe(false);
        });

        it('works when destructured', function () {
            Env.replace({ A: '1' });
            const { fetch } = Env;
            expect(fetch('A')).toEqual('1');
        });

        it('throws KeyError when key is missing without default, and ArgumentError/TypeError on invalid arguments', function () {
            Env.replace({ A: '1' });
            expect(() => Env.fetch('Z')).toThrow('KeyError (key not found: "Z")');
            expect(() => Env.fetch()).toThrow('ArgumentError');
            expect(() => Env.fetch(123)).toThrow('TypeError');
            expect(() => Env.fetch('Z', 'def', 'not_fn')).toThrow('TypeError');
        });
    });

    describe('hasKey()', function () {
        it('returns true if key exists and false otherwise (Ruby: ENV.has_key?("A"))', function () {
            Env.replace({ A: '1', EMPTY: '' });
            expect(Env.hasKey('A')).toBe(true);
            expect(Env.hasKey('EMPTY')).toBe(true);
            expect(Env.hasKey('Z')).toBe(false);
        });

        it('throws ArgumentError on missing arg and TypeError on non-string key (Ruby: ENV.has_key?(123))', function () {
            expect(() => Env.hasKey()).toThrow('ArgumentError');
            expect(() => Env.hasKey(123)).toThrow('TypeError');
            expect(() => Env.hasKey(null)).toThrow('TypeError');
        });
    });

    describe('hasValue()', function () {
        it('returns true if value exists and false otherwise (Ruby: ENV.has_value?("1"))', function () {
            Env.replace({ A: '1', EMPTY: '', UNICODE: 'äöü🚀' });
            expect(Env.hasValue('1')).toBe(true);
            expect(Env.hasValue('')).toBe(true);
            expect(Env.hasValue('äöü🚀')).toBe(true);
            expect(Env.hasValue('missing')).toBe(false);
            expect(Env.hasValue(1)).toBe(true);
            expect(Env.hasValue(null)).toBe(false);
            expect(Env.hasValue(undefined)).toBe(false);
        });

        it('throws ArgumentError when called with no arguments', function () {
            expect(() => Env.hasValue()).toThrow('ArgumentError');
        });
    });

    describe('delete()', function () {
        it('deletes existing key and returns its previous value (Ruby: ENV.delete("A"))', function () {
            Env.replace({ A: '1', B: '2' });
            expect(Env.delete('A')).toEqual('1');
            expect(Env.hasKey('A')).toBe(false);
            expect(Env.getSize()).toEqual(1);
        });

        it('returns null or fallback_fn result when key is missing (Ruby: ENV.delete("Z") { |k| "no:#{k}" })', function () {
            Env.replace({ A: '1' });
            expect(Env.delete('Z')).toBeNull();
            expect(Env.delete('Z', (k) => `no:${k}`)).toEqual('no:Z');
            expect(Env.delete('A', () => 'should_not_run')).toEqual('1');
        });

        it('throws ArgumentError/TypeError on invalid arguments', function () {
            expect(() => Env.delete()).toThrow('ArgumentError');
            expect(() => Env.delete(123)).toThrow('TypeError');
            expect(() => Env.delete('A', 'not_fn')).toThrow('TypeError');
        });
    });

    describe('getKeys(), getValues(), isEmpty(), getSize()', function () {
        it('returns keys, values, emptiness, and size (Ruby: ENV.keys, ENV.values, ENV.empty?, ENV.size)', function () {
            Env.clear();
            expect(Env.getKeys()).toEqual([]);
            expect(Env.getValues()).toEqual([]);
            expect(Env.isEmpty()).toBe(true);
            expect(Env.getSize()).toEqual(0);

            Env.replace({ A: '1', B: '2' });
            expect(Env.getKeys()).toEqual(['A', 'B']);
            expect(Env.getValues()).toEqual(['1', '2']);
            expect(Env.isEmpty()).toBe(false);
            expect(Env.getSize()).toEqual(2);
        });
    });

    describe('toH(), toA(), toS()', function () {
        it('converts Env to plain object, array of pairs, and string "ENV" (Ruby: ENV.to_h, ENV.to_a, ENV.to_s)', function () {
            Env.replace({ A: '1', B: '2' });
            expect(Env.toH()).toEqual({ A: '1', B: '2' });
            expect(Env.toH((k, v) => [k.toLowerCase(), Number(v)])).toEqual({ a: 1, b: 2 });
            expect(Env.toA()).toEqual([['A', '1'], ['B', '2']]);
            expect(Env.toS()).toEqual('ENV');
        });

        it('throws TypeError or ArgumentError for invalid transform callback or return values in toH()', function () {
            Env.replace({ A: '1' });
            expect(() => Env.toH('not_fn')).toThrow('TypeError');
            expect(() => Env.toH(() => 'bad')).toThrow('TypeError');
            expect(() => Env.toH(() => null)).toThrow('TypeError');
            expect(() => Env.toH(() => ['only_one'])).toThrow('ArgumentError');
        });

        it('handles symbol keys in toH() transform callback', function () {
            Env.replace({ A: '1' });
            const sym = Symbol('s');
            const res = Env.toH((k, v) => [sym, v]);
            expect(res[sym]).toEqual('1');
        });
    });

    describe('slice() and except()', function () {
        it('returns selected or excluded keys as plain objects (Ruby: ENV.slice, ENV.except)', function () {
            Env.replace({ A: '1', B: '2', C: '3' });
            expect(Env.slice('B', 'A', 'Z')).toEqual({ B: '2', A: '1' });
            expect(Env.slice()).toEqual({});
            expect(() => Env.slice(123)).toThrow('TypeError');

            expect(Env.except('B', 'Z')).toEqual({ A: '1', C: '3' });
            expect(Env.except(123)).toEqual({ A: '1', B: '2', C: '3' });
            expect(Env.except()).toEqual({ A: '1', B: '2', C: '3' });
        });
    });

    describe('select(), filter(), reject()', function () {
        it('filters entries into a new plain object (Ruby: ENV.select, ENV.filter, ENV.reject)', function () {
            Env.replace({ A: '1', B: '2', C: '1' });
            expect(Env.select((k, v) => v === '1')).toEqual({ A: '1', C: '1' });
            expect(Env.filter((k, v) => v === '1')).toEqual({ A: '1', C: '1' });
            expect(Env.reject((k, v) => v === '1')).toEqual({ B: '2' });
        });

        it('throws ArgumentError/TypeError when callback is missing or invalid', function () {
            expect(() => Env.select()).toThrow('ArgumentError');
            expect(() => Env.select('x')).toThrow('TypeError');
            expect(() => Env.filter()).toThrow('ArgumentError');
            expect(() => Env.filter('x')).toThrow('TypeError');
            expect(() => Env.reject()).toThrow('ArgumentError');
            expect(() => Env.reject('x')).toThrow('TypeError');
        });
    });

    describe('each(), eachKey(), eachValue()', function () {
        it('iterates entries, keys, and values, supports break via return false, and returns Env', function () {
            Env.replace({ A: '1', B: '2', C: '3' });

            const pairs = [];
            expect(Env.each((k, v) => {
                pairs.push([k, v]);
                if (k === 'B') return false;
            })).toBe(Env);
            expect(pairs).toEqual([['A', '1'], ['B', '2']]);

            const keys = [];
            expect(Env.eachKey((k) => {
                keys.push(k);
                if (k === 'A') return false;
            })).toBe(Env);
            expect(keys).toEqual(['A']);

            const values = [];
            expect(Env.eachValue((v) => {
                values.push(v);
                if (v === '2') return false;
            })).toBe(Env);
            expect(values).toEqual(['1', '2']);
        });

        it('throws ArgumentError/TypeError on missing or non-function callback', function () {
            expect(() => Env.each()).toThrow('ArgumentError');
            expect(() => Env.each(123)).toThrow('TypeError');
            expect(() => Env.eachKey()).toThrow('ArgumentError');
            expect(() => Env.eachKey(123)).toThrow('TypeError');
            expect(() => Env.eachValue()).toThrow('ArgumentError');
            expect(() => Env.eachValue(123)).toThrow('TypeError');
        });
    });

    describe('store()', function () {
        it('stores stringified value and deletes on null/undefined (Ruby: ENV.store)', function () {
            Env.clear();
            expect(Env.store('A', '1')).toEqual('1');
            expect(Env.get('A')).toEqual('1');

            expect(Env.store('B', 42)).toEqual('42');
            expect(Env.get('B')).toEqual('42');

            expect(Env.store('A', null)).toBeNull();
            expect(Env.hasKey('A')).toBe(false);

            expect(Env.store('B', undefined)).toBeNull();
            expect(Env.hasKey('B')).toBe(false);
        });

        it('throws ArgumentError/TypeError on invalid arguments', function () {
            expect(() => Env.store()).toThrow('ArgumentError');
            expect(() => Env.store('A')).toThrow('ArgumentError');
            expect(() => Env.store(123, '1')).toThrow('TypeError');
        });
    });

    describe('selectBang(), filterBang(), rejectBang(), deleteIf(), keepIf()', function () {
        it('mutates Env in place and returns Env when modified or null when unchanged for bang variants', function () {
            Env.replace({ A: '1', B: '2', C: '3' });
            expect(Env.selectBang((k, v) => v === '1')).toBe(Env);
            expect(Env.toH()).toEqual({ A: '1' });
            expect(Env.selectBang((k, v) => v === '1')).toBeNull();

            Env.replace({ A: '1', B: '2' });
            expect(Env.filterBang((k) => k === 'B')).toBe(Env);
            expect(Env.toH()).toEqual({ B: '2' });
            expect(Env.filterBang((k) => k === 'B')).toBeNull();

            Env.replace({ A: '1', B: '2', C: '3' });
            expect(Env.rejectBang((k) => k === 'B')).toBe(Env);
            expect(Env.toH()).toEqual({ A: '1', C: '3' });
            expect(Env.rejectBang((k) => k === 'Z')).toBeNull();
        });

        it('deleteIf() and keepIf() always return Env even when unchanged (Ruby: ENV.delete_if, ENV.keep_if)', function () {
            Env.replace({ A: '1', B: '2' });
            expect(Env.deleteIf((k) => k === 'Z')).toBe(Env);
            expect(Env.deleteIf((k) => k === 'B')).toBe(Env);
            expect(Env.toH()).toEqual({ A: '1' });

            expect(Env.keepIf(() => true)).toBe(Env);
            expect(Env.keepIf(() => false)).toBe(Env);
            expect(Env.isEmpty()).toBe(true);
        });

        it('throws ArgumentError/TypeError on missing or non-function predicate', function () {
            for (const method of ['selectBang', 'filterBang', 'rejectBang', 'deleteIf', 'keepIf']) {
                expect(() => Env[method]()).toThrow('ArgumentError');
                expect(() => Env[method](123)).toThrow('TypeError');
            }
        });
    });

    describe('clear(), replace(), update(), mergeBang()', function () {
        it('clear() empties process.env and returns Env (Ruby: ENV.clear)', function () {
            Env.replace({ A: '1' });
            expect(Env.clear()).toBe(Env);
            expect(Env.isEmpty()).toBe(true);
        });

        it('replace() replaces all entries, skips nullish values, and handles self-replace (Ruby: ENV.replace)', function () {
            Env.replace({ A: '1', B: '2' });
            expect(Env.replace({ X: null, Y: 99, Z: undefined })).toBe(Env);
            expect(Env.toH()).toEqual({ Y: '99' });
            expect(Env.replace(process.env)).toBe(Env);
            expect(Env.toH()).toEqual({ Y: '99' });

            expect(() => Env.replace()).toThrow('ArgumentError');
            expect(() => Env.replace(123)).toThrow('TypeError');
        });

        it('update() and mergeBang() merge objects, support conflict callbacks and multiple hashes (Ruby: ENV.update, ENV.merge!)', function () {
            Env.replace({ A: '1', B: '2' });
            expect(Env.update({ B: '20', C: '30' })).toBe(Env);
            expect(Env.toH()).toEqual({ A: '1', B: '20', C: '30' });

            Env.replace({ A: '1', B: '2' });
            expect(Env.mergeBang({ B: '20', C: '30' }, (k, old_v, new_v) => `${k}:${old_v}->${new_v}`)).toBe(Env);
            expect(Env.toH()).toEqual({ A: '1', B: 'B:2->20', C: '30' });

            Env.replace({ A: '1', B: '2' });
            Env.update({ B: '20' }, { C: '30', B: '200' });
            expect(Env.toH()).toEqual({ A: '1', B: '200', C: '30' });

            // nil/null values delete entries; conflict block receives null and deleting if it returns null
            Env.replace({ A: '1', B: '2' });
            Env.update({ A: null, B: '3' }, (k, o, n) => (k === 'B' ? null : n));
            expect(Env.toH()).toEqual({});

            expect(Env.update()).toBe(Env);
            expect(Env.update(() => 'noop')).toBe(Env);
            const null_proto = Object.assign(Object.create(null), { K: 'v' });
            expect(Env.update(null_proto)).toBe(Env);
            expect(Env.get('K')).toEqual('v');
            expect(() => Env.update({ A: '1' }, 123)).toThrow('TypeError');
            expect(() => Env.update({ A: '1' }, [])).toThrow('TypeError');
            expect(Env.toH()).toEqual({ K: 'v' });
        });
    });

    describe('shift(), invert(), key(), assoc(), rassoc(), valuesAt()', function () {
        it('shift() removes and returns the first [key, value] pair or null when empty (Ruby: ENV.shift)', function () {
            Env.replace({ A: '1', B: '2' });
            expect(Env.shift()).toEqual(['A', '1']);
            expect(Env.shift()).toEqual(['B', '2']);
            expect(Env.shift()).toBeNull();
        });

        it('invert() swaps keys and values with later entries winning on collision (Ruby: ENV.invert)', function () {
            Env.replace({ A: '1', B: '1', C: '2' });
            expect(Env.invert()).toEqual({ '1': 'B', '2': 'C' });
        });

        it('key() finds first key matching value or returns null (Ruby: ENV.key)', function () {
            Env.replace({ A: '1', B: '1', C: '2' });
            expect(Env.key('1')).toEqual('A');
            expect(Env.key(2)).toEqual('C');
            expect(Env.key('9')).toBeNull();
            expect(Env.key(null)).toBeNull();
            expect(() => Env.key()).toThrow('ArgumentError');
        });

        it('assoc() returns [key, value] or null (Ruby: ENV.assoc)', function () {
            Env.replace({ A: '1', EMPTY: '' });
            expect(Env.assoc('A')).toEqual(['A', '1']);
            expect(Env.assoc('EMPTY')).toEqual(['EMPTY', '']);
            expect(Env.assoc('Z')).toBeNull();
            expect(() => Env.assoc()).toThrow('ArgumentError');
            expect(() => Env.assoc(123)).toThrow('TypeError');
        });

        it('rassoc() returns first [key, value] matching value or null (Ruby: ENV.rassoc)', function () {
            Env.replace({ A: '1', B: '1', C: '2' });
            expect(Env.rassoc('1')).toEqual(['A', '1']);
            expect(Env.rassoc(2)).toEqual(['C', '2']);
            expect(Env.rassoc('9')).toBeNull();
            expect(Env.rassoc(null)).toBeNull();
            expect(() => Env.rassoc()).toThrow('ArgumentError');
        });

        it('valuesAt() returns array of values or null for missing keys (Ruby: ENV.values_at)', function () {
            Env.replace({ A: '1', B: '2' });
            expect(Env.valuesAt('B', 'Z', 'A')).toEqual(['2', null, '1']);
            expect(Env.valuesAt()).toEqual([]);
            expect(() => Env.valuesAt('A', 123)).toThrow('TypeError');
        });
    });
});
