//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var ChildProcess = require('child_process');
    var Os = require('os');
    var Typifier = require('typifier');
    var System = require('./system');
}
//<!-- /MODULE -->//

const _tracked_children = new Map();
let _last_process_status = null;

const NS_PER_SECOND = BigInt(1000000000);
const NS_PER_MILLISECOND = BigInt(1000000);
const NS_PER_MICROSECOND = BigInt(1000);
const NS_ONE = BigInt(1);

/**
 * Convert a nanosecond BigInt to the requested Ruby clock unit.
 *
 * @param {bigint} ns
 * @param {string} unit
 * @returns {number}
 * @private
 */
function _convertClockUnit(ns, unit) {
    switch (unit) {
        case 'float_second':
            return Number(ns) / 1e9;
        case 'second':
            return Number(ns / NS_PER_SECOND);
        case 'float_millisecond':
            return Number(ns) / 1e6;
        case 'millisecond':
            return Number(ns / NS_PER_MILLISECOND);
        case 'float_microsecond':
            return Number(ns) / 1e3;
        case 'microsecond':
            return Number(ns / NS_PER_MICROSECOND);
        case 'nanosecond':
            return Number(ns);
        default:
            throw new Error(`ArgumentError (unexpected unit: ${unit})`);
    }
}

/**
 * Resolve a signal name or number into a Node.js `process.kill` signal argument.
 *
 * @param {string|number} signal
 * @returns {string|number}
 * @private
 */
function _normalizeSignal(signal) {
    if (Typifier.isNumber(signal) && Number.isInteger(signal)) {
        return signal;
    }
    if (Typifier.isString(signal) && signal.length > 0) {
        const trimmed = signal.trim().toUpperCase();
        if (trimmed === '0') {
            return 0;
        }
        const sig_name = trimmed.startsWith('SIG') ? trimmed : `SIG${trimmed}`;
        if (Os.constants && Os.constants.signals && Object.prototype.hasOwnProperty.call(Os.constants.signals, sig_name)) {
            return sig_name;
        }
        throw new Error(`ArgumentError (unsupported signal ${signal})`);
    }
    throw new Error('ArgumentError (bad signal type)');
}

/**
 * Build a Ruby-like Process::Status object.
 *
 * @param {number} pid
 * @param {number|null} exit_code
 * @param {string|null} signal_name
 * @returns {{pid: number, exitstatus: number|null, exited: boolean, signaled: boolean, termsig: number|null, success: boolean|null}}
 * @private
 */
function _buildStatus(pid, exit_code, signal_name) {
    const signaled = Boolean(signal_name);
    const exited = !signaled && exit_code !== null;
    const exitstatus = exited ? exit_code : null;
    const termsig = (signaled && Os.constants && Os.constants.signals && Object.prototype.hasOwnProperty.call(Os.constants.signals, signal_name))
        ? Os.constants.signals[signal_name]
        : null;
    const success = exited ? (exit_code === 0) : null;
    return {
        pid,
        exitstatus,
        exited,
        signaled,
        termsig,
        success,
    };
}

/**
 * Parse Ruby-style `spawn`/`exec` arguments: `([env], cmd, ...args, [options])`.
 *
 * @param {Array} raw_args
 * @returns {{env: Object|undefined, cmd: string, args: string[], options: Object, single_string: boolean}}
 * @private
 */
function _parseCommandArgs(raw_args) {
    if (!raw_args || raw_args.length === 0) {
        throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1+))');
    }
    let idx = 0;
    let env;
    if (Typifier.isObject(raw_args[0])) {
        env = raw_args[0];
        idx = 1;
    }
    if (idx >= raw_args.length || !Typifier.isString(raw_args[idx]) || raw_args[idx].length === 0) {
        throw new Error('TypeError (no implicit conversion into String)');
    }
    const cmd = raw_args[idx++];
    let options = {};
    let end = raw_args.length;
    if (end > idx && Typifier.isObject(raw_args[end - 1])) {
        options = { ...raw_args[end - 1] };
        end -= 1;
    }
    const cmd_args = [];
    for (let i = idx; i < end; ++i) {
        if (!Typifier.isString(raw_args[i])) {
            throw new Error('TypeError (no implicit conversion into String)');
        }
        cmd_args.push(raw_args[i]);
    }
    const single_string = (cmd_args.length === 0);
    return { env, cmd, args: cmd_args, options, single_string };
}

