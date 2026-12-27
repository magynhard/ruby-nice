import { RubyNiceRange } from './range.js';

export declare class IPAddr {
    static readonly IN4MASK: bigint;
    static readonly IN6MASK: bigint;

    constructor(addr?: string | number | bigint | IPAddr, family?: string | number);
    static new(addr?: string | number | bigint | IPAddr, family?: string | number): IPAddr;
    static newNtoh(bytes: Uint8Array): IPAddr;
    static ntop(bytes: Uint8Array): string;

    getFamily(): string;
    isIpv4(): boolean;
    isIpv6(): boolean;
    isLoopback(): boolean;
    isPrivate(): boolean;
    isLinkLocal(): boolean;
    isIpv4Mapped(): boolean;
    isIpv4Compat(): boolean;
    isInclude(other: string | number | bigint | IPAddr): boolean;
    getPrefix(): number;
    setPrefix(len: number): number;
    getNetmask(): string;
    getWildcardMask(): string;
    cidr(): string;
    toS(): string;
    toString(): string;
    toI(): number | bigint;
    hton(): Uint8Array;
    reverse(): string;
    ip6Arpa(): string;
    ip6Int(): string;
    getZoneId(): string | null;
    setZoneId(zone: string | null): string | null;
    mask(prefixlen_or_mask: number | string): IPAddr;
    succ(): IPAddr;
    toRange(): RubyNiceRange<IPAddr>;
    ipv4Mapped(): IPAddr;
    ipv4Compat(): IPAddr;
    native(): IPAddr;
    and(other: IPAddr | number | bigint): IPAddr;
    or(other: IPAddr | number | bigint): IPAddr;
    not(): IPAddr;
    shiftRight(bits: number): IPAddr;
    shiftLeft(bits: number): IPAddr;
    compare(other: IPAddr): number;
    _compareTo(other: IPAddr): number;
    isEqual(other: unknown): boolean;
    asJson(): string;
    toJson(): string;
}

export default IPAddr;
