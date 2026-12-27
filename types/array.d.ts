import './object.js';

declare global {
    interface Array<T> {
        eachWithIndex(
            loop_function: (elem: T, index: number, state: { state: boolean }) => any
        ): this;
        rb_each_with_index(
            loop_function: (elem: T, index: number, state: { state: boolean }) => any
        ): this;

        getFirst(): T | undefined;
        rb_first(): T | undefined;

        getLast(): T | undefined;
        rb_last(): T | undefined;

        getSample(): T | undefined;
        rb_sample(): T | undefined;

        flatten(level?: number): any[];
        rb_flatten(level?: number): any[];

        flattenBang(level?: number): this | null;
        rb_flatten__b(level?: number): this | null;

        getMax(): T | null;
        getMax(n: null): T | null;
        getMax(comparator: (a: T, b: T) => number): T | null;
        getMax(n: null, comparator: (a: T, b: T) => number): T | null;
        getMax(n: number, comparator?: (a: T, b: T) => number): T[];
        rb_max(): T | null;
        rb_max(n: null): T | null;
        rb_max(comparator: (a: T, b: T) => number): T | null;
        rb_max(n: null, comparator: (a: T, b: T) => number): T | null;
        rb_max(n: number, comparator?: (a: T, b: T) => number): T[];

        getMin(): T | null;
        getMin(n: null): T | null;
        getMin(comparator: (a: T, b: T) => number): T | null;
        getMin(n: null, comparator: (a: T, b: T) => number): T | null;
        getMin(n: number, comparator?: (a: T, b: T) => number): T[];
        rb_min(): T | null;
        rb_min(n: null): T | null;
        rb_min(comparator: (a: T, b: T) => number): T | null;
        rb_min(n: null, comparator: (a: T, b: T) => number): T | null;
        rb_min(n: number, comparator?: (a: T, b: T) => number): T[];

        maxBy(key_function: (elem: T) => any): T | null;
        maxBy(n: number, key_function: (elem: T) => any): T[];
        rb_max_by(key_function: (elem: T) => any): T | null;
        rb_max_by(n: number, key_function: (elem: T) => any): T[];

        minBy(key_function: (elem: T) => any): T | null;
        minBy(n: number, key_function: (elem: T) => any): T[];
        rb_min_by(key_function: (elem: T) => any): T | null;
        rb_min_by(n: number, key_function: (elem: T) => any): T[];

        minmax(comparator?: (a: T, b: T) => number): [T | null, T | null];
        rb_minmax(comparator?: (a: T, b: T) => number): [T | null, T | null];

        minmaxBy(key_function: (elem: T) => any): [T | null, T | null];
        rb_minmax_by(key_function: (elem: T) => any): [T | null, T | null];

        sortBy(key_function: (elem: T) => any): T[];
        rb_sort_by(key_function: (elem: T) => any): T[];

        sortByBang(key_function: (elem: T) => any): this;
        rb_sort_by__b(key_function: (elem: T) => any): this;

        compact(): NonNullable<T>[];
        rb_compact(): NonNullable<T>[];

        compactBang(): this | null;
        rb_compact__b(): this | null;

        uniq(key_function?: (elem: T) => any): T[];
        rb_uniq(key_function?: (elem: T) => any): T[];

        uniqBang(key_function?: (elem: T) => any): this | null;
        rb_uniq__b(key_function?: (elem: T) => any): this | null;

        sum(init?: number): number;
        sum(init_fn: (elem: T) => any): any;
        sum<A>(init: A, map_function?: (elem: T) => any): any;
        rb_sum(init?: number): number;
        rb_sum(init_fn: (elem: T) => any): any;
        rb_sum<A>(init: A, map_function?: (elem: T) => any): any;

        isEmpty(): boolean;
        rb_empty__q(): boolean;

        eachSlice(n: number): T[][];
        eachSlice(n: number, loop_function: (slice: T[]) => any): this;
        rb_each_slice(n: number): T[][];
        rb_each_slice(n: number, loop_function: (slice: T[]) => any): this;

        eachCons(n: number): T[][];
        eachCons(n: number, loop_function: (window: T[]) => any): this;
        rb_each_cons(n: number): T[][];
        rb_each_cons(n: number, loop_function: (window: T[]) => any): this;

        groupBy(key_function: (elem: T) => any): Record<string, T[]>;
        rb_group_by(key_function: (elem: T) => any): Record<string, T[]>;

        partition(predicate_function: (elem: T) => any): [T[], T[]];
        rb_partition(predicate_function: (elem: T) => any): [T[], T[]];

        tally(counts_hash?: Record<string, number>): Record<string, number>;
        rb_tally(counts_hash?: Record<string, number>): Record<string, number>;

        zip(...others: any[][]): any[][];
        zip(...others_and_cb: [...any[][], (row: any[]) => any]): null;
        rb_zip(...others: any[][]): any[][];
        rb_zip(...others_and_cb: [...any[][], (row: any[]) => any]): null;

        take(n: number): T[];
        rb_take(n: number): T[];

        drop(n: number): T[];
        rb_drop(n: number): T[];

        chunk(key_function: (elem: T) => any): [any, T[]][];
        rb_chunk(key_function: (elem: T) => any): [any, T[]][];

        reject(predicate_function: (elem: T) => any): T[];
        rb_reject(predicate_function: (elem: T) => any): T[];

        shuffle(): T[];
        rb_shuffle(): T[];

        shuffleBang(): this;
        rb_shuffle__b(): this;

        rotate(count?: number): T[];
        rb_rotate(count?: number): T[];

        rotateBang(count?: number): this;
        rb_rotate__b(count?: number): this;

        filterMap<R = any>(
            map_function: (elem: T) => R | false | null | undefined
        ): Exclude<R, false | null | undefined>[];
        rb_filter_map<R = any>(
            map_function: (elem: T) => R | false | null | undefined
        ): Exclude<R, false | null | undefined>[];

        count(): number;
        count(item_or_fn: T | ((elem: T) => any)): number;
        rb_count(): number;
        rb_count(item_or_fn: T | ((elem: T) => any)): number;

        hasNone(arg_or_fn?: any): boolean;
        rb_none__q(arg_or_fn?: any): boolean;

        hasOne(arg_or_fn?: any): boolean;
        rb_one__q(arg_or_fn?: any): boolean;

        eachWithObject<O>(obj: O, loop_function: (elem: T, acc: O) => any): O;
        rb_each_with_object<O>(obj: O, loop_function: (elem: T, acc: O) => any): O;

        takeWhile(predicate_function: (elem: T) => any): T[];
        rb_take_while(predicate_function: (elem: T) => any): T[];

        dropWhile(predicate_function: (elem: T) => any): T[];
        rb_drop_while(predicate_function: (elem: T) => any): T[];

        reverseEach(loop_function: (elem: T) => any): this;
        rb_reverse_each(loop_function: (elem: T) => any): this;

        dig(...keys: (number | string | symbol)[]): any;
        rb_dig(...keys: (number | string | symbol)[]): any;

        fetch(index: number): T;
        fetch<D>(index: number, default_value: D): T | D;
        fetch<D>(index: number, fallback_fn: (index: number) => D): T | D;
        fetch<D>(index: number, default_value: any, fallback_fn: (index: number) => D): T | D;

        rb_fetch(index: number): T;
        rb_fetch<D>(index: number, default_value: D): T | D;
        rb_fetch<D>(index: number, fallback_fn: (index: number) => D): T | D;
        rb_fetch<D>(index: number, default_value: any, fallback_fn: (index: number) => D): T | D;

        valuesAt(...indices: number[]): (T | null)[];
        rb_values_at(...indices: number[]): (T | null)[];

        fetchValues(...indices: number[]): T[];
        fetchValues<D>(...indices_and_fn: [...number[], (index: number) => D]): (T | D)[];
        rb_fetch_values(...indices: number[]): T[];
        rb_fetch_values<D>(...indices_and_fn: [...number[], (index: number) => D]): (T | D)[];

        deleteAt(index: number): T | null;
        rb_delete_at(index: number): T | null;

        delete(obj: T): T | null;
        delete<D>(obj: T, fallback_fn: () => D): T | D;
        rb_delete(obj: T): T | null;
        rb_delete<D>(obj: T, fallback_fn: () => D): T | D;

        deleteIf(predicate_function: (elem: T) => any): this;
        rb_delete_if(predicate_function: (elem: T) => any): this;

        keepIf(predicate_function: (elem: T) => any): this;
        rb_keep_if(predicate_function: (elem: T) => any): this;

        transpose(): any[][];
        rb_transpose(): any[][];

        union(...other_arrays: T[][]): T[];
        rb_union(...other_arrays: T[][]): T[];

        intersection(...other_arrays: any[][]): T[];
        rb_intersection(...other_arrays: any[][]): T[];

        difference(...other_arrays: any[][]): T[];
        rb_difference(...other_arrays: any[][]): T[];

        isIntersecting(other_array: any[]): boolean;
        rb_intersect__q(other_array: any[]): boolean;

        combination(n: number): T[][];
        combination(n: number, loop_function: (combo: T[]) => any): this;
        rb_combination(n: number): T[][];
        rb_combination(n: number, loop_function: (combo: T[]) => any): this;

        repeatedCombination(n: number): T[][];
        repeatedCombination(n: number, loop_function: (combo: T[]) => any): this;
        rb_repeated_combination(n: number): T[][];
        rb_repeated_combination(n: number, loop_function: (combo: T[]) => any): this;

        permutation(n?: number): T[][];
        permutation(loop_function: (perm: T[]) => any): this;
        permutation(n: number, loop_function: (perm: T[]) => any): this;
        rb_permutation(n?: number): T[][];
        rb_permutation(loop_function: (perm: T[]) => any): this;
        rb_permutation(n: number, loop_function: (perm: T[]) => any): this;

        repeatedPermutation(n: number): T[][];
        repeatedPermutation(n: number, loop_function: (perm: T[]) => any): this;
        rb_repeated_permutation(n: number): T[][];
        rb_repeated_permutation(n: number, loop_function: (perm: T[]) => any): this;

        product(...others: any[][]): any[][];
        product(...others_and_cb: [...any[][], (tuple: any[]) => any]): this;
        rb_product(...others: any[][]): any[][];
        rb_product(...others_and_cb: [...any[][], (tuple: any[]) => any]): this;

        bsearch(predicate_function: (elem: T) => boolean | number | null | undefined): T | null;
        rb_bsearch(predicate_function: (elem: T) => boolean | number | null | undefined): T | null;

        bsearchIndex(predicate_function: (elem: T) => boolean | number | null | undefined): number | null;
        rb_bsearch_index(
            predicate_function: (elem: T) => boolean | number | null | undefined
        ): number | null;

        mapBang<R = any>(map_function: (elem: T) => R): R[];
        rb_map__b<R = any>(map_function: (elem: T) => R): R[];

        collectBang<R = any>(map_function: (elem: T) => R): R[];
        rb_collect__b<R = any>(map_function: (elem: T) => R): R[];

        filterBang(predicate_function: (elem: T) => any): this | null;
        rb_filter__b(predicate_function: (elem: T) => any): this | null;

        selectBang(predicate_function: (elem: T) => any): this | null;
        rb_select__b(predicate_function: (elem: T) => any): this | null;

        rejectBang(predicate_function: (elem: T) => any): this | null;
        rb_reject__b(predicate_function: (elem: T) => any): this | null;

        sliceBang(start: number): T | null;
        sliceBang(start: number, length: number): T[] | null;
        rb_slice__b(start: number): T | null;
        rb_slice__b(start: number, length: number): T[] | null;

        assoc(obj: any): any[] | null;
        rb_assoc(obj: any): any[] | null;

        rassoc(obj: any): any[] | null;
        rb_rassoc(obj: any): any[] | null;

        clear(): this;
        rb_clear(): this;

        insert(index: number, ...objs: T[]): this;
        rb_insert(index: number, ...objs: T[]): this;

        replace(other_array: T[]): this;
        rb_replace(other_array: T[]): this;

        cycle(loop_function: (elem: T) => any): null;
        cycle(n: number | null, loop_function: (elem: T) => any): null;
        rb_cycle(loop_function: (elem: T) => any): null;
        rb_cycle(n: number | null, loop_function: (elem: T) => any): null;

        eachIndex(loop_function: (index: number) => any): this;
        rb_each_index(loop_function: (index: number) => any): this;

        grep(pattern: RegExp | any): T[];
        grep<R = any>(pattern: RegExp | any, map_function: (elem: T) => R): R[];
        rb_grep(pattern: RegExp | any): T[];
        rb_grep<R = any>(pattern: RegExp | any, map_function: (elem: T) => R): R[];

        grepV(pattern: RegExp | any): T[];
        grepV<R = any>(pattern: RegExp | any, map_function: (elem: T) => R): R[];
        rb_grep_v(pattern: RegExp | any): T[];
        rb_grep_v<R = any>(pattern: RegExp | any, map_function: (elem: T) => R): R[];

        chunkWhile(predicate_function: (prev: T, curr: T) => any): T[][];
        rb_chunk_while(predicate_function: (prev: T, curr: T) => any): T[][];

        sliceBefore(pattern_or_fn: RegExp | any | ((elem: T) => any)): T[][];
        rb_slice_before(pattern_or_fn: RegExp | any | ((elem: T) => any)): T[][];

        sliceAfter(pattern_or_fn: RegExp | any | ((elem: T) => any)): T[][];
        rb_slice_after(pattern_or_fn: RegExp | any | ((elem: T) => any)): T[][];

        sliceWhen(predicate_function: (prev: T, curr: T) => any): T[][];
        rb_slice_when(predicate_function: (prev: T, curr: T) => any): T[][];

        chain(...other_arrays: any[][]): any[];
        rb_chain(...other_arrays: any[][]): any[];

        eachEntry(loop_function: (elem: T) => any): this;
        rb_each_entry(loop_function: (elem: T) => any): this;

        toA(): T[];
        rb_to_a(): T[];

        toH(): Record<string, any>;
        toH(map_function: (elem: T) => [any, any]): Record<string, any>;
        rb_to_h(): Record<string, any>;
        rb_to_h(map_function: (elem: T) => [any, any]): Record<string, any>;

        toS(): string;
        rb_to_s(): string;

        rb_reverse(): T[];
        rb_reverse__b(): this;

        rb_sort(comparator?: (a: T, b: T) => number): T[];
        rb_sort__b(comparator?: (a: T, b: T) => number): this;

        rb_each(loop_function: (elem: T) => any): this;

        rb_map<R = any>(map_function: (elem: T) => R): R[];
        rb_collect<R = any>(map_function: (elem: T) => R): R[];

        rb_filter(predicate_function: (elem: T) => any): T[];
        rb_select(predicate_function: (elem: T) => any): T[];
        rb_find_all(predicate_function: (elem: T) => any): T[];

        rb_find(predicate_function: (elem: T) => any): T | null;
        rb_find<D>(ifnone_fn: () => D, predicate_function: (elem: T) => any): T | D;
        rb_detect(predicate_function: (elem: T) => any): T | null;
        rb_detect<D>(ifnone_fn: () => D, predicate_function: (elem: T) => any): T | D;

        rb_find_index(val_or_fn: T | ((elem: T) => any)): number | null;
        rb_index(val_or_fn: T | ((elem: T) => any)): number | null;
        rb_rindex(val_or_fn: T | ((elem: T) => any)): number | null;

        rb_rfind(predicate_function: (elem: T) => any): T | null;
        rb_rfind<D>(ifnone_fn: () => D, predicate_function: (elem: T) => any): T | D;

        rb_include__q(obj: any): boolean;
        rb_member__q(obj: any): boolean;

        rb_all__q(arg_or_fn?: any): boolean;
        rb_any__q(arg_or_fn?: any): boolean;

        rb_slice(start: number): T | null;
        rb_slice(start: number, length: number): T[] | null;

        rb_flat_map<R = any>(map_function: (elem: T) => R | R[]): R[];
        rb_collect_concat<R = any>(map_function: (elem: T) => R | R[]): R[];

        rb_reduce(fn_or_op: ((acc: T, elem: T) => T) | string): T;
        rb_reduce<A>(initial: A, fn_or_op: ((acc: A, elem: T) => A) | string): A;
        rb_inject(fn_or_op: ((acc: T, elem: T) => T) | string): T;
        rb_inject<A>(initial: A, fn_or_op: ((acc: A, elem: T) => A) | string): A;

        rb_entries(): T[];

        rb_length(): number;
        rb_size(): number;

        rb_join(separator?: string): string;

        rb_concat(...other_arrays: T[][]): this;

        rb_push(...objs: T[]): this;
        rb_append(...objs: T[]): this;

        rb_pop(): T | null;
        rb_pop(n: number): T[];

        rb_shift(): T | null;
        rb_shift(n: number): T[];

        rb_unshift(...objs: T[]): this;
        rb_prepend(...objs: T[]): this;

        rb_fill(obj: T, start?: number, length?: number): this;
        rb_fill(fn: (index: number) => T): this;
        rb_fill(start: number, fn: (index: number) => T): this;
        rb_fill(start: number, length: number, fn: (index: number) => T): this;

        rb_at(index: number): T | null;
    }
}

declare const ArrayPatchName: 'Array';
export default ArrayPatchName;
