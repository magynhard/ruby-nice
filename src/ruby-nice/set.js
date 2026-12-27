//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
}
//<!-- /MODULE -->//

//<!-- DOC -->//
/* v8 ignore start */
/**
 * out of scope function only for jsdoc documentation generation purpose
 */
(function () {
    /* eslint-disable no-unused-vars */
    /**
     * RubyNice version to add methods directly to the Set class by monkey patching
     */
    class Set {

        /**
         * Returns `true` if the set contains no elements.
         *
         * **Ruby alias:** `rb_empty__q()`
         *
         * @example
         *      new Set().isEmpty() // => true
         *      new Set([1]).isEmpty() // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-empty-3F
         */
        isEmpty() {
        }

        /**
         * Converts the set to an array. The order of elements follows insertion order.
         *
         * **Ruby alias:** `rb_to_a()`
         *
         * @example
         *      new Set([1, 2, 3]).toA() // => [1, 2, 3]
         *
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-to_a
         */
        toA() {
        }

        /**
         * Returns a string containing a human-readable representation of the set (`Set[...]`).
         *
         * **Ruby alias:** `rb_to_s()`
         *
         * @example
         *      new Set([1, 'a']).toS() // => 'Set[1, "a"]'
         *      new Set().toS() // => 'Set[]'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-to_s
         */
        toS() {
        }

        /**
         * Returns `this` (`self`).
         *
         * **Ruby alias:** `rb_to_set()`
         *
         * @example
         *      const s = new Set([1, 2]);
         *      s.toSet() === s // => true
         *
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-to_set
         */
        toSet() {
        }

        /**
         * Returns a string created by converting each element of the set to a string,
         * separated by `separator` (defaults to `''`).
         *
         * **Ruby alias:** `rb_join()`
         *
         * @example
         *      new Set([1, 2, 3]).join('-') // => '1-2-3'
         *      new Set([1, 2, 3]).join() // => '123'
         *
         * @param {string|null} [separator=null]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-join
         */
        join(separator) {
        }

        /**
         * Classifies the set by the return value of `key_function` and returns a plain
         * object mapping each stringified key to a `Set` of matching elements.
         *
         * **Difference to Ruby:** Returns a plain JS object whose keys are coerced to strings.
         *
         * **Ruby alias:** `rb_classify()`
         *
         * @example
         *      new Set([1, 2, 3, 4]).classify((n) => n % 2)
         *      // => { '1': Set([1, 3]), '0': Set([2, 4]) }
         *
         * @param {function(any): any} key_function
         * @returns {Object<string, Set<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-classify
         */
        classify(key_function) {
        }

        /**
         * Divides the set into a set of subsets according to `divide_function`.
         *
         * Supports both 1-argument equivalence key callbacks (elements with the same return
         * value are grouped together) and 2-argument symmetric relation callbacks (elements
         * `a` and `b` are placed in the same subset when `fn(a, b) && fn(b, a)` is truthy,
         * extended transitively into connected components).
         *
         * **Ruby alias:** `rb_divide()`
         *
         * @example
         *      new Set([1, 2, 3, 4]).divide((n) => n % 2)
         *      // => Set([Set([1, 3]), Set([2, 4])])
         *
         *      new Set([1, 2, 3, 5, 6]).divide((a, b) => Math.abs(a - b) === 1)
         *      // => Set([Set([1, 2, 3]), Set([5, 6])])
         *
         * @param {function(any, any=): any} divide_function
         * @returns {Set<Set<any>>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-divide
         */
        divide(divide_function) {
        }

        /**
         * Returns a new set that is a copy of the set, flattening each nested `Set` recursively.
         * Throws `ArgumentError` if a cyclic/recursive `Set` reference is detected.
         *
         * **Ruby alias:** `rb_flatten()`
         *
         * @example
         *      new Set([1, new Set([2, new Set([3])])]).flatten()
         *      // => Set([1, 2, 3])
         *
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-flatten
         */
        flatten() {
        }

        /**
         * Equivalent to `flatten()`, but modifies the receiver in place.
         * Returns `this` if any nested `Set` was flattened, or `null` if no changes were made.
         * Throws `ArgumentError` if a cyclic/recursive `Set` reference is detected.
         *
         * **Ruby alias:** `rb_flatten__b()`
         *
         * @example
         *      new Set([1, new Set([2])]).flattenBang() // => Set([1, 2])
         *      new Set([1, 2]).flattenBang() // => null
         *
         * @returns {Set<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-flatten-21
         */
        flattenBang() {
        }

        /**
         * Merges the elements of one or more iterable objects into the set and returns `this`.
         *
         * **Ruby alias:** `rb_merge()`
         *
         * @example
         *      new Set([1]).merge([2, 3], new Set([3, 4])) // => Set([1, 2, 3, 4])
         *
         * @param {...Iterable<any>} enum_objects
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-merge
         */
        merge(...enum_objects) {
        }

        /**
         * Deletes every element that appears in the given iterable from the set and returns `this`.
         *
         * **Ruby alias:** `rb_subtract()`
         *
         * @example
         *      new Set([1, 2, 3]).subtract([2, 4]) // => Set([1, 3])
         *
         * @param {Iterable<any>} enum_obj
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-subtract
         */
        subtract(enum_obj) {
        }

        /**
         * Replaces the contents of the set with the contents of the given iterable and returns `this`.
         *
         * **Ruby alias:** `rb_replace()`
         *
         * @example
         *      new Set([1, 2]).replace([3, 4]) // => Set([3, 4])
         *
         * @param {Iterable<any>} enum_obj
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-replace
         */
        replace(enum_obj) {
        }

        /**
         * Deletes every element of the set for which `predicate_function` returns truthy, and returns `this`.
         *
         * **Ruby alias:** `rb_delete_if()`
         *
         * @example
         *      new Set([1, 2, 3]).deleteIf((n) => n > 1) // => Set([1])
         *
         * @param {function(any): any} predicate_function
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-delete_if
         */
        deleteIf(predicate_function) {
        }

        /**
         * Deletes every element of the set for which `predicate_function` returns falsy, and returns `this`.
         *
         * **Ruby alias:** `rb_keep_if()`
         *
         * @example
         *      new Set([1, 2, 3]).keepIf((n) => n > 1) // => Set([2, 3])
         *
         * @param {function(any): any} predicate_function
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-keep_if
         */
        keepIf(predicate_function) {
        }

        /**
         * Equivalent to `keepIf()`, but returns `null` if no changes were made.
         *
         * **Ruby aliases:** `rb_filter__b()`, `rb_select__b()`
         *
         * @example
         *      new Set([1, 2, 3]).filterBang((n) => n > 1) // => Set([2, 3])
         *      new Set([1, 2, 3]).filterBang((n) => n > 0) // => null
         *
         * @param {function(any): any} predicate_function
         * @returns {Set<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-filter-21
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-select-21
         */
        filterBang(predicate_function) {
        }

        /**
         * Equivalent to `deleteIf()`, but returns `null` if no changes were made.
         *
         * **Ruby alias:** `rb_reject__b()`
         *
         * @example
         *      new Set([1, 2, 3]).rejectBang((n) => n > 1) // => Set([1])
         *      new Set([1, 2, 3]).rejectBang((n) => n > 5) // => null
         *
         * @param {function(any): any} predicate_function
         * @returns {Set<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-reject-21
         */
        rejectBang(predicate_function) {
        }

        /**
         * Returns `true` if the set is a subset of `other` (every element of `this` is in `other`).
         * Throws `ArgumentError` if `other` is not a `Set`.
         *
         * **Ruby alias:** `rb_subset__q()`
         *
         * @example
         *      new Set([1, 2]).isSubset(new Set([1, 2, 3])) // => true
         *
         * @param {Set<any>} other
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-subset-3F
         */
        isSubset(other) {
        }

        /**
         * Returns `true` if the set is a proper subset of `other`.
         * Throws `ArgumentError` if `other` is not a `Set`.
         *
         * **Ruby alias:** `rb_proper_subset__q()`
         *
         * @example
         *      new Set([1, 2]).isProperSubset(new Set([1, 2, 3])) // => true
         *      new Set([1, 2]).isProperSubset(new Set([1, 2])) // => false
         *
         * @param {Set<any>} other
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-proper_subset-3F
         */
        isProperSubset(other) {
        }

        /**
         * Returns `true` if the set is a superset of `other`.
         * Throws `ArgumentError` if `other` is not a `Set`.
         *
         * **Ruby alias:** `rb_superset__q()`
         *
         * @example
         *      new Set([1, 2, 3]).isSuperset(new Set([1, 2])) // => true
         *
         * @param {Set<any>} other
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-superset-3F
         */
        isSuperset(other) {
        }

        /**
         * Returns `true` if the set is a proper superset of `other`.
         * Throws `ArgumentError` if `other` is not a `Set`.
         *
         * **Ruby alias:** `rb_proper_superset__q()`
         *
         * @example
         *      new Set([1, 2, 3]).isProperSuperset(new Set([1, 2])) // => true
         *      new Set([1, 2]).isProperSuperset(new Set([1, 2])) // => false
         *
         * @param {Set<any>} other
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-proper_superset-3F
         */
        isProperSuperset(other) {
        }

        /**
         * Returns `true` if the set and `other` have no elements in common.
         * Throws `ArgumentError` if `other` is not a `Set`.
         *
         * **Ruby alias:** `rb_disjoint__q()`
         *
         * @example
         *      new Set([1, 2]).isDisjoint(new Set([3, 4])) // => true
         *
         * @param {Set<any>} other
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-disjoint-3F
         */
        isDisjoint(other) {
        }

        /**
         * Returns `true` if the set and `other` have at least one element in common.
         * Throws `ArgumentError` if `other` is not a `Set`.
         *
         * **Ruby alias:** `rb_intersect__q()`
         *
         * @example
         *      new Set([1, 2]).isIntersect(new Set([2, 3])) // => true
         *
         * @param {Set<any>} other
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-intersect-3F
         */
        isIntersect(other) {
        }

        /**
         * Adds `obj` to the set and returns `this` if `obj` was not already present,
         * or `null` if it was already in the set.
         *
         * **Ruby alias:** `rb_add__q()`
         *
         * @example
         *      new Set([1]).addOrNull(2) // => Set([1, 2])
         *      new Set([1]).addOrNull(1) // => null
         *
         * @param {any} obj
         * @returns {Set<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-add-3F
         */
        addOrNull(obj) {
        }

        /**
         * Deletes `obj` from the set and returns `this` if `obj` was present,
         * or `null` if it was not in the set.
         *
         * **Ruby alias:** `rb_delete__q()`
         *
         * @example
         *      new Set([1, 2]).deleteOrNull(2) // => Set([1])
         *      new Set([1, 2]).deleteOrNull(3) // => null
         *
         * @param {any} obj
         * @returns {Set<any>|null}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-delete-3F
         */
        deleteOrNull(obj) {
        }

        /**
         * Maps each element of the set using `map_function` and returns a new `Array`.
         *
         * **Ruby alias:** `rb_map()`
         *
         * @example
         *      new Set([1, 2, 3]).mapSet((n) => n * 2) // => [2, 4, 6]
         *
         * @param {function(any): any} map_function
         * @returns {Array<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-map
         */
        mapSet(map_function) {
        }

        /**
         * Replaces each element of the set with the value returned by `map_function` and returns `this`.
         *
         * **Ruby aliases:** `rb_map__b()`, `rb_collect__b()`
         *
         * @example
         *      new Set([1, 2, 3]).mapBang((n) => n * 2) // => Set([2, 4, 6])
         *
         * @param {function(any): any} map_function
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-map-21
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-collect-21
         */
        mapBang(map_function) {
        }

        /**
         * Returns a new `Set` containing elements for which `predicate_function` returns falsy.
         *
         * **Ruby alias:** `rb_reject()`
         *
         * @example
         *      new Set([1, 2, 3, 4]).rejectSet((n) => n % 2 === 0) // => Set([1, 3])
         *
         * @param {function(any): any} predicate_function
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Enumerable.html#method-i-reject
         */
        rejectSet(predicate_function) {
        }

        /**
         * Resets internal state (no-op in JavaScript) and returns `this`.
         *
         * **Difference to Ruby:** JavaScript `Set` uses `SameValueZero` reference identity directly and requires no hash re-indexing.
         *
         * **Ruby alias:** `rb_reset()`
         *
         * @example
         *      const s = new Set([1, 2]);
         *      s.reset() === s // => true
         *
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-reset
         */
        reset() {
        }

        /**
         * Makes the set compare its elements by identity (no-op in JavaScript) and returns `this`.
         *
         * **Difference to Ruby:** JavaScript `Set` always compares objects by reference identity (`SameValueZero`) and cannot toggle structural equality.
         *
         * **Ruby alias:** `rb_compare_by_identity()`
         *
         * @example
         *      const s = new Set([1, 2]);
         *      s.compareByIdentity() === s // => true
         *
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-compare_by_identity
         */
        compareByIdentity() {
        }

        /**
         * Returns `true` if the set compares its elements by identity.
         *
         * **Difference to Ruby:** Always returns `true` in JavaScript because `Set` always compares object references by identity (`SameValueZero`).
         *
         * **Ruby alias:** `rb_compare_by_identity__q()`
         *
         * @example
         *      new Set([1, 2]).isCompareByIdentity() // => true
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-compare_by_identity-3F
         */
        isCompareByIdentity() {
        }

        /**
         * Ruby mirror of `Set#union`. Returns a new `Set` built by merging `this` and any iterable `enum_obj`.
         * Native `Set.prototype.union` is left untouched.
         *
         * @example
         *      new Set([1, 2]).rb_union([2, 3]) // => Set([1, 2, 3])
         *
         * @param {Iterable<any>} enum_obj
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-union
         */
        rb_union(enum_obj) {
        }

        /**
         * Ruby mirror of `Set#intersection`. Returns a new `Set` containing elements common to `this` and any iterable `enum_obj`.
         * Native `Set.prototype.intersection` is left untouched.
         *
         * @example
         *      new Set([1, 2, 3]).rb_intersection([2, 3, 4]) // => Set([2, 3])
         *
         * @param {Iterable<any>} enum_obj
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-intersection
         */
        rb_intersection(enum_obj) {
        }

        /**
         * Ruby mirror of `Set#difference`. Returns a new `Set` containing elements in `this` that are not in any iterable `enum_obj`.
         * Native `Set.prototype.difference` is left untouched.
         *
         * @example
         *      new Set([1, 2, 3]).rb_difference([2, 4]) // => Set([1, 3])
         *
         * @param {Iterable<any>} enum_obj
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-difference
         */
        rb_difference(enum_obj) {
        }

        /**
         * Ruby mirror of `Set#include?` / `Set#member?`. Returns `true` if the set contains `obj`.
         * Native `Set.prototype.has` is left untouched.
         *
         * @example
         *      new Set([1, 2]).rb_include__q(2) // => true
         *
         * @param {any} obj
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-include-3F
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-member-3F
         */
        rb_include__q(obj) {
        }

        /**
         * Ruby mirror of `Set#each`. Calls `loop_function` once for each element, passing the element.
         * Breaks early if `loop_function` returns `false`. Returns `this`.
         *
         * @example
         *      new Set([1, 2, 3]).rb_each((n) => console.log(n)) // => Set([1, 2, 3])
         *
         * @param {function(any): any} loop_function
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-each
         */
        rb_each(loop_function) {
        }

        /**
         * Ruby mirror of `Set#add`. Adds `obj` to the set and returns `this`.
         * Native `Set.prototype.add` is left untouched. Also registered as `rb_append`.
         *
         * @example
         *      new Set([1]).rb_add(2) // => Set([1, 2])
         *
         * @param {any} obj
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-add
         */
        rb_add(obj) {
        }

        /**
         * Ruby mirror of `Set#delete`. Deletes `obj` from the set and returns `this` (not a boolean).
         * Native `Set.prototype.delete` is left untouched.
         *
         * @example
         *      new Set([1, 2]).rb_delete(2) // => Set([1])
         *
         * @param {any} obj
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-delete
         */
        rb_delete(obj) {
        }

        /**
         * Ruby mirror of `Set#clear`. Removes all elements from the set and returns `this` (not `undefined`).
         * Native `Set.prototype.clear` is left untouched.
         *
         * @example
         *      new Set([1, 2]).rb_clear() // => Set([])
         *
         * @returns {Set<any>}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-clear
         */
        rb_clear() {
        }

        /**
         * Ruby mirror of `Set#size` / `Set#length`. Returns the number of elements in the set.
         * Native `Set.prototype.size` getter is left untouched.
         *
         * @example
         *      new Set([1, 2]).rb_size() // => 2
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-size
         * @see https://docs.ruby-lang.org/en/4.0/Set.html#method-i-length
         */
        rb_size() {
        }
    }
    /* eslint-enable no-unused-vars */
})();
/* v8 ignore stop */
//<!-- /DOC -->//

