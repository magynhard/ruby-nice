export declare class Env {
    static get(name: string): string | undefined;
    static set(name: string, value: string): void;

    static fetch(name: string): string;
    static fetch<D>(name: string, default_value: D): string | D;
    static fetch<D>(name: string, fallback_fn: (name: string) => D): string | D;
    static fetch<D>(
        name: string,
        default_value: any,
        fallback_fn: (name: string) => D
    ): string | D;

    static hasKey(name: string): boolean;
    static hasValue(value: any): boolean;

    static delete(name: string): string | null;
    static delete<D>(name: string, fallback_fn: (name: string) => D): string | D;

    static getKeys(): string[];
    static getValues(): string[];
    static isEmpty(): boolean;
    static getSize(): number;

    static toH(): Record<string, string>;
    static toH<V = any>(
        transform_fn: (key: string, value: string) => [string | symbol, V]
    ): Record<string, V>;

    static toA(): [string, string][];
    static toS(): string;

    static slice(...names: string[]): Record<string, string>;
    static except(...names: string[]): Record<string, string>;

    static select(predicate_fn: (key: string, value: string) => any): Record<string, string>;
    static filter(predicate_fn: (key: string, value: string) => any): Record<string, string>;
    static reject(predicate_fn: (key: string, value: string) => any): Record<string, string>;

    static each(loop_function: (key: string, value: string) => any): typeof Env;
    static eachKey(loop_function: (key: string) => any): typeof Env;
    static eachValue(loop_function: (value: string) => any): typeof Env;

    static store(name: string, value: any): string | null;

    static selectBang(predicate_fn: (key: string, value: string) => any): typeof Env | null;
    static filterBang(predicate_fn: (key: string, value: string) => any): typeof Env | null;
    static rejectBang(predicate_fn: (key: string, value: string) => any): typeof Env | null;
    static deleteIf(predicate_fn: (key: string, value: string) => any): typeof Env;
    static keepIf(predicate_fn: (key: string, value: string) => any): typeof Env;
    static clear(): typeof Env;
    static replace(obj: Record<string, any>): typeof Env;
    static update(
        ...args: (
            | Record<string, any>
            | ((key: string, old_val: string, new_val: string | null) => any)
        )[]
    ): typeof Env;
    static mergeBang(
        ...args: (
            | Record<string, any>
            | ((key: string, old_val: string, new_val: string | null) => any)
        )[]
    ): typeof Env;

    static shift(): [string, string] | null;
    static invert(): Record<string, string>;
    static key(value: any): string | null;
    static assoc(name: string): [string, string] | null;
    static rassoc(value: any): [string, string] | null;
    static valuesAt(...names: string[]): (string | null)[];
}

export default Env;
