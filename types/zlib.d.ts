export declare class Zlib {
    static readonly NO_COMPRESSION: number;
    static readonly BEST_SPEED: number;
    static readonly BEST_COMPRESSION: number;
    static readonly DEFAULT_COMPRESSION: number;
    static readonly DEFAULT_STRATEGY: number;
    static readonly FILTERED: number;
    static readonly HUFFMAN_ONLY: number;
    static readonly RLE: number;
    static readonly FIXED: number;
    static readonly MAX_WBITS: number;
    static readonly DEF_MEM_LEVEL: number;
    static readonly ZLIB_VERSION: string;

    static readonly Deflate: {
        deflate(str: string | Uint8Array, level?: number): Uint8Array;
    };
    static readonly Inflate: {
        inflate(data: string | Uint8Array, options?: { encoding?: 'utf8' }): string;
        inflate(data: string | Uint8Array, options: { encoding: 'binary' }): Uint8Array;
    };

    static deflate(str: string | Uint8Array, level?: number): Uint8Array;
    static inflate(data: string | Uint8Array, options?: { encoding?: 'utf8' }): string;
    static inflate(data: string | Uint8Array, options: { encoding: 'binary' }): Uint8Array;
    static gzip(str: string | Uint8Array, options?: { level?: number; strategy?: number }): Uint8Array;
    static gunzip(data: string | Uint8Array, options?: { encoding?: 'utf8' }): string;
    static gunzip(data: string | Uint8Array, options: { encoding: 'binary' }): Uint8Array;
    static crc32(data?: string | Uint8Array | null, crc?: number): number;
    static crc32Combine(crc1: number, crc2: number, len2: number): number;
    static adler32(data?: string | Uint8Array | null, adler?: number): number;
    static adler32Combine(adler1: number, adler2: number, len2: number): number;
    static crcTable(): number[];
    static zlibVersion(): string;
}

export default Zlib;
