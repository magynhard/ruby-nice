declare global {
    interface Number {
        timesWithIndex(loop_function: (index: number) => any): number;
        rb_times(loop_function: (index: number) => any): number;

        isEven(): boolean;
        rb_even__q(): boolean;

        isOdd(): boolean;
        rb_odd__q(): boolean;

        isZero(): boolean;
        rb_zero__q(): boolean;

        isPositive(): boolean;
        rb_positive__q(): boolean;

        isNegative(): boolean;
        rb_negative__q(): boolean;

        upto(limit: number, loop_function: (index: number) => any): number;
        rb_upto(limit: number, loop_function: (index: number) => any): number;

        downto(limit: number, loop_function: (index: number) => any): number;
        rb_downto(limit: number, loop_function: (index: number) => any): number;

        digits(base?: number): number[];
        rb_digits(base?: number): number[];

        round(ndigits?: number): number;
        rb_round(ndigits?: number): number;

        ceil(ndigits?: number): number;
        rb_ceil(ndigits?: number): number;

        floor(ndigits?: number): number;
        rb_floor(ndigits?: number): number;

        isInfinite(): 1 | -1 | null;
        rb_infinite__q(): 1 | -1 | null;

        divmod(divisor: number): [number, number];
        rb_divmod(divisor: number): [number, number];

        modulo(divisor: number): number;
        rb_modulo(divisor: number): number;

        toF(): number;
        rb_to_f(): number;

        toI(): number;
        rb_to_i(): number;

        div(divisor: number): number;
        rb_div(divisor: number): number;

        ceildiv(divisor: number): number;
        rb_ceildiv(divisor: number): number;

        remainder(divisor: number): number;
        rb_remainder(divisor: number): number;

        gcd(other: number): number;
        rb_gcd(other: number): number;

        lcm(other: number): number;
        rb_lcm(other: number): number;

        gcdlcm(other: number): [number, number];
        rb_gcdlcm(other: number): [number, number];

        chr(encoding?: string): string;
        rb_chr(encoding?: string): string;

        ord(): number;
        rb_ord(): number;

        next(): number;
        rb_next(): number;

        succ(): number;
        rb_succ(): number;

        pred(): number;
        rb_pred(): number;
    }
}

declare const NumberPatchName: 'Number';
export default NumberPatchName;
