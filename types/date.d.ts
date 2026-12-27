declare global {
    interface Date {
        isSunday(): boolean;
        rb_sunday__q(): boolean;

        isMonday(): boolean;
        rb_monday__q(): boolean;

        isTuesday(): boolean;
        rb_tuesday__q(): boolean;

        isWednesday(): boolean;
        rb_wednesday__q(): boolean;

        isThursday(): boolean;
        rb_thursday__q(): boolean;

        isFriday(): boolean;
        rb_friday__q(): boolean;

        isSaturday(): boolean;
        rb_saturday__q(): boolean;

        isUtc(): boolean;
        rb_utc__q(): boolean;
        rb_gmt__q(): boolean;

        isDst(): boolean;
        rb_dst__q(): boolean;
        rb_isdst(): boolean;

        isLeap(): boolean;
        rb_leap__q(): boolean;

        isGregorian(): boolean;
        rb_gregorian__q(): boolean;

        isJulian(): boolean;
        rb_julian__q(): boolean;

        strftime(format: string): string;
        rb_strftime(format: string): string;

        iso8601(fraction_digits?: number): string;
        rb_iso8601(fraction_digits?: number): string;
        rb_xmlschema(fraction_digits?: number): string;
        rb_rfc3339(fraction_digits?: number): string;

        rfc2822(): string;
        rb_rfc2822(): string;
        rb_rfc822(): string;

        httpdate(): string;
        rb_httpdate(): string;

        asctime(): string;
        rb_asctime(): string;
        rb_ctime(): string;

        toS(): string;
        rb_to_s(): string;

        jisx0301(): string;
        rb_jisx0301(): string;

        toI(): number;
        rb_to_i(): number;
        rb_tv_sec(): number;

        toF(): number;
        rb_to_f(): number;

        toA(): [number, number, number, number, number, number, number, number, boolean, string | null];
        rb_to_a(): [number, number, number, number, number, number, number, number, boolean, string | null];

        toDate(): Date;
        rb_to_date(): Date;
        rb_to_time(): Date;

        getMon(): number;
        rb_mon(): number;
        rb_month(): number;

        getMday(): number;
        rb_day(): number;
        rb_mday(): number;

        rb_year(): number;

        getHour(): number;
        rb_hour(): number;

        getMin(): number;
        rb_min(): number;

        getSec(): number;
        rb_sec(): number;

        getWday(): number;
        rb_wday(): number;

        getYday(): number;
        rb_yday(): number;

        getUsec(): number;
        rb_usec(): number;
        rb_tv_usec(): number;

        getNsec(): number;
        rb_nsec(): number;
        rb_tv_nsec(): number;

        getSubsec(): number;
        rb_subsec(): number;

        getUtcOffset(): number;
        rb_utc_offset(): number;
        rb_gmt_offset(): number;
        rb_gmtoff(): number;

        getZone(): string | null;
        rb_zone(): string | null;

        getCwday(): number;
        rb_cwday(): number;

        getCweek(): number;
        rb_cweek(): number;

        getCwyear(): number;
        rb_cwyear(): number;

        getJd(): number;
        rb_jd(): number;

        getMjd(): number;
        rb_mjd(): number;

        getLd(): number;
        rb_ld(): number;

        getDayFraction(): number;
        rb_day_fraction(): number;

        getAjd(): number;
        rb_ajd(): number;

        getAmjd(): number;
        rb_amjd(): number;

        round(ndigits?: number): Date;
        rb_round(ndigits?: number): Date;

        floor(ndigits?: number): Date;
        rb_floor(ndigits?: number): Date;

        ceil(ndigits?: number): Date;
        rb_ceil(ndigits?: number): Date;

        utc(): this;
        rb_utc(): this;
        rb_gmtime(): this;

        getutc(): Date;
        rb_getutc(): Date;
        rb_getgm(): Date;

        localtime(utc_offset?: string | number | null): this;
        rb_localtime(utc_offset?: string | number | null): this;

        getlocal(utc_offset?: string | number | null): Date;
        rb_getlocal(utc_offset?: string | number | null): Date;

        nextDay(n?: number): Date;
        rb_next_day(n?: number): Date;

        prevDay(n?: number): Date;
        rb_prev_day(n?: number): Date;

        nextMonth(n?: number): Date;
        rb_next_month(n?: number): Date;

        prevMonth(n?: number): Date;
        rb_prev_month(n?: number): Date;

        nextYear(n?: number): Date;
        rb_next_year(n?: number): Date;

        prevYear(n?: number): Date;
        rb_prev_year(n?: number): Date;

        succ(): Date;
        rb_succ(): Date;
        rb_next(): Date;

        upto(limit: Date, loop_function: (date: Date) => any): this;
        rb_upto(limit: Date, loop_function: (date: Date) => any): this;

        downto(limit: Date, loop_function: (date: Date) => any): this;
        rb_downto(limit: Date, loop_function: (date: Date) => any): this;

        step(limit: Date, loop_function: (date: Date) => any): this;
        step(limit: Date, step_days: number, loop_function: (date: Date) => any): this;
        rb_step(limit: Date, loop_function: (date: Date) => any): this;
        rb_step(limit: Date, step_days: number, loop_function: (date: Date) => any): this;
    }
}

declare const DatePatchName: 'Date';
export default DatePatchName;
