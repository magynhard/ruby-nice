const NATIVE_SET_PROPS = [
    'constructor', 'has', 'add', 'delete', 'clear', 'entries', 'forEach',
    'size', 'values', 'keys', 'union', 'intersection', 'difference',
    'symmetricDifference', 'isSubsetOf', 'isSupersetOf', 'isDisjointFrom',
];

const native_set_descriptors = {};
for (const name of NATIVE_SET_PROPS) {
    native_set_descriptors[name] = Object.getOwnPropertyDescriptor(Set.prototype, name);
}

const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
require('../src/ruby-nice/object.js');
require('../src/ruby-nice/array.js');
const set_patch_export = require('../src/ruby-nice/set.js');

describe('Set', function () {
    describe('module contract, No-Override rule, and Object.prototype isolation', function () {
        it('exports "Set" and leaves all native ES2025 Set.prototype methods untouched', function () {
            expect(set_patch_export).toBe('Set');

            for (const name of NATIVE_SET_PROPS) {
                const current = Object.getOwnPropertyDescriptor(Set.prototype, name);
                expect(current).toEqual(native_set_descriptors[name]);
                if (typeof native_set_descriptors[name]?.value === 'function') {
                    expect(Set.prototype[name]).toBe(native_set_descriptors[name].value);
                }
            }
        });

        it('registers non-enumerable, writable, configurable properties and works in browser mode', function () {
            const props = [
                'isEmpty', 'rb_empty__q', 'toA', 'rb_to_a', 'toS', 'rb_to_s',
                'toSet', 'rb_to_set', 'join', 'rb_join', 'classify', 'rb_classify',
                'divide', 'rb_divide', 'flatten', 'rb_flatten', 'flattenBang', 'rb_flatten__b',
                'merge', 'rb_merge', 'subtract', 'rb_subtract', 'replace', 'rb_replace',
                'deleteIf', 'rb_delete_if', 'keepIf', 'rb_keep_if',
                'filterBang', 'rb_filter__b', 'rb_select__b', 'rejectBang', 'rb_reject__b',
                'isSubset', 'rb_subset__q', 'isProperSubset', 'rb_proper_subset__q',
                'isSuperset', 'rb_superset__q', 'isProperSuperset', 'rb_proper_superset__q',
                'isDisjoint', 'rb_disjoint__q', 'isIntersect', 'rb_intersect__q',
                'addOrNull', 'rb_add__q', 'deleteOrNull', 'rb_delete__q',
                'mapSet', 'rb_map', 'mapBang', 'rb_map__b', 'rb_collect__b',
                'rejectSet', 'rb_reject', 'reset', 'rb_reset',
                'compareByIdentity', 'rb_compare_by_identity',
                'isCompareByIdentity', 'rb_compare_by_identity__q',
                'rb_union', 'rb_intersection', 'rb_difference',
                'rb_include__q', 'rb_member__q', 'rb_each',
                'rb_add', 'rb_append', 'rb_delete', 'rb_clear', 'rb_size', 'rb_length',
            ];
            for (const prop of props) {
                const desc = Object.getOwnPropertyDescriptor(Set.prototype, prop);
                expect(desc).toBeDefined();
                expect(desc.enumerable).toBe(false);
                expect(desc.writable).toBe(true);
                expect(desc.configurable).toBe(true);
            }

            const orig_is_node = RubyNice.isRunningInNodeJs;
            RubyNice.isRunningInNodeJs = () => false;
            try {
                expect(new Set([1, 2]).isEmpty()).toBe(false);
                expect(new Set([1, 2]).toA()).toEqual([1, 2]);
            } finally {
                RubyNice.isRunningInNodeJs = orig_is_node;
            }
        });

        it('throws NoMethodError when called on a non-Set receiver', function () {
            expect(() => Set.prototype.isEmpty.call({})).toThrow(new Error('NoMethodError (undefined method called on non-Set)'));
            expect(() => Set.prototype.rb_size.call([])).toThrow(new Error('NoMethodError (undefined method called on non-Set)'));
        });
    });

    describe('basic conversions and predicates', function () {
        it('isEmpty() / rb_empty__q() checks if set has size 0', function () {
            expect(new Set().isEmpty()).toBe(true);
            expect(new Set().rb_empty__q()).toBe(true);
            expect(new Set([1]).isEmpty()).toBe(false);
            expect(new Set([1]).rb_empty__q()).toBe(false);
        });

        it('toA() / rb_to_a() converts to Array', function () {
            expect(new Set().toA()).toEqual([]);
            expect(new Set([1, 2, 3]).toA()).toEqual([1, 2, 3]);
            expect(new Set(['a', 'b']).rb_to_a()).toEqual(['a', 'b']);
        });

        it('toS() / rb_to_s() returns Ruby Set[...] representation', function () {
            expect(new Set().toS()).toBe('Set[]');
            expect(new Set([1, 'a']).toS()).toBe('Set[1, "a"]');
            expect(new Set([null, undefined, true, [1, 2], { k: 1 }]).rb_to_s()).toBe('Set[null, undefined, true, [1, 2], {"k":1}]');

            const nested = new Set([1, new Set([2])]);
            expect(nested.toS()).toBe('Set[1, Set[2]]');

            const cyclic = new Set([1]);
            cyclic.add(cyclic);
            expect(cyclic.toS()).toBe('Set[1, Set[...]]');

            const unserializable = {};
            unserializable.self = unserializable;
            expect(new Set([unserializable, Symbol('sym')]).toS()).toContain('Symbol(sym)');
        });

        it('toSet() / rb_to_set() returns this', function () {
            const s = new Set([1, 2]);
            expect(s.toSet()).toBe(s);
            expect(s.rb_to_set()).toBe(s);
        });

        it('join() / rb_join() joins stringified elements', function () {
            expect(new Set([1, 2, 3]).join()).toBe('123');
            expect(new Set([1, 2, 3]).join('-')).toBe('1-2-3');
            expect(new Set([1, null, undefined, 2]).join(',')).toBe('1,,,2');
            expect(new Set().join('-')).toBe('');
            expect(new Set(['a', 'b']).rb_join('/')).toBe('a/b');
        });
    });

    describe('classify() and divide()', function () {
        it('classify() / rb_classify() groups elements into plain object of Sets', function () {
            const res = new Set([1, 2, 3, 4]).classify((n) => n % 2);
            expect(Object.keys(res).sort()).toEqual(['0', '1']);
            expect(res['1']).toBeInstanceOf(Set);
            expect(res['1'].toA()).toEqual([1, 3]);
            expect(res['0'].toA()).toEqual([2, 4]);

            expect(new Set().rb_classify((x) => x)).toEqual({});
            expect(() => new Set([1]).classify(null)).toThrow(new Error('ArgumentError (expected a callback function)'));
        });

        it('divide() / rb_divide() supports 1-arg key grouping and 2-arg connected components', function () {
            const d1 = new Set([1, 2, 3, 4]).divide((n) => n % 2);
            expect(d1).toBeInstanceOf(Set);
            expect(d1.mapSet((s) => s.toA())).toEqual([[1, 3], [2, 4]]);

            const d2 = new Set([1, 2, 3, 5, 6]).divide((a, b) => Math.abs(a - b) === 1);
            expect(d2.mapSet((s) => s.toA())).toEqual([[1, 2, 3], [5, 6]]);

            // Asymmetric 2-arg relation only connects mutually symmetric pairs (matching Ruby 4.0)
            const d_asym = new Set([1, 2, 3]).rb_divide((a, b) => (a === 1 && b === 2) || (a === 2 && b === 3) || (a === 3 && b === 1));
            expect(d_asym.mapSet((s) => s.toA())).toEqual([[1], [2], [3]]);

            const d_sym_pair = new Set([1, 2, 3]).divide((a, b) => (a === 1 && b === 2) || (a === 2 && b === 1));
            expect(d_sym_pair.mapSet((s) => s.toA())).toEqual([[1, 2], [3]]);

            expect(new Set().divide((a, b) => a === b).size).toBe(0);
            expect(new Set([42]).divide((a, b) => a === b).mapSet((s) => s.toA())).toEqual([[42]]);
            expect(() => new Set([1]).divide('nope')).toThrow(new Error('ArgumentError (expected a callback function)'));
        });
    });

    describe('flatten() and flattenBang()', function () {
        it('flatten() / rb_flatten() recursively flattens nested Sets without flattening Arrays', function () {
            const s = new Set([1, [2, 3], new Set([4, new Set([5])])]);
            const flat = s.flatten();
            expect(flat).toBeInstanceOf(Set);
            expect(flat).not.toBe(s);
            expect(flat.toA()).toEqual([1, [2, 3], 4, 5]);
            expect(new Set([1, new Set([2])]).rb_flatten().toA()).toEqual([1, 2]);
        });

        it('flattenBang() / rb_flatten__b() mutates in place or returns null when flat', function () {
            const flat_set = new Set([1, 2, [3]]);
            expect(flat_set.flattenBang()).toBeNull();

            const nested = new Set([1, new Set([2, new Set([3])])]);
            const res = nested.flattenBang();
            expect(res).toBe(nested);
            expect(nested.toA()).toEqual([1, 2, 3]);

            const nested2 = new Set([1, new Set([2])]);
            expect(nested2.rb_flatten__b()).toBe(nested2);
            expect(nested2.toA()).toEqual([1, 2]);
        });

        it('throws ArgumentError on cyclic/recursive Set in flatten() and flattenBang()', function () {
            const cyc = new Set([1]);
            cyc.add(cyc);
            expect(() => cyc.flatten()).toThrow(new Error('ArgumentError (tried to flatten recursive Set)'));
            expect(() => cyc.flattenBang()).toThrow(new Error('ArgumentError (tried to flatten recursive Set)'));

            const a = new Set([1]);
            const b = new Set([a]);
            a.add(b);
            expect(() => a.flatten()).toThrow(new Error('ArgumentError (tried to flatten recursive Set)'));
        });
    });

    describe('mutating set operations (merge, subtract, replace, deleteIf, keepIf, filterBang, rejectBang, addOrNull, deleteOrNull)', function () {
        it('merge() / rb_merge() accepts zero or more iterables and rejects non-iterables', function () {
            const s = new Set([1]);
            expect(s.merge()).toBe(s);
            expect(s.toA()).toEqual([1]);

            expect(s.merge([2, 3], new Set([3, 4]))).toBe(s);
            expect(s.toA()).toEqual([1, 2, 3, 4]);

            expect(s.rb_merge([5])).toBe(s);
            expect(s.toA()).toEqual([1, 2, 3, 4, 5]);

            expect(() => s.merge(123)).toThrow(new Error('ArgumentError (value must be enumerable)'));
            expect(() => s.merge('abc')).toThrow(new Error('ArgumentError (value must be enumerable)'));
            expect(() => s.merge(null)).toThrow(new Error('ArgumentError (value must be enumerable)'));
        });

        it('subtract() / rb_subtract() removes elements from iterable', function () {
            const s = new Set([1, 2, 3]);
            expect(s.subtract([2, 4])).toBe(s);
            expect(s.toA()).toEqual([1, 3]);

            expect(s.rb_subtract(new Set([3]))).toBe(s);
            expect(s.toA()).toEqual([1]);

            expect(() => s.subtract(42)).toThrow(new Error('ArgumentError (value must be enumerable)'));
        });

        it('replace() / rb_replace() replaces contents including self-replace', function () {
            const s = new Set([1, 2]);
            expect(s.replace(s)).toBe(s);
            expect(s.toA()).toEqual([1, 2]);

            expect(s.rb_replace([3, 4, 3])).toBe(s);
            expect(s.toA()).toEqual([3, 4]);

            expect(() => s.replace(null)).toThrow(new Error('ArgumentError (value must be enumerable)'));
        });

        it('deleteIf(), keepIf(), filterBang(), rejectBang() match Ruby 4.0 return values', function () {
            const s1 = new Set([1, 2, 3, 4]);
            expect(s1.deleteIf((n) => n > 2)).toBe(s1);
            expect(s1.toA()).toEqual([1, 2]);
            expect(s1.rb_delete_if((n) => n > 10)).toBe(s1);

            const s2 = new Set([1, 2, 3, 4]);
            expect(s2.keepIf((n) => n > 2)).toBe(s2);
            expect(s2.toA()).toEqual([3, 4]);
            expect(s2.rb_keep_if(() => true)).toBe(s2);

            const s3 = new Set([1, 2, 3]);
            expect(s3.filterBang((n) => n > 0)).toBeNull();
            expect(s3.filterBang((n) => n > 1)).toBe(s3);
            expect(s3.toA()).toEqual([2, 3]);
            expect(s3.rb_select__b((n) => n === 3)).toBe(s3);
            expect(s3.rb_filter__b(() => true)).toBeNull();

            const s4 = new Set([1, 2, 3]);
            expect(s4.rejectBang((n) => n > 5)).toBeNull();
            expect(s4.rejectBang((n) => n > 1)).toBe(s4);
            expect(s4.toA()).toEqual([1]);
            expect(s4.rb_reject__b(() => false)).toBeNull();
        });

        it('addOrNull() / rb_add__q() and deleteOrNull() / rb_delete__q() return this or null', function () {
            const s = new Set([1]);
            expect(s.addOrNull(2)).toBe(s);
            expect(s.addOrNull(2)).toBeNull();
            expect(s.rb_add__q(3)).toBe(s);
            expect(s.rb_add__q(3)).toBeNull();

            expect(s.deleteOrNull(2)).toBe(s);
            expect(s.deleteOrNull(2)).toBeNull();
            expect(s.rb_delete__q(3)).toBe(s);
            expect(s.rb_delete__q(3)).toBeNull();
        });
    });

    describe('set relation predicates', function () {
        it('isSubset, isProperSubset, isSuperset, isProperSuperset, isDisjoint, isIntersect validate Set arguments', function () {
            const a = new Set([1, 2]);
            const b = new Set([1, 2, 3]);
            const c = new Set([4, 5]);
            const same = new Set([1, 2]);

            expect(a.isSubset(b)).toBe(true);
            expect(a.rb_subset__q(same)).toBe(true);
            expect(b.isSubset(a)).toBe(false);
            expect(new Set([1, 9]).isSubset(b)).toBe(false);

            expect(a.isProperSubset(b)).toBe(true);
            expect(a.rb_proper_subset__q(same)).toBe(false);
            expect(new Set([1, 9]).isProperSubset(b)).toBe(false);

            expect(b.isSuperset(a)).toBe(true);
            expect(a.rb_superset__q(same)).toBe(true);
            expect(a.isSuperset(b)).toBe(false);
            expect(b.isSuperset(new Set([1, 9]))).toBe(false);

            expect(b.isProperSuperset(a)).toBe(true);
            expect(a.rb_proper_superset__q(same)).toBe(false);
            expect(b.isProperSuperset(new Set([1, 9]))).toBe(false);

            expect(a.isDisjoint(c)).toBe(true);
            expect(c.isDisjoint(new Set([1]))).toBe(true);
            expect(b.isDisjoint(a)).toBe(false);
            expect(a.rb_disjoint__q(b)).toBe(false);
            expect(b.isDisjoint(c)).toBe(true);

            expect(a.isIntersect(b)).toBe(true);
            expect(b.isIntersect(a)).toBe(true);
            expect(c.isIntersect(new Set([1]))).toBe(false);
            expect(a.rb_intersect__q(c)).toBe(false);
            expect(b.isIntersect(c)).toBe(false);

            for (const method of ['isSubset', 'isProperSubset', 'isSuperset', 'isProperSuperset', 'isDisjoint', 'isIntersect']) {
                expect(() => a[method]([1, 2])).toThrow(new Error('ArgumentError (value must be a set)'));
                expect(() => a[method](null)).toThrow(new Error('ArgumentError (value must be a set)'));
            }
        });
    });

    describe('mapSet, mapBang, rejectSet, reset, compareByIdentity', function () {
        it('mapSet() / rb_map() returns Array and mapBang() / rb_map__b() / rb_collect__b() mutates self', function () {
            const s = new Set([1, 2, 3]);
            expect(s.mapSet((n) => n * 2)).toEqual([2, 4, 6]);
            expect(s.rb_map((n) => n + 10)).toEqual([11, 12, 13]);
            expect(s.toA()).toEqual([1, 2, 3]);

            expect(s.mapBang((n) => n * 2)).toBe(s);
            expect(s.toA()).toEqual([2, 4, 6]);
            expect(s.rb_map__b((n) => n / 2)).toBe(s);
            expect(s.toA()).toEqual([1, 2, 3]);
            expect(s.rb_collect__b((n) => n % 2)).toBe(s);
            expect(s.toA()).toEqual([1, 0]);
        });

        it('rejectSet() / rb_reject() returns a new filtered Set', function () {
            const s = new Set([1, 2, 3, 4]);
            const filtered = s.rejectSet((n) => n % 2 === 0);
            expect(filtered).toBeInstanceOf(Set);
            expect(filtered).not.toBe(s);
            expect(filtered.toA()).toEqual([1, 3]);
            expect(s.rb_reject((n) => n < 3).toA()).toEqual([3, 4]);
        });

        it('reset(), compareByIdentity(), isCompareByIdentity() match JS identity Set contract', function () {
            const s = new Set([1, 2]);
            expect(s.reset()).toBe(s);
            expect(s.rb_reset()).toBe(s);
            expect(s.compareByIdentity()).toBe(s);
            expect(s.rb_compare_by_identity()).toBe(s);
            expect(s.isCompareByIdentity()).toBe(true);
            expect(s.rb_compare_by_identity__q()).toBe(true);
        });
    });

    describe('native-colliding rb_* mirrors', function () {
        it('rb_union, rb_intersection, rb_difference accept any iterable', function () {
            const s = new Set([1, 2, 3]);
            expect(s.rb_union([3, 4]).toA()).toEqual([1, 2, 3, 4]);
            expect(s.rb_union(new Set([4, 5])).toA()).toEqual([1, 2, 3, 4, 5]);

            expect(s.rb_intersection([2, 3, 4]).toA()).toEqual([2, 3]);
            expect(s.rb_intersection(new Set([1, 3])).toA()).toEqual([1, 3]);

            expect(s.rb_difference([2, 4]).toA()).toEqual([1, 3]);
            expect(s.rb_difference(new Set([1, 2])).toA()).toEqual([3]);

            expect(() => s.rb_union(123)).toThrow(new Error('ArgumentError (value must be enumerable)'));
            expect(() => s.rb_intersection('ab')).toThrow(new Error('ArgumentError (value must be enumerable)'));
            expect(() => s.rb_difference(null)).toThrow(new Error('ArgumentError (value must be enumerable)'));
        });

        it('rb_include__q, rb_member__q, rb_each, rb_add, rb_append, rb_delete, rb_clear, rb_size, rb_length', function () {
            const s = new Set([1, 2, 3]);
            expect(s.rb_include__q(2)).toBe(true);
            expect(s.rb_member__q(9)).toBe(false);
            expect(s.rb_size()).toBe(3);
            expect(s.rb_length()).toBe(3);

            const visited = [];
            expect(s.rb_each((v) => {
                visited.push(v);
                if (v === 2) {
                    return false;
                }
                return true;
            })).toBe(s);
            expect(visited).toEqual([1, 2]);

            const visited_all = [];
            s.rb_each((v) => { visited_all.push(v); });
            expect(visited_all).toEqual([1, 2, 3]);

            expect(s.rb_add(4)).toBe(s);
            expect(s.rb_append(5)).toBe(s);
            expect(s.toA()).toEqual([1, 2, 3, 4, 5]);

            expect(s.rb_delete(2)).toBe(s);
            expect(s.rb_delete(99)).toBe(s);
            expect(s.toA()).toEqual([1, 3, 4, 5]);

            expect(s.rb_clear()).toBe(s);
            expect(s.rb_size()).toBe(0);
        });
    });
});
