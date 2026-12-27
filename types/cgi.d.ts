export declare class CGI {
    static escapeHTML(str: string): string;
    static escapeHtml(str: string): string;
    static h(str: string): string;
    static unescapeHTML(str: string): string;
    static unescapeHtml(str: string): string;
    static escapeElement(str: string, ...elements: string[]): string;
    static unescapeElement(str: string, ...elements: string[]): string;
    static escape(str: string): string;
    static unescape(str: string): string;
    static escapeURIComponent(str: string): string;
    static escapeUriComponent(str: string): string;
    static unescapeURIComponent(str: string): string;
    static unescapeUriComponent(str: string): string;
    static parse(query_string: string): Record<string, string[]>;
}

export default CGI;
