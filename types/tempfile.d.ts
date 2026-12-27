import { RubyNiceBuffer, RubyNiceStats } from './file.js';

export type TempfileBasename = string | [string, string?];

export interface TempfileOptions {
    mode?: number;
    encoding?: string;
}

export declare class Tempfile {
    constructor(
        basename?: TempfileBasename | null,
        tmpdir?: string | TempfileOptions | null,
        options?: TempfileOptions
    );

    static new(
        basename?: TempfileBasename | null,
        tmpdir?: string | TempfileOptions | null,
        options?: TempfileOptions
    ): Tempfile;

    static open(
        basename?: TempfileBasename | null,
        tmpdir?: string | TempfileOptions | null,
        options?: TempfileOptions
    ): Tempfile;
    static open<T>(fn: (tf: Tempfile) => T): T;
    static open<T>(basename: TempfileBasename | null, fn: (tf: Tempfile) => T): T;
    static open<T>(
        basename: TempfileBasename | null,
        tmpdir_or_options: string | TempfileOptions | null,
        fn: (tf: Tempfile) => T
    ): T;
    static open<T>(
        basename: TempfileBasename | null,
        tmpdir: string | null,
        options: TempfileOptions,
        fn: (tf: Tempfile) => T
    ): T;

    static create(
        basename?: TempfileBasename | null,
        tmpdir?: string | TempfileOptions | null,
        options?: TempfileOptions
    ): Tempfile;
    static create<T>(fn: (tf: Tempfile) => T): T;
    static create<T>(basename: TempfileBasename | null, fn: (tf: Tempfile) => T): T;
    static create<T>(
        basename: TempfileBasename | null,
        tmpdir_or_options: string | TempfileOptions | null,
        fn: (tf: Tempfile) => T
    ): T;
    static create<T>(
        basename: TempfileBasename | null,
        tmpdir: string | null,
        options: TempfileOptions,
        fn: (tf: Tempfile) => T
    ): T;

    getPath(): string | null;
    toPath(): string | null;
    write(data: string | ArrayBufferView | any): number;
    puts(...args: any[]): null;
    print(...args: any[]): null;
    read(length?: number | null): string | RubyNiceBuffer | null;
    gets(sep?: string | null): string | null;
    readlines(sep?: string | null): string[];
    eachLine(fn: (line: string) => any): this;
    eachLine(sep: string | null, fn: (line: string) => any): this;
    rewind(): number;
    seek(offset: number, whence?: number | 'SET' | 'CUR' | 'END' | 'SEEK_SET' | 'SEEK_CUR' | 'SEEK_END'): number;
    tell(): number;
    getPos(): number;
    flush(): this;
    fsync(): number;
    truncate(length: number): number;
    isEof(): boolean;
    getSize(): number;
    getLength(): number;
    isClosed(): boolean;
    open(): this;
    close(unlink_now?: boolean): null;
    closeBang(): null;
    unlink(): boolean | null;
    delete(): boolean | null;
    stat(): RubyNiceStats;
    chmod(mode: number): number;
    toS(): string;
    inspect(): string;
}

export default Tempfile;
