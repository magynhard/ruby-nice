export declare class SecureRandom {
    static alphanumeric(n?: number | null, options?: { chars?: string[] }): string;
    static base64(n?: number | null): string;
    static bytes(n?: number): Uint8Array;
    static hex(n?: number | null): string;
    static rand(limit?: number | { getBegin(): number; getEnd(): number; isExcludeEnd?(): boolean } | { begin: number; end: number; excludeEnd?: boolean; exclude_end?: boolean } | null): number;
    static randomBytes(n?: number | null): Uint8Array;
    static randomNumber(limit?: number | { getBegin(): number; getEnd(): number; isExcludeEnd?(): boolean } | { begin: number; end: number; excludeEnd?: boolean; exclude_end?: boolean } | null): number;
    static urlsafeBase64(n?: number | null, padding_or_opts?: boolean | { padding?: boolean } | null): string;
    static uuid(): string;
    static uuidV4(): string;
    static uuidV7(options?: { extra_timestamp_bits?: number }): string;
}

export default SecureRandom;
