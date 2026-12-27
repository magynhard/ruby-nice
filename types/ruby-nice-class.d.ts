export declare class RubyNiceClass {
    static ensureRunningInNodeJs(): void;
    static getVersion(): string;
    static isRunningInNodeJs(): boolean;
    static isRunningInBrowser(): boolean;
    static toRubyMethodName(ruby_name: string): string;
    static definePatchMethod<T extends object, F extends (...args: any[]) => any>(
        target: T,
        js_name: string | null | undefined,
        ruby_names: string | string[] | null | undefined,
        fn: F
    ): F;
}

export default RubyNiceClass;
