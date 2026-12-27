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
    }
}

declare const ObjectPatchName: 'Object';
export default ObjectPatchName;
