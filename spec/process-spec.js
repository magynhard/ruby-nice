const Os = require('os');
const RubyNice = require('../src/ruby-nice/ruby-nice-class');
const Process = require('../src/ruby-nice/process');

function waitMs(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

describe('Process', function () {
    const spawned_pids = [];
    let orig_title;

    beforeEach(function () {
        orig_title = process.title;
    });

    afterEach(function () {
        process.title = orig_title;
        vi.restoreAllMocks();
        while (spawned_pids.length > 0) {
            const pid = spawned_pids.pop();
            try {
                process.kill(pid, 'SIGKILL');
            } catch {
                // already exited
            }
        }
    });

    describe('World 2 Node-only & constants invariants', function () {
        it('has no rb_ aliases on Process', function () {
            const props = Object.getOwnPropertyNames(Process);
            expect(props.some((p) => p.startsWith('rb_'))).toBe(false);
        });

        it('exposes required Ruby Process constants', function () {
            expect(Process.CLOCK_REALTIME).toBe(0);
            expect(Process.CLOCK_MONOTONIC).toBe(1);
            expect(Process.CLOCK_PROCESS_CPUTIME_ID).toBe(2);
            expect(Process.CLOCK_THREAD_CPUTIME_ID).toBe(3);
            expect(Process.WNOHANG).toBe(1);
            expect(Process.WUNTRACED).toBe(2);
            expect(Process.PRIO_PROCESS).toBe(0);
        });

        it('throws when not running in Node.js', function () {
            vi.spyOn(RubyNice, 'isRunningInNodeJs').mockReturnValue(false);
            expect(() => Process.pid()).toThrow('only be used when running with node js');
            expect(() => Process.times()).toThrow('only be used when running with node js');
            expect(() => Process.clockGettime(Process.CLOCK_MONOTONIC)).toThrow('only be used when running with node js');
        });
    });

    describe('Identity and title methods', function () {
        it('returns pid, ppid, and argv0 matching Node process', function () {
            expect(Process.pid()).toBe(process.pid);
            expect(Process.ppid()).toBe(process.ppid);
            expect(Process.argv0()).toBe(process.argv0);
        });

        it('sets and returns process title via setproctitle()', function () {
            expect(Process.setproctitle('ruby-nice-worker')).toBe('ruby-nice-worker');
            expect(process.title).toBe('ruby-nice-worker');
            expect(() => Process.setproctitle(123)).toThrow('TypeError');
        });
    });

    describe('UID, GID, and groups methods', function () {
        it('returns uid, euid, gid, egid, and groups on POSIX', function () {
            expect(Process.uid()).toBe(process.getuid());
            expect(Process.euid()).toBe(process.geteuid());
            expect(Process.gid()).toBe(process.getgid());
            expect(Process.egid()).toBe(process.getegid());
            expect(Process.groups()).toEqual(process.getgroups());
        });

        it('forwards setUid, setEuid, setGid, setEgid to process setters', function () {
            const suid = vi.spyOn(process, 'setuid').mockImplementation(() => {});
            const seuid = vi.spyOn(process, 'seteuid').mockImplementation(() => {});
            const sgid = vi.spyOn(process, 'setgid').mockImplementation(() => {});
            const segid = vi.spyOn(process, 'setegid').mockImplementation(() => {});

            expect(Process.setUid(1000)).toBe(1000);
            expect(Process.setEuid(1001)).toBe(1001);
            expect(Process.setGid(2000)).toBe(2000);
            expect(Process.setEgid(2001)).toBe(2001);

            expect(suid).toHaveBeenCalledWith(1000);
            expect(seuid).toHaveBeenCalledWith(1001);
            expect(sgid).toHaveBeenCalledWith(2000);
            expect(segid).toHaveBeenCalledWith(2001);
        });

        it('throws NotImplementedError when POSIX ID functions are missing (e.g. Windows)', function () {
            const saved = {
                getuid: process.getuid,
                geteuid: process.geteuid,
                getgid: process.getgid,
                getegid: process.getegid,
                setuid: process.setuid,
                seteuid: process.seteuid,
                setgid: process.setgid,
                setegid: process.setegid,
                getgroups: process.getgroups,
            };
            try {
                process.getuid = undefined;
                process.geteuid = undefined;
                process.getgid = undefined;
                process.getegid = undefined;
                process.setuid = undefined;
                process.seteuid = undefined;
                process.setgid = undefined;
                process.setegid = undefined;
                process.getgroups = undefined;

                expect(() => Process.uid()).toThrow('NotImplementedError');
                expect(() => Process.euid()).toThrow('NotImplementedError');
                expect(() => Process.gid()).toThrow('NotImplementedError');
                expect(() => Process.egid()).toThrow('NotImplementedError');
                expect(() => Process.setUid(0)).toThrow('NotImplementedError');
                expect(() => Process.setEuid(0)).toThrow('NotImplementedError');
                expect(() => Process.setGid(0)).toThrow('NotImplementedError');
                expect(() => Process.setEgid(0)).toThrow('NotImplementedError');
                expect(() => Process.groups()).toThrow('NotImplementedError');
            } finally {
                Object.assign(process, saved);
            }
        });
    });

    describe('Priority methods', function () {
        it('gets and sets priority for PRIO_PROCESS', function () {
            const current = Process.getpriority(Process.PRIO_PROCESS, 0);
            expect(typeof current).toBe('number');
            const spy = vi.spyOn(Os, 'setPriority').mockImplementation(() => {});
            expect(Process.setpriority(Process.PRIO_PROCESS, 0, current)).toBe(0);
            expect(spy).toHaveBeenCalledWith(0, current);
        });

        it('throws NotImplementedError for unsupported priority scopes', function () {
            expect(() => Process.getpriority(1, 0)).toThrow('NotImplementedError');
            expect(() => Process.setpriority(2, 0, 0)).toThrow('NotImplementedError');
        });
    });

    describe('Clock and times methods', function () {
        it('returns timestamps from clockGettime() across clocks and units', function () {
            const rt = Process.clockGettime(Process.CLOCK_REALTIME);
            expect(rt).toBeGreaterThan(1_000_000_000);

            expect(Process.clockGettime(Process.CLOCK_REALTIME, 'second')).toBeGreaterThan(1_000_000_000);
            expect(Process.clockGettime(Process.CLOCK_MONOTONIC, 'float_second')).toBeGreaterThan(0);
            expect(Process.clockGettime(Process.CLOCK_MONOTONIC, 'float_millisecond')).toBeGreaterThan(0);
            expect(Process.clockGettime(Process.CLOCK_MONOTONIC, 'millisecond')).toBeGreaterThanOrEqual(0);
            expect(Process.clockGettime(Process.CLOCK_MONOTONIC, 'float_microsecond')).toBeGreaterThan(0);
            expect(Process.clockGettime(Process.CLOCK_MONOTONIC, 'microsecond')).toBeGreaterThanOrEqual(0);
            expect(Process.clockGettime(Process.CLOCK_MONOTONIC, 'nanosecond')).toBeGreaterThan(0);
            expect(Process.clockGettime(Process.CLOCK_PROCESS_CPUTIME_ID)).toBeGreaterThanOrEqual(0);
            expect(Process.clockGettime(Process.CLOCK_THREAD_CPUTIME_ID)).toBeGreaterThanOrEqual(0);
        });

        it('returns resolutions from clockGetres() across clocks and units', function () {
            expect(Process.clockGetres(Process.CLOCK_REALTIME, 'millisecond')).toBe(1);
            expect(Process.clockGetres(Process.CLOCK_MONOTONIC, 'nanosecond')).toBe(1);
            expect(Process.clockGetres(Process.CLOCK_PROCESS_CPUTIME_ID, 'microsecond')).toBe(1);
            expect(Process.clockGetres(Process.CLOCK_THREAD_CPUTIME_ID, 'float_second')).toBeCloseTo(1e-6, 9);
        });

        it('throws Errno::EINVAL for unknown clock_id and ArgumentError for invalid unit', function () {
            expect(() => Process.clockGettime(999)).toThrow('Errno::EINVAL');
            expect(() => Process.clockGetres(999)).toThrow('Errno::EINVAL');
            expect(() => Process.clockGettime(Process.CLOCK_MONOTONIC, 'days')).toThrow('ArgumentError');
        });

        it('returns utime, stime, cutime, cstime from times()', function () {
            const t = Process.times();
            expect(typeof t.utime).toBe('number');
            expect(typeof t.stime).toBe('number');
            expect(t.utime).toBeGreaterThanOrEqual(0);
            expect(t.stime).toBeGreaterThanOrEqual(0);
            expect(t.cutime).toBe(0);
            expect(t.cstime).toBe(0);
        });
    });

    describe('kill()', function () {
        it('sends signal 0 / "0" to current process and returns pid count', function () {
            expect(Process.kill(0, Process.pid())).toBe(1);
            expect(Process.kill('0', Process.pid(), Process.pid())).toBe(2);
        });

        it('normalizes Ruby short signal names and sends signals to spawned children', async function () {
            const pid = Process.spawn('node', '-e', 'setTimeout(() => {}, 5000)');
            spawned_pids.push(pid);

            expect(Process.kill('TERM', pid)).toBe(1);
            for (let i = 0; i < 40; ++i) {
                const res = Process.waitpid2(pid, Process.WNOHANG);
                if (res !== null) {
                    expect(res[0]).toBe(pid);
                    expect(res[1].signaled).toBe(true);
                    expect(res[1].exited).toBe(false);
                    expect(res[1].termsig).toBe(Os.constants.signals.SIGTERM);
                    expect(res[1].exitstatus).toBeNull();
                    expect(res[1].success).toBeNull();
                    expect(Process.lastStatus()).toEqual(res[1]);
                    return;
                }
                await waitMs(25);
            }
            throw new Error('Timed out waiting for SIGTERM child exit');
        });

        it('throws ArgumentError or TypeError on invalid kill arguments', function () {
            expect(() => Process.kill('TERM')).toThrow('ArgumentError');
            expect(() => Process.kill('NO_SUCH_SIGNAL_XYZ', Process.pid())).toThrow('ArgumentError');
            expect(() => Process.kill(null, Process.pid())).toThrow('ArgumentError');
            expect(() => Process.kill(0, 'not_a_pid')).toThrow('TypeError');
        });
    });

    describe('spawn(), wait(), waitpid(), wait2(), waitpid2(), waitall(), detach(), exec(), lastStatus()', function () {
        it('executes commands synchronously via exec() and updates lastStatus()', function () {
            const code_ok = Process.exec('node -e "process.exit(0)"');
            expect(code_ok).toBe(0);
            expect(Process.lastStatus().exitstatus).toBe(0);
            expect(Process.lastStatus().exited).toBe(true);
            expect(Process.lastStatus().success).toBe(true);

            const code_opts = Process.exec('node -e "process.exit(0)"', { encoding: 'utf8' });
            expect(code_opts).toBe(0);

            const code_fail = Process.exec({ RUBY_NICE_ENV_TEST: '1' }, 'node', '-e', 'process.exit(7)');
            expect(code_fail).toBe(7);
            expect(Process.lastStatus().exitstatus).toBe(7);
            expect(Process.lastStatus().success).toBe(false);
        });

        it('spawns children with env/options and handles single-string commands and spawn errors', async function () {
            const p_single = Process.spawn({ RUBY_NICE_SPAWN_ENV: '1' }, 'node -e "process.exit(0)"', { stdio: 'ignore' });
            spawned_pids.push(p_single);
            expect(p_single).toBeGreaterThan(0);

            // Immediate wait(-1) while child is running returns null without deadlocking
            expect(Process.wait(-1)).toBeNull();

            // Nonexistent binary with explicit args (no shell) triggers error handler cleanly
            const bad_pid = Process.spawn('ruby_nice_nonexistent_binary_xyz_999', '--version');
            expect(bad_pid).toBeUndefined();

            let reaped = [];
            for (let i = 0; i < 100; ++i) {
                reaped = reaped.concat(Process.waitall());
                if (reaped.some(([pid]) => pid === p_single)) {
                    break;
                }
                await waitMs(25);
            }
            expect(reaped.some(([pid]) => pid === p_single)).toBe(true);
        });

        it('spawns children, returns null while running (non-blocking), and collects status once exited', async function () {
            const pid = Process.spawn('node', '-e', 'setTimeout(() => process.exit(5), 40)');
            spawned_pids.push(pid);
            expect(pid).toBeGreaterThan(0);

            // Immediate non-blocking check should return null without deadlocking
            expect(Process.waitpid(pid, Process.WNOHANG)).toBeNull();
            expect(Process.wait(pid)).toBeNull();

            let collected = null;
            for (let i = 0; i < 100; ++i) {
                collected = Process.wait2(pid);
                if (collected !== null) {
                    break;
                }
                await waitMs(25);
            }
            expect(collected).not.toBeNull();
            expect(collected[0]).toBe(pid);
            expect(collected[1].exitstatus).toBe(5);
            expect(collected[1].exited).toBe(true);
            expect(collected[1].signaled).toBe(false);
            expect(Process.lastStatus().pid).toBe(pid);

            // Waiting again for already reaped pid throws Errno::ECHILD
            expect(() => Process.waitpid(pid)).toThrow('Errno::ECHILD');
        });

        it('supports wait(-1) and waitall() for multiple spawned children', async function () {
            const p1 = Process.spawn('node', '-e', 'process.exit(0)');
            const p2 = Process.spawn('node', '-e', 'process.exit(3)');
            spawned_pids.push(p1, p2);

            let first = null;
            for (let i = 0; i < 100; ++i) {
                first = Process.wait();
                if (first !== null) {
                    break;
                }
                await waitMs(25);
            }
            expect([p1, p2]).toContain(first);

            let rest = [];
            for (let i = 0; i < 100; ++i) {
                rest = rest.concat(Process.waitall());
                if (rest.length >= 1) {
                    break;
                }
                await waitMs(25);
            }
            expect(rest.length).toBe(1);
            expect([p1, p2]).toContain(rest[0][0]);
            expect(rest[0][0]).not.toBe(first);
        });

        it('supports detach(pid) without throwing', async function () {
            const pid = Process.spawn('node', '-e', 'setTimeout(() => process.exit(0), 30)');
            spawned_pids.push(pid);
            const handle = Process.detach(pid);
            expect(handle.pid).toBe(pid);
            expect(handle.status).toBeNull();

            // Non-tracked pid detach returns { pid, status: null }
            expect(Process.detach(999999)).toEqual({ pid: 999999, status: null });

            let finished_handle = null;
            for (let i = 0; i < 100; ++i) {
                finished_handle = Process.detach(pid);
                if (finished_handle.status !== null) {
                    break;
                }
                await waitMs(25);
            }
            expect(finished_handle.pid).toBe(pid);
            expect(finished_handle.status).not.toBeNull();
            expect(finished_handle.status.exitstatus).toBe(0);
        });

        it('validates spawn/exec/wait/detach arguments and throws Errno::ECHILD when no child exists', function () {
            expect(() => Process.spawn()).toThrow('ArgumentError');
            expect(() => Process.spawn(123)).toThrow('TypeError');
            expect(() => Process.spawn('node', 123)).toThrow('TypeError');
            expect(() => Process.waitpid('bad')).toThrow('TypeError');
            expect(() => Process.waitpid(-1, 'bad')).toThrow('TypeError');
            expect(() => Process.detach('bad')).toThrow('TypeError');
            // Clear any exited children first, then expect Errno::ECHILD
            Process.waitall();
            expect(() => Process.waitpid()).toThrow('Errno::ECHILD');
            expect(() => Process.waitpid(999999)).toThrow('Errno::ECHILD');
        });
    });

    describe('exit(), exitBang(), and abort()', function () {
        it('calls process.exit with mapped codes in exit() and exitBang()', function () {
            const exit_spy = vi.spyOn(process, 'exit').mockImplementation(() => undefined);

            Process.exit();
            expect(exit_spy).toHaveBeenLastCalledWith(0);

            Process.exit(true);
            expect(exit_spy).toHaveBeenLastCalledWith(0);

            Process.exit(false);
            expect(exit_spy).toHaveBeenLastCalledWith(1);

            Process.exit(42);
            expect(exit_spy).toHaveBeenLastCalledWith(42);

            Process.exitBang(2);
            expect(exit_spy).toHaveBeenLastCalledWith(2);

            expect(() => Process.exit('bad')).toThrow('TypeError');
        });

        it('writes optional message to stderr and calls process.exit(1) in abort()', function () {
            const exit_spy = vi.spyOn(process, 'exit').mockImplementation(() => undefined);
            const err_spy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

            Process.abort('boom');
            expect(err_spy).toHaveBeenCalledWith('boom\n');
            expect(exit_spy).toHaveBeenLastCalledWith(1);

            err_spy.mockClear();
            Process.abort();
            expect(err_spy).not.toHaveBeenCalled();
            expect(exit_spy).toHaveBeenLastCalledWith(1);
        });
    });
});
