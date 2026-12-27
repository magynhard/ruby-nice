export interface URIComponents {
    scheme?: string | null;
    userinfo?: string | null;
    user?: string | null;
    password?: string | null;
    host?: string | null;
    port?: number | string | null;
    registry?: string | null;
    path?: string | null;
    opaque?: string | null;
    query?: string | null;
    fragment?: string | null;
}

export declare class URI {
    static Generic: typeof URI;

    constructor(components?: string | URIComponents);
    static new(components?: string | URIComponents): URI;
    static for(components: URIComponents): URI;
    static split(str: string): Array<string | null>;
    static parse(str: string): URI;
    static join(...uris: Array<string | URI>): URI;
    static encodeWwwForm(enum_or_obj: Array<Array<any>> | Record<string, any>): string;
    static decodeWwwForm(str: string): Array<[string, string]>;
    static encodeWwwFormComponent(str: string): string;
    static decodeWwwFormComponent(str: string): string;
    static encodeUriComponent(str: string): string;
    static decodeUriComponent(str: string): string;
    static extract(str: string, schemes?: string[]): string[];
    static regexp(schemes?: string[]): RegExp;
    static schemeList(): Record<string, typeof URI>;
    static getEncoding(): string;

    getScheme(): string | null;
    setScheme(val: string | null): string | null;
    getUserinfo(): string | null;
    setUserinfo(val: string | null): string | null;
    getUser(): string | null;
    setUser(val: string | null): string | null;
    getDecodedUser(): string | null;
    getPassword(): string | null;
    setPassword(val: string | null): string | null;
    getDecodedPassword(): string | null;
    getHost(): string | null;
    setHost(val: string | null): string | null;
    getHostname(): string | null;
    setHostname(val: string | null): string | null;
    getPort(): number | null;
    setPort(val: number | string | null): number | null;
    getDefaultPort(): number | null;
    getRegistry(): string | null;
    setRegistry(val: string | null): string | null;
    getPath(): string | null;
    setPath(val: string | null): string | null;
    getOpaque(): string | null;
    setOpaque(val: string | null): string | null;
    getQuery(): string | null;
    setQuery(val: string | null): string | null;
    getFragment(): string | null;
    setFragment(val: string | null): string | null;
    getAuthority(): string | null;
    getComponent(): string[];

    isAbsolute(): boolean;
    absolute(): boolean;
    isRelative(): boolean;
    isHierarchical(): boolean;
    merge(other: string | URI): URI;
    mergeBang(other: string | URI): this;
    normalize(): URI;
    normalizeBang(): this;
    routeFrom(src: string | URI): URI;
    routeTo(dst: string | URI): URI;
    select(...components: string[]): Array<string | number | null>;
    isEqual(other: unknown): boolean;
    toS(): string;
    toStr(): string;
}

export default URI;
