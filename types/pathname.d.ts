import { RubyNiceBuffer, RubyNiceStats } from './file.js';

export type PathnameLike = string | Pathname;

export declare class Pathname {
    constructor(path: PathnameLike);

    static new(path: PathnameLike): Pathname;
    static pwd(): Pathname;
    static getwd(): Pathname;
    static glob(
        pattern: PathnameLike | PathnameLike[],
        opts?: number | Record<string, any> | null,
        base?: PathnameLike | null
    ): Pathname[];
    static mktmpdir(): Pathname;
    static mktmpdir<T>(fn: (dir: Pathname) => T): T;
    static mktmpdir(prefix_suffix: string | [string, string?] | null, tmpdir?: PathnameLike | null): Pathname;
    static mktmpdir<T>(
        prefix_suffix: string | [string, string?] | null,
        fn: (dir: Pathname) => T
    ): T;
    static mktmpdir<T>(
        prefix_suffix: string | [string, string?] | null,
        tmpdir: PathnameLike | null,
        fn: (dir: Pathname) => T
    ): T;

    join(...args: PathnameLike[]): Pathname;
    dirname(): Pathname;
    basename(suffix?: string): Pathname;
    extname(): string;
    sub(pattern: string | RegExp, replace: string | ((substring: string, ...args: any[]) => string)): Pathname;
    subExt(repl: string): Pathname;
    cleanpath(consider_symlink?: boolean): Pathname;
    expandPath(default_dir?: PathnameLike): Pathname;
    realdirpath(basedir?: PathnameLike): Pathname;
    realpath(basedir?: PathnameLike): Pathname;
    relativePathFrom(base_directory: PathnameLike): Pathname;
    split(): [Pathname, Pathname];
    parent(): Pathname;

    ascend(fn: (pathname: Pathname) => any): null;
    descend(fn: (pathname: Pathname) => any): null;
    eachFilename(fn: (filename: string) => any): null;

    isAbsolute(): boolean;
    isRelative(): boolean;
    isRoot(): boolean;
    isMountpoint(): boolean;
    isExisting(): boolean;
    isFile(): boolean;
    isDirectory(): boolean;
    isSymlink(): boolean;
    isEmpty(): boolean;
    isReadable(): boolean;
    isWritable(): boolean;
    isExecutable(): boolean;
    isZero(): boolean;
    isFnmatch(pattern: string, flags?: number): boolean;
    fnmatch(pattern: string, flags?: number): boolean;

    read(opt?: { encoding?: 'utf8' | 'base64'; length?: number; offset?: number }): string;
    read(opt: { encoding: 'binary' | 'buffer'; length?: number; offset?: number }): RubyNiceBuffer;
    read(length: number, offset?: number | null, opt?: { encoding?: string }): string | RubyNiceBuffer;
    binread(length?: number | null, offset?: number | null): RubyNiceBuffer | null;
    write(
        content: string | ArrayBufferView | Record<string, any>,
        offset_or_opt?: number | { encoding?: string; flag?: string; mode?: number } | null,
        opt?: { encoding?: string; mode?: number }
    ): number;
    binwrite(
        content: string | ArrayBufferView | any,
        offset?: number | { mode?: number; encoding?: string } | null,
        options?: { mode?: number; encoding?: string }
    ): number;

    readlines(
        sep_or_opt?: string | null | { chomp?: boolean; encoding?: string },
        opt?: { chomp?: boolean; encoding?: string }
    ): string[];
    eachLine(fn: (line: string) => any): null;
    eachLine(
        sep_or_opt: string | null | { chomp?: boolean; encoding?: string },
        fn: (line: string) => any
    ): null;
    eachLine(
        sep: string | null,
        opt: { chomp?: boolean; encoding?: string },
        fn: (line: string) => any
    ): null;

    getSize(): number;
    getSizeOrNull(): number | null;
    stat(): RubyNiceStats;
    lstat(): RubyNiceStats;
    ftype():
        | 'file'
        | 'directory'
        | 'characterSpecial'
        | 'blockSpecial'
        | 'fifo'
        | 'link'
        | 'socket'
        | 'unknown';
    atime(): Date;
    mtime(): Date;
    ctime(): Date;
    birthtime(): Date;
    chmod(mode: number): number;
    chown(uid: number | null | undefined, gid: number | null | undefined): number;
    utime(atime: Date | number | null, mtime: Date | number | null): number;
    lutime(atime: Date | number | null, mtime: Date | number | null): number;
    truncate(length: number): number;
    rename(to: PathnameLike): number;
    unlink(): number;
    delete(): number;
    makeLink(old: PathnameLike): number;
    makeSymlink(old: PathnameLike): number;
    readlink(): Pathname;
    mkdir(mode?: number): number;
    mkpath(): this;
    rmdir(): number;
    rmtree(): this;

    children(with_directory?: boolean): Pathname[];
    entries(): Pathname[];
    eachChild(fn: (child: Pathname) => any): null;
    eachChild(with_directory: boolean, fn: (child: Pathname) => any): null;
    eachEntry(fn: (entry: Pathname) => any): null;
    glob(
        pattern: PathnameLike | PathnameLike[],
        opts?: number | Record<string, any> | null
    ): Pathname[];
    find(fn: (pathname: Pathname) => any): null;

    toS(): string;
    toPath(): string;
    isEqual(other: unknown): boolean;

    isBlockdev(): boolean;
    isChardev(): boolean;
    isPipe(): boolean;
    isSocket(): boolean;
    isOwned(): boolean;
    isGrpowned(): boolean;
    isSetuid(): boolean;
    isSetgid(): boolean;
    isSticky(): boolean;
    isReadableReal(): boolean;
    isWritableReal(): boolean;
    isExecutableReal(): boolean;
    isWorldReadable(): number | null;
    isWorldWritable(): number | null;
}

export default Pathname;
