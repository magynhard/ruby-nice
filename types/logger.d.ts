export type LoggerLevel = number | 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL' | 'UNKNOWN' | 'ANY' | 'debug' | 'info' | 'warn' | 'error' | 'fatal' | 'unknown' | 'any';
export type LoggerFormatter = (severity: string, time: Date, progname: string | null, message: any) => string;
export type LoggerDevice = string | null | { write(msg: string): any };

export interface LoggerOptions {
    level?: LoggerLevel;
    progname?: string | null;
    datetime_format?: string | null;
    formatter?: LoggerFormatter | null;
}

export declare class Logger {
    static readonly DEBUG: 0;
    static readonly INFO: 1;
    static readonly WARN: 2;
    static readonly ERROR: 3;
    static readonly FATAL: 4;
    static readonly UNKNOWN: 5;
    static readonly SEV_LABEL: string[];

    constructor(logdev?: LoggerDevice, options?: LoggerOptions);
    static new(logdev?: LoggerDevice, options?: LoggerOptions): Logger;

    getLevel(): number;
    setLevel(level: LoggerLevel): number;
    getSevThreshold(): number;
    setSevThreshold(level: LoggerLevel): number;
    getProgname(): string | null;
    setProgname(name: string | null): string | null;
    getDatetimeFormat(): string | null;
    setDatetimeFormat(fmt: string | null): string | null;
    getFormatter(): LoggerFormatter | null;
    setFormatter(fn: LoggerFormatter | null): LoggerFormatter | null;

    isDebug(): boolean;
    isInfo(): boolean;
    isWarn(): boolean;
    isError(): boolean;
    isFatal(): boolean;

    debugBang(): number;
    infoBang(): number;
    warnBang(): number;
    errorBang(): number;
    fatalBang(): number;

    add(severity: LoggerLevel | null, message?: any, progname?: string | null, fn?: () => any): boolean;
    log(severity: LoggerLevel | null, message?: any, progname?: string | null, fn?: () => any): boolean;
    append(msg: string): number | null;
    debug(progname_or_msg?: any, fn?: () => any): boolean;
    info(progname_or_msg?: any, fn?: () => any): boolean;
    warn(progname_or_msg?: any, fn?: () => any): boolean;
    error(progname_or_msg?: any, fn?: () => any): boolean;
    fatal(progname_or_msg?: any, fn?: () => any): boolean;
    unknown(progname_or_msg?: any, fn?: () => any): boolean;
    withLevel<R>(temp_level: LoggerLevel, fn: () => R): R;
    reopen(logdev?: LoggerDevice): this;
    close(): null;
}

export default Logger;
