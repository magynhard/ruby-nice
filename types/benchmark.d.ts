export declare class BenchmarkTms {
    constructor(
        utime?: number,
        stime?: number,
        cutime?: number,
        cstime?: number,
        real?: number,
        label?: string
    );
    static new(
        utime?: number,
        stime?: number,
        cutime?: number,
        cstime?: number,
        real?: number,
        label?: string
    ): BenchmarkTms;

    getUtime(): number;
    getStime(): number;
    getCutime(): number;
    getCstime(): number;
    getReal(): number;
    getLabel(): string;
    getTotal(): number;
    add(fn: () => any): BenchmarkTms;
    addBang(fn: () => any): this;
    plus(other: BenchmarkTms | number): BenchmarkTms;
    minus(other: BenchmarkTms | number): BenchmarkTms;
    multiply(n: number): BenchmarkTms;
    divide(n: number): BenchmarkTms;
    format(fmt?: string): string;
    toA(): Array<string | number>;
    toH(): { label: string; utime: number; stime: number; cutime: number; cstime: number; real: number };
    toS(): string;
}

export interface BenchmarkReport {
    report(label: string, fn: () => any): BenchmarkTms;
    report(fn: () => any): BenchmarkTms;
}

export interface BenchmarkOptions {
    silent?: boolean;
    write?: (msg: string) => void;
}

export declare class Benchmark {
    static Tms: typeof BenchmarkTms;

    static measure(fn: () => any): BenchmarkTms;
    static measure(label: string, fn: () => any): BenchmarkTms;
    static realtime(fn: () => any): number;
    static ms(fn: () => any): number;
    static bm(fn: (x: BenchmarkReport) => void, options?: BenchmarkOptions): BenchmarkTms[];
    static bm(label_width: number, fn: (x: BenchmarkReport) => void, options?: BenchmarkOptions): BenchmarkTms[];
    static bmbm(fn: (x: BenchmarkReport) => void, options?: BenchmarkOptions): BenchmarkTms[];
    static bmbm(width: number, fn: (x: BenchmarkReport) => void, options?: BenchmarkOptions): BenchmarkTms[];
    static benchmark(
        caption: string,
        label_width: number,
        format: string | null,
        fn: (x: BenchmarkReport) => void,
        options?: BenchmarkOptions
    ): BenchmarkTms[];
}

export default Benchmark;
