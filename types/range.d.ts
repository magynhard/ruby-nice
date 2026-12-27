export interface RangeComparable {
    _compareTo(other: any): number;
    succ(): any;
}

export type RangeBound = number | string | Date | RangeComparable;

export declare class RubyNiceRange<T extends RangeBound = RangeBound> {
    constructor(begin: T | null, end: T | null, exclude_end?: boolean);

    static new<U extends RangeBound = RangeBound>(
        begin: U | null,
        end: U | null,
        exclude_end?: boolean
    ): RubyNiceRange<U>;

    getBegin(): T | null;
    getEnd(): T | null;
    isExcludeEnd(): boolean;

    toA(): T[];
    getEntries(): T[];
    getFirst(): T;
    getFirst(n: number): T[];
    getLast(): T;
    getLast(n: number): T[];

    each(): T[];
    each(fn: (value: T) => any): this;

    step(n?: number): T[];
    step(fn: (value: T) => any): this;
    step(n: number, fn: (value: T) => any): this;

    reverseEach(): T[];
    reverseEach(fn: (value: T) => any): this;

    isInclude(val: unknown): boolean;
    isMember(val: unknown): boolean;
    isCover(val: unknown): boolean;
    isOverlap(other: RubyNiceRange<any>): boolean;

    getMin(): T | null;
    getMin(n: number): T[];
    getMin(fn: (a: T, b: T) => number): T | null;
    getMin(n: number, fn: (a: T, b: T) => number): T[];

    getMax(): T | null;
    getMax(n: number): T[];
    getMax(fn: (a: T, b: T) => number): T | null;
    getMax(n: number, fn: (a: T, b: T) => number): T[];

    minmax(fn?: (a: T, b: T) => number): [T | null, T | null];

    getSize(): number | null;
    count(): number;
    count(item_or_fn: unknown | ((value: T) => any)): number;
    bsearch(fn: (value: T) => boolean | number | null | undefined): number | null;

    map<R>(fn: (value: T) => R): R[];
    select(fn: (value: T) => any): T[];
    filter(fn: (value: T) => any): T[];
    reject(fn: (value: T) => any): T[];

    toS(): string;
    toSet(): Set<T>;
    isEqual(other: unknown): boolean;
}

export default RubyNiceRange;
