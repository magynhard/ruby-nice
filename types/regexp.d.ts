export declare class RubyNiceRegexp {
    static readonly IGNORECASE: number;
    static readonly EXTENDED: number;
    static readonly MULTILINE: number;
    static readonly FIXEDENCODING: number;
    static readonly NOENCODING: number;

    static escape(str: string): string;
    static quote(str: string): string;
    static union(...patterns: Array<string | RegExp | Array<string | RegExp>>): RegExp;
    static compile(pattern: string | RegExp, options?: number | string | boolean | null): RegExp;
    static tryConvert(obj: any): RegExp | null;
    static isLinearTime(re: RegExp | string, options?: number | string | boolean): boolean;
    static lastMatch(): RegExpExecArray | string[] | null;
    static lastMatch(n: number | string): string | null;
}

declare global {
    interface RegExpConstructor {
        escape(str: string): string;
        rb_escape(str: string): string;

        quote(str: string): string;
        rb_quote(str: string): string;

        union(...patterns: Array<string | RegExp | Array<string | RegExp>>): RegExp;
        rb_union(...patterns: Array<string | RegExp | Array<string | RegExp>>): RegExp;

        compile(pattern: string | RegExp, options?: number | string | boolean | null): RegExp;
        rb_compile(pattern: string | RegExp, options?: number | string | boolean | null): RegExp;

        tryConvert(obj: any): RegExp | null;
        rb_try_convert(obj: any): RegExp | null;

        isLinearTime(re: RegExp | string, options?: number | string | boolean): boolean;
        rb_linear_time__q(re: RegExp | string, options?: number | string | boolean): boolean;

        rb_last_match(): RegExpExecArray | string[] | null;
        rb_last_match(n: number | string): string | null;
    }

    interface RegExp {
        matches(str: string | null, pos?: number): boolean;
        rb_match__q(str: string | null, pos?: number): boolean;

        match(str: string | null, pos?: number): RegExpExecArray | null;
        match<R>(str: string | null, fn: (match: RegExpExecArray) => R): R | null;
        match<R>(str: string | null, pos: number, fn: (match: RegExpExecArray) => R): R | null;
        rb_match(str: string | null, pos?: number): RegExpExecArray | null;
        rb_match<R>(str: string | null, fn: (match: RegExpExecArray) => R): R | null;
        rb_match<R>(str: string | null, pos: number, fn: (match: RegExpExecArray) => R): R | null;

        getNamedCaptures(): Record<string, number[]>;
        rb_named_captures(): Record<string, number[]>;

        getNames(): string[];
        rb_names(): string[];

        isCasefold(): boolean;
        rb_casefold__q(): boolean;

        getSource(): string;
        rb_source(): string;

        getOptions(): number;
        rb_options(): number;

        toS(): string;
        rb_to_s(): string;

        hasFixedEncoding(): boolean;
        rb_fixed_encoding__q(): boolean;

        getEncoding(): string;
        rb_encoding(): string;
    }
}

export default RubyNiceRegexp;
