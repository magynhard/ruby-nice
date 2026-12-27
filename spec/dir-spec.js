const Fs = require('fs');
const Glob = require('glob');
const Os = require('os');
const Path = require('path');
const Dir = require('../src/ruby-nice/dir.js');
const File = require('../src/ruby-nice/file.js');
const { useTmpDir } = require('./helpers/tmp-dir.js');

describe('Dir', function () {
    const tmp = useTmpDir();

    describe('glob()', function () {
        it('matches a string pattern in base_path', function () {
            Fs.writeFileSync(Path.join(tmp.path, 'a.txt'), 'a');
            Fs.writeFileSync(Path.join(tmp.path, 'b.txt'), 'b');
            Fs.writeFileSync(Path.join(tmp.path, 'c.js'), 'c');

            const matches = Dir.glob('*.txt', null, tmp.path).sort();
            expect(matches).toEqual(['a.txt', 'b.txt']);
        });

        it('matches an array of patterns', function () {
            Fs.writeFileSync(Path.join(tmp.path, 'a.txt'), 'a');
            Fs.writeFileSync(Path.join(tmp.path, 'b.js'), 'b');
            Fs.writeFileSync(Path.join(tmp.path, 'c.md'), 'c');

            const matches = Dir.glob(['*.js', '*.txt'], undefined, tmp.path).sort();
            expect(matches).toEqual(['a.txt', 'b.js']);
        });

        it('respects options { dot: true } for dotfiles', function () {
            Fs.writeFileSync(Path.join(tmp.path, '.hidden'), 'secret');
            Fs.writeFileSync(Path.join(tmp.path, 'visible.txt'), 'visible');

            expect(Dir.glob('*', null, tmp.path).sort()).toEqual(['visible.txt']);
            expect(Dir.glob('*', { dot: true }, tmp.path).sort()).toEqual(['.hidden', 'visible.txt']);
        });

        it('uses current directory when options and base_path are omitted', function () {
            Fs.writeFileSync(Path.join(tmp.path, 'local.txt'), 'x');
            process.chdir(tmp.path);
            expect(Dir.glob('*.txt')).toEqual(['local.txt']);
        });

        it('overrides options.cwd with base_path', function () {
            const other_dir = Path.join(tmp.path, 'other');
            const target_dir = Path.join(tmp.path, 'target');
            Fs.mkdirSync(other_dir);
            Fs.mkdirSync(target_dir);
            Fs.writeFileSync(Path.join(other_dir, 'other.txt'), 'o');
            Fs.writeFileSync(Path.join(target_dir, 'target.txt'), 't');

            const matches = Dir.glob('*.txt', { cwd: other_dir }, target_dir);
            expect(matches).toEqual(['target.txt']);
        });

        it('returns an empty array when nothing matches', function () {
            expect(Dir.glob('*.doesnotexist', null, tmp.path)).toEqual([]);
        });

        it('handles Windows drive-letter pattern branch', function () {
            const spy = vi.spyOn(Glob, 'sync').mockImplementation(() => []);
            try {
                expect(Dir.glob('C:\\non_existent_ruby_nice_dir_*')).toEqual([]);
                expect(spy).toHaveBeenCalledWith('/non_existent_ruby_nice_dir_*', expect.objectContaining({ cwd: 'C:' }));
            } finally {
                spy.mockRestore();
            }
        });
    });

    describe('pwd()', function () {
        it('"Dir.pwd" matches process.cwd()', function () {
            process.chdir(tmp.path);
            expect(Dir.pwd()).toEqual(process.cwd());
            expect(Dir.pwd().replace(/\\/g, '/')).toEqual(tmp.path);
        });
    });

    describe('getwd()', function () {
        it('"Dir.getwd" matches Dir.pwd() and process.cwd()', function () {
            process.chdir(tmp.path);
            expect(Dir.getwd()).toEqual(Dir.pwd());
            expect(Dir.getwd()).toEqual(process.cwd());
            expect(Dir.getwd().replace(/\\/g, '/')).toEqual(tmp.path);
        });

        it('works when destructured', function () {
            const { getwd } = Dir;
            process.chdir(tmp.path);
            expect(getwd().replace(/\\/g, '/')).toEqual(tmp.path);
        });
    });

    describe('chdir()', function () {
        let orig_home;
        let orig_logdir;

        beforeEach(function () {
            orig_home = process.env.HOME;
            orig_logdir = process.env.LOGDIR;
        });

        afterEach(function () {
            if (orig_home === undefined) {
                delete process.env.HOME;
            } else {
                process.env.HOME = orig_home;
            }
            if (orig_logdir === undefined) {
                delete process.env.LOGDIR;
            } else {
                process.env.LOGDIR = orig_logdir;
            }
        });

        it('changes working directory to explicit dir', function () {
            const sub = Path.join(tmp.path, 'sub');
            Fs.mkdirSync(sub);
            Dir.chdir(sub);
            expect(Dir.pwd().replace(/\\/g, '/')).toEqual(sub.replace(/\\/g, '/'));
        });

        it('falls back to HOME when dir is omitted', function () {
            const home_dir = Path.join(tmp.path, 'home_dir');
            Fs.mkdirSync(home_dir);
            process.env.HOME = home_dir;
            Dir.chdir();
            expect(Dir.pwd().replace(/\\/g, '/')).toEqual(home_dir.replace(/\\/g, '/'));
        });

        it('falls back to LOGDIR when dir is omitted and HOME is unset', function () {
            const log_dir = Path.join(tmp.path, 'log_dir');
            Fs.mkdirSync(log_dir);
            delete process.env.HOME;
            process.env.LOGDIR = log_dir;
            Dir.chdir();
            expect(Dir.pwd().replace(/\\/g, '/')).toEqual(log_dir.replace(/\\/g, '/'));
        });

        it('falls back to Os.homedir() when dir is omitted and HOME/LOGDIR are unset', function () {
            delete process.env.HOME;
            delete process.env.LOGDIR;
            Dir.chdir();
            expect(Dir.pwd()).toEqual(Fs.realpathSync(Os.homedir()));
        });

        it('throws ENOENT when directory does not exist', function () {
            let caught = null;
            try {
                Dir.chdir(Path.join(tmp.path, 'missing_dir'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOENT');
        });
    });

    describe('delete()', function () {
        it('deletes an empty directory and returns 0', function () {
            const empty_dir = Path.join(tmp.path, 'empty');
            Fs.mkdirSync(empty_dir);
            expect(Dir.delete(empty_dir)).toEqual(0);
            expect(Fs.existsSync(empty_dir)).toEqual(false);
        });

        it('deletes an empty directory when opts is null', function () {
            const empty_dir = Path.join(tmp.path, 'empty_null_opts');
            Fs.mkdirSync(empty_dir);
            expect(Dir.delete(empty_dir, null)).toEqual(0);
            expect(Fs.existsSync(empty_dir)).toEqual(false);
        });

        it('throws ENOTEMPTY when deleting a non-empty directory without recursive option', function () {
            const non_empty = Path.join(tmp.path, 'non_empty');
            Fs.mkdirSync(non_empty);
            Fs.writeFileSync(Path.join(non_empty, 'file.txt'), 'content');
            let caught = null;
            try {
                Dir.delete(non_empty);
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOTEMPTY');
            expect(Fs.existsSync(non_empty)).toEqual(true);
        });

        it('deletes a non-empty directory when opts.recursive is true', function () {
            const non_empty = Path.join(tmp.path, 'non_empty_recursive');
            Fs.mkdirSync(Path.join(non_empty, 'nested'), { recursive: true });
            Fs.writeFileSync(Path.join(non_empty, 'nested', 'file.txt'), 'content');
            expect(Dir.delete(non_empty, { recursive: true })).toEqual(0);
            expect(Fs.existsSync(non_empty)).toEqual(false);
        });

        it('deletes a non-empty directory when opts.recursive is true with max_retries and retry_delay', function () {
            const non_empty = Path.join(tmp.path, 'non_empty_recursive_retries');
            Fs.mkdirSync(Path.join(non_empty, 'nested'), { recursive: true });
            Fs.writeFileSync(Path.join(non_empty, 'nested', 'file.txt'), 'content');
            expect(Dir.delete(non_empty, { recursive: true, max_retries: 2, retry_delay: 10 })).toEqual(0);
            expect(Fs.existsSync(non_empty)).toEqual(false);
        });

        it('throws ENOENT when directory does not exist', function () {
            let caught = null;
            try {
                Dir.delete(Path.join(tmp.path, 'does_not_exist'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOENT');
        });
    });

    describe('isExisting()', function () {
        it('"Dir.exist?(dir)" → true for an existing directory', function () {
            const dir = Path.join(tmp.path, 'existing_dir');
            Fs.mkdirSync(dir);
            expect(Dir.isExisting(dir)).toEqual(true);
        });

        it('"Dir.exist?(missing)" → false for a missing path', function () {
            expect(Dir.isExisting(Path.join(tmp.path, 'missing'))).toEqual(false);
        });

        it('"Dir.exist?(file)" → false for a regular file', function () {
            const file = Path.join(tmp.path, 'file.txt');
            Fs.writeFileSync(file, 'hi');
            expect(Dir.isExisting(file)).toEqual(false);
        });
    });

    describe('getHome()', function () {
        it('"Dir.home" matches File.getHomePath()', function () {
            expect(Dir.getHome()).toEqual(File.getHomePath());
            expect(typeof Dir.getHome()).toEqual('string');
            expect(Dir.getHome().length).toBeGreaterThan(0);
        });
    });

    describe('mkdir()', function () {
        it('"Dir.mkdir(path)" creates directory and returns 0', function () {
            const new_dir = Path.join(tmp.path, 'created');
            expect(Dir.mkdir(new_dir)).toEqual(0);
            expect(Fs.statSync(new_dir).isDirectory()).toEqual(true);
        });

        it('"Dir.mkdir(path, 0o755)" creates directory with specified permissions and returns 0', function () {
            const new_dir = Path.join(tmp.path, 'created_mode');
            expect(Dir.mkdir(new_dir, 0o755)).toEqual(0);
            expect(Fs.statSync(new_dir).isDirectory()).toEqual(true);
        });

        it('is non-recursive and throws ENOENT when parent directory is missing', function () {
            let caught = null;
            try {
                Dir.mkdir(Path.join(tmp.path, 'missing_parent', 'child'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOENT');
        });

        it('throws EEXIST when directory already exists', function () {
            const existing = Path.join(tmp.path, 'already_exists');
            Fs.mkdirSync(existing);
            let caught = null;
            try {
                Dir.mkdir(existing);
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('EEXIST');
        });
    });

    describe('getChildren()', function () {
        it('"Dir.children(dir)" excludes . and .. and includes .hidden', function () {
            const dir = Path.join(tmp.path, 'children_dir');
            Fs.mkdirSync(dir);
            Fs.writeFileSync(Path.join(dir, 'a.txt'), 'a');
            Fs.writeFileSync(Path.join(dir, '.hidden'), 'h');
            Fs.mkdirSync(Path.join(dir, 'sub'));

            const children = Dir.getChildren(dir).sort();
            expect(children).toEqual(['.hidden', 'a.txt', 'sub']);
            expect(children).not.toContain('.');
            expect(children).not.toContain('..');
        });

        it('"Dir.children(empty)" returns []', function () {
            const empty = Path.join(tmp.path, 'empty_children');
            Fs.mkdirSync(empty);
            expect(Dir.getChildren(empty)).toEqual([]);
        });

        it('throws ENOENT for missing directory', function () {
            let caught = null;
            try {
                Dir.getChildren(Path.join(tmp.path, 'missing'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOENT');
        });

        it('throws ENOTDIR when given a regular file', function () {
            const file = Path.join(tmp.path, 'not_a_dir.txt');
            Fs.writeFileSync(file, 'x');
            let caught = null;
            try {
                Dir.getChildren(file);
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOTDIR');
        });
    });

    describe('getEntries()', function () {
        it('"Dir.entries(dir)" includes . and .. and .hidden', function () {
            const dir = Path.join(tmp.path, 'entries_dir');
            Fs.mkdirSync(dir);
            Fs.writeFileSync(Path.join(dir, 'a.txt'), 'a');
            Fs.writeFileSync(Path.join(dir, '.hidden'), 'h');
            Fs.mkdirSync(Path.join(dir, 'sub'));

            expect(Dir.getEntries(dir).sort()).toEqual(['.', '..', '.hidden', 'a.txt', 'sub']);
        });

        it('"Dir.entries(empty)" returns [".", ".."]', function () {
            const empty = Path.join(tmp.path, 'empty_entries');
            Fs.mkdirSync(empty);
            expect(Dir.getEntries(empty)).toEqual(['.', '..']);
        });

        it('throws ENOENT for missing directory', function () {
            let caught = null;
            try {
                Dir.getEntries(Path.join(tmp.path, 'missing'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOENT');
        });

        it('throws ENOTDIR when given a regular file', function () {
            const file = Path.join(tmp.path, 'not_a_dir.txt');
            Fs.writeFileSync(file, 'x');
            let caught = null;
            try {
                Dir.getEntries(file);
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOTDIR');
        });
    });

    describe('isEmpty()', function () {
        it('"Dir.empty?(empty_dir)" → true', function () {
            const empty = Path.join(tmp.path, 'empty_check');
            Fs.mkdirSync(empty);
            expect(Dir.isEmpty(empty)).toEqual(true);
        });

        it('"Dir.empty?(non_empty_dir)" → false (files, dotfiles, or subdirs)', function () {
            const with_file = Path.join(tmp.path, 'with_file');
            Fs.mkdirSync(with_file);
            Fs.writeFileSync(Path.join(with_file, 'a.txt'), 'a');
            expect(Dir.isEmpty(with_file)).toEqual(false);

            const with_dot = Path.join(tmp.path, 'with_dot');
            Fs.mkdirSync(with_dot);
            Fs.writeFileSync(Path.join(with_dot, '.hidden'), 'h');
            expect(Dir.isEmpty(with_dot)).toEqual(false);

            const with_sub = Path.join(tmp.path, 'with_sub');
            Fs.mkdirSync(Path.join(with_sub, 'sub'), { recursive: true });
            expect(Dir.isEmpty(with_sub)).toEqual(false);
        });

        it('throws ENOENT for missing directory', function () {
            let caught = null;
            try {
                Dir.isEmpty(Path.join(tmp.path, 'missing'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOENT');
        });

        it('throws ENOTDIR when given a regular file', function () {
            const file = Path.join(tmp.path, 'file.txt');
            Fs.writeFileSync(file, 'x');
            let caught = null;
            try {
                Dir.isEmpty(file);
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOTDIR');
        });
    });

    describe('eachChild()', function () {
        it('"Dir.each_child(dir) { ... }" iterates over all children and returns null', function () {
            const dir = Path.join(tmp.path, 'each_child_dir');
            Fs.mkdirSync(dir);
            Fs.writeFileSync(Path.join(dir, 'a.txt'), 'a');
            Fs.writeFileSync(Path.join(dir, '.hidden'), 'h');
            Fs.mkdirSync(Path.join(dir, 'sub'));

            const collected = [];
            const res = Dir.eachChild(dir, (child) => {
                collected.push(child);
            });
            expect(res).toBeNull();
            expect(collected.sort()).toEqual(['.hidden', 'a.txt', 'sub']);
        });

        it('handles empty directory and returns null', function () {
            const empty = Path.join(tmp.path, 'each_child_empty');
            Fs.mkdirSync(empty);
            const collected = [];
            const res = Dir.eachChild(empty, (child) => {
                collected.push(child);
            });
            expect(res).toBeNull();
            expect(collected).toEqual([]);
        });

        it('breaks out of loop when callback returns false (and continues on other falsy values)', function () {
            const dir = Path.join(tmp.path, 'each_child_break');
            Fs.mkdirSync(dir);
            Fs.writeFileSync(Path.join(dir, 'one'), '1');
            Fs.writeFileSync(Path.join(dir, 'two'), '2');
            Fs.writeFileSync(Path.join(dir, 'three'), '3');

            const collected_break = [];
            const res = Dir.eachChild(dir, (child) => {
                collected_break.push(child);
                if (collected_break.length === 2) return false;
            });
            expect(res).toBeNull();
            expect(collected_break.length).toEqual(2);

            const collected_falsy = [];
            Dir.eachChild(dir, (child) => {
                collected_falsy.push(child);
                return 0;
            });
            expect(collected_falsy.length).toEqual(3);
        });

        it('throws ArgumentError when arguments or callback are missing', function () {
            expect(() => Dir.eachChild()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 2))'));
            expect(() => Dir.eachChild(tmp.path)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
        });

        it('throws TypeError when callback is not a function', function () {
            expect(() => Dir.eachChild(tmp.path, 'not_fn')).toThrow(new Error('TypeError (expected a function, got string)'));
            expect(() => Dir.eachChild(tmp.path, null)).toThrow(new Error('TypeError (expected a function, got object)'));
        });

        it('throws ENOENT for missing directory and ENOTDIR for regular file', function () {
            let caught_missing = null;
            try {
                Dir.eachChild(Path.join(tmp.path, 'missing'), () => {});
            } catch (err) {
                caught_missing = err;
            }
            expect(caught_missing).not.toEqual(null);
            expect(caught_missing.code).toEqual('ENOENT');

            const file = Path.join(tmp.path, 'file.txt');
            Fs.writeFileSync(file, 'x');
            let caught_file = null;
            try {
                Dir.eachChild(file, () => {});
            } catch (err) {
                caught_file = err;
            }
            expect(caught_file).not.toEqual(null);
            expect(caught_file.code).toEqual('ENOTDIR');
        });
    });

    describe('foreach()', function () {
        it('"Dir.foreach(dir) { ... }" iterates over . , .. , dotfiles, files, and subdirs and returns null', function () {
            const dir = Path.join(tmp.path, 'foreach_dir');
            Fs.mkdirSync(dir);
            Fs.writeFileSync(Path.join(dir, 'a.txt'), 'a');
            Fs.writeFileSync(Path.join(dir, '.hidden'), 'h');
            Fs.mkdirSync(Path.join(dir, 'sub'));

            const collected = [];
            const res = Dir.foreach(dir, (entry) => {
                collected.push(entry);
            });
            expect(res).toBeNull();
            expect(collected.sort()).toEqual(['.', '..', '.hidden', 'a.txt', 'sub']);
        });

        it('"Dir.foreach(empty) { ... }" iterates over . and .. and returns null', function () {
            const empty = Path.join(tmp.path, 'foreach_empty');
            Fs.mkdirSync(empty);
            const collected = [];
            const res = Dir.foreach(empty, (entry) => {
                collected.push(entry);
            });
            expect(res).toBeNull();
            expect(collected).toEqual(['.', '..']);
        });

        it('breaks out of loop when callback returns false (and continues on other falsy values)', function () {
            const dir = Path.join(tmp.path, 'foreach_break');
            Fs.mkdirSync(dir);
            Fs.writeFileSync(Path.join(dir, 'one'), '1');
            Fs.writeFileSync(Path.join(dir, 'two'), '2');

            const collected_break = [];
            const res = Dir.foreach(dir, (entry) => {
                collected_break.push(entry);
                if (collected_break.length === 2) return false;
            });
            expect(res).toBeNull();
            expect(collected_break).toEqual(['.', '..']);

            const collected_falsy = [];
            Dir.foreach(dir, (entry) => {
                collected_falsy.push(entry);
                return 0;
            });
            expect(collected_falsy.length).toEqual(4);
        });

        it('throws ArgumentError when arguments or callback are missing', function () {
            expect(() => Dir.foreach()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 2))'));
            expect(() => Dir.foreach(tmp.path)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
        });

        it('throws TypeError when callback is not a function', function () {
            expect(() => Dir.foreach(tmp.path, 'not_fn')).toThrow(new Error('TypeError (expected a function, got string)'));
            expect(() => Dir.foreach(tmp.path, null)).toThrow(new Error('TypeError (expected a function, got object)'));
        });

        it('throws ENOENT for missing directory and ENOTDIR for regular file', function () {
            let caught_missing = null;
            try {
                Dir.foreach(Path.join(tmp.path, 'missing'), () => {});
            } catch (err) {
                caught_missing = err;
            }
            expect(caught_missing).not.toEqual(null);
            expect(caught_missing.code).toEqual('ENOENT');

            const file = Path.join(tmp.path, 'file.txt');
            Fs.writeFileSync(file, 'x');
            let caught_file = null;
            try {
                Dir.foreach(file, () => {});
            } catch (err) {
                caught_file = err;
            }
            expect(caught_file).not.toEqual(null);
            expect(caught_file.code).toEqual('ENOTDIR');
        });
    });

    describe('rmdir()', function () {
        it('"Dir.rmdir(empty_dir)" deletes an empty directory and returns 0', function () {
            const empty_dir = Path.join(tmp.path, 'rmdir_empty');
            Fs.mkdirSync(empty_dir);
            expect(Dir.rmdir(empty_dir)).toEqual(0);
            expect(Fs.existsSync(empty_dir)).toEqual(false);
        });

        it('works when destructured', function () {
            const { rmdir } = Dir;
            const empty_dir = Path.join(tmp.path, 'rmdir_destructured');
            Fs.mkdirSync(empty_dir);
            expect(rmdir(empty_dir)).toEqual(0);
            expect(Fs.existsSync(empty_dir)).toEqual(false);
        });

        it('throws ENOTEMPTY when directory is not empty', function () {
            const non_empty = Path.join(tmp.path, 'rmdir_non_empty');
            Fs.mkdirSync(non_empty);
            Fs.writeFileSync(Path.join(non_empty, 'file.txt'), 'content');
            let caught = null;
            try {
                Dir.rmdir(non_empty);
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOTEMPTY');
            expect(Fs.existsSync(non_empty)).toEqual(true);
        });

        it('throws ENOENT when directory does not exist', function () {
            let caught = null;
            try {
                Dir.rmdir(Path.join(tmp.path, 'rmdir_missing'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOENT');
        });
    });

    describe('unlink()', function () {
        it('"Dir.unlink(empty_dir)" deletes an empty directory and returns 0', function () {
            const empty_dir = Path.join(tmp.path, 'unlink_empty');
            Fs.mkdirSync(empty_dir);
            expect(Dir.unlink(empty_dir)).toEqual(0);
            expect(Fs.existsSync(empty_dir)).toEqual(false);
        });

        it('works when destructured', function () {
            const { unlink } = Dir;
            const empty_dir = Path.join(tmp.path, 'unlink_destructured');
            Fs.mkdirSync(empty_dir);
            expect(unlink(empty_dir)).toEqual(0);
            expect(Fs.existsSync(empty_dir)).toEqual(false);
        });

        it('throws ENOTEMPTY when directory is not empty', function () {
            const non_empty = Path.join(tmp.path, 'unlink_non_empty');
            Fs.mkdirSync(non_empty);
            Fs.writeFileSync(Path.join(non_empty, 'file.txt'), 'content');
            let caught = null;
            try {
                Dir.unlink(non_empty);
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOTEMPTY');
            expect(Fs.existsSync(non_empty)).toEqual(true);
        });

        it('throws ENOENT when directory does not exist', function () {
            let caught = null;
            try {
                Dir.unlink(Path.join(tmp.path, 'unlink_missing'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toEqual(null);
            expect(caught.code).toEqual('ENOENT');
        });
    });
});
