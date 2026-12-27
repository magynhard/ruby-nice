export type DigestInput = string | Uint8Array | ArrayBufferView | ArrayBuffer;

export interface RubyNiceDigestBuffer extends Uint8Array {
    toString(encoding?: string, start?: number, end?: number): string;
}

export declare class DigestBase {
    constructor(algorithm?: string);
    static new(): DigestBase;
    static digest(data: DigestInput): RubyNiceDigestBuffer;
    static hexdigest(data: DigestInput): string;
    static base64digest(data: DigestInput): string;
    static file(file_path: string): DigestBase;

    update(data: DigestInput): this;
    digest(data?: DigestInput): RubyNiceDigestBuffer;
    hexdigest(data?: DigestInput): string;
    base64digest(data?: DigestInput): string;
    digestBang(): RubyNiceDigestBuffer;
    hexdigestBang(): string;
    base64digestBang(): string;
    reset(): this;
    new(): DigestBase;
    file(file_path: string): this;
    getDigestLength(): number;
    getBlockLength(): number;
    getLength(): number;
    getSize(): number;
    toS(): string;
    inspect(): string;
    isEqual(other: unknown): boolean;
}

export declare class DigestSHA256 extends DigestBase {
    constructor();
    static new(): DigestSHA256;
    static file(file_path: string): DigestSHA256;
    new(): DigestSHA256;
}

export declare class DigestSHA512 extends DigestBase {
    constructor();
    static new(): DigestSHA512;
    static file(file_path: string): DigestSHA512;
    new(): DigestSHA512;
}

export declare class DigestSHA384 extends DigestBase {
    constructor();
    static new(): DigestSHA384;
    static file(file_path: string): DigestSHA384;
    new(): DigestSHA384;
}

export declare class DigestSHA1 extends DigestBase {
    constructor();
    static new(): DigestSHA1;
    static file(file_path: string): DigestSHA1;
    new(): DigestSHA1;
}

export declare class DigestMD5 extends DigestBase {
    constructor();
    static new(): DigestMD5;
    static file(file_path: string): DigestMD5;
    new(): DigestMD5;
}

export declare class Digest {
    static readonly SHA256: typeof DigestSHA256;
    static readonly SHA512: typeof DigestSHA512;
    static readonly SHA384: typeof DigestSHA384;
    static readonly SHA1: typeof DigestSHA1;
    static readonly MD5: typeof DigestMD5;

    static hexencode(data: DigestInput): string;
    static sha256(data: DigestInput): string;
    static sha512(data: DigestInput): string;
    static sha384(data: DigestInput): string;
    static sha1(data: DigestInput): string;
    static md5(data: DigestInput): string;
    static hexdigest(algorithm: string, data: DigestInput): string;
    static base64digest(algorithm: string, data: DigestInput): string;
    static digest(algorithm: string, data: DigestInput): RubyNiceDigestBuffer;
    static file(file_path: string, algorithm?: string): string;
}

export default Digest;
