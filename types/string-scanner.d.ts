export declare class StringScanner {
    constructor(str: string);
    static new(str: string): StringScanner;

    scan(pattern: RegExp | string): string | null;
    scanUntil(pattern: RegExp | string): string | null;
    skip(pattern: RegExp | string): number | null;
    skipUntil(pattern: RegExp | string): number | null;
    check(pattern: RegExp | string): string | null;
    checkUntil(pattern: RegExp | string): string | null;
    exist(pattern: RegExp | string): number | null;
    match(pattern: RegExp | string): number | null;
    scanFull(pattern: RegExp | string, advance_pointer: boolean, return_string: boolean): string | number | null;
    searchFull(pattern: RegExp | string, advance_pointer: boolean, return_string: boolean): string | number | null;
    getch(): string | null;
    getByte(): string | null;
    scanByte(): number | null;
    scanInteger(options?: { base?: number }): number | null;
    peek(len: number): string;
    peekByte(): number | null;

    getString(): string;
    setString(str: string): string;
    concat(str: string): this;
    getPos(): number;
    setPos(p: number): number;
    getPointer(): number;
    setPointer(p: number): number;
    getCharpos(): number;
    getSize(): number;
    isEos(): boolean;
    isBol(): boolean;
    isBeginningOfLine(): boolean;
    hasRest(): boolean;
    getRest(): string;
    getRestSize(): number;
    reset(): this;
    terminate(): this;
    unscan(): this;
    isMatched(): boolean;
    getMatched(): string | null;
    getMatchedSize(): number | null;
    getPreMatch(): string | null;
    getPostMatch(): string | null;
    getCaptures(): Array<string | null> | null;
    getNamedCaptures(): Record<string, string | null>;
    getCapture(index_or_name: number | string): string | null;
    valuesAt(...indices: Array<number | string>): Array<string | null>;
    hasFixedAnchor(): boolean;
    inspect(): string;
}

export default StringScanner;