/**
 * Process class port of Ruby's `Process` module.
 *
 * For Node.js only, does not work inside a browser.
 */
class Process {
    /**
     * Return the process ID of the current Node.js process.
     *
     * @example
     * Process.pid();
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-pid
     */
    static pid() {
        RubyNice.ensureRunningInNodeJs();
        return process.pid;
    }

    /**
     * Return the process ID of the parent process.
     *
     * @example
     * Process.ppid();
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-ppid
     */
    static ppid() {
        RubyNice.ensureRunningInNodeJs();
        return process.ppid;
    }

    /**
     * Return the original `argv[0]` value passed when Node.js started.
     *
     * @example
     * Process.argv0();
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-argv0
     */
    static argv0() {
        RubyNice.ensureRunningInNodeJs();
        return process.argv0;
    }

    /**
     * Set the process title (`process.title`) and return `title`.
     *
     * @example
     * Process.setproctitle('my-worker');
     *
     * @param {string} title
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-setproctitle
     */
    static setproctitle(title) {
        RubyNice.ensureRunningInNodeJs();
        if (!Typifier.isString(title)) {
            throw new Error('TypeError (no implicit conversion into String)');
        }
        process.title = title;
        return title;
    }

    /**
     * Return the real user ID of this process (POSIX only).
     *
     * @example
     * Process.uid();
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-uid
     */
    static uid() {
        RubyNice.ensureRunningInNodeJs();
        if (typeof process.getuid !== 'function') {
            throw new Error('NotImplementedError (uid() function is unimplemented on this machine)');
        }
        return process.getuid();
    }

    /**
     * Return the effective user ID of this process (POSIX only).
     *
     * @example
     * Process.euid();
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-euid
     */
    static euid() {
        RubyNice.ensureRunningInNodeJs();
        if (typeof process.geteuid !== 'function') {
            throw new Error('NotImplementedError (euid() function is unimplemented on this machine)');
        }
        return process.geteuid();
    }

    /**
     * Return the real group ID of this process (POSIX only).
     *
     * @example
     * Process.gid();
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-gid
     */
    static gid() {
        RubyNice.ensureRunningInNodeJs();
        if (typeof process.getgid !== 'function') {
            throw new Error('NotImplementedError (gid() function is unimplemented on this machine)');
        }
        return process.getgid();
    }

    /**
     * Return the effective group ID of this process (POSIX only).
     *
     * @example
     * Process.egid();
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-egid
     */
    static egid() {
        RubyNice.ensureRunningInNodeJs();
        if (typeof process.getegid !== 'function') {
            throw new Error('NotImplementedError (egid() function is unimplemented on this machine)');
        }
        return process.getegid();
    }

