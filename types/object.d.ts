type RubyNiceObjectValue<T> = keyof T extends never ? any : T[Extract<keyof T, string>];

declare global {
    interface Object {
        eachWithIndex<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T;
        rb_each_with_index<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T;

        mapObject<T extends object, R = any>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => R
        ): R[];
        rb_map<T extends object, R = any>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => R
        ): R[];

        filterObject<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): Partial<T>;
        rb_filter<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): Partial<T>;
        rb_select<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): Partial<T>;

        getFirst(): Record<string, any>;
        rb_first(): Record<string, any>;
        getLast(): Record<string, any>;
        getSample(): Record<string, any>;

        rejectObject<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): Partial<T>;
        rb_reject<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): Partial<T>;

        compactObject<T extends object>(
            this: T
        ): { [K in keyof T]?: Exclude<T[K], null | undefined> };
        rb_compact<T extends object>(
            this: T
        ): { [K in keyof T]?: Exclude<T[K], null | undefined> };

        isEmptyObject(): boolean;
        rb_empty__q(): boolean;

        sliceObject(...keys: (string | number | symbol)[]): Record<string, any>;
        rb_slice(...keys: (string | number | symbol)[]): Record<string, any>;

        exceptObject<T extends object>(
            this: T,
            ...keys: (string | number | symbol)[]
        ): Partial<T>;
        rb_except<T extends object>(
            this: T,
            ...keys: (string | number | symbol)[]
        ): Partial<T>;

        invertObject(): Record<string, string>;
        rb_invert(): Record<string, string>;

        digObject(...keys: (string | number | symbol)[]): any;
        rb_dig(...keys: (string | number | symbol)[]): any;

        transformKeysObject<T extends object>(
            this: T,
            map_or_fn:
                | Record<string | symbol, string | symbol>
                | ((key: string, value: RubyNiceObjectValue<T>) => string | symbol),
            fallback_fn?: (key: string, value: RubyNiceObjectValue<T>) => string | symbol
        ): Record<string, RubyNiceObjectValue<T>>;
        rb_transform_keys<T extends object>(
            this: T,
            map_or_fn:
                | Record<string | symbol, string | symbol>
                | ((key: string, value: RubyNiceObjectValue<T>) => string | symbol),
            fallback_fn?: (key: string, value: RubyNiceObjectValue<T>) => string | symbol
        ): Record<string, RubyNiceObjectValue<T>>;

        transformValuesObject<T extends object, R = any>(
            this: T,
            loop_function: (value: RubyNiceObjectValue<T>, key: string, index: number) => R
        ): { [K in keyof T]: R };
        rb_transform_values<T extends object, R = any>(
            this: T,
            loop_function: (value: RubyNiceObjectValue<T>, key: string, index: number) => R
        ): { [K in keyof T]: R };

        fetchObject<T extends object, K extends keyof T>(this: T, key: K): T[K];
        fetchObject(key: string | symbol): any;
        fetchObject<D>(key: string | symbol, default_value: D): any;
        fetchObject<D>(key: string | symbol, fallback_fn: (key: string | symbol) => D): any;
        fetchObject<D>(
            key: string | symbol,
            default_value: any,
            fallback_fn: (key: string | symbol) => D
        ): any;

        rb_fetch<T extends object, K extends keyof T>(this: T, key: K): T[K];
        rb_fetch(key: string | symbol): any;
        rb_fetch<D>(key: string | symbol, default_value: D): any;
        rb_fetch<D>(key: string | symbol, fallback_fn: (key: string | symbol) => D): any;
        rb_fetch<D>(
            key: string | symbol,
            default_value: any,
            fallback_fn: (key: string | symbol) => D
        ): any;

        hasAnyObject<T extends object>(this: T): boolean;
        hasAnyObject<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): boolean;
        hasAnyObject<T extends object>(this: T, pattern: Array<any> | ArrayConstructor): boolean;
        rb_any__q<T extends object>(this: T): boolean;
        rb_any__q<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): boolean;
        rb_any__q<T extends object>(this: T, pattern: Array<any> | ArrayConstructor): boolean;

        assocObject(key: string | number | symbol): [string | symbol, any] | null;
        rb_assoc(key: string | number | symbol): [string | symbol, any] | null;

        rassocObject(value: any): [string, any] | null;
        rb_rassoc(value: any): [string, any] | null;

        clearObject<T extends object>(this: T): T;
        rb_clear<T extends object>(this: T): T;

        compactBangObject<T extends object>(this: T): T | null;
        rb_compact__b<T extends object>(this: T): T | null;

        deleteIfObject<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T;
        rb_delete_if<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T;

        keepIfObject<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T;
        rb_keep_if<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T;

        filterBangObject<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T | null;
        rb_filter__b<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T | null;
        rb_select__b<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T | null;

        rejectBangObject<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T | null;
        rb_reject__b<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T | null;

        eachObject<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T;
        rb_each<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T;

        eachPairObject<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T;
        rb_each_pair<T extends object>(
            this: T,
            loop_function: (key: string, value: RubyNiceObjectValue<T>, index: number) => any
        ): T;

        eachKeyObject<T extends object>(
            this: T,
            loop_function: (key: string, index: number) => any
        ): T;
        rb_each_key<T extends object>(
            this: T,
            loop_function: (key: string, index: number) => any
        ): T;

        eachValueObject<T extends object>(
            this: T,
            loop_function: (value: RubyNiceObjectValue<T>, index: number) => any
        ): T;
        rb_each_value<T extends object>(
            this: T,
            loop_function: (value: RubyNiceObjectValue<T>, index: number) => any
        ): T;

        fetchValuesObject(...keys_and_optional_fn: any[]): any[];
        rb_fetch_values(...keys_and_optional_fn: any[]): any[];

        flattenObject(level?: number): any[];
        rb_flatten(level?: number): any[];

        hasValueObject(value: any): boolean;
        rb_has_value__q(value: any): boolean;
        rb_value__q(value: any): boolean;

        keyObject(value: any): string | null;
        rb_key(value: any): string | null;

        sizeObject(): number;
        rb_size(): number;
        rb_length(): number;

        replaceObject<T extends object>(this: T, other: Record<string, any>): T;
        rb_replace<T extends object>(this: T, other: Record<string, any>): T;

        shiftObject(): [string, any] | null;
        rb_shift(): [string, any] | null;

        storeObject<V>(key: string | number | symbol, value: V): V;
        rb_store<V>(key: string | number | symbol, value: V): V;

        toHObject<T extends object>(
            this: T,
            loop_function?: (key: string, value: RubyNiceObjectValue<T>, index: number) => [string | number | symbol, any]
        ): Record<string, any>;
        rb_to_h<T extends object>(
            this: T,
            loop_function?: (key: string, value: RubyNiceObjectValue<T>, index: number) => [string | number | symbol, any]
        ): Record<string, any>;

        toSObject(): string;
        rb_to_s(): string;

        transformKeysBangObject<T extends object>(
            this: T,
            map_or_fn:
                | Record<string | symbol, string | symbol>
                | ((key: string, value: RubyNiceObjectValue<T>) => string | symbol),
            fallback_fn?: (key: string, value: RubyNiceObjectValue<T>) => string | symbol
        ): T;
        rb_transform_keys__b<T extends object>(
            this: T,
            map_or_fn:
                | Record<string | symbol, string | symbol>
                | ((key: string, value: RubyNiceObjectValue<T>) => string | symbol),
            fallback_fn?: (key: string, value: RubyNiceObjectValue<T>) => string | symbol
        ): T;

        transformValuesBangObject<T extends object>(
            this: T,
            loop_function: (value: RubyNiceObjectValue<T>, key: string, index: number) => any
        ): T;
        rb_transform_values__b<T extends object>(
            this: T,
            loop_function: (value: RubyNiceObjectValue<T>, key: string, index: number) => any
        ): T;

        valuesAtObject(...keys: (string | number | symbol)[]): any[];
        rb_values_at(...keys: (string | number | symbol)[]): any[];
    }
}

declare const ObjectPatchName: 'Object';
export default ObjectPatchName;
