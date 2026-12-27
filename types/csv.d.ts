export type CSVConverterName = 'integer' | 'float' | 'numeric' | 'date' | 'date_time' | 'all';
export type CSVHeaderConverterName = 'downcase' | 'symbol' | 'downcase_underscore';

export interface CSVFieldInfo {
    index: number;
    line: number;
    header?: string | null;
}

export type CSVFieldConverter = CSVConverterName | ((value: string, info: CSVFieldInfo) => any);
export type CSVHeaderConverter = CSVHeaderConverterName | ((header: string, info: CSVFieldInfo) => string);

export interface CSVOptions {
    col_sep?: string;
    row_sep?: string;
    quote_char?: string | null;
    headers?: boolean | string[];
    return_headers?: boolean;
    write_headers?: boolean;
    skip_blanks?: boolean;
    skip_lines?: RegExp | string | null;
    liberal_parsing?: boolean;
    force_quotes?: boolean;
    unconverted_fields?: boolean;
    converters?: CSVFieldConverter | CSVFieldConverter[] | null;
    header_converters?: CSVHeaderConverter | CSVHeaderConverter[] | null;
    max_field_size?: number | null;
    field_size_limit?: number | null;
    nil_value?: any;
    empty_value?: any;
    encoding?: string;
}

export type CSVRowArray = any[];
export type CSVRowObject = Record<string, any>;
export type CSVRow = CSVRowArray | CSVRowObject;

export declare class CSV {
    constructor(data?: string | CSVOptions, options?: CSVOptions);

    static new(data?: string | CSVOptions, options?: CSVOptions): CSV;
    static instance(data?: string, options?: CSVOptions): CSV;

    static parse(str: string, options?: CSVOptions & { headers?: false }): CSVRowArray[];
    static parse(str: string, options: CSVOptions & { headers: true | string[] }): CSVRowObject[];
    static parse(str: string, fn: (row: CSVRowArray) => any): null;
    static parse(str: string, options: CSVOptions & { headers?: false }, fn: (row: CSVRowArray) => any): null;
    static parse(str: string, options: CSVOptions & { headers: true | string[] }, fn: (row: CSVRowObject) => any): null;
    static parse(str: string, options_or_fn?: CSVOptions | ((row: any) => any), fn?: (row: any) => any): any[] | null;

    static parseLine(str: string, options?: CSVOptions & { headers?: false }): CSVRowArray | null;
    static parseLine(str: string, options: CSVOptions & { headers: true | string[] }): CSVRowObject | null;
    static parseLine(str: string, options?: CSVOptions): CSVRow | null;

    static generate(fn: (csv: CSV) => any): string;
    static generate(options: CSVOptions, fn?: (csv: CSV) => any): string;
    static generate(str: string, fn?: (csv: CSV) => any): string;
    static generate(str: string, options: CSVOptions, fn?: (csv: CSV) => any): string;

    static generateLine(row: CSVRow, options?: CSVOptions): string;
    static generateLines(rows: CSVRow[], options?: CSVOptions): string;

    static filter(input: string, fn: (row: any) => any): string;
    static filter(input: string, options: CSVOptions, fn: (row: any) => any): string;
    static filter(input: string, output: CSV | any[], fn: (row: any) => any): string;
    static filter(input: string, output: CSV | any[] | null, options: CSVOptions, fn: (row: any) => any): string;

    static read(file_path: string, options?: CSVOptions & { headers?: false }): CSVRowArray[];
    static read(file_path: string, options: CSVOptions & { headers: true | string[] }): CSVRowObject[];
    static read(file_path: string, options?: CSVOptions): CSVRow[];

    static readlines(file_path: string, options?: CSVOptions & { headers?: false }): CSVRowArray[];
    static readlines(file_path: string, options: CSVOptions & { headers: true | string[] }): CSVRowObject[];
    static readlines(file_path: string, options?: CSVOptions): CSVRow[];

    static foreach(file_path: string, options?: CSVOptions): CSVRow[];
    static foreach(file_path: string, fn: (row: CSVRowArray) => any): null;
    static foreach(file_path: string, options: CSVOptions, fn: (row: any) => any): null;

    static table(file_path: string, options?: CSVOptions): CSVRowObject[];

    static open(file_path: string, mode?: string, options?: CSVOptions): CSV;
    static open<T>(file_path: string, fn: (csv: CSV) => T): T;
    static open<T>(file_path: string, mode_or_opts: string | CSVOptions, fn: (csv: CSV) => T): T;
    static open<T>(file_path: string, mode: string, options: CSVOptions, fn: (csv: CSV) => T): T;

    read(): CSVRow[];
    readlines(): CSVRow[];
    shift(): CSVRow | null;
    gets(): CSVRow | null;
    readline(): CSVRow | null;
    each(): CSVRow[];
    each(fn: (row: any) => any): this;
    addRow(row: CSVRow): this;
    puts(row: CSVRow): this;
    rewind(): number;
    close(): null;
    isClosed(): boolean;
    isEof(): boolean;
    getHeaders(): string[] | boolean | null;
    getLineno(): number;
    getLine(): string | null;
    string(): string;
    toS(): string;
    getColSep(): string;
    getRowSep(): string;
    getQuoteChar(): string | null;
    isHeaderRow(): boolean;
    isReturnHeaders(): boolean;
    isWriteHeaders(): boolean;
    isSkipBlanks(): boolean;
    isLiberalParsing(): boolean;
    isForceQuotes(): boolean;
    isUnconvertedFields(): boolean;
    getConverters(): CSVFieldConverter[];
    getHeaderConverters(): CSVHeaderConverter[];
    convert(converter: CSVFieldConverter): CSVFieldConverter[];
    headerConvert(converter: CSVHeaderConverter): CSVHeaderConverter[];
    getSkipLines(): RegExp | string | null;
    getMaxFieldSize(): number | null;
    getFieldSizeLimit(): number | null;
}

export default CSV;
