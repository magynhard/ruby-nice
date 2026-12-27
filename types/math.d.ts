export declare class RubyNiceMath {
    static readonly E: number;
    static readonly PI: number;
    static acos(x: number): number;
    static acosh(x: number): number;
    static asin(x: number): number;
    static asinh(x: number): number;
    static atan(x: number): number;
    static atan2(y: number, x: number): number;
    static atanh(x: number): number;
    static cbrt(x: number): number;
    static cos(x: number): number;
    static cosh(x: number): number;
    static erf(x: number): number;
    static erfc(x: number): number;
    static exp(x: number): number;
    static expm1(x: number): number;
    static frexp(x: number): [number, number];
    static gamma(x: number): number;
    static hypot(x: number, y: number): number;
    static ldexp(fraction: number, exponent: number): number;
    static lgamma(x: number): [number, number];
    static log(x: number, base?: number): number;
    static log10(x: number): number;
    static log1p(x: number): number;
    static log2(x: number): number;
    static sin(x: number): number;
    static sinh(x: number): number;
    static sqrt(x: number): number;
    static tan(x: number): number;
    static tanh(x: number): number;
}

declare global {
    interface Math {
        erf(x: number): number;
        erfc(x: number): number;
        frexp(x: number): [number, number];
        gamma(x: number): number;
        ldexp(fraction: number, exponent: number): number;
        lgamma(x: number): [number, number];

        rb_acos(x: number): number;
        rb_acosh(x: number): number;
        rb_asin(x: number): number;
        rb_asinh(x: number): number;
        rb_atan(x: number): number;
        rb_atan2(y: number, x: number): number;
        rb_atanh(x: number): number;
        rb_cbrt(x: number): number;
        rb_cos(x: number): number;
        rb_cosh(x: number): number;
        rb_erf(x: number): number;
        rb_erfc(x: number): number;
        rb_exp(x: number): number;
        rb_expm1(x: number): number;
        rb_frexp(x: number): [number, number];
        rb_gamma(x: number): number;
        rb_hypot(x: number, y: number): number;
        rb_ldexp(fraction: number, exponent: number): number;
        rb_lgamma(x: number): [number, number];
        rb_log(x: number, base?: number): number;
        rb_log10(x: number): number;
        rb_log1p(x: number): number;
        rb_log2(x: number): number;
        rb_sin(x: number): number;
        rb_sinh(x: number): number;
        rb_sqrt(x: number): number;
        rb_tan(x: number): number;
        rb_tanh(x: number): number;
    }
}

export default RubyNiceMath;
