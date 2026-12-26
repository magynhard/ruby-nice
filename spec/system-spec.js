const ChildProcess = require('child_process');
const Os = require('os');
const system_module_path = require.resolve('../src/ruby-nice/system.js');
let System = require('../src/ruby-nice/system.js');

describe('System', function () {
    let had_user;
    let orig_user;
    let had_username;
    let orig_username;
    const spawned_children = [];

    beforeEach(function () {
        had_user = Object.hasOwn(process.env, 'USER');
        orig_user = process.env.USER;
        had_username = Object.hasOwn(process.env, 'USERNAME');
        orig_username = process.env.USERNAME;
    });

    afterEach(function () {
        vi.restoreAllMocks();
        vi.resetModules();
        delete require.cache[system_module_path];
        System = require('../src/ruby-nice/system.js');

        if (had_user) {
            process.env.USER = orig_user;
        } else {
            delete process.env.USER;
        }
        if (had_username) {
            process.env.USERNAME = orig_username;
        } else {
            delete process.env.USERNAME;
        }

        while (spawned_children.length > 0) {
            const child = spawned_children.pop();
            if (child && child.pid && child.exitCode === null && child.signalCode === null) {
                try {
                    process.kill(child.pid);
                } catch {
                    // process already exited
                }
            }
        }
    });

    describe('run()', function () {
        it('gets the stdout output of the command (Ruby: `echo ...`)', function () {
            expect(System.run('echo "This is the output"')).toContain('This is the output');
        });

        it('captures stderr output from the command', function () {
            const output = System.run('node -e "process.stderr.write(\'stderr_output\')"');
            expect(output).toContain('stderr_output');
        });

        it('captures both stdout and stderr when the command exits with non-zero status', function () {
            const output = System.run('node -e "process.stdout.write(\'out_part;\'); process.stderr.write(\'err_part\'); process.exit(2)"');
            expect(output).toContain('out_part;');
            expect(output).toContain('err_part');
        });

        it('returns the error message when stdout/stderr conversion throws in catch (e)', function () {
            vi.spyOn(ChildProcess, 'spawnSync').mockReturnValue({
                pid: 0,
                output: null,
                stdout: null,
                stderr: null,
                status: null,
                signal: null,
                error: new Error('spawn failed')
            });
            vi.resetModules();
            delete require.cache[system_module_path];
            const MockedSystem = require('../src/ruby-nice/system.js');

            const output = MockedSystem.run('nonexistent_cmd');
            expect(typeof output).toEqual('string');
            expect(output.length).toBeGreaterThan(0);
        });
    });

    describe('system()', function () {
        it('returns 0 when the command exits with code 0 (Difference to Ruby: returns numeric code instead of true)', function () {
            expect(System.system('node -e "process.exit(0)"')).toEqual(0);
        });

        it('returns the non-zero exit code when the command fails (Difference to Ruby: returns exit code instead of false)', function () {
            expect(System.system('node -e "process.exit(2)"')).toEqual(2);
        });

        it('falls back to 0 when spawnSync status is null', function () {
            vi.spyOn(ChildProcess, 'spawnSync').mockReturnValue({
                pid: 12345,
                output: [null, Buffer.alloc(0), Buffer.alloc(0)],
                stdout: Buffer.alloc(0),
                stderr: Buffer.alloc(0),
                status: null,
                signal: 'SIGTERM'
            });
            vi.resetModules();
            delete require.cache[system_module_path];
            const MockedSystem = require('../src/ruby-nice/system.js');

            expect(MockedSystem.system('node -e ""')).toEqual(0);
        });
    });

    describe('exec()', function () {
        it('returns the spawnSync result object with pid, status, stdout, and stderr', function () {
            const result = System.exec('node -e "process.stdout.write(\'exec_ok\')"');
            expect(typeof result).toEqual('object');
            expect(result.pid).toBeGreaterThan(0);
            expect(result.status).toEqual(0);
            expect(result.stdout.toString()).toEqual('exec_ok');
            expect(result.stderr.toString()).toEqual('');
        });

        it('captures non-zero status and stderr in the spawnSync result object', function () {
            const result = System.exec('node -e "process.stderr.write(\'exec_err\'); process.exit(3)"');
            expect(result.pid).toBeGreaterThan(0);
            expect(result.status).toEqual(3);
            expect(result.stdout.toString()).toEqual('');
            expect(result.stderr.toString()).toEqual('exec_err');
        });
    });

    describe('execDetached()', function () {
        it('spawns a detached child process with pid > 0 and exits cleanly without orphans', function () {
            return new Promise(function (resolve, reject) {
                const child = System.execDetached('node -e ""');
                spawned_children.push(child);

                expect(child).toBeDefined();
                expect(typeof child.pid).toEqual('number');
                expect(child.pid).toBeGreaterThan(0);

                child.once('error', reject);
                child.once('exit', function (code) {
                    expect(code).toEqual(0);
                    resolve();
                });
                child.unref();
            });
        });
    });

    describe('getUserName()', function () {
        it('returns process.env.USER when set', function () {
            process.env.USER = 'ruby_nice_user';
            process.env.USERNAME = 'ruby_nice_username';
            expect(System.getUserName()).toEqual('ruby_nice_user');
        });

        it('falls back to process.env.USERNAME when USER is missing or empty', function () {
            delete process.env.USER;
            process.env.USERNAME = 'fallback_windows_user';
            expect(System.getUserName()).toEqual('fallback_windows_user');
        });

        it('falls back to Os.userInfo().username when USER and USERNAME are missing or empty', function () {
            delete process.env.USER;
            delete process.env.USERNAME;
            vi.spyOn(Os, 'userInfo').mockReturnValue({ username: 'os_info_user' });
            expect(System.getUserName()).toEqual('os_info_user');
        });

        it('throws an error when USER, USERNAME, and Os.userInfo().username are all empty', function () {
            delete process.env.USER;
            delete process.env.USERNAME;
            vi.spyOn(Os, 'userInfo').mockReturnValue({ username: '' });
            expect(function () {
                System.getUserName();
            }).toThrow('Could not determine user name. Your OS may be not supported yet.');
        });
    });
});
