export declare class Shellwords {
    static escape(str: unknown): string;
    static join(array: unknown[]): string;
    static shellescape(str: unknown): string;
    static shelljoin(array: unknown[]): string;
    static shellsplit(line: string): string[];
    static shellwords(line: string): string[];
    static split(line: string): string[];
}

export default Shellwords;
