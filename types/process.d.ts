export type ProcessClockUnit =
    | 'float_second'
    | 'second'
    | 'float_millisecond'
    | 'millisecond'
    | 'float_microsecond'
    | 'microsecond'
    | 'nanosecond';

export interface ProcessTimes {
    utime: number;
    stime: number;
    cutime: number;
    cstime: number;
}

export interface ProcessStatus {
    pid: number;
    exitstatus: number | null;
    exited: boolean;
    signaled: boolean;
    termsig: number | null;
    success: boolean | null;
}

export interface ProcessDetachHandle {
    pid: number;
    status: ProcessStatus | null;
}

export interface ProcessSpawnOptions {
    cwd?: string;
    env?: Record<string, string | undefined>;
    stdio?: any;
    shell?: boolean | string;
    detached?: boolean;
    uid?: number;
    gid?: number;
    [key: string]: any;
}

export declare class Process {
    static readonly CLOCK_REALTIME: number;
    static readonly CLOCK_MONOTONIC: number;
    static readonly CLOCK_PROCESS_CPUTIME_ID: number;
    static readonly CLOCK_THREAD_CPUTIME_ID: number;
    static readonly WNOHANG: number;
    static readonly WUNTRACED: number;
    static readonly PRIO_PROCESS: number;

    static pid(): number;
    static ppid(): number;
    static argv0(): string;
    static setproctitle(title: string): string;

    static uid(): number;
    static euid(): number;
    static gid(): number;
    static egid(): number;
    static setUid(id: number | string): number | string;
    static setEuid(id: number | string): number | string;
    static setGid(id: number | string): number | string;
    static setEgid(id: number | string): number | string;
    static groups(): number[];

    static getpriority(which: number, who?: number): number;
    static setpriority(which: number, who: number, prio: number): number;

    static clockGettime(clock_id: number, unit?: ProcessClockUnit): number;
    static clockGetres(clock_id: number, unit?: ProcessClockUnit): number;
    static times(): ProcessTimes;

    static kill(signal: string | number, ...pids: number[]): number;
    static spawn(cmd: string, ...args: (string | ProcessSpawnOptions)[]): number;
    static spawn(env: Record<string, string | undefined>, cmd: string, ...args: (string | ProcessSpawnOptions)[]): number;
    static exec(cmd: string, ...args: (string | ProcessSpawnOptions)[]): number;
    static exec(env: Record<string, string | undefined>, cmd: string, ...args: (string | ProcessSpawnOptions)[]): number;

    static wait(pid?: number, flags?: number): number | null;
    static waitpid(pid?: number, flags?: number): number | null;
    static wait2(pid?: number, flags?: number): [number, ProcessStatus] | null;
    static waitpid2(pid?: number, flags?: number): [number, ProcessStatus] | null;
    static waitall(): [number, ProcessStatus][];
    static detach(pid: number): ProcessDetachHandle;

    static exit(status?: number | boolean): never;
    static exitBang(status?: number | boolean): never;
    static abort(msg?: string): never;
    static lastStatus(): ProcessStatus | null;
}

export default Process;
