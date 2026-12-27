export declare class Base64 {
    static decode64(str: string): string;
    static encode64(bin: string | Uint8Array): string;
    static strictDecode64(str: string): string;
    static strictEncode64(bin: string | Uint8Array): string;
    static urlsafeDecode64(str: string): string;
    static urlsafeEncode64(bin: string | Uint8Array, options?: { padding?: boolean }): string;
}

export default Base64;
