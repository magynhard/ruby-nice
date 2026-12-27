const Fs = require('fs');
const Path = require('path');
const Tempfile = require('../src/ruby-nice/tempfile.js');
const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const { useTmpDir } = require('./helpers/tmp-dir.js');

describe('Tempfile', function () {
    const tmp = useTmpDir();

    describe('creation, factories, permissions, and cleanup registry', function () {
        it('creates a unique file with 0o600 permissions via new and Tempfile.new', function () {
            const tf = new Tempfile('prefix_', tmp.path);
            try {
                const p = tf.getPath();
                expect(typeof p).toEqual('string');
                expect(tf.toPath()).toEqual(p);
                expect(Path.basename(p).startsWith('prefix_')).toEqual(true);
                expect(Fs.existsSync(p)).toEqual(true);
                expect(tf.stat().mode & 0o777).toEqual(0o600);
                expect(tf.isClosed()).toEqual(false);
                expect(tf.toS()).toEqual(`#<Tempfile:${p}>`);
                expect(tf.inspect()).toEqual(`#<Tempfile:${p}>`);
            } finally {
                tf.closeBang();
            }
            expect(tf.isClosed()).toEqual(true);
            expect(tf.getPath()).toBeNull();
            expect(tf.toS()).toEqual('#<Tempfile: (closed)>');

            const tf2 = Tempfile.new(['my_', '.json'], tmp.path);
            try {
                const p2 = tf2.getPath();
                expect(Path.basename(p2).startsWith('my_')).toEqual(true);
                expect(p2.endsWith('.json')).toEqual(true);
            } finally {
                tf2.closeBang();
            }
        });

        it('has zero rb_ aliases and guards against browser usage', function () {
            const static_rb = Object.getOwnPropertyNames(Tempfile).filter((n) => n.startsWith('rb_'));
            const proto_rb = Object.getOwnPropertyNames(Tempfile.prototype).filter((n) => n.startsWith('rb_'));
            expect(static_rb).toEqual([]);
            expect(proto_rb).toEqual([]);

            const spy = vi.spyOn(RubyNice, 'isRunningInNodeJs').mockReturnValue(false);
            try {
                expect(() => new Tempfile('x')).toThrow(/node js/i);
                expect(() => Tempfile.new('x')).toThrow(/node js/i);
                expect(() => Tempfile.open('x')).toThrow(/node js/i);
                expect(() => Tempfile.create('x')).toThrow(/node js/i);
            } finally {
                spy.mockRestore();
            }
        });

        it('Tempfile.open with callback closes fd in finally WITHOUT unlinking and returns callback value', function () {
            const p0 = Tempfile.open((tf) => {
                expect(tf.getPath()).toBeTruthy();
                return tf.getPath();
            });
            expect(Fs.existsSync(p0)).toEqual(true);
            Fs.unlinkSync(p0);

            const p1 = Tempfile.open('opt_', { mode: 0o640 }, (tf) => {
                expect(tf.stat().mode & 0o777).toEqual(0o640);
                tf.close();
                return tf.getPath();
            });
            Fs.unlinkSync(p1);

            const single_arr = new Tempfile(['only_pre_'], tmp.path);
            expect(Path.basename(single_arr.getPath()).startsWith('only_pre_')).toEqual(true);
            single_arr.closeBang();

            const zero_arg_tf = Tempfile.new();
            try {
                expect(Fs.existsSync(zero_arg_tf.getPath())).toEqual(true);
            } finally {
                zero_arg_tf.closeBang();
            }

            const zero_ctor_tf = new Tempfile();
            try {
                expect(Fs.existsSync(zero_ctor_tf.getPath())).toEqual(true);
            } finally {
                zero_ctor_tf.closeBang();
            }

            // retries on EEXIST collision in openSync
            const real_open_sync = Fs.openSync.bind(Fs);
            let eexist_once = false;
            const open_spy = vi.spyOn(Fs, 'openSync').mockImplementation((...args) => {
                if (!eexist_once) {
                    eexist_once = true;
                    const err = new Error('EEXIST: file exists');
                    err.code = 'EEXIST';
                    throw err;
                }
                return real_open_sync(...args);
            });
            try {
                const retry_tf = new Tempfile('retry_', tmp.path);
                expect(Fs.existsSync(retry_tf.getPath())).toEqual(true);
                retry_tf.closeBang();
            } finally {
                open_spy.mockRestore();
            }

            const zero_create = Tempfile.create((tf) => {
                tf.write(new Uint8Array([65, 66]));
                tf.rewind();
                return tf.read();
            });
            expect(zero_create).toEqual('AB');

            let captured_tf = null;
            let captured_path = null;
            const res = Tempfile.open(['open_', '.txt'], tmp.path, (tf) => {
                captured_tf = tf;
                captured_path = tf.getPath();
                tf.write('persisted');
                expect(tf.isClosed()).toEqual(false);
                return 'done';
            });
            expect(res).toEqual('done');
            expect(captured_tf.isClosed()).toEqual(true);
            expect(Fs.existsSync(captured_path)).toEqual(true);
            expect(Fs.readFileSync(captured_path, 'utf8')).toEqual('persisted');
            captured_tf.unlink();
            expect(Fs.existsSync(captured_path)).toEqual(false);
        });

        it('Tempfile.open without callback returns open Tempfile', function () {
            const tf = Tempfile.open('open_no_cb_', tmp.path);
            try {
                expect(tf).toBeInstanceOf(Tempfile);
                expect(tf.isClosed()).toEqual(false);
            } finally {
                tf.closeBang();
            }
        });

        it('Tempfile.create with callback closes AND unlinks in finally even on throw', function () {
            let created_path = null;
            const res = Tempfile.create(['create_', '.log'], tmp.path, (tf) => {
                created_path = tf.getPath();
                tf.write('ephemeral');
                return 123;
            });
            expect(res).toEqual(123);
            expect(Fs.existsSync(created_path)).toEqual(false);

            let err_path = null;
            expect(() => Tempfile.create('err_', tmp.path, (tf) => {
                err_path = tf.getPath();
                throw new Error('boom');
            })).toThrow('boom');
            expect(Fs.existsSync(err_path)).toEqual(false);
        });

        it('Tempfile.create without callback returns Tempfile that stays on disk on close()', function () {
            const tf = Tempfile.create('create_manual_', tmp.path);
            const p = tf.getPath();
            tf.write('manual');
            tf.close();
            expect(Fs.existsSync(p)).toEqual(true);
            expect(tf.unlink()).toEqual(true);
            expect(Fs.existsSync(p)).toEqual(false);
        });

        it('does not add per-instance exit listeners (avoids MaxListenersExceededWarning)', function () {
            const before = process.listenerCount('exit');
            const list = [];
            for (let i = 0; i < 25; i += 1) {
                list.push(new Tempfile('bulk_', tmp.path));
            }
            const after = process.listenerCount('exit');
            expect(after - before).toBeLessThanOrEqual(1);
            for (const tf of list) {
                tf.closeBang();
            }
        });

        it('validates arguments cleanly', function () {
            expect(() => new Tempfile(null, tmp.path, null)).not.toThrow();
            const nul_tf = new Tempfile(null, tmp.path, null);
            nul_tf.closeBang();
            expect(() => new Tempfile(123, tmp.path)).toThrow(/TypeError/);
            expect(() => new Tempfile([], tmp.path)).toThrow(/ArgumentError/);
            expect(() => new Tempfile(['a', 'b', 'c'], tmp.path)).toThrow(/ArgumentError/);
            expect(() => new Tempfile([123, '.txt'], tmp.path)).toThrow(/TypeError/);
            expect(() => new Tempfile(['a\0', '.txt'], tmp.path)).toThrow(/ArgumentError/);
            expect(() => new Tempfile('a\0b', tmp.path)).toThrow(/ArgumentError/);
            expect(() => new Tempfile('a', 'dir\0name')).toThrow(/ArgumentError/);
            expect(() => new Tempfile('a', Path.join(tmp.path, 'missing_dir'))).toThrow(/ENOENT/);
            expect(() => new Tempfile('a', tmp.path, 'bad')).toThrow(/TypeError/);
            expect(() => new Tempfile('a', tmp.path, { encoding: 'no-such-enc' })).toThrow(/ArgumentError/);
            expect(() => Tempfile.open('a', tmp.path, {}, 'extra')).toThrow(/ArgumentError/);
        });

        it('exit handler and FinalizationRegistry callbacks clean up unclosed tempfiles', function () {
            const resolved = require.resolve('../src/ruby-nice/tempfile.js');
            const orig_fr = globalThis.FinalizationRegistry;
            let captured_fin_cb = null;
            let captured_exit_cb = null;
            const once_spy = vi.spyOn(process, 'once').mockImplementation((event, cb) => {
                if (event === 'exit') {
                    captured_exit_cb = cb;
                }
                return process;
            });
            globalThis.FinalizationRegistry = class MockFinalizationRegistry {
                constructor(cb) {
                    captured_fin_cb = cb;
                }
                register() {}
                unregister() {}
            };
            delete require.cache[resolved];
            try {
                const FreshTempfile = require('../src/ruby-nice/tempfile.js');
                const t1 = new FreshTempfile('exit_clean_', tmp.path);
                const p1 = t1.getPath();
                expect(Fs.existsSync(p1)).toEqual(true);
                expect(typeof captured_exit_cb).toEqual('function');
                captured_exit_cb();
                expect(Fs.existsSync(p1)).toEqual(false);

                const t2 = new FreshTempfile('gc_clean_', tmp.path);
                const p2 = t2.getPath();
                expect(Fs.existsSync(p2)).toEqual(true);
                expect(typeof captured_fin_cb).toEqual('function');
                captured_fin_cb(t2._record);
                expect(Fs.existsSync(p2)).toEqual(false);
            } finally {
                once_spy.mockRestore();
                globalThis.FinalizationRegistry = orig_fr;
                delete require.cache[resolved];
                require('../src/ruby-nice/tempfile.js');
            }
        });
    });

    describe('I/O, seeking, line reading, reopen, truncate, chmod', function () {
        it('supports write, puts, print, rewind, read, gets, readlines, eachLine', function () {
            const tf = new Tempfile('io_', tmp.path);
            try {
                expect(tf.write(Buffer.from('hello '))).toEqual(6);
                expect(tf.puts(['world', 'line2\n'])).toBeNull();
                expect(tf.puts()).toBeNull();
                expect(tf.print('a', 'b')).toBeNull();

                expect(tf.getSize()).toEqual(21);
                expect(tf.getLength()).toEqual(21);
                expect(tf.tell()).toEqual(21);
                expect(tf.getPos()).toEqual(21);
                expect(tf.isEof()).toEqual(true);
                expect(tf.read()).toEqual('');
                expect(tf.read(5)).toBeNull();
                expect(tf.read(0)).toEqual('');
                expect(() => tf.read(-1)).toThrow(/ArgumentError/);
                expect(() => tf.read('bad')).toThrow(/TypeError/);
                expect(() => tf.gets(123)).toThrow(/TypeError/);

                expect(tf.rewind()).toEqual(0);
                expect(tf.isEof()).toEqual(false);
                expect(tf.read(5)).toEqual('hello');
                expect(tf.read()).toEqual(' world\nline2\n\nab');

                tf.rewind();
                expect(tf.gets()).toEqual('hello world\n');
                expect(tf.gets()).toEqual('line2\n');
                expect(tf.gets()).toEqual('\n');
                expect(tf.gets()).toEqual('ab');
                expect(tf.gets()).toBeNull();

                tf.rewind();
                expect(tf.readlines()).toEqual(['hello world\n', 'line2\n', '\n', 'ab']);

                tf.rewind();
                const collected = [];
                expect(tf.eachLine('\n', (line) => {
                    collected.push(line);
                    if (collected.length === 2) return false;
                })).toBe(tf);
                expect(collected).toEqual(['hello world\n', 'line2\n']);

                tf.rewind();
                const collected2 = [];
                tf.eachLine((line) => { collected2.push(line); });
                expect(collected2).toEqual(['hello world\n', 'line2\n', '\n', 'ab']);
                expect(() => tf.eachLine('bad')).toThrow(/TypeError/);

                tf.rewind();
                expect(tf.gets(null)).toEqual('hello world\nline2\n\nab');

                tf.rewind();
                expect(tf.gets('')).toEqual('hello world\nline2\n\n');
                expect(tf.gets('')).toEqual('ab');
            } finally {
                tf.closeBang();
            }

            const nl_tf = new Tempfile('nl_', tmp.path);
            try {
                nl_tf.write('\n\n\na\n\n\nb');
                nl_tf.rewind();
                expect(nl_tf.gets('')).toEqual('\n\n\na\n\n\n');
                expect(nl_tf.gets('')).toEqual('b');
            } finally {
                nl_tf.closeBang();
            }

            const only_nl_tf = new Tempfile('only_nl_', tmp.path);
            try {
                only_nl_tf.write('\n\n\n');
                only_nl_tf.rewind();
                expect(only_nl_tf.gets('')).toEqual('\n\n\n');
            } finally {
                only_nl_tf.closeBang();
            }
        });

        it('supports seek, flush, fsync, truncate, chmod, close/open, unlink/delete', function () {
            const tf = new Tempfile('seek_', tmp.path);
            try {
                tf.write('abcdef');
                expect(tf.seek(2, 'SET')).toEqual(0);
                expect(tf.seek(2)).toEqual(0);
                expect(tf.tell()).toEqual(2);
                expect(tf.seek(2, 'CUR')).toEqual(0);
                expect(tf.tell()).toEqual(4);
                expect(tf.seek(-1, 'END')).toEqual(0);
                expect(tf.tell()).toEqual(5);
                expect(tf.read()).toEqual('f');
                expect(tf.seek(1, 0)).toEqual(0);
                expect(tf.seek(1, 1)).toEqual(0);
                expect(tf.seek(-2, 2)).toEqual(0);
                expect(tf.tell()).toEqual(4);

                expect(() => tf.seek(-1, 'SET')).toThrow(/EINVAL/);
                expect(() => tf.seek(0, 'BAD')).toThrow(/ArgumentError/);

                expect(tf.flush()).toBe(tf);
                expect(tf.fsync()).toEqual(0);
                expect(tf.truncate(3)).toEqual(0);
                expect(tf.getSize()).toEqual(3);
                expect(() => tf.truncate(-1)).toThrow(/EINVAL/);

                expect(tf.chmod(0o640)).toEqual(0);
                expect(tf.stat().mode & 0o777).toEqual(0o640);

                const p = tf.getPath();
                expect(tf.close()).toBeNull();
                expect(tf.isClosed()).toEqual(true);
                expect(tf.getSize()).toEqual(3);
                expect(() => tf.read()).toThrow(/IOError.*closed stream/);
                expect(() => tf.write('x')).toThrow(/IOError.*closed stream/);

                expect(tf.open()).toBe(tf);
                expect(tf.isClosed()).toEqual(false);
                expect(tf.read()).toEqual('abc');
                // reopen while already open resets pos
                expect(tf.open()).toBe(tf);
                expect(tf.tell()).toEqual(0);

                expect(tf.close()).toBeNull();
                expect(tf.delete()).toEqual(true);
                expect(tf.unlink()).toBeNull();
                expect(tf.getSize()).toEqual(0);
                expect(Fs.existsSync(p)).toEqual(false);
                expect(() => tf.open()).toThrow(/IOError/);

                // unlink when file already removed externally ignores ENOENT
                const ext_tf = new Tempfile('ext_', tmp.path);
                Fs.unlinkSync(ext_tf.getPath());
                expect(ext_tf.unlink()).toEqual(true);
                ext_tf.close();

                // unlink rethrows non-ENOENT errors
                const err_tf = new Tempfile('eperm_', tmp.path);
                const unlink_spy = vi.spyOn(Fs, 'unlinkSync').mockImplementation(() => {
                    const err = new Error('EPERM: operation not permitted');
                    err.code = 'EPERM';
                    throw err;
                });
                try {
                    expect(() => err_tf.unlink()).toThrow(/EPERM/);
                } finally {
                    unlink_spy.mockRestore();
                    err_tf.closeBang();
                }
            } finally {
                tf.closeBang();
            }
        });

        it('supports binary Buffer mode and UTF-8 multibyte gets()', function () {
            const tf = new Tempfile('utf8_', tmp.path);
            try {
                tf.write('äöü\n🎉\n');
                tf.rewind();
                expect(tf.gets()).toEqual('äöü\n');
                expect(tf.gets()).toEqual('🎉\n');
                expect(tf.gets()).toBeNull();
            } finally {
                tf.closeBang();
            }

            const bf = new Tempfile('bin_', { encoding: 'buffer' });
            try {
                bf.write(new Uint8Array([10, 20, 30]));
                bf.write(123);
                bf.rewind();
                const out = bf.read(2);
                expect(Buffer.isBuffer(out)).toEqual(true);
                expect(Array.from(out)).toEqual([10, 20]);
                expect(Buffer.isBuffer(bf.read(0))).toEqual(true);
                expect(Buffer.isBuffer(bf.read())).toEqual(true);
                expect(Buffer.isBuffer(bf.read())).toEqual(true);
                bf.rewind();
                expect(typeof bf.gets()).toEqual('string');
            } finally {
                bf.closeBang();
            }
        });
    });
});
