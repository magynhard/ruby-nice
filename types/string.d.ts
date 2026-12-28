declare global {
    interface String {
        capitalize(): string;
        rb_capitalize(): string;

        toDownCase(): string;
        rb_downcase(): string;

        toUpCase(): string;
        rb_upcase(): string;

        getFirst(): string | undefined;
        getLast(): string | undefined;
        getSample(): string | undefined;

        scan(pattern: string | RegExp): any[];
        rb_scan(pattern: string | RegExp): any[];

        strip(): string;
        rb_strip(): string;

        lstrip(): string;
        rb_lstrip(): string;

        rstrip(): string;
        rb_rstrip(): string;

        chomp(separator?: string | null): string;
        rb_chomp(separator?: string | null): string;

        chop(): string;
        rb_chop(): string;

        swapcase(): string;
        rb_swapcase(): string;

        reverse(): string;
        rb_reverse(): string;

        chars(): string[];
        rb_chars(): string[];

        lines(
            separator_or_options?: string | null | { chomp?: boolean },
            options?: { chomp?: boolean }
        ): string[];
        rb_lines(
            separator_or_options?: string | null | { chomp?: boolean },
            options?: { chomp?: boolean }
        ): string[];

        squeeze(...selectors: string[]): string;
        rb_squeeze(...selectors: string[]): string;

        tr(from_str: string, to_str: string): string;
        rb_tr(from_str: string, to_str: string): string;

        count(...selectors: string[]): number;
        rb_count(...selectors: string[]): number;

        delete(...selectors: string[]): string;
        rb_delete(...selectors: string[]): string;

        trS(from_str: string, to_str: string): string;
        rb_tr_s(from_str: string, to_str: string): string;

        deletePrefix(prefix: string): string;
        rb_delete_prefix(prefix: string): string;

        deleteSuffix(suffix: string): string;
        rb_delete_suffix(suffix: string): string;

        isEmpty(): boolean;
        rb_empty__q(): boolean;

        center(width: number, pad_str?: string): string;
        rb_center(width: number, pad_str?: string): string;

        ljust(width: number, pad_str?: string): string;
        rb_ljust(width: number, pad_str?: string): string;

        rjust(width: number, pad_str?: string): string;
        rb_rjust(width: number, pad_str?: string): string;

        gsub(
            pattern: string | RegExp,
            replacement_or_fn: string | Record<string, string> | ((match: string, ...groups: any[]) => string)
        ): string;
        rb_gsub(
            pattern: string | RegExp,
            replacement_or_fn: string | Record<string, string> | ((match: string, ...groups: any[]) => string)
        ): string;

        rb_sub(
            pattern: string | RegExp,
            replacement_or_fn: string | Record<string, string> | ((match: string, ...groups: any[]) => string)
        ): string;

        partition(sep_or_regex: string | RegExp): [string, string, string];
        rb_partition(sep_or_regex: string | RegExp): [string, string, string];

        rpartition(sep_or_regex: string | RegExp): [string, string, string];
        rb_rpartition(sep_or_regex: string | RegExp): [string, string, string];

        casecmp(other: any): -1 | 0 | 1 | null;
        rb_casecmp(other: any): -1 | 0 | 1 | null;

        equalsIgnoreCase(other: any): boolean | null;
        rb_casecmp__q(other: any): boolean | null;

        ord(): number;
        rb_ord(): number;

        chr(): string;
        rb_chr(): string;

        codepoints(): number[];
        codepoints(loop_function: (cp: number) => any): string;
        rb_codepoints(): number[];
        rb_codepoints(loop_function: (cp: number) => any): string;

        eachCodepoint(loop_function: (cp: number) => any): string;
        rb_each_codepoint(loop_function: (cp: number) => any): string;

        graphemeClusters(): string[];
        graphemeClusters(loop_function: (cluster: string) => any): string;
        rb_grapheme_clusters(): string[];
        rb_grapheme_clusters(loop_function: (cluster: string) => any): string;

        eachGraphemeCluster(loop_function: (cluster: string) => any): string;
        rb_each_grapheme_cluster(loop_function: (cluster: string) => any): string;

        eachChar(loop_function: (ch: string) => any): string;
        rb_each_char(loop_function: (ch: string) => any): string;

        eachLine(loop_function: (line: string) => any): string;
        eachLine(
            separator_or_options: string | null | { chomp?: boolean },
            loop_function: (line: string) => any
        ): string;
        eachLine(
            separator: string | null,
            options: { chomp?: boolean },
            loop_function: (line: string) => any
        ): string;
        rb_each_line(loop_function: (line: string) => any): string;
        rb_each_line(
            separator_or_options: string | null | { chomp?: boolean },
            loop_function: (line: string) => any
        ): string;
        rb_each_line(
            separator: string | null,
            options: { chomp?: boolean },
            loop_function: (line: string) => any
        ): string;

        toI(base?: number): number;
        rb_to_i(base?: number): number;

        toF(): number;
        rb_to_f(): number;

        hex(): number;
        rb_hex(): number;

        oct(): number;
        rb_oct(): number;

        insert(index: number, other_str: string): string;
        rb_insert(index: number, other_str: string): string;

        prepend(...other_strs: string[]): string;
        rb_prepend(...other_strs: string[]): string;

        succ(): string;
        rb_succ(): string;

        next(): string;
        rb_next(): string;

        upto(max_str: string, exclusive?: boolean): string[];
        upto(max_str: string, loop_function: (val: string) => any): string;
        upto(max_str: string, exclusive: boolean, loop_function: (val: string) => any): string;
        rb_upto(max_str: string, exclusive?: boolean): string[];
        rb_upto(max_str: string, loop_function: (val: string) => any): string;
        rb_upto(max_str: string, exclusive: boolean, loop_function: (val: string) => any): string;

        toS(): string;
        rb_to_s(): string;

        sum(n?: number): number;
        rb_sum(n?: number): number;

        scrub(
            replacement_or_fn?: string | ((bad_unit: string) => string),
            fn?: (bad_unit: string) => string
        ): string;
        rb_scrub(
            replacement_or_fn?: string | ((bad_unit: string) => string),
            fn?: (bad_unit: string) => string
        ): string;

        clear(): string;
        rb_clear(): string;

        rb_split(pattern?: string | RegExp | null, limit?: number): string[];
        rb_slice(arg1: number | string | RegExp, arg2?: number | string): string | null;
        rb_include__q(other_str: string): boolean;
        rb_start_with__q(...prefixes: (string | RegExp)[]): boolean;
        rb_end_with__q(...suffixes: string[]): boolean;
        rb_index(substr_or_regexp: string | RegExp, offset?: number): number | null;
        rb_rindex(substr_or_regexp: string | RegExp, offset?: number): number | null;

        rb_match(pattern: string | RegExp): RegExpMatchArray | null;
        rb_match(pattern: string | RegExp, pos: number): RegExpMatchArray | null;
        rb_match<R = any>(pattern: string | RegExp, fn: (match: RegExpMatchArray) => R): R | null;
        rb_match<R = any>(
            pattern: string | RegExp,
            pos: number,
            fn: (match: RegExpMatchArray) => R
        ): R | null;

        rb_match__q(pattern: string | RegExp, pos?: number): boolean;
        rb_length(): number;
        rb_size(): number;
    }
}

declare const StringPatchName: 'String';
export default StringPatchName;
