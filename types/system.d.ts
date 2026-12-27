export interface RubyNiceSpawnSyncResult {
    pid: number;
    output: Array<Uint8Array | string | null>;
    stdout: Uint8Array | string | null;
    stderr: Uint8Array | string | null;
    status: number | null;
    signal: string | null;
    error?: Error;
}

export interface RubyNiceChildProcess {
    pid?: number;
    [key: string]: any;
}

export declare class System {
    static run(command: string): string;
    static system(command: string): number;
    static exec(command: string): RubyNiceSpawnSyncResult;
    static execDetached(command: string): RubyNiceChildProcess;
    static getUserName(): string;
}

export default System;