(function () {
    const native_add = Set.prototype.add;
    const native_clear = Set.prototype.clear;
    const native_delete = Set.prototype.delete;

    function assertSetReceiver(receiver) {
        if (!(receiver instanceof Set)) {
            throw new Error('NoMethodError (undefined method called on non-Set)');
        }
    }

    function assertOtherSet(other) {
        if (!(other instanceof Set)) {
            throw new Error('ArgumentError (value must be a set)');
        }
    }

    function assertIterable(enum_obj) {
        if (
            enum_obj === null ||
            typeof enum_obj === 'undefined' ||
            typeof enum_obj === 'string' ||
            typeof enum_obj[Symbol.iterator] !== 'function'
        ) {
            throw new Error('ArgumentError (value must be enumerable)');
        }
    }

    function assertFunction(fn) {
        if (!Typifier.isFunction(fn)) {
            throw new Error('ArgumentError (expected a callback function)');
        }
    }

    function formatElement(elem, seen) {
        if (elem instanceof Set) {
            if (seen.has(elem)) {
                return 'Set[...]';
            }
            return formatSet(elem, seen);
        }
        if (typeof elem === 'string') {
            return JSON.stringify(elem);
        }
        if (elem === null) {
            return 'null';
        }
        if (typeof elem === 'undefined') {
            return 'undefined';
        }
        if (typeof elem === 'symbol') {
            return elem.toString();
        }
        if (Array.isArray(elem)) {
            return '[' + elem.map((item) => formatElement(item, seen)).join(', ') + ']';
        }
        if (Typifier.isObject(elem)) {
            try {
                return JSON.stringify(elem);
            } catch {
                return String(elem);
            }
        }
        return String(elem);
    }

    function formatSet(set_obj, seen) {
        seen.add(set_obj);
        const parts = [];
        for (const elem of set_obj) {
            parts.push(formatElement(elem, seen));
        }
        seen.delete(set_obj);
        return `Set[${parts.join(', ')}]`;
    }

    function flattenRecursive(source_set, target_set, ancestors) {
        if (ancestors.has(source_set)) {
            throw new Error('ArgumentError (tried to flatten recursive Set)');
        }
        ancestors.add(source_set);
        for (const elem of source_set) {
            if (elem instanceof Set) {
                flattenRecursive(elem, target_set, ancestors);
            } else {
                native_add.call(target_set, elem);
            }
        }
        ancestors.delete(source_set);
    }

    RubyNice.definePatchMethod(Set.prototype, 'isEmpty', 'empty?', function isEmpty() {
        assertSetReceiver(this);
        return this.size === 0;
    });

    RubyNice.definePatchMethod(Set.prototype, 'toA', 'to_a', function toA() {
        assertSetReceiver(this);
        return Array.from(this);
    });

    RubyNice.definePatchMethod(Set.prototype, 'toS', 'to_s', function toS() {
        assertSetReceiver(this);
        return formatSet(this, new Set());
    });

    RubyNice.definePatchMethod(Set.prototype, 'toSet', 'to_set', function toSet() {
        assertSetReceiver(this);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'join', 'join', function join(separator) {
        assertSetReceiver(this);
        const sep = (separator === null || typeof separator === 'undefined') ? '' : String(separator);
        const parts = [];
        for (const elem of this) {
            parts.push((elem === null || typeof elem === 'undefined') ? '' : String(elem));
        }
        return parts.join(sep);
    });

    RubyNice.definePatchMethod(Set.prototype, 'classify', 'classify', function classify(key_function) {
        assertSetReceiver(this);
        assertFunction(key_function);
        const result = {};
        for (const elem of this) {
            const key = String(key_function(elem));
            if (!Object.prototype.hasOwnProperty.call(result, key)) {
                result[key] = new Set();
            }
            native_add.call(result[key], elem);
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, 'divide', 'divide', function divide(divide_function) {
        assertSetReceiver(this);
        assertFunction(divide_function);
        if (divide_function.length <= 1) {
            const groups = new Map();
            for (const elem of this) {
                const key = divide_function(elem);
                let bucket = groups.get(key);
                if (!bucket) {
                    bucket = new Set();
                    groups.set(key, bucket);
                }
                native_add.call(bucket, elem);
            }
            return new Set(groups.values());
        }
        const items = Array.from(this);
        const visited = new Array(items.length).fill(false);
        const result = new Set();
        for (let i = 0; i < items.length; ++i) {
            if (visited[i]) {
                continue;
            }
            visited[i] = true;
            const component = new Set();
            native_add.call(component, items[i]);
            const queue = [items[i]];
            while (queue.length > 0) {
                const cur = queue.shift();
                for (let j = 0; j < items.length; ++j) {
                    if (!visited[j] && divide_function(cur, items[j]) && divide_function(items[j], cur)) {
                        visited[j] = true;
                        native_add.call(component, items[j]);
                        queue.push(items[j]);
                    }
                }
            }
            native_add.call(result, component);
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, 'flatten', 'flatten', function flatten() {
        assertSetReceiver(this);
        const result = new Set();
        flattenRecursive(this, result, new Set());
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, 'flattenBang', 'flatten!', function flattenBang() {
        assertSetReceiver(this);
        let has_nested = false;
        for (const elem of this) {
            if (elem instanceof Set) {
                has_nested = true;
                break;
            }
        }
        if (!has_nested) {
            return null;
        }
        const result = new Set();
        flattenRecursive(this, result, new Set());
        native_clear.call(this);
        for (const elem of result) {
            native_add.call(this, elem);
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'merge', 'merge', function merge(...enum_objects) {
        assertSetReceiver(this);
        for (let i = 0; i < enum_objects.length; ++i) {
            assertIterable(enum_objects[i]);
        }
        for (let i = 0; i < enum_objects.length; ++i) {
            for (const elem of enum_objects[i]) {
                native_add.call(this, elem);
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'subtract', 'subtract', function subtract(enum_obj) {
        assertSetReceiver(this);
        assertIterable(enum_obj);
        for (const elem of enum_obj) {
            native_delete.call(this, elem);
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'replace', 'replace', function replace(enum_obj) {
        assertSetReceiver(this);
        assertIterable(enum_obj);
        const items = Array.from(enum_obj);
        native_clear.call(this);
        for (let i = 0; i < items.length; ++i) {
            native_add.call(this, items[i]);
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'deleteIf', 'delete_if', function deleteIf(predicate_function) {
        assertSetReceiver(this);
        assertFunction(predicate_function);
        const items = Array.from(this);
        for (let i = 0; i < items.length; ++i) {
            if (predicate_function(items[i])) {
                native_delete.call(this, items[i]);
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'keepIf', 'keep_if', function keepIf(predicate_function) {
        assertSetReceiver(this);
        assertFunction(predicate_function);
        const items = Array.from(this);
        for (let i = 0; i < items.length; ++i) {
            if (!predicate_function(items[i])) {
                native_delete.call(this, items[i]);
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'filterBang', ['filter!', 'select!'], function filterBang(predicate_function) {
        assertSetReceiver(this);
        assertFunction(predicate_function);
        const items = Array.from(this);
        let changed = false;
        for (let i = 0; i < items.length; ++i) {
            if (!predicate_function(items[i])) {
                native_delete.call(this, items[i]);
                changed = true;
            }
        }
        return changed ? this : null;
    });

    RubyNice.definePatchMethod(Set.prototype, 'rejectBang', 'reject!', function rejectBang(predicate_function) {
        assertSetReceiver(this);
        assertFunction(predicate_function);
        const items = Array.from(this);
        let changed = false;
        for (let i = 0; i < items.length; ++i) {
            if (predicate_function(items[i])) {
                native_delete.call(this, items[i]);
                changed = true;
            }
        }
        return changed ? this : null;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isSubset', 'subset?', function isSubset(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        if (this.size > other.size) {
            return false;
        }
        for (const elem of this) {
            if (!other.has(elem)) {
                return false;
            }
        }
        return true;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isProperSubset', 'proper_subset?', function isProperSubset(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        if (this.size >= other.size) {
            return false;
        }
        for (const elem of this) {
            if (!other.has(elem)) {
                return false;
            }
        }
        return true;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isSuperset', 'superset?', function isSuperset(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        if (this.size < other.size) {
            return false;
        }
        for (const elem of other) {
            if (!this.has(elem)) {
                return false;
            }
        }
        return true;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isProperSuperset', 'proper_superset?', function isProperSuperset(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        if (this.size <= other.size) {
            return false;
        }
        for (const elem of other) {
            if (!this.has(elem)) {
                return false;
            }
        }
        return true;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isDisjoint', 'disjoint?', function isDisjoint(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        const [smaller, larger] = this.size <= other.size ? [this, other] : [other, this];
        for (const elem of smaller) {
            if (larger.has(elem)) {
                return false;
            }
        }
        return true;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isIntersect', 'intersect?', function isIntersect(other) {
        assertSetReceiver(this);
        assertOtherSet(other);
        const [smaller, larger] = this.size <= other.size ? [this, other] : [other, this];
        for (const elem of smaller) {
            if (larger.has(elem)) {
                return true;
            }
        }
        return false;
    });

    RubyNice.definePatchMethod(Set.prototype, 'addOrNull', 'add?', function addOrNull(obj) {
        assertSetReceiver(this);
        if (this.has(obj)) {
            return null;
        }
        native_add.call(this, obj);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'deleteOrNull', 'delete?', function deleteOrNull(obj) {
        assertSetReceiver(this);
        if (!this.has(obj)) {
            return null;
        }
        native_delete.call(this, obj);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'mapSet', 'map', function mapSet(map_function) {
        assertSetReceiver(this);
        assertFunction(map_function);
        const result = [];
        for (const elem of this) {
            result.push(map_function(elem));
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, 'mapBang', ['map!', 'collect!'], function mapBang(map_function) {
        assertSetReceiver(this);
        assertFunction(map_function);
        const mapped = [];
        for (const elem of this) {
            mapped.push(map_function(elem));
        }
        native_clear.call(this);
        for (let i = 0; i < mapped.length; ++i) {
            native_add.call(this, mapped[i]);
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'rejectSet', 'reject', function rejectSet(predicate_function) {
        assertSetReceiver(this);
        assertFunction(predicate_function);
        const result = new Set();
        for (const elem of this) {
            if (!predicate_function(elem)) {
                native_add.call(result, elem);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, 'reset', 'reset', function reset() {
        assertSetReceiver(this);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'compareByIdentity', 'compare_by_identity', function compareByIdentity() {
        assertSetReceiver(this);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, 'isCompareByIdentity', 'compare_by_identity?', function isCompareByIdentity() {
        assertSetReceiver(this);
        return true;
    });

    // Native-colliding rb_* mirrors only (js_name = null)

    RubyNice.definePatchMethod(Set.prototype, null, 'union', function rb_union(enum_obj) {
        assertSetReceiver(this);
        assertIterable(enum_obj);
        const result = new Set(this);
        for (const elem of enum_obj) {
            native_add.call(result, elem);
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, null, 'intersection', function rb_intersection(enum_obj) {
        assertSetReceiver(this);
        assertIterable(enum_obj);
        const other_set = enum_obj instanceof Set ? enum_obj : new Set(enum_obj);
        const result = new Set();
        for (const elem of this) {
            if (other_set.has(elem)) {
                native_add.call(result, elem);
            }
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, null, 'difference', function rb_difference(enum_obj) {
        assertSetReceiver(this);
        assertIterable(enum_obj);
        const other_set = enum_obj instanceof Set ? enum_obj : new Set(enum_obj);
        const result = new Set(this);
        for (const elem of other_set) {
            native_delete.call(result, elem);
        }
        return result;
    });

    RubyNice.definePatchMethod(Set.prototype, null, ['include?', 'member?'], function rb_include(obj) {
        assertSetReceiver(this);
        return this.has(obj);
    });

    RubyNice.definePatchMethod(Set.prototype, null, 'each', function rb_each(loop_function) {
        assertSetReceiver(this);
        assertFunction(loop_function);
        for (const elem of this) {
            if (loop_function(elem) === false) {
                break;
            }
        }
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, null, ['add', 'append'], function rb_add(obj) {
        assertSetReceiver(this);
        native_add.call(this, obj);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, null, 'delete', function rb_delete(obj) {
        assertSetReceiver(this);
        native_delete.call(this, obj);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, null, 'clear', function rb_clear() {
        assertSetReceiver(this);
        native_clear.call(this);
        return this;
    });

    RubyNice.definePatchMethod(Set.prototype, null, ['size', 'length'], function rb_size() {
        assertSetReceiver(this);
        return this.size;
    });
}());

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = 'Set';
}
//<!-- /MODULE -->//
