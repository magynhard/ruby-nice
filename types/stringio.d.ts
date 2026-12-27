export declare class StringIO {
    static readonly SEEK_SET: number;
    static readonly SEEK_CUR: number;
    static readonly SEEK_END: number;

    constructor(str?: string | Uint8Array, mode?: string);
    static new(str?: string | Uint8Array, mode?: string): StringIO;
    static open(str?: string | Uint8Array, mode?: string): StringIO;
    static open<R>(str: string | Uint8Array, fn: (sio: StringIO) => R): R;
    static open<R>(str: string | Uint8Array, mode: string, fn: (sio: StringIO) => R): R;

    getString(): string;
    setString(str: string | Uint8Array): string;
    getPos(): number;
    setPos(p: number): number;
    tell(): number;
    getLineno(): number;
    setLineno(n: number): number;
    getSize(): number;
    getLength(): number;
    rewind(): number;
    seek(amount: number, whence?: number): number;
    isEof(): boolean;
    eof(): boolean;
    isClosed(): boolean;
    isClosedRead(): boolean;
    isClosedWrite(): boolean;
    close(): null;
    closeRead(): null;
    closeWrite(): null;
    reopen(other_or_str?: string | Uint8Array | StringIO, mode?: string): this;
    truncate(len: number): number;
    flush(): this;
    fsync(): number;
    binmode(): this;
    isSync(): boolean;
    setSync(flag: boolean): boolean;
    isTty(): boolean;
    isIsatty(): boolean;
    fileno(): null;
    pid(): null;

    read(length?: number | null): string | null;
    pread(maxlen: number, offset: number): string;
    gets(sep?: string | null, limit?: number): string | null;
    getc(): string | null;
    getbyte(): number | null;
    ungetc(ch: string | number): null;
    ungetbyte(byte: number | string): null;
    readlines(sep?: string | null, limit?: number): string[];
    each(sep?: string | null): string[];
    each(fn: (line: string) => any): this;
    each(sep: string | null, fn: (line: string) => any): this;
    eachLine(sep?: string | null): string[];
    eachLine(fn: (line: string) => any): this;
    eachLine(sep: string | null, fn: (line: string) => any): this;
    eachByte(): number[];
    eachByte(fn: (byte: number) => any): this;
    eachChar(): string[];
    eachChar(fn: (ch: string) => any): this;
    eachCodepoint(): number[];
    eachCodepoint(fn: (cp: number) => any): this;

    write(...args: any[]): number;
    puts(...args: any[]): null;
    print(...args: any[]): null;
    putc(ch: string | number): string | number;
}

export default StringIO;