    /**
     * Set the real user ID of this process (POSIX only).
     *
     * @example
     * Process.setUid(1000);
     *
     * @param {number|string} id
     * @returns {number|string}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-uid-3D
     */
    static setUid(id) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof process.setuid !== 'function') {
            throw new Error('NotImplementedError (setuid() function is unimplemented on this machine)');
        }
        process.setuid(id);
        return id;
    }

    /**
     * Set the effective user ID of this process (POSIX only).
     *
     * @example
     * Process.setEuid(1000);
     *
     * @param {number|string} id
     * @returns {number|string}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-euid-3D
     */
    static setEuid(id) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof process.seteuid !== 'function') {
            throw new Error('NotImplementedError (seteuid() function is unimplemented on this machine)');
        }
        process.seteuid(id);
        return id;
    }

    /**
     * Set the real group ID of this process (POSIX only).
     *
     * @example
     * Process.setGid(1000);
     *
     * @param {number|string} id
     * @returns {number|string}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-gid-3D
     */
    static setGid(id) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof process.setgid !== 'function') {
            throw new Error('NotImplementedError (setgid() function is unimplemented on this machine)');
        }
        process.setgid(id);
        return id;
    }

    /**
     * Set the effective group ID of this process (POSIX only).
     *
     * @example
     * Process.setEgid(1000);
     *
     * @param {number|string} id
     * @returns {number|string}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-egid-3D
     */
    static setEgid(id) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof process.setegid !== 'function') {
            throw new Error('NotImplementedError (setegid() function is unimplemented on this machine)');
        }
        process.setegid(id);
        return id;
    }

    /**
     * Return an array of supplementary group IDs for this process (POSIX only).
     *
     * @example
     * Process.groups();
     *
     * @returns {number[]}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-groups
     */
    static groups() {
        RubyNice.ensureRunningInNodeJs();
        if (typeof process.getgroups !== 'function') {
            throw new Error('NotImplementedError (groups() function is unimplemented on this machine)');
        }
        return process.getgroups();
    }

    /**
     * Return the scheduling priority for `who` (only `Process.PRIO_PROCESS` is supported in Node.js).
     *
     * **Difference to Ruby:** Only `Process.PRIO_PROCESS` is supported because Node.js `os.getPriority()`
     * only exposes per-PID priority.
     *
     * @example
     * Process.getpriority(Process.PRIO_PROCESS, 0);
     *
     * @param {number} which
     * @param {number} [who=0]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-getpriority
     */
    static getpriority(which, who = 0) {
        const self = Process;
        RubyNice.ensureRunningInNodeJs();
        if (which !== self.PRIO_PROCESS) {
            throw new Error('NotImplementedError (only Process.PRIO_PROCESS is supported in Node.js)');
        }
        return Os.getPriority(who);
    }

    /**
     * Set the scheduling priority for `who` (only `Process.PRIO_PROCESS` is supported in Node.js).
     *
     * **Difference to Ruby:** Only `Process.PRIO_PROCESS` is supported because Node.js `os.setPriority()`
     * only exposes per-PID priority.
     *
     * @example
     * Process.setpriority(Process.PRIO_PROCESS, 0, 0);
     *
     * @param {number} which
     * @param {number} who
     * @param {number} prio
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-setpriority
     */
    static setpriority(which, who, prio) {
        const self = Process;
        RubyNice.ensureRunningInNodeJs();
        if (which !== self.PRIO_PROCESS) {
            throw new Error('NotImplementedError (only Process.PRIO_PROCESS is supported in Node.js)');
        }
        Os.setPriority(who, prio);
        return 0;
    }

    /**
     * Return a timestamp from the specified clock in the requested unit.
     *
     * **Difference to Ruby:** Uses Node.js timers (`Date.now()`, `process.hrtime.bigint()`, and
     * `process.cpuUsage()` for both `CLOCK_PROCESS_CPUTIME_ID` and `CLOCK_THREAD_CPUTIME_ID`).
     *
     * @example
     * Process.clockGettime(Process.CLOCK_MONOTONIC);
     * Process.clockGettime(Process.CLOCK_REALTIME, 'millisecond');
     *
     * @param {number} clock_id
     * @param {string} [unit='float_second']
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-clock_gettime
     */
    static clockGettime(clock_id, unit = 'float_second') {
        const self = Process;
        RubyNice.ensureRunningInNodeJs();
        let ns;
        if (clock_id === self.CLOCK_REALTIME) {
            ns = BigInt(Date.now()) * NS_PER_MILLISECOND;
        } else if (clock_id === self.CLOCK_MONOTONIC) {
            ns = process.hrtime.bigint();
        } else if (clock_id === self.CLOCK_PROCESS_CPUTIME_ID || clock_id === self.CLOCK_THREAD_CPUTIME_ID) {
            const usage = process.cpuUsage();
            ns = BigInt(usage.user + usage.system) * NS_PER_MICROSECOND;
        } else {
            throw new Error('Errno::EINVAL (Invalid argument)');
        }
        return _convertClockUnit(ns, unit);
    }

    /**
     * Return the resolution of the specified clock in the requested unit.
     *
     * **Difference to Ruby:** Resolution values are derived from Node.js timer APIs (1 ms for
     * `CLOCK_REALTIME`, 1 ns for `CLOCK_MONOTONIC`, 1 us for CPU clocks).
     *
     * @example
     * Process.clockGetres(Process.CLOCK_MONOTONIC);
     *
     * @param {number} clock_id
     * @param {string} [unit='float_second']
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-clock_getres
     */
    static clockGetres(clock_id, unit = 'float_second') {
        const self = Process;
        RubyNice.ensureRunningInNodeJs();
        let ns;
        if (clock_id === self.CLOCK_REALTIME) {
            ns = NS_PER_MILLISECOND;
        } else if (clock_id === self.CLOCK_MONOTONIC) {
            ns = NS_ONE;
        } else if (clock_id === self.CLOCK_PROCESS_CPUTIME_ID || clock_id === self.CLOCK_THREAD_CPUTIME_ID) {
            ns = NS_PER_MICROSECOND;
        } else {
            throw new Error('Errno::EINVAL (Invalid argument)');
        }
        return _convertClockUnit(ns, unit);
    }

    /**
     * Return CPU usage times for the current process in seconds (`{ utime, stime, cutime, cstime }`).
     *
     * **Difference to Ruby:** Returns a plain object instead of `Process::Tms`, and `cutime`/`cstime`
     * are `0` because Node.js `process.cpuUsage()` does not report reaped child CPU times.
     *
     * @example
     * const t = Process.times();
     * console.log(t.utime, t.stime);
     *
     * @returns {{utime: number, stime: number, cutime: number, cstime: number}}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-times
     */
    static times() {
        RubyNice.ensureRunningInNodeJs();
        const usage = process.cpuUsage();
        return {
            utime: usage.user / 1e6,
            stime: usage.system / 1e6,
            cutime: 0,
            cstime: 0,
        };
    }

    /**
     * Send a signal to one or more processes and return the number of signaled PIDs.
     *
     * @example
     * Process.kill(0, Process.pid()); // => 1
     *
     * @param {string|number} signal
     * @param {...number} pids
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-kill
     */
    static kill(signal, ...pids) {
        RubyNice.ensureRunningInNodeJs();
        if (pids.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2+))');
        }
        const normalized_signal = _normalizeSignal(signal);
        for (const pid of pids) {
            if (!Typifier.isNumber(pid) || !Number.isInteger(pid)) {
                throw new Error('TypeError (no implicit conversion into Integer)');
            }
            process.kill(pid, normalized_signal);
        }
        return pids.length;
    }

    /**
     * Spawn a child process asynchronously, track it for `wait`/`waitpid`/`detach`, and return its PID.
     *
     * **Difference to Ruby:** Uses Node.js `child_process.spawn` and tracks the child handle in memory
     * so `wait`/`waitpid` can inspect completion without blocking Node's single-threaded event loop.
     *
     * @example
     * const pid = Process.spawn('node', '-e', 'process.exit(0)');
     *
     * @param {...(string|Object)} raw_args
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-spawn
     */
    static spawn(...raw_args) {
        RubyNice.ensureRunningInNodeJs();
        const parsed = _parseCommandArgs(raw_args);
        const spawn_options = {
            ...parsed.options,
        };
        if (parsed.env) {
            spawn_options.env = { ...process.env, ...parsed.env };
        }
        if (parsed.single_string && typeof spawn_options.shell === 'undefined') {
            spawn_options.shell = true;
        }
        if (typeof spawn_options.stdio === 'undefined') {
            spawn_options.stdio = 'ignore';
        }
        const child = ChildProcess.spawn(parsed.cmd, parsed.args, spawn_options);
        const pid = child.pid;
        const entry = {
            pid,
            child,
            exited: false,
            status: null,
            detached: false,
        };
        if (typeof pid === 'number' && pid > 0) {
            _tracked_children.set(pid, entry);
        }
        child.once('exit', (code, signal_name) => {
            entry.exited = true;
            entry.status = _buildStatus(pid || 0, code, signal_name);
        });
        child.once('error', () => {
            if (!entry.exited) {
                entry.exited = true;
                entry.status = _buildStatus(pid || 0, 127, null);
            }
        });
        return pid;
    }

    /**
     * Execute a command synchronously, update `Process.lastStatus()`, and return the exit status code.
     *
     * **Difference to Ruby:** Node.js cannot replace the current process via `execve(2)`, so
     * `Process.exec()` runs synchronously via `System.exec()` / `child_process.spawnSync()`, updates
     * `Process.lastStatus()`, and returns the numeric exit status.
     *
     * @example
     * const code = Process.exec('node', '-e', 'process.exit(0)');
     *
     * @param {...(string|Object)} raw_args
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-exec
     */
    static exec(...raw_args) {
        RubyNice.ensureRunningInNodeJs();
        const parsed = _parseCommandArgs(raw_args);
        let result;
        if (parsed.single_string && !parsed.env && Object.keys(parsed.options).length === 0) {
            result = System.exec(parsed.cmd);
        } else {
            const sync_options = { ...parsed.options };
            if (parsed.env) {
                sync_options.env = { ...process.env, ...parsed.env };
            }
            if (parsed.single_string && typeof sync_options.shell === 'undefined') {
                sync_options.shell = true;
            }
            result = ChildProcess.spawnSync(parsed.cmd, parsed.args, sync_options);
        }
        const status_code = result.status !== null && typeof result.status !== 'undefined' ? result.status : (result.error ? 127 : 0);
        _last_process_status = _buildStatus(result.pid || 0, result.status, result.signal || null);
        return status_code;
    }

    /**
     * Wait for a tracked child process (alias for `waitpid()`).
     *
     * **Difference to Ruby:** Non-blocking check against tracked children spawned via `Process.spawn()`
     * so Node's single-threaded event loop never deadlocks; returns `null` if the child is still running.
     *
     * @example
     * Process.wait(pid, Process.WNOHANG);
     *
     * @param {number} [pid=-1]
     * @param {number} [flags=0]
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-wait
     */
    static wait(pid = -1, flags = 0) {
        const self = Process;
        RubyNice.ensureRunningInNodeJs();
        return self.waitpid(pid, flags);
    }

    /**
     * Wait for a specific tracked child process (or any tracked child when `pid === -1`) and return its PID.
     *
     * **Difference to Ruby:** Performs a non-blocking check against tracked children spawned via
     * `Process.spawn()` so Node's single-threaded event loop never deadlocks; returns `null` if the child
     * has not yet emitted `'exit'`.
     *
     * @example
     * Process.waitpid(pid, Process.WNOHANG);
     *
     * @param {number} [pid=-1]
     * @param {number} [flags=0]
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-waitpid
     */
    static waitpid(pid = -1, flags = 0) {
        const self = Process;
        RubyNice.ensureRunningInNodeJs();
        const pair = self.waitpid2(pid, flags);
        return pair === null ? null : pair[0];
    }

    /**
     * Wait for a tracked child process and return `[pid, status]` (alias for `waitpid2()`).
     *
     * **Difference to Ruby:** Non-blocking check against tracked children spawned via `Process.spawn()`
     * so Node's single-threaded event loop never deadlocks; returns `null` if still running.
     *
     * @example
     * Process.wait2(pid, Process.WNOHANG);
     *
     * @param {number} [pid=-1]
     * @param {number} [flags=0]
     * @returns {Array|null}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-wait2
     */
    static wait2(pid = -1, flags = 0) {
        const self = Process;
        RubyNice.ensureRunningInNodeJs();
        return self.waitpid2(pid, flags);
    }

    /**
     * Wait for a specific tracked child process (or any tracked child when `pid === -1`) and return `[pid, status]`.
     *
     * **Difference to Ruby:** Performs a non-blocking check against tracked children spawned via
     * `Process.spawn()` so Node's single-threaded event loop never deadlocks; returns `null` if the child
     * has not yet emitted `'exit'`.
     *
     * @example
     * const pair = Process.waitpid2(pid, Process.WNOHANG);
     *
     * @param {number} [pid=-1]
     * @param {number} [flags=0]
     * @returns {Array|null}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-waitpid2
     */
    static waitpid2(pid = -1, flags = 0) {
        const self = Process;
        RubyNice.ensureRunningInNodeJs();
        if (!Typifier.isNumber(pid) || !Number.isInteger(pid)) {
            throw new Error('TypeError (no implicit conversion into Integer)');
        }
        if (!Typifier.isNumber(flags) || !Number.isInteger(flags)) {
            throw new Error('TypeError (no implicit conversion into Integer)');
        }
        const _nohang = (flags & self.WNOHANG) !== 0;
        if (pid === -1 || pid === 0) {
            if (_tracked_children.size === 0) {
                throw new Error('Errno::ECHILD (No child processes)');
            }
            for (const [child_pid, entry] of _tracked_children.entries()) {
                if (entry.exited) {
                    _tracked_children.delete(child_pid);
                    _last_process_status = entry.status;
                    return [child_pid, entry.status];
                }
            }
            return null;
        }
        const entry = _tracked_children.get(pid);
        if (!entry) {
            throw new Error('Errno::ECHILD (No child processes)');
        }
        if (!entry.exited) {
            // Avoid deadlocking Node's single-threaded event loop regardless of WNOHANG
            void _nohang;
            return null;
        }
        _tracked_children.delete(pid);
        _last_process_status = entry.status;
        return [pid, entry.status];
    }

    /**
     * Collect all exited tracked child processes and return an array of `[pid, status]` pairs.
     *
     * **Difference to Ruby:** Non-blocking; returns only tracked children that have already exited.
     *
     * @example
     * Process.waitall();
     *
     * @returns {Array<Array>}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-waitall
     */
    static waitall() {
        RubyNice.ensureRunningInNodeJs();
        const collected = [];
        for (const [child_pid, entry] of _tracked_children.entries()) {
            if (entry.exited) {
                _tracked_children.delete(child_pid);
                _last_process_status = entry.status;
                collected.push([child_pid, entry.status]);
            }
        }
        return collected;
    }

    /**
     * Detach a child process spawned by `Process.spawn()` so the parent does not need to wait on it.
     *
     * **Difference to Ruby:** Calls `child.unref()` and returns `{ pid, status }` instead of a Ruby `Thread`.
     *
     * @example
     * const handle = Process.detach(pid);
     *
     * @param {number} pid
     * @returns {{pid: number, status: Object|null}}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-detach
     */
    static detach(pid) {
        RubyNice.ensureRunningInNodeJs();
        if (!Typifier.isNumber(pid) || !Number.isInteger(pid)) {
            throw new Error('TypeError (no implicit conversion into Integer)');
        }
        const entry = _tracked_children.get(pid);
        if (!entry) {
            return { pid, status: null };
        }
        entry.detached = true;
        if (entry.child && typeof entry.child.unref === 'function') {
            entry.child.unref();
        }
        const status = entry.exited ? entry.status : null;
        if (entry.exited) {
            _tracked_children.delete(pid);
        }
        return { pid, status };
    }

    /**
     * Terminate the current Node.js process with the given exit status (`0` by default).
     *
     * @example
     * Process.exit(0);
     *
     * @param {number|boolean} [status=0]
     * @returns {never}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-exit
     */
    static exit(status = 0) {
        RubyNice.ensureRunningInNodeJs();
        let code = 0;
        if (status === true) {
            code = 0;
        } else if (status === false) {
            code = 1;
        } else if (Typifier.isNumber(status)) {
            code = Math.trunc(status);
        } else {
            throw new Error('TypeError (no implicit conversion into Integer)');
        }
        return process.exit(code);
    }

    /**
     * Immediately terminate the current Node.js process with the given exit status (`0` by default).
     *
     * **Difference to Ruby:** In Node.js, `exitBang()` delegates to `process.exit()` and does not
     * provide a separate `Kernel#at_exit` bypass mechanism.
     *
     * @example
     * Process.exitBang(1);
     *
     * @param {number|boolean} [status=0]
     * @returns {never}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-exit-21
     */
    static exitBang(status = 0) {
        const self = Process;
        RubyNice.ensureRunningInNodeJs();
        return self.exit(status);
    }

    /**
     * Print an optional error message to `stderr` and terminate the process with exit code `1`.
     *
     * @example
     * Process.abort('fatal error');
     *
     * @param {string} [msg]
     * @returns {never}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-abort
     */
    static abort(msg) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof msg !== 'undefined' && msg !== null) {
            process.stderr.write(`${String(msg)}\n`);
        }
        return process.exit(1);
    }

    /**
     * Return the status of the last completed child process from `exec`/`wait`/`waitpid`, or `null`.
     *
     * @example
     * Process.lastStatus();
     *
     * @returns {{pid: number, exitstatus: number|null, exited: boolean, signaled: boolean, termsig: number|null, success: boolean|null}|null}
     * @see https://docs.ruby-lang.org/en/4.0/Process.html#method-c-last_status
     */
    static lastStatus() {
        RubyNice.ensureRunningInNodeJs();
        return _last_process_status;
    }
}

Process.CLOCK_REALTIME = 0;
Process.CLOCK_MONOTONIC = 1;
Process.CLOCK_PROCESS_CPUTIME_ID = 2;
Process.CLOCK_THREAD_CPUTIME_ID = 3;
Process.WNOHANG = 1;
Process.WUNTRACED = 2;
Process.PRIO_PROCESS = 0;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Process;
}
//<!-- /MODULE -->//
