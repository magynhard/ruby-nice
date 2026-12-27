import './array.js';
import './string.js';

export interface RubyNiceBuffer extends Uint8Array {
    toString(encoding?: string, start?: number, end?: number): string;
}

export interface RubyNiceStats {
    dev: number;
    mode: number;
    nlink: number;
    uid: number;
    gid: number;
    rdev: number;
    blksize: number;
    ino: number;
    size: number;
    blocks: number;
    atimeMs: number;
    mtimeMs: number;
    ctimeMs: number;
    birthtimeMs: number;
    atime: Date;
    mtime: Date;
    ctime: Date;
    birthtime: Date;
    isFile(): boolean;
    isDirectory(): boolean;
    isBlockDevice(): boolean;
    isCharacterDevice(): boolean;
    isSymbolicLink(): boolean;
    isFIFO(): boolean;
    isSocket(): boolean;
}

export declare class File {
    static readonly FNM_NOESCAPE: number;
    static readonly FNM_PATHNAME: number;
    static readonly FNM_DOTMATCH: number;
    static readonly FNM_CASEFOLD: number;
    static readonly FNM_EXTGLOB: number;
    static readonly FNM_SYSCASE: number;

    static delete(...file_name: string[]): number;
    static getAbsolutePath(file_name: string, dir_string?: string): string;
    static getAccessTime(file_name: string): Date;
    static getBasename(file_name: string, suffix?: string): string;
    static getBirthTime(file_name: string): Date;
    static getDirname(file_name: string): string;
    static getExtname(file_name: string): string;
    static getMtime(file_name: string): Date;
    static getCtime(file_name: string): Date;
    static getSize(file_name: string): number;
    static expandPath(file_name: string, dir_string?: string): string;
    static isDirectory(file_name: string): boolean;
    static isEmpty(file_name: string): boolean;
    static isExisting(file_name: string): boolean;
    static isFile(file_name: string): boolean;
    static isAbsolutePath(file_name: string): boolean;
    static getRealpath(file_name: string, dir_string?: string | null): string;
    static split(file_name: string): [string, string];
    static join(...paths: string[]): string;
    static normalizePath(path: string): string;

    static read(
        file_name: string,
        opt?: { encoding?: 'utf8' | 'base64'; length?: number; offset?: number }
    ): string;
    static read(
        file_name: string,
        opt: { encoding: 'binary' | 'buffer'; length?: number; offset?: number }
    ): RubyNiceBuffer;
    static read(
        file_name: string,
        opt?: { encoding?: string; length?: number; offset?: number }
    ): string | RubyNiceBuffer;

    static readLines(
        file_name: string,
        sep_or_opt?: string | null | { chomp?: boolean; encoding?: string },
        opt?: { chomp?: boolean; encoding?: string }
    ): string[];
    static rename(file_name: string, new_path: string): void;
    static readAsDataUri(file_name: string): string;
    static write(
        name: string,
        data: string | ArrayBufferView | Record<string, any>,
        opt?: { encoding?: 'utf8' | 'binary' | 'buffer'; flag?: string }
    ): void;
    static getHomePath(): string;

    static binread(
        file_name: string,
        length?: number | null,
        offset?: number | null
    ): RubyNiceBuffer | null;
    static binwrite(
        file_name: string,
        data: string | ArrayBufferView | any,
        offset?: number | { mode?: number; encoding?: string } | null,
        options?: { mode?: number; encoding?: string }
    ): number;

    static isReadable(file_name: string): boolean;
    static isWritable(file_name: string): boolean;
    static isExecutable(file_name: string): boolean;
    static isSymlink(file_name: string): boolean;
    static isZero(file_name: string): boolean;
    static getSizeOrNull(file_name: string): number | null;
    static chmod(mode_int: number, ...file_names: string[]): number;
    static chown(
        owner_int: number | null | undefined,
        group_int: number | null | undefined,
        ...file_names: string[]
    ): number;
    static symlink(old_name: string, new_name: string): number;
    static link(old_name: string, new_name: string): number;
    static readlink(file_name: string): string;
    static unlink(...file_names: string[]): number;
    static truncate(file_name: string, length: number): number;

    static foreach(file_name: string, loop_function: (line: string) => any): null;
    static foreach(
        file_name: string,
        sep_or_opt: string | null | { chomp?: boolean; encoding?: string },
        loop_function: (line: string) => any
    ): null;
    static foreach(
        file_name: string,
        sep: string | null,
        opt: { chomp?: boolean; encoding?: string },
        loop_function: (line: string) => any
    ): null;

    static fnmatch(pattern: string, path: string, flags?: number): boolean;
    static isFnmatch(pattern: string, path: string, flags?: number): boolean;
    static getRealDirpath(pathname: string, dir_string?: string | null): string;
    static stat(file_name: string): RubyNiceStats;
    static lstat(file_name: string): RubyNiceStats;
    static isIdentical(file_1: string, file_2: string): boolean;
    static ftype(
        file_name: string
    ):
        | 'file'
        | 'directory'
        | 'characterSpecial'
        | 'blockSpecial'
        | 'fifo'
        | 'link'
        | 'socket'
        | 'unknown';
    static utime(
        atime: Date | number | null,
        mtime: Date | number | null,
        ...file_names: string[]
    ): number;
    static lutime(
        atime: Date | number | null,
        mtime: Date | number | null,
        ...file_names: string[]
    ): number;
    static umask(mask?: number | null): number;
    static path(file_name: string): string;
    static copyStream(
        src: string | ArrayBufferView,
        dst: string,
        copy_length?: number | null,
        src_offset?: number | null
    ): number;
}

export default File;
