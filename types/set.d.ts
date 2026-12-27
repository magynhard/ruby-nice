declare global {
    interface Set<T> {
        isEmpty(): boolean;
        rb_empty__q(): boolean;

        toA(): T[];
        rb_to_a(): T[];

        toS(): string;
        rb_to_s(): string;

        toSet(): this;
        rb_to_set(): this;

        join(separator?: string | null): string;
        rb_join(separator?: string | null): string;

        classify(key_function: (elem: T) => any): Record<string, Set<T>>;
        rb_classify(key_function: (elem: T) => any): Record<string, Set<T>>;

        divide(divide_function: ((elem: T) => any) | ((a: T, b: T) => any)): Set<Set<T>>;
        rb_divide(divide_function: ((elem: T) => any) | ((a: T, b: T) => any)): Set<Set<T>>;

        flatten(): Set<any>;
        rb_flatten(): Set<any>;

        flattenBang(): this | null;
        rb_flatten__b(): this | null;

        merge(...enum_objects: Iterable<T>[]): this;
        rb_merge(...enum_objects: Iterable<T>[]): this;

        subtract(enum_obj: Iterable<T>): this;
        rb_subtract(enum_obj: Iterable<T>): this;

        replace(enum_obj: Iterable<T>): this;
        rb_replace(enum_obj: Iterable<T>): this;

        deleteIf(predicate_function: (elem: T) => any): this;
        rb_delete_if(predicate_function: (elem: T) => any): this;

        keepIf(predicate_function: (elem: T) => any): this;
        rb_keep_if(predicate_function: (elem: T) => any): this;

        filterBang(predicate_function: (elem: T) => any): this | null;
        rb_filter__b(predicate_function: (elem: T) => any): this | null;
        rb_select__b(predicate_function: (elem: T) => any): this | null;

        rejectBang(predicate_function: (elem: T) => any): this | null;
        rb_reject__b(predicate_function: (elem: T) => any): this | null;

        isSubset(other: Set<any>): boolean;
        rb_subset__q(other: Set<any>): boolean;

        isProperSubset(other: Set<any>): boolean;
        rb_proper_subset__q(other: Set<any>): boolean;

        isSuperset(other: Set<any>): boolean;
        rb_superset__q(other: Set<any>): boolean;

        isProperSuperset(other: Set<any>): boolean;
        rb_proper_superset__q(other: Set<any>): boolean;

        isDisjoint(other: Set<any>): boolean;
        rb_disjoint__q(other: Set<any>): boolean;

        isIntersect(other: Set<any>): boolean;
        rb_intersect__q(other: Set<any>): boolean;

        addOrNull(obj: T): this | null;
        rb_add__q(obj: T): this | null;

        deleteOrNull(obj: T): this | null;
        rb_delete__q(obj: T): this | null;

        mapSet<U>(map_function: (elem: T) => U): U[];
        rb_map<U>(map_function: (elem: T) => U): U[];

        mapBang<U>(map_function: (elem: T) => U): Set<U>;
        rb_map__b<U>(map_function: (elem: T) => U): Set<U>;
        rb_collect__b<U>(map_function: (elem: T) => U): Set<U>;

        rejectSet(predicate_function: (elem: T) => any): Set<T>;
        rb_reject(predicate_function: (elem: T) => any): Set<T>;

        reset(): this;
        rb_reset(): this;

        compareByIdentity(): this;
        rb_compare_by_identity(): this;

        isCompareByIdentity(): boolean;
        rb_compare_by_identity__q(): boolean;

        rb_union<U = T>(enum_obj: Iterable<U>): Set<T | U>;
        rb_intersection<U = T>(enum_obj: Iterable<U>): Set<T>;
        rb_difference<U = T>(enum_obj: Iterable<U>): Set<T>;
        rb_include__q(obj: T): boolean;
        rb_member__q(obj: T): boolean;
        rb_each(loop_function: (elem: T) => any): this;
        rb_add(obj: T): this;
        rb_append(obj: T): this;
        rb_delete(obj: T): this;
        rb_clear(): this;
        rb_size(): number;
        rb_length(): number;
    }
}

declare const SetPatchName: 'Set';
export default SetPatchName;
