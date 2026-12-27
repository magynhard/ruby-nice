import './array.js';

export declare class FileUtils {
    static pwd(): string;
    static getwd(): string;

    static cd(dir: string): number;
    static cd(dir: string, options: { noop?: boolean }): number | null;
    static cd<R = any>(dir: string, fn: (dir: string) => R): R;
    static cd<R = any>(dir: string, options: { noop?: boolean }, fn: (dir: string) => R): R | null;

    static chdir(dir: string): number;
    static chdir(dir: string, options: { noop?: boolean }): number | null;
    static chdir<R = any>(dir: string, fn: (dir: string) => R): R;
    static chdir<R = any>(
        dir: string,
        options: { noop?: boolean },
        fn: (dir: string) => R
    ): R | null;

    static isUptodate(new_file: string, old_list: string | string[]): boolean;
    static touch(
        list: string | string[],
        options?: { mtime?: Date | number; nocreate?: boolean; noop?: boolean }
    ): string[] | null;
    static copy(src: string | string[], dest: string, mode?: number): void;
    static cp(src: string | string[], dest: string, mode?: number): void;
    static copyFile(
        src: string,
        dest: string,
        preserve?: boolean,
        dereference?: boolean
    ): null;
    static copyEntry(
        src: string,
        dest: string,
        preserve?: boolean,
        dereference_root?: boolean,
        remove_destination?: boolean
    ): null;
    static cpR(src: string | string[], dest: string, mode?: number | Record<string, any>): void;
    /** @deprecated Use FileUtils.cpR(). */
    static cp_r(src: string | string[], dest: string, mode?: number | Record<string, any>): void;
    static cpLr(
        src: string | string[],
        dest: string,
        options?: { dereference_root?: boolean; remove_destination?: boolean; noop?: boolean }
    ): null;
    static install(
        src: string | string[],
        dest: string,
        options?: {
            mode?: number | string;
            owner?: number | null;
            group?: number | null;
            preserve?: boolean;
            noop?: boolean;
        }
    ): null;
    static mkdir(
        list: string | string[],
        options?: { mode?: number | string; noop?: boolean }
    ): string[] | null;
    static mkdirP(
        file_name: string | string[],
        options?: { mode?: number | string; noop?: boolean }
    ): string[];
    static makedirs(
        list: string | string[],
        options?: { mode?: number | string; noop?: boolean }
    ): string[];
    static mkpath(
        list: string | string[],
        options?: { mode?: number | string; noop?: boolean }
    ): string[];
    static rmdir(
        list: string | string[],
        options?: { parents?: boolean; noop?: boolean }
    ): string[] | null;
    static move(source: string, dest: string, options?: { noop?: boolean }): void;
    static mv(source: string, dest: string, options?: { noop?: boolean }): void;
    static rm(
        list: string | string[],
        options?: { force?: boolean; noop?: boolean }
    ): string[] | null;
    static remove(
        list: string | string[],
        options?: { force?: boolean; noop?: boolean }
    ): string[] | null;
    static rmF(list: string | string[], options?: { noop?: boolean }): string[] | null;
    static safeUnlink(
        ...list: (string | string[] | { noop?: boolean })[]
    ): string[] | null;
    static removeFile(path: string, force?: boolean): number | null;
    static removeDir(path: string, force?: boolean): number | null;
    static removeEntry(path: string, force?: boolean): number | null;
    static removeEntrySecure(path: string, force?: boolean): null;
    static rmRf(
        file_name: string | string[],
        opt?: { noop?: boolean; secure?: boolean }
    ): string[] | null;
    static rmtree(
        list: string | string[],
        options?: { noop?: boolean; secure?: boolean }
    ): string[] | null;
    static rmR(
        file_name: string | string[],
        opt?: { force?: boolean; noop?: boolean; secure?: boolean }
    ): string[] | null;
    static chmod(
        mode: number | string,
        list: string | string[],
        options?: { noop?: boolean }
    ): string[] | null;
    static chmodR(
        mode: number | string,
        list: string | string[],
        options?: { noop?: boolean; force?: boolean }
    ): string[] | null;
    static chown(
        user: number | null,
        group: number | null,
        list: string | string[],
        options?: { noop?: boolean }
    ): string[] | null;
    static chownR(
        user: number | null,
        group: number | null,
        list: string | string[],
        options?: { noop?: boolean; force?: boolean }
    ): string[] | null;

    static lnS(
        src: string,
        dest: string,
        options?: { force?: boolean; relative?: boolean; target_directory?: boolean; noop?: boolean }
    ): number | null;
    static lnS(
        src: string[],
        dest: string,
        options?: { force?: boolean; relative?: boolean; target_directory?: boolean; noop?: boolean }
    ): string[] | null;

    static symlink(
        src: string,
        dest: string,
        options?: { force?: boolean; relative?: boolean; target_directory?: boolean; noop?: boolean }
    ): number | null;
    static symlink(
        src: string[],
        dest: string,
        options?: { force?: boolean; relative?: boolean; target_directory?: boolean; noop?: boolean }
    ): string[] | null;

    static lnSf(src: string, dest: string, options?: { noop?: boolean }): number | null;
    static lnSf(src: string[], dest: string, options?: { noop?: boolean }): string[] | null;

    static lnSr(
        src: string,
        dest: string,
        options?: { force?: boolean; target_directory?: boolean; noop?: boolean }
    ): number | null;
    static lnSr(
        src: string[],
        dest: string,
        options?: { force?: boolean; target_directory?: boolean; noop?: boolean }
    ): string[] | null;

    static ln(
        src: string,
        dest: string,
        options?: { force?: boolean; noop?: boolean }
    ): number | null;
    static ln(
        src: string[],
        dest: string,
        options?: { force?: boolean; noop?: boolean }
    ): string[] | null;

    static link(
        src: string,
        dest: string,
        options?: { force?: boolean; noop?: boolean }
    ): number | null;
    static link(
        src: string[],
        dest: string,
        options?: { force?: boolean; noop?: boolean }
    ): string[] | null;

    static linkEntry(
        src: string,
        dest: string,
        dereference_root?: boolean,
        remove_destination?: boolean
    ): null;
    static compareFile(a: string, b: string): boolean;
    static cmp(a: string, b: string): boolean;
    static isIdentical(a: string, b: string): boolean;
    static compareStream(
        a: Uint8Array | number | string | { read(size: number): Uint8Array | string | null | undefined },
        b: Uint8Array | number | string | { read(size: number): Uint8Array | string | null | undefined }
    ): boolean;
    static copyStream(
        src: Uint8Array | number | string | { read(size: number): Uint8Array | string | null | undefined },
        dest: number | string | { write(chunk: Uint8Array): any }
    ): number;
}

export default FileUtils;
