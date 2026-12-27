import './array.js';

export declare class Dir {
    static glob(
        pattern: string | string[],
        options?: Record<string, any> | null,
        base_path?: string
    ): string[];
    static pwd(): string;
    static getwd(): string;
    static chdir(dir?: string): void;
    static delete(
        file_name: string,
        opts?: { recursive?: boolean; max_retries?: number; retry_delay?: number }
    ): number;
    static isExisting(file_name: string): boolean;
    static getHome(): string;
    static mkdir(dir_name: string, permissions?: number): number;
    static getChildren(dir_name: string): string[];
    static getEntries(dir_name: string): string[];
    static isEmpty(dir_name: string): boolean;
    static eachChild(dir_name: string, loop_function: (child: string) => any): null;
    static foreach(dir_name: string, loop_function: (entry: string) => any): null;
    static rmdir(dir_name: string): number;
    static unlink(dir_name: string): number;
}

export default Dir;
