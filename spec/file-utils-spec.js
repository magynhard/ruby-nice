var FileUtils = require('./../src/ruby-nice/file-utils.js');
var File = require('./../src/ruby-nice/file.js');
var FsExtra = require('fs-extra');
const { useTmpDir } = require('./helpers/tmp-dir.js');

describe('FileUtils', function () {
    const tmp = useTmpDir();
    describe('mkdirP()', function () {
        it('creates one directory recursively', function () {
            const tmp_dir = tmp.path;
            const new_path = tmp_dir + '/one/two/three';
            FsExtra.removeSync(new_path);
            expect(FsExtra.existsSync(new_path)).toEqual(false);
            FileUtils.mkdirP(new_path);
            expect(FsExtra.existsSync(new_path)).toEqual(true);
        });
        it('creates several directories recursively', function () {
            const tmp_dir = tmp.path;
            const new_paths = [
                tmp_dir + '/one/two/three',
                tmp_dir + '/some/other',
                tmp_dir + '/more/than/i/thought'
            ];
            FsExtra.removeSync(new_paths[0]);
            FsExtra.removeSync(new_paths[1]);
            FsExtra.removeSync(new_paths[2]);
            expect(FsExtra.existsSync(new_paths[0])).toEqual(false);
            expect(FsExtra.existsSync(new_paths[1])).toEqual(false);
            expect(FsExtra.existsSync(new_paths[2])).toEqual(false);
            FileUtils.mkdirP(new_paths[0]);
            FileUtils.mkdirP(new_paths[1]);
            FileUtils.mkdirP(new_paths[2]);
            expect(FsExtra.existsSync(new_paths[0])).toEqual(true);
            expect(FsExtra.existsSync(new_paths[1])).toEqual(true);
            expect(FsExtra.existsSync(new_paths[2])).toEqual(true);
        });
    });
});

describe('FileUtils', function () {
    const tmp = useTmpDir();
    describe('rmRf()', function () {
        it('removes a nested directory with files recursively', function () {
            const tmp_dir = tmp.path;
            const new_path = tmp_dir + '/rm_rf_single';
            const nested_path = new_path + '/two/three';
            FileUtils.mkdirP(nested_path);
            File.write(nested_path + '/file.txt', 'hello');
            expect(FsExtra.existsSync(new_path)).toEqual(true);
            FileUtils.rmRf(new_path);
            expect(FsExtra.existsSync(new_path)).toEqual(false);
        });
        it('removes an array of paths recursively', function () {
            const tmp_dir = tmp.path;
            const new_paths = [
                tmp_dir + '/rm_rf_arr_1/nested',
                tmp_dir + '/rm_rf_arr_2/other',
                tmp_dir + '/rm_rf_arr_3/more'
            ];
            FileUtils.mkdirP(new_paths);
            expect(FsExtra.existsSync(new_paths[0])).toEqual(true);
            expect(FsExtra.existsSync(new_paths[1])).toEqual(true);
            expect(FsExtra.existsSync(new_paths[2])).toEqual(true);
            FileUtils.rmRf(new_paths);
            expect(FsExtra.existsSync(new_paths[0])).toEqual(false);
            expect(FsExtra.existsSync(new_paths[1])).toEqual(false);
            expect(FsExtra.existsSync(new_paths[2])).toEqual(false);
        });
        it('does not throw when path does not exist', function () {
            const tmp_dir = tmp.path;
            const missing_path = tmp_dir + '/does_not_exist_rm_rf';
            expect(() => FileUtils.rmRf(missing_path)).not.toThrow();
        });
    });
});

describe('FileUtils', function () {
    const tmp = useTmpDir();
    describe('move()', function () {
        it('move a path', function () {
            const tmp_dir = tmp.path;
            const new_folder = tmp_dir + '/some/folder';
            const rename_folder = tmp_dir + '/pute';
            FileUtils.mkdirP(new_folder);
            FileUtils.move(new_folder, rename_folder);
            expect(FsExtra.existsSync(rename_folder)).toEqual(true);
        });
        it('move a file', function () {
            const tmp_dir = tmp.path;
            const new_file = tmp_dir + '/some/folder2/test.txt';
            const rename_folder = tmp_dir + '/pute2/salami.txt';
            FileUtils.mkdirP(File.getDirname(new_file));
            File.write(new_file, "some content");
            expect(FsExtra.existsSync(new_file)).toEqual(true);
            FileUtils.mkdirP(File.getDirname(rename_folder));
            FileUtils.move(new_file, rename_folder);
            expect(FsExtra.existsSync(rename_folder)).toEqual(true);
        });
    });
});

describe('FileUtils', function () {
    const tmp = useTmpDir();
    describe('copy()', function () {
        it('copy a file to dir', function () {
            const tmp_dir = tmp.path;
            const src_file = File.expandPath(__dirname + '/test_files/sample.txt');
            const dest_folder = tmp_dir;
            FileUtils.copy(src_file, dest_folder);
            expect(FsExtra.existsSync(dest_folder + '/sample.txt')).toEqual(true);
        });
        it('copy a file to file', function () {
            const tmp_dir = tmp.path;
            const src_file = File.expandPath(__dirname + '/test_files/sample.txt');
            const dest_file = tmp_dir + '/sample.txt';
            FileUtils.copy(src_file, dest_file);
            expect(FsExtra.existsSync(dest_file)).toEqual(true);
        });
        it('copy a array of files to dir', function () {
            const tmp_dir = tmp.path;
            const src_files = [File.expandPath(__dirname + '/test_files/sample.txt'), File.expandPath(__dirname + '/test_files/empty.txt'), File.expandPath(__dirname + '/test_files/24_bytes_file.txt')];
            const dest_folder = tmp_dir;
            FileUtils.copy(src_files, dest_folder);
            expect(FsExtra.existsSync(dest_folder + '/sample.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/empty.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/24_bytes_file.txt')).toEqual(true);
        });
    });
});

describe('FileUtils', function () {
    const tmp = useTmpDir();
    describe('cpR()', function () {
        it('copy a file to dir', function () {
            const tmp_dir = tmp.path;
            const src_file = File.expandPath(__dirname + '/test_files/sample.txt');
            const dest_folder = tmp_dir;
            FileUtils.cpR(src_file, dest_folder);
            expect(FsExtra.existsSync(dest_folder + '/sample.txt')).toEqual(true);
        });
        it('copy a file to file', function () {
            const tmp_dir = tmp.path;
            const src_file = File.expandPath(__dirname + '/test_files/sample.txt');
            const dest_file = tmp_dir + '/sample.txt';
            FileUtils.cpR(src_file, dest_file);
            expect(FsExtra.existsSync(dest_file)).toEqual(true);
        });
        it('copy a array of files and directory to dir', function () {
            const tmp_dir = tmp.path;
            const src_files = [File.expandPath(__dirname + '/test_files/sample.txt'), File.expandPath(__dirname + '/test_files/empty.txt'), File.expandPath(__dirname + '/test_files/24_bytes_file.txt'), File.expandPath(__dirname + '/test_files')];
            const dest_folder = tmp_dir;
            FileUtils.cpR(src_files, dest_folder);
            expect(FsExtra.existsSync(dest_folder + '/sample.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/empty.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/24_bytes_file.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files')).toEqual(true);
        });
        it('copy a directory to parent dir target', function () {
            const tmp_dir = tmp.path;
            const src_dir = File.expandPath(__dirname + '/test_files');
            const dest_folder = tmp_dir;
            FileUtils.cpR(src_dir, dest_folder);
            expect(FsExtra.existsSync(dest_folder + '/test_files')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/sample.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/empty.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/24_bytes_file.txt')).toEqual(true);
        });
        it('copy a directory to same dir target', function () {
            const tmp_dir = tmp.path;
            const src_dir = File.expandPath(__dirname + '/test_files');
            const dest_folder = tmp_dir + '/test_files';
            FileUtils.cpR(src_dir, dest_folder);
            expect(FsExtra.existsSync(dest_folder)).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/sample.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/empty.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/24_bytes_file.txt')).toEqual(true);
        });
        it('copy a directory to same existing dir target', function () {
            const tmp_dir = tmp.path;
            const src_dir = File.expandPath(__dirname + '/test_files');
            const dest_folder = tmp_dir + '/test_files';
            FileUtils.mkdirP(dest_folder);
            FileUtils.cpR(src_dir, dest_folder);
            expect(FsExtra.existsSync(dest_folder)).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/sample.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/empty.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/24_bytes_file.txt')).toEqual(true);
        });
        it('throws with the missing path name when src array contains a missing entry', function () {
            const tmp_dir = tmp.path;
            const missing = tmp_dir + '/does_not_exist';
            expect(() => FileUtils.cpR([missing], tmp_dir)).toThrow(new Error(`Given 'src' in array of files is no valid path. Path not found: '${missing}'`));
        });
    });
    describe('cp_r() (deprecated alias)', function () {

        it('copy a file to dir', function () {
            const tmp_dir = tmp.path;
            const src_file = File.expandPath(__dirname + '/test_files/sample.txt');
            const dest_folder = tmp_dir;
            FileUtils.cp_r(src_file, dest_folder);
            expect(FsExtra.existsSync(dest_folder + '/sample.txt')).toEqual(true);
        });
        it('copy a file to file', function () {
            const tmp_dir = tmp.path;
            const src_file = File.expandPath(__dirname + '/test_files/sample.txt');
            const dest_file = tmp_dir + '/sample.txt';
            FileUtils.cp_r(src_file, dest_file);
            expect(FsExtra.existsSync(dest_file)).toEqual(true);
        });
        it('copy a array of files and directory to dir', function () {
            const tmp_dir = tmp.path;
            const src_files = [File.expandPath(__dirname + '/test_files/sample.txt'), File.expandPath(__dirname + '/test_files/empty.txt'), File.expandPath(__dirname + '/test_files/24_bytes_file.txt'), File.expandPath(__dirname + '/test_files')];
            const dest_folder = tmp_dir;
            FileUtils.cp_r(src_files, dest_folder);
            expect(FsExtra.existsSync(dest_folder + '/sample.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/empty.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/24_bytes_file.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files')).toEqual(true);
        });
        it('copy a directory to parent dir target', function () {
            const tmp_dir = tmp.path;
            const src_dir = File.expandPath(__dirname + '/test_files');
            const dest_folder = tmp_dir;
            FileUtils.cp_r(src_dir, dest_folder);
            expect(FsExtra.existsSync(dest_folder + '/test_files')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/sample.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/empty.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/24_bytes_file.txt')).toEqual(true);
        });
        it('copy a directory to same dir target', function () {
            const tmp_dir = tmp.path;
            const src_dir = File.expandPath(__dirname + '/test_files');
            const dest_folder = tmp_dir + '/test_files';
            FileUtils.cp_r(src_dir, dest_folder);
            expect(FsExtra.existsSync(dest_folder)).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/sample.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/empty.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/24_bytes_file.txt')).toEqual(true);
        });
        it('copy a directory to same existing dir target', function () {
            const tmp_dir = tmp.path;
            const src_dir = File.expandPath(__dirname + '/test_files');
            const dest_folder = tmp_dir + '/test_files';
            FileUtils.mkdirP(dest_folder);
            FileUtils.cp_r(src_dir, dest_folder);
            expect(FsExtra.existsSync(dest_folder)).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/sample.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/empty.txt')).toEqual(true);
            expect(FsExtra.existsSync(dest_folder + '/test_files/24_bytes_file.txt')).toEqual(true);
        });
    });
});

describe('FileUtils (Milestone F)', function () {
    const Fs = require('fs');
    const tmp = useTmpDir();

    describe('pwd() and getwd()', function () {
        it('returns current working directory matching process.cwd()', function () {
            expect(FileUtils.pwd()).toEqual(process.cwd());
            expect(FileUtils.getwd()).toEqual(process.cwd());
            FileUtils.cd(tmp.path, () => {
                expect(Fs.realpathSync(FileUtils.pwd()).replace(/\\/g, '/')).toEqual(tmp.path);
                expect(Fs.realpathSync(FileUtils.getwd()).replace(/\\/g, '/')).toEqual(tmp.path);
            });
        });
    });

    describe('cd() and chdir()', function () {
        it('changes cwd without callback and returns 0', function () {
            const sub = tmp.path + '/cd_sub';
            FileUtils.mkdir(sub);
            expect(FileUtils.cd(sub)).toEqual(0);
            expect(Fs.realpathSync(process.cwd()).replace(/\\/g, '/')).toEqual(sub);
        });

        it('supports 2-arg (dir, fn), restores cwd, and returns callback result', function () {
            const before = process.cwd();
            const sub = tmp.path + '/cd_block';
            FileUtils.mkdir(sub);
            const res = FileUtils.cd(sub, (dir) => {
                expect(dir).toEqual(sub);
                expect(Fs.realpathSync(process.cwd()).replace(/\\/g, '/')).toEqual(sub);
                return 'done';
            });
            expect(res).toEqual('done');
            expect(process.cwd()).toEqual(before);
        });

        it('supports 3-arg (dir, options, fn) and chdir alias', function () {
            const before = process.cwd();
            const sub = tmp.path + '/chdir_block';
            FileUtils.mkdir(sub);
            const res = FileUtils.chdir(sub, {}, (dir) => {
                expect(dir).toEqual(sub);
                return 42;
            });
            expect(res).toEqual(42);
            expect(process.cwd()).toEqual(before);
        });

        it('restores cwd even when callback throws', function () {
            const before = process.cwd();
            const sub = tmp.path + '/cd_err';
            FileUtils.mkdir(sub);
            expect(() => FileUtils.cd(sub, () => {
                throw new Error('boom');
            })).toThrow('boom');
            expect(process.cwd()).toEqual(before);
        });

        it('respects { noop: true }', function () {
            const before = process.cwd();
            const sub = tmp.path + '/cd_noop';
            FileUtils.mkdir(sub);
            expect(FileUtils.cd(sub, { noop: true })).toEqual(null);
            expect(process.cwd()).toEqual(before);
            let called = false;
            expect(FileUtils.chdir(sub, { noop: true }, () => { called = true; })).toEqual(null);
            expect(called).toEqual(false);
            expect(process.cwd()).toEqual(before);
        });

        it('throws ArgumentError/TypeError/ENOENT on invalid arguments', function () {
            expect(() => FileUtils.cd()).toThrow(/ArgumentError/);
            expect(() => FileUtils.cd(123)).toThrow(/TypeError/);
            expect(() => FileUtils.cd(tmp.path, 'bad')).toThrow(/TypeError/);
            expect(() => FileUtils.cd(tmp.path, {}, 'not_fn')).toThrow(/TypeError/);
            expect(() => FileUtils.cd(tmp.path + '/missing')).toThrow();
        });
    });

    describe('touch()', function () {
        it('creates empty files for single path and array', function () {
            const f1 = tmp.path + '/t1.txt';
            const f2 = tmp.path + '/t2.txt';
            expect(FileUtils.touch(f1)).toEqual([f1]);
            expect(File.isFile(f1)).toEqual(true);
            expect(File.read(f1)).toEqual('');
            expect(FileUtils.touch([f1, f2])).toEqual([f1, f2]);
            expect(File.isFile(f2)).toEqual(true);
        });

        it('updates mtime and supports custom { mtime }', function () {
            const f = tmp.path + '/mtime.txt';
            const past = new Date('2020-05-06T07:08:09.000Z');
            FileUtils.touch(f, { mtime: past });
            expect(Math.abs(Fs.statSync(f).mtimeMs - past.getTime())).toBeLessThan(1000);
            const newer = new Date('2024-01-02T03:04:05.000Z');
            FileUtils.touch(f, { mtime: newer });
            expect(Math.abs(Fs.statSync(f).mtimeMs - newer.getTime())).toBeLessThan(1000);
        });

        it('throws ENOENT with { nocreate: true } when file does not exist', function () {
            const missing = tmp.path + '/missing.txt';
            expect(() => FileUtils.touch(missing, { nocreate: true })).toThrow(/ENOENT/);
        });

        it('respects { noop: true }', function () {
            const f = tmp.path + '/noop_touch.txt';
            expect(FileUtils.touch(f, { noop: true })).toEqual(null);
            expect(File.isExisting(f)).toEqual(false);
        });

        it('throws on missing or invalid arguments', function () {
            expect(() => FileUtils.touch()).toThrow(/ArgumentError/);
            expect(() => FileUtils.touch(123)).toThrow(/TypeError/);
        });
    });

    describe('isUptodate()', function () {
        it('returns false when new_file does not exist', function () {
            const old_f = tmp.path + '/old.txt';
            File.write(old_f, 'a');
            expect(FileUtils.isUptodate(tmp.path + '/missing.txt', [old_f])).toEqual(false);
        });

        it('returns false when timestamps are equal (strictly greater required)', function () {
            const new_f = tmp.path + '/new.txt';
            const old_f = tmp.path + '/old.txt';
            File.write(new_f, 'n');
            File.write(old_f, 'o');
            const t = new Date('2023-06-01T12:00:00.000Z');
            Fs.utimesSync(new_f, t, t);
            Fs.utimesSync(old_f, t, t);
            expect(FileUtils.isUptodate(new_f, [old_f])).toEqual(false);
        });

        it('returns true only when new_file is strictly newer than all existing old_list entries', function () {
            const new_f = tmp.path + '/new.txt';
            const old_f1 = tmp.path + '/old1.txt';
            const old_f2 = tmp.path + '/old2.txt';
            const missing_old = tmp.path + '/missing_old.txt';
            File.write(new_f, 'n');
            File.write(old_f1, 'o1');
            File.write(old_f2, 'o2');
            Fs.utimesSync(old_f1, new Date('2023-01-01T00:00:00Z'), new Date('2023-01-01T00:00:00Z'));
            Fs.utimesSync(new_f, new Date('2023-01-02T00:00:00Z'), new Date('2023-01-02T00:00:00Z'));
            Fs.utimesSync(old_f2, new Date('2023-01-03T00:00:00Z'), new Date('2023-01-03T00:00:00Z'));

            expect(FileUtils.isUptodate(new_f, [])).toEqual(true);
            expect(FileUtils.isUptodate(new_f, [old_f1, missing_old])).toEqual(true);
            expect(FileUtils.isUptodate(new_f, [old_f1, old_f2])).toEqual(false);
        });

        it('throws on invalid arguments', function () {
            expect(() => FileUtils.isUptodate('a')).toThrow(/ArgumentError/);
            expect(() => FileUtils.isUptodate(123, [])).toThrow(/TypeError/);
        });
    });

    describe('mkdir(), makedirs(), mkpath()', function () {
        it('creates single and multiple directories non-recursively', function () {
            const d1 = tmp.path + '/d1';
            const d2 = tmp.path + '/d2';
            const d3 = tmp.path + '/d3';
            expect(FileUtils.mkdir(d1)).toEqual([d1]);
            expect(File.isDirectory(d1)).toEqual(true);
            expect(FileUtils.mkdir([d2, d3], { mode: 0o750 })).toEqual([d2, d3]);
            expect(Fs.statSync(d2).mode & 0o777).toEqual(0o750);
        });

        it('throws when parent does not exist or target already exists', function () {
            const d = tmp.path + '/existing';
            FileUtils.mkdir(d);
            expect(() => FileUtils.mkdir(d)).toThrow(/EEXIST/);
            expect(() => FileUtils.mkdir(tmp.path + '/no_parent/child')).toThrow(/ENOENT/);
        });

        it('respects { noop: true }', function () {
            const d = tmp.path + '/noop_dir';
            expect(FileUtils.mkdir(d, { noop: true })).toEqual(null);
            expect(File.isExisting(d)).toEqual(false);
        });

        it('makedirs and mkpath create directories recursively with { mode, noop }', function () {
            const p1 = tmp.path + '/mk1/sub/leaf';
            const p2 = tmp.path + '/mk2/sub/leaf';
            expect(FileUtils.makedirs(p1, { mode: 0o750 })).toEqual([p1]);
            expect(File.isDirectory(p1)).toEqual(true);
            expect(Fs.statSync(p1).mode & 0o777).toEqual(0o750);
            expect(FileUtils.mkpath([p2])).toEqual([p2]);
            expect(File.isDirectory(p2)).toEqual(true);
            const p3 = tmp.path + '/mk_noop/sub';
            expect(FileUtils.mkdirP(p3, { noop: true })).toEqual([p3]);
            expect(File.isExisting(tmp.path + '/mk_noop')).toEqual(false);
        });
    });

    describe('rmdir(), rm(), remove(), rmF(), removeFile(), safeUnlink(), rmtree(), removeDir(), removeEntry(), removeEntrySecure()', function () {
        it('rmdir removes empty directories and supports { parents: true, noop: true }', function () {
            const d = tmp.path + '/empty_d';
            FileUtils.mkdir(d);
            expect(FileUtils.rmdir(d, { noop: true })).toEqual(null);
            expect(File.isDirectory(d)).toEqual(true);
            expect(FileUtils.rmdir(d)).toEqual([d]);
            expect(File.isExisting(d)).toEqual(false);

            const nested = tmp.path + '/p1/p2/p3';
            const keep = tmp.path + '/p1/keep.txt';
            FileUtils.mkdirP(nested);
            File.write(keep, 'k');
            expect(FileUtils.rmdir(nested, { parents: true })).toEqual([nested]);
            expect(File.isExisting(tmp.path + '/p1/p2')).toEqual(false);
            expect(File.isDirectory(tmp.path + '/p1')).toEqual(true);
        });

        it('rm, remove, rmF, removeFile, and safeUnlink remove files and symlinks', function () {
            const f1 = tmp.path + '/r1.txt';
            const f2 = tmp.path + '/r2.txt';
            const f3 = tmp.path + '/r3.txt';
            const f4 = tmp.path + '/r4.txt';
            const f5 = tmp.path + '/r5.txt';
            FileUtils.touch([f1, f2, f3, f4, f5]);

            expect(FileUtils.rm(f1, { noop: true })).toEqual(null);
            expect(File.isFile(f1)).toEqual(true);
            expect(FileUtils.rm(f1)).toEqual([f1]);
            expect(File.isExisting(f1)).toEqual(false);

            expect(FileUtils.remove(f2)).toEqual([f2]);
            expect(File.isExisting(f2)).toEqual(false);

            expect(FileUtils.removeFile(f3)).toEqual(1);
            expect(File.isExisting(f3)).toEqual(false);
            expect(FileUtils.removeFile(tmp.path + '/missing.txt', true)).toEqual(null);
            expect(() => FileUtils.removeFile(tmp.path + '/missing.txt')).toThrow(/ENOENT/);

            expect(FileUtils.rmF([f4, tmp.path + '/missing_f.txt'])).toEqual([f4, tmp.path + '/missing_f.txt']);
            expect(File.isExisting(f4)).toEqual(false);

            expect(FileUtils.safeUnlink(f5, tmp.path + '/missing_su.txt')).toEqual([f5, tmp.path + '/missing_su.txt']);
            expect(File.isExisting(f5)).toEqual(false);
        });

        it('rmtree, removeDir, removeEntry, and removeEntrySecure remove entries recursively', function () {
            const d1 = tmp.path + '/rt/sub';
            FileUtils.mkdirP(d1);
            File.write(d1 + '/a.txt', 'a');
            expect(FileUtils.rmtree(tmp.path + '/rt', { noop: true })).toEqual(null);
            expect(File.isDirectory(tmp.path + '/rt')).toEqual(true);
            expect(FileUtils.rmtree(tmp.path + '/rt')).toEqual([tmp.path + '/rt']);
            expect(File.isExisting(tmp.path + '/rt')).toEqual(false);

            const d2 = tmp.path + '/rdir/sub';
            FileUtils.mkdirP(d2);
            File.write(d2 + '/a.txt', 'a');
            expect(FileUtils.removeDir(tmp.path + '/rdir')).toEqual(0);
            expect(File.isExisting(tmp.path + '/rdir')).toEqual(false);

            const f_not_dir = tmp.path + '/not_a_dir.txt';
            File.write(f_not_dir, 'x');
            expect(() => FileUtils.removeDir(f_not_dir)).toThrow(/ENOTDIR/);
            expect(FileUtils.removeDir(f_not_dir, true)).toEqual(0);
            expect(File.isExisting(f_not_dir)).toEqual(false);

            const d3 = tmp.path + '/rentry/sub';
            FileUtils.mkdirP(d3);
            File.write(d3 + '/b.txt', 'b');
            expect(FileUtils.removeEntry(tmp.path + '/rentry')).toEqual(0);
            expect(File.isExisting(tmp.path + '/rentry')).toEqual(false);
            expect(FileUtils.removeEntry(tmp.path + '/missing_entry', true)).toEqual(null);

            const d4 = tmp.path + '/rsec/sub';
            FileUtils.mkdirP(d4);
            File.write(d4 + '/c.txt', 'c');
            expect(FileUtils.removeEntrySecure(tmp.path + '/rsec')).toEqual(null);
            expect(File.isExisting(tmp.path + '/rsec')).toEqual(false);
            expect(FileUtils.removeEntrySecure(tmp.path + '/missing_sec', true)).toEqual(null);
        });

        it('removeEntrySecure aborts on non-sticky world-writable parent directory', function () {
            const unsafe_parent = tmp.path + '/world_writable';
            const target = unsafe_parent + '/child';
            FileUtils.mkdirP(target);
            Fs.chmodSync(unsafe_parent, 0o777);
            try {
                if ((Fs.statSync(unsafe_parent).mode & 0o002) !== 0) {
                    expect(() => FileUtils.removeEntrySecure(target)).toThrow(/ArgumentError/);
                    expect(File.isDirectory(target)).toEqual(true);
                }
            } finally {
                Fs.chmodSync(unsafe_parent, 0o755);
            }
        });
    });

    describe('chmod() and chmodR()', function () {
        it('sets numeric and symbolic modes on files and directories', function () {
            const f1 = tmp.path + '/c1.txt';
            const f2 = tmp.path + '/c2.txt';
            FileUtils.touch([f1, f2]);
            expect(FileUtils.chmod(0o600, f1)).toEqual([f1]);
            expect(Fs.statSync(f1).mode & 0o777).toEqual(0o600);
            expect(FileUtils.chmod('u=rwx,go=rx', [f1, f2])).toEqual([f1, f2]);
            expect(Fs.statSync(f1).mode & 0o777).toEqual(0o755);
            expect(Fs.statSync(f2).mode & 0o777).toEqual(0o755);
            expect(FileUtils.chmod(0o644, f1, { noop: true })).toEqual(null);
            expect(Fs.statSync(f1).mode & 0o777).toEqual(0o755);
        });

        it('does not follow symlinks in chmod', function () {
            const target = tmp.path + '/sym_target.txt';
            const link = tmp.path + '/sym_link.txt';
            File.write(target, 'x');
            FileUtils.chmod(0o644, target);
            FileUtils.lnS(target, link);
            FileUtils.chmod(0o600, link);
            expect(Fs.statSync(target).mode & 0o777).toEqual(0o644);
        });

        it('chmodR applies permissions recursively and handles noop/force', function () {
            const root = tmp.path + '/chmod_tree';
            const sub = root + '/sub';
            const f = sub + '/file.txt';
            FileUtils.mkdirP(sub);
            File.write(f, 'x');
            expect(FileUtils.chmodR(0o750, root, { noop: true })).toEqual(null);
            expect(FileUtils.chmodR(0o750, root)).toEqual([root]);
            expect(Fs.statSync(root).mode & 0o777).toEqual(0o750);
            expect(Fs.statSync(sub).mode & 0o777).toEqual(0o750);
            expect(Fs.statSync(f).mode & 0o777).toEqual(0o750);
            expect(FileUtils.chmodR(0o644, tmp.path + '/missing_chmod', { force: true })).toEqual([tmp.path + '/missing_chmod']);
            expect(() => FileUtils.chmod('badmode', f)).toThrow(/ArgumentError/);
        });
    });

    describe('chown() and chownR()', function () {
        it('accepts numeric uid/gid and null, and supports noop/force', function () {
            const dir = tmp.path + '/chown_tree';
            const f = dir + '/f.txt';
            FileUtils.mkdir(dir);
            File.write(f, 'x');
            const uid = typeof process.getuid === 'function' ? process.getuid() : null;
            const gid = typeof process.getgid === 'function' ? process.getgid() : null;
            expect(FileUtils.chown(uid, gid, f)).toEqual([f]);
            expect(FileUtils.chown(null, null, f)).toEqual([f]);
            expect(FileUtils.chown(uid, gid, f, { noop: true })).toEqual(null);
            expect(FileUtils.chownR(uid, null, dir)).toEqual([dir]);
            expect(FileUtils.chownR(null, gid, dir, { noop: true })).toEqual(null);
            expect(FileUtils.chownR(uid, gid, tmp.path + '/missing_chown', { force: true })).toEqual([tmp.path + '/missing_chown']);
            expect(() => FileUtils.chown('bad_user', null, f)).toThrow(/TypeError/);
        });
    });

    describe('lnS(), symlink(), lnSf(), lnSr(), ln(), link(), linkEntry()', function () {
        it('creates symbolic links with lnS, symlink, lnSf, and lnSr', function () {
            const target1 = tmp.path + '/target1.txt';
            const target2 = tmp.path + '/target2.txt';
            const link1 = tmp.path + '/link1.txt';
            File.write(target1, 'one');
            File.write(target2, 'two');

            expect(FileUtils.lnS(target1, link1)).toEqual(0);
            expect(Fs.lstatSync(link1).isSymbolicLink()).toEqual(true);
            expect(File.read(link1)).toEqual('one');
            expect(() => FileUtils.symlink(target2, link1)).toThrow(/EEXIST/);
            expect(FileUtils.lnSf(target2, link1)).toEqual(0);
            expect(File.read(link1)).toEqual('two');

            const dest_dir = tmp.path + '/sym_dir';
            FileUtils.mkdir(dest_dir);
            expect(FileUtils.symlink([target1, target2], dest_dir)).toEqual([target1, target2]);
            expect(Fs.lstatSync(dest_dir + '/target1.txt').isSymbolicLink()).toEqual(true);
            expect(Fs.lstatSync(dest_dir + '/target2.txt').isSymbolicLink()).toEqual(true);

            const dir_a = tmp.path + '/dir_a/sub';
            const dir_b = tmp.path + '/dir_b';
            FileUtils.mkdirP(dir_a);
            FileUtils.mkdir(dir_b);
            File.write(dir_a + '/rel.txt', 'rel');
            expect(FileUtils.lnSr(dir_a + '/rel.txt', dir_b + '/rel_link.txt')).toEqual(0);
            expect(Fs.readlinkSync(dir_b + '/rel_link.txt').replace(/\\/g, '/')).toEqual('../dir_a/sub/rel.txt');
            expect(File.read(dir_b + '/rel_link.txt')).toEqual('rel');

            expect(FileUtils.lnS(target1, tmp.path + '/noop_s.txt', { noop: true })).toEqual(null);
            expect(File.isExisting(tmp.path + '/noop_s.txt')).toEqual(false);
        });

        it('creates hard links with ln, link, and linkEntry', function () {
            const src = tmp.path + '/hard_src.txt';
            const h1 = tmp.path + '/h1.txt';
            const h2 = tmp.path + '/h2.txt';
            File.write(src, 'hard');
            expect(FileUtils.ln(src, h1)).toEqual(0);
            expect(Fs.statSync(src).ino).toEqual(Fs.statSync(h1).ino);
            expect(() => FileUtils.link(src, h1)).toThrow(/EEXIST/);
            expect(FileUtils.link(src, h1, { force: true })).toEqual(0);
            expect(FileUtils.ln(src, h2, { noop: true })).toEqual(null);
            expect(File.isExisting(h2)).toEqual(false);

            const tree_src = tmp.path + '/le_src/sub';
            const tree_dst = tmp.path + '/le_dst';
            FileUtils.mkdirP(tree_src);
            File.write(tree_src + '/item.txt', 'item');
            expect(FileUtils.linkEntry(tmp.path + '/le_src', tree_dst)).toEqual(null);
            expect(Fs.statSync(tree_src + '/item.txt').ino).toEqual(Fs.statSync(tree_dst + '/sub/item.txt').ino);
        });
    });

    describe('cmp(), compareFile(), isIdentical()', function () {
        it('compares files byte-for-byte', function () {
            const a = tmp.path + '/a.bin';
            const b = tmp.path + '/b.bin';
            const c = tmp.path + '/c.bin';
            const d = tmp.path + '/d.bin';
            Fs.writeFileSync(a, Buffer.from([0, 1, 2, 255]));
            Fs.writeFileSync(b, Buffer.from([0, 1, 2, 255]));
            Fs.writeFileSync(c, Buffer.from([0, 1, 2, 254]));
            Fs.writeFileSync(d, Buffer.from([0, 1]));

            expect(FileUtils.cmp(a, a)).toEqual(true);
            expect(FileUtils.cmp(a, b)).toEqual(true);
            expect(FileUtils.compareFile(a, c)).toEqual(false);
            expect(FileUtils.isIdentical(a, d)).toEqual(false);
            expect(() => FileUtils.cmp(a, tmp.path + '/missing.bin')).toThrow(/ENOENT/);
        });
    });

    describe('install(), copyFile(), copyEntry(), cpLr()', function () {
        it('install copies files, creates parent dirs, and applies mode and preserve', function () {
            const src = tmp.path + '/app.sh';
            const dest = tmp.path + '/bin/sub/app.sh';
            File.write(src, 'echo hi');
            const mtime = new Date('2022-03-04T05:06:07.000Z');
            Fs.utimesSync(src, mtime, mtime);

            expect(FileUtils.install(src, dest, { mode: 0o750, preserve: true })).toEqual(null);
            expect(File.read(dest)).toEqual('echo hi');
            expect(Fs.statSync(dest).mode & 0o777).toEqual(0o750);
            expect(Math.abs(Fs.statSync(dest).mtimeMs - mtime.getTime())).toBeLessThan(1000);

            const dir_dest = tmp.path + '/bin_dir';
            FileUtils.mkdir(dir_dest);
            const src2 = tmp.path + '/lib.js';
            File.write(src2, 'module.exports = 1;');
            expect(FileUtils.install([src, src2], dir_dest)).toEqual(null);
            expect(File.read(dir_dest + '/lib.js')).toEqual('module.exports = 1;');

            expect(FileUtils.install(src, tmp.path + '/noop_inst.sh', { noop: true })).toEqual(null);
            expect(File.isExisting(tmp.path + '/noop_inst.sh')).toEqual(false);
        });

        it('copyFile copies file and preserves timestamps/mode when preserve=true', function () {
            const src = tmp.path + '/cf_src.txt';
            const dst = tmp.path + '/cf_dst.txt';
            File.write(src, 'copy_file_data');
            Fs.chmodSync(src, 0o640);
            const mtime = new Date('2021-07-08T09:10:11.000Z');
            Fs.utimesSync(src, mtime, mtime);

            expect(FileUtils.copyFile(src, dst, true)).toEqual(null);
            expect(File.read(dst)).toEqual('copy_file_data');
            expect(Fs.statSync(dst).mode & 0o777).toEqual(0o640);
            expect(Math.abs(Fs.statSync(dst).mtimeMs - mtime.getTime())).toBeLessThan(1000);
        });

        it('copyEntry recursively copies files, dirs, and symlinks', function () {
            const src = tmp.path + '/ce_src';
            const dst = tmp.path + '/ce_dst';
            FileUtils.mkdirP(src + '/sub');
            File.write(src + '/f1.txt', 'one');
            File.write(src + '/sub/f2.txt', 'two');
            FileUtils.lnS('../f1.txt', src + '/sub/sym.txt');

            expect(FileUtils.copyEntry(src, dst)).toEqual(null);
            expect(File.read(dst + '/f1.txt')).toEqual('one');
            expect(File.read(dst + '/sub/f2.txt')).toEqual('two');
            expect(Fs.lstatSync(dst + '/sub/sym.txt').isSymbolicLink()).toEqual(true);
            expect(Fs.readlinkSync(dst + '/sub/sym.txt')).toEqual('../f1.txt');
            expect(() => FileUtils.copyEntry(src, src + '/into_self')).toThrow(/ArgumentError/);
        });

        it('cpLr recursively hard-links trees and supports options', function () {
            const src = tmp.path + '/cplr_src';
            const dst = tmp.path + '/cplr_dst';
            FileUtils.mkdirP(src + '/sub');
            File.write(src + '/f1.txt', 'alpha');
            File.write(src + '/sub/f2.txt', 'beta');

            expect(FileUtils.cpLr(src, dst)).toEqual(null);
            expect(Fs.statSync(src + '/f1.txt').ino).toEqual(Fs.statSync(dst + '/f1.txt').ino);
            expect(Fs.statSync(src + '/sub/f2.txt').ino).toEqual(Fs.statSync(dst + '/sub/f2.txt').ino);

            const container = tmp.path + '/cplr_container';
            FileUtils.mkdir(container);
            expect(FileUtils.cpLr(src, container)).toEqual(null);
            expect(File.read(container + '/cplr_src/f1.txt')).toEqual('alpha');

            expect(FileUtils.cpLr(src, tmp.path + '/cplr_noop', { noop: true })).toEqual(null);
            expect(File.isExisting(tmp.path + '/cplr_noop')).toEqual(false);
        });
    });

    describe('Additional coverage & edge cases', function () {
        it('covers copy() and cpR() error paths', function () {
            const existing = tmp.path + '/exists.txt';
            const missing = tmp.path + '/missing.txt';
            File.write(existing, 'hi');
            expect(() => FileUtils.copy([missing], tmp.path)).toThrow(/File not found/);
            expect(() => FileUtils.copy([existing], tmp.path + '/no_dir')).toThrow(/Directory not found/);
            expect(() => FileUtils.copy(missing, tmp.path)).toThrow(/file not found/);
            expect(() => FileUtils.cpR([existing], tmp.path + '/no_dir')).toThrow(/Directory not found/);
            expect(() => FileUtils.cpR(missing, tmp.path)).toThrow(/path not found/);
        });

        it('covers copyFile(), copyEntry(), and cpLr() options and validation', function () {
            expect(() => FileUtils.copyFile('a')).toThrow(/ArgumentError/);
            expect(() => FileUtils.copyFile(123, 'b')).toThrow(/TypeError/);
            expect(() => FileUtils.copyFile('a', 123)).toThrow(/TypeError/);

            const src = tmp.path + '/cf_orig.txt';
            const sym = tmp.path + '/cf_sym.txt';
            const dst = tmp.path + '/cf_out.txt';
            File.write(src, 'symdata');
            FileUtils.lnS(src, sym);
            expect(FileUtils.copyFile(sym, dst, true, false)).toEqual(null);
            expect(File.read(dst)).toEqual('symdata');

            expect(() => FileUtils.copyEntry('a')).toThrow(/ArgumentError/);
            expect(() => FileUtils.copyEntry(123, 'b')).toThrow(/TypeError/);
            expect(() => FileUtils.copyEntry('a', 123)).toThrow(/TypeError/);

            const f_src = tmp.path + '/ce_file.txt';
            const f_dst = tmp.path + '/ce_file_dst.txt';
            File.write(f_src, 'ce_data');
            File.write(f_dst, 'old_data');
            expect(FileUtils.copyEntry(f_src, f_dst, true, false, true)).toEqual(null);
            expect(File.read(f_dst)).toEqual('ce_data');

            const sym_dst = tmp.path + '/ce_sym_dst.txt';
            File.write(sym_dst, 'to_replace');
            expect(FileUtils.copyEntry(sym, sym_dst, false, false, true)).toEqual(null);
            expect(Fs.lstatSync(sym_dst).isSymbolicLink()).toEqual(true);

            const deref_dst = tmp.path + '/ce_deref_dst.txt';
            expect(FileUtils.copyEntry(sym, deref_dst, true, true, false)).toEqual(null);
            expect(Fs.lstatSync(deref_dst).isSymbolicLink()).toEqual(false);
            expect(File.read(deref_dst)).toEqual('symdata');

            const dir_src = tmp.path + '/ce_dir_src';
            const dir_dst = tmp.path + '/ce_dir_dst';
            FileUtils.mkdir(dir_src);
            File.write(dir_src + '/a.txt', 'a');
            expect(FileUtils.copyEntry(dir_src, dir_dst, true)).toEqual(null);
            expect(File.read(dir_dst + '/a.txt')).toEqual('a');

            const file_blocking_dir = tmp.path + '/ce_blocking_file';
            File.write(file_blocking_dir, 'not a dir');
            expect(() => FileUtils.copyEntry(dir_src, file_blocking_dir)).toThrow();

            expect(() => FileUtils.cpLr('a')).toThrow(/ArgumentError/);
            const lr_sym_dst = tmp.path + '/cplr_sym_noderef';
            expect(FileUtils.cpLr(sym, lr_sym_dst, { dereference_root: false })).toEqual(null);
            expect(Fs.lstatSync(lr_sym_dst).isSymbolicLink()).toEqual(true);
        });

        it('covers install() identical skip, overwrite, EEXIST, owner/group, and validation', function () {
            expect(() => FileUtils.install('a')).toThrow(/ArgumentError/);
            const s1 = tmp.path + '/inst1.txt';
            const s2 = tmp.path + '/inst2.txt';
            const d1 = tmp.path + '/inst_dest.txt';
            File.write(s1, 'same');
            File.write(s2, 'different');

            expect(() => FileUtils.install([s1, s2], s1)).toThrow(/EEXIST/);

            const uid = typeof process.getuid === 'function' ? process.getuid() : null;
            const gid = typeof process.getgid === 'function' ? process.getgid() : null;
            expect(FileUtils.install(s1, d1, { owner: uid, group: gid, mode: 0o640 })).toEqual(null);
            expect(File.read(d1)).toEqual('same');
            expect(FileUtils.install(s1, d1, { mode: 0o600 })).toEqual(null);
            expect(Fs.statSync(d1).mode & 0o777).toEqual(0o640);
            expect(FileUtils.install(s2, d1, { mode: 0o600 })).toEqual(null);
            expect(File.read(d1)).toEqual('different');
            expect(Fs.statSync(d1).mode & 0o777).toEqual(0o600);
        });

        it('covers mkdir(), mkdirP(), rmdir(), rm(), rmF(), safeUnlink(), removeFile(), removeDir(), removeEntry(), removeEntrySecure() edge cases', function () {
            expect(() => FileUtils.mkdir()).toThrow(/ArgumentError/);
            expect(() => FileUtils.mkdir(tmp.path + '/bad_sym_mode', { mode: 'u=rwx' })).toThrow(/ArgumentError/);
            expect(() => FileUtils.mkdirP()).toThrow(/ArgumentError/);
            expect(() => FileUtils.rmdir()).toThrow(/ArgumentError/);
            expect(() => FileUtils.rm()).toThrow(/ArgumentError/);
            expect(() => FileUtils.rmF()).toThrow(/ArgumentError/);
            expect(() => FileUtils.safeUnlink()).toThrow(/ArgumentError/);
            expect(() => FileUtils.removeFile()).toThrow(/ArgumentError/);
            expect(() => FileUtils.removeFile(123)).toThrow(/TypeError/);
            expect(() => FileUtils.removeDir()).toThrow(/ArgumentError/);
            expect(() => FileUtils.removeDir(123)).toThrow(/TypeError/);
            expect(() => FileUtils.removeEntry()).toThrow(/ArgumentError/);
            expect(() => FileUtils.removeEntry(123)).toThrow(/TypeError/);
            expect(() => FileUtils.removeEntrySecure()).toThrow(/ArgumentError/);
            expect(() => FileUtils.removeEntrySecure(123)).toThrow(/TypeError/);

            const su1 = tmp.path + '/su1.txt';
            const su2 = tmp.path + '/su2.txt';
            FileUtils.touch([su1, su2]);
            expect(FileUtils.safeUnlink(su1, { noop: true })).toEqual(null);
            expect(File.isFile(su1)).toEqual(true);
            expect(FileUtils.safeUnlink(su1)).toEqual([su1]);
            expect(File.isExisting(su1)).toEqual(false);
            expect(FileUtils.safeUnlink(su2, tmp.path + '/su_miss.txt', { noop: true })).toEqual(null);
            expect(File.isFile(su2)).toEqual(true);
            expect(FileUtils.safeUnlink(su2)).toEqual([su2]);

            expect(() => FileUtils.rm(tmp.path + '/rm_missing.txt')).toThrow(/ENOENT/);
            expect(FileUtils.rm(tmp.path + '/rm_missing.txt', { force: true })).toEqual([tmp.path + '/rm_missing.txt']);

            const re_file = tmp.path + '/re_file.txt';
            File.write(re_file, 'x');
            expect(FileUtils.removeEntry(re_file)).toEqual(1);
            expect(() => FileUtils.removeEntry(re_file)).toThrow(/ENOENT/);

            const res_file = tmp.path + '/res_file.txt';
            File.write(res_file, 'y');
            expect(FileUtils.removeEntrySecure(res_file)).toEqual(null);
            expect(File.isExisting(res_file)).toEqual(false);
            expect(() => FileUtils.removeEntrySecure(res_file)).toThrow(/ENOENT/);

            const sticky_parent = tmp.path + '/sticky_parent';
            const sticky_target = sticky_parent + '/target';
            const sticky_nested = sticky_target + '/nested';
            FileUtils.mkdirP(sticky_nested);
            File.write(sticky_nested + '/f.txt', 'z');
            FileUtils.lnS('f.txt', sticky_nested + '/sym.txt');
            Fs.chmodSync(sticky_parent, 0o1777);
            try {
                expect(FileUtils.removeEntrySecure(sticky_target)).toEqual(null);
                expect(File.isExisting(sticky_target)).toEqual(false);
            } finally {
                Fs.chmodSync(sticky_parent, 0o755);
            }

            const unsafe_parent = tmp.path + '/unsafe_force';
            const unsafe_child = unsafe_parent + '/child';
            FileUtils.mkdirP(unsafe_child);
            Fs.chmodSync(unsafe_parent, 0o777);
            try {
                expect(FileUtils.removeEntrySecure(unsafe_child, true)).toEqual(null);
            } finally {
                Fs.chmodSync(unsafe_parent, 0o755);
            }

            const rmr_dir = tmp.path + '/rmr_sec';
            FileUtils.mkdirP(rmr_dir + '/sub');
            expect(FileUtils.rmR(rmr_dir, { noop: true })).toEqual(null);
            expect(FileUtils.rmRf(rmr_dir, { noop: true })).toEqual(null);
            expect(FileUtils.rmR(rmr_dir, { secure: true })).toEqual([rmr_dir]);
            expect(File.isExisting(rmr_dir)).toEqual(false);

            FileUtils.cd(tmp.path, () => {
                FileUtils.mkdirP('rel_p/sub');
                expect(FileUtils.rmdir('rel_p/sub', { parents: true })).toEqual(['rel_p/sub']);
                expect(File.isExisting('rel_p')).toEqual(false);
            });
        });

        it('covers chmod(), chmodR(), chown(), chownR() symbolic modes and error paths', function () {
            expect(() => FileUtils.chmod(0o644)).toThrow(/ArgumentError/);
            expect(() => FileUtils.chmodR(0o644)).toThrow(/ArgumentError/);
            expect(() => FileUtils.chown(null, null)).toThrow(/ArgumentError/);
            expect(() => FileUtils.chownR(null, null)).toThrow(/ArgumentError/);

            const f = tmp.path + '/modes.txt';
            const d = tmp.path + '/modes_dir';
            File.write(f, 'm');
            FileUtils.mkdir(d);

            expect(() => FileUtils.chmod(-1, f)).toThrow(/ArgumentError/);
            expect(() => FileUtils.chmod(1.5, f)).toThrow(/ArgumentError/);
            expect(() => FileUtils.chmod({}, f)).toThrow(/TypeError/);

            FileUtils.chmod(0o600, f);
            FileUtils.chmod('g+rw,o+r,a+x', f);
            expect(Fs.statSync(f).mode & 0o777).toEqual(0o775);
            FileUtils.chmod('o-rx', f);
            expect(Fs.statSync(f).mode & 0o777).toEqual(0o770);
            FileUtils.chmod('g=u', f);
            expect(Fs.statSync(f).mode & 0o777).toEqual(0o770);
            FileUtils.chmod('o=rg', f);
            expect(Fs.statSync(f).mode & 0o777).toEqual(0o777);
            FileUtils.chmod('a-x', f);
            FileUtils.chmod('a+X', f);
            expect(Fs.statSync(f).mode & 0o111).toEqual(0);
            FileUtils.chmod(0o600, d);
            FileUtils.chmod('u+X', d);
            expect(Fs.statSync(d).mode & 0o100).toEqual(0o100);
            FileUtils.chmod('a+t', d);
            FileUtils.chmod('u+s', f);
            FileUtils.chmod('u-s', f);

            expect(() => FileUtils.chmod('z+r', f)).toThrow(/ArgumentError/);
            expect(() => FileUtils.chmod('u+q', f)).toThrow(/ArgumentError/);
            expect(() => FileUtils.chmodR(0o755, tmp.path + '/missing_chmod_r')).toThrow(/ENOENT/);

            const sym = tmp.path + '/chown_sym.txt';
            FileUtils.lnS(f, sym);
            const uid = typeof process.getuid === 'function' ? process.getuid() : -1;
            const gid = typeof process.getgid === 'function' ? process.getgid() : -1;
            expect(FileUtils.chown(String(uid), String(gid), sym)).toEqual([sym]);
            expect(() => FileUtils.chownR(uid, gid, tmp.path + '/missing_chown_r')).toThrow(/ENOENT/);
        });

        it('covers lnS(), lnSf(), lnSr(), ln(), linkEntry(), and compareFile() edge cases', function () {
            expect(() => FileUtils.lnS('a')).toThrow(/ArgumentError/);
            expect(() => FileUtils.lnSf('a')).toThrow(/ArgumentError/);
            expect(() => FileUtils.lnSr('a')).toThrow(/ArgumentError/);
            expect(() => FileUtils.ln('a')).toThrow(/ArgumentError/);
            expect(() => FileUtils.linkEntry('a')).toThrow(/ArgumentError/);
            expect(() => FileUtils.linkEntry(123, 'b')).toThrow(/TypeError/);
            expect(() => FileUtils.linkEntry('a', 123)).toThrow(/TypeError/);

            const f1 = tmp.path + '/l1.txt';
            const f2 = tmp.path + '/l2.txt';
            File.write(f1, 'one');
            File.write(f2, 'two');

            expect(() => FileUtils.lnS([f1, f2], tmp.path + '/out.txt', { target_directory: false })).toThrow(/ArgumentError/);
            expect(() => FileUtils.lnS([123], tmp.path)).toThrow(/TypeError/);
            expect(() => FileUtils.lnS(123, tmp.path)).toThrow(/TypeError/);
            expect(() => FileUtils.lnS(f1, 123)).toThrow(/TypeError/);

            const rel_l = tmp.path + '/rel_via_lns.txt';
            expect(FileUtils.lnS(f1, rel_l, { relative: true })).toEqual(0);
            expect(Fs.readlinkSync(rel_l)).toEqual('l1.txt');

            expect(FileUtils.lnSr(f1, tmp.path + '/noop_lnsr.txt', { noop: true })).toEqual(null);
            expect(FileUtils.lnSr(f2, rel_l, { force: true })).toEqual(0);
            expect(File.read(rel_l)).toEqual('two');

            const real_sub = tmp.path + '/real_sub/deep';
            const sym_sub = tmp.path + '/sym_sub';
            FileUtils.mkdirP(real_sub);
            File.write(real_sub + '/target.txt', 'deep');
            FileUtils.lnS(real_sub, sym_sub);
            const rel_from_sym = tmp.path + '/sym_sub_link.txt';
            expect(FileUtils.lnSr(sym_sub + '/target.txt', rel_from_sym)).toEqual(0);
            expect(File.read(rel_from_sym)).toEqual('deep');

            const ln_dir = tmp.path + '/ln_dir';
            FileUtils.mkdir(ln_dir);
            expect(FileUtils.ln([f1, f2], ln_dir)).toEqual([f1, f2]);
            expect(Fs.statSync(ln_dir + '/l1.txt').ino).toEqual(Fs.statSync(f1).ino);

            const sym_to_f1 = tmp.path + '/sym_to_f1.txt';
            FileUtils.lnS(f1, sym_to_f1);
            const le_deref = tmp.path + '/le_deref.txt';
            File.write(le_deref, 'old');
            expect(FileUtils.linkEntry(sym_to_f1, le_deref, true, true)).toEqual(null);
            expect(Fs.lstatSync(le_deref).isSymbolicLink()).toEqual(false);
            expect(Fs.statSync(le_deref).ino).toEqual(Fs.statSync(f1).ino);

            const le_dir = tmp.path + '/le_dir_src';
            FileUtils.mkdir(le_dir);
            expect(() => FileUtils.linkEntry(le_dir, le_dir + '/child')).toThrow(/ArgumentError/);
            expect(() => FileUtils.linkEntry(le_dir, f1)).toThrow(/EEXIST/);

            expect(() => FileUtils.compareFile('a')).toThrow(/ArgumentError/);
            expect(() => FileUtils.compareFile(123, 'b')).toThrow(/TypeError/);
            expect(() => FileUtils.compareFile('a', 123)).toThrow(/TypeError/);
            expect(() => FileUtils.compareFile(le_dir, le_dir)).toThrow(/EISDIR/);

            const e1 = tmp.path + '/empty1.txt';
            const e2 = tmp.path + '/empty2.txt';
            File.write(e1, '');
            File.write(e2, '');
            expect(FileUtils.compareFile(e1, e2)).toEqual(true);

            const big1 = tmp.path + '/big1.bin';
            const big2 = tmp.path + '/big2.bin';
            const big3 = tmp.path + '/big3.bin';
            const buf = Buffer.alloc(140000, 0x41);
            Fs.writeFileSync(big1, buf);
            Fs.writeFileSync(big2, buf);
            const buf_diff = Buffer.from(buf);
            buf_diff[139999] = 0x42;
            Fs.writeFileSync(big3, buf_diff);
            expect(FileUtils.compareFile(big1, big2)).toEqual(true);
            expect(FileUtils.compareFile(big1, big3)).toEqual(false);
        });

        it('covers _toPathList and _normalizeOptions error branches', function () {
            expect(() => FileUtils.rm([123])).toThrow(/TypeError/);
            expect(() => FileUtils.rm('a', 'bad_options')).toThrow(/TypeError/);
        });

        it('covers remaining branches across copy, cpR, move, cd, install, safeUnlink, lnS, lnSr, chmod, compareFile, and removeEntrySecure', function () {
            // cd with null options/fn
            const sub_cd = tmp.path + '/cd_nulls';
            FileUtils.mkdir(sub_cd);
            const orig = process.cwd();
            try {
                expect(FileUtils.cd(sub_cd, null)).toEqual(0);
                expect(FileUtils.cd(tmp.path, {}, null)).toEqual(0);
            } finally {
                process.chdir(orig);
            }

            // move with noop
            const mv_src = tmp.path + '/mv_noop.txt';
            File.write(mv_src, 'x');
            FileUtils.move(mv_src, tmp.path + '/mv_noop_dst.txt', { noop: true });
            expect(File.isFile(mv_src)).toEqual(true);

            // copy and cpR with trailing slash dest and explicit mode object
            const cp_src = tmp.path + '/cp_slash.txt';
            const cp_dir = tmp.path + '/cp_slash_dest/';
            const cpr_src = tmp.path + '/cpr_slash_src';
            File.write(cp_src, 's');
            FileUtils.mkdir(cp_dir);
            FileUtils.mkdir(cpr_src);
            File.write(cpr_src + '/x.txt', 'x');
            FileUtils.copy(cp_src, cp_dir);
            FileUtils.copy([cp_src], cp_dir);
            FileUtils.cpR(cpr_src, cp_dir, { force: true });
            FileUtils.cpR([cpr_src], cp_dir, { force: true });
            expect(File.isFile(cp_dir + 'cp_slash.txt')).toEqual(true);
            expect(File.isFile(cp_dir + 'cpr_slash_src/x.txt')).toEqual(true);

            // install in cwd (parent_dir === '.'), owner-only, group-only, same-file array error
            const uid = typeof process.getuid === 'function' ? process.getuid() : null;
            const gid = typeof process.getgid === 'function' ? process.getgid() : null;
            FileUtils.cd(tmp.path, () => {
                File.write('inst_local_src.txt', 'local');
                expect(FileUtils.install('inst_local_src.txt', 'inst_local_dst.txt')).toEqual(null);
                expect(File.read('inst_local_dst.txt')).toEqual('local');
                expect(FileUtils.install('inst_local_src.txt', 'inst_uid.txt', { owner: uid })).toEqual(null);
                expect(FileUtils.install('inst_local_src.txt', 'inst_gid.txt', { group: gid })).toEqual(null);
                expect(() => FileUtils.install(['inst_local_src.txt'], '.')).toThrow(/ArgumentError/);
            });

            // safeUnlink with multiple string args and no options
            const sa = tmp.path + '/sa.txt';
            const sb = tmp.path + '/sb.txt';
            FileUtils.touch([sa, sb]);
            expect(FileUtils.safeUnlink(sa, sb)).toEqual([sa, sb]);
            expect(File.isExisting(sa)).toEqual(false);
            expect(File.isExisting(sb)).toEqual(false);

            // lnS with 1-element array and target_directory: false
            const lns_one = tmp.path + '/lns_one.txt';
            File.write(lns_one, '1');
            expect(FileUtils.lnS([lns_one], tmp.path + '/lns_one_link.txt', { target_directory: false })).toEqual([lns_one]);

            // lnSr where real_rel has fewer components than logical rel_target
            const short_real = tmp.path + '/r';
            const deep_link_parent = tmp.path + '/a/b/c';
            FileUtils.mkdirP(short_real);
            FileUtils.mkdirP(deep_link_parent);
            File.write(short_real + '/file.txt', 'short');
            FileUtils.lnS(short_real, deep_link_parent + '/sym');
            const out_short_rel = tmp.path + '/out_short_rel.txt';
            expect(FileUtils.lnSr(deep_link_parent + '/sym/file.txt', out_short_rel)).toEqual(0);
            expect(Fs.readlinkSync(out_short_rel).replace(/\\/g, '/')).toEqual('r/file.txt');

            // _parseMode with mode_mask !== 0 before u/g/o and empty '=' perm
            const pm_file = tmp.path + '/pm.txt';
            File.write(pm_file, 'p');
            FileUtils.chmod(0o600, pm_file);
            FileUtils.chmod('a+ru,o=', pm_file);
            expect(Fs.statSync(pm_file).mode & 0o007).toEqual(0);

            // compareFile on two separate small files with identical content
            const cmp1 = tmp.path + '/cmp1.txt';
            const cmp2 = tmp.path + '/cmp2.txt';
            File.write(cmp1, 'identical');
            File.write(cmp2, 'identical');
            expect(FileUtils.compareFile(cmp1, cmp2)).toEqual(true);

            // removeEntrySecure on sticky parent containing a directory symlink (skips symlink in lock_dirs)
            const st_p = tmp.path + '/st_p2';
            const st_t = st_p + '/t';
            const st_real = tmp.path + '/st_real_dir';
            FileUtils.mkdirP(st_t);
            FileUtils.mkdirP(st_real);
            File.write(st_real + '/keep.txt', 'keep');
            FileUtils.lnS(st_real, st_t + '/dir_sym');
            Fs.chmodSync(st_p, 0o1777);
            try {
                expect(FileUtils.removeEntrySecure(st_t)).toEqual(null);
                expect(File.isExisting(st_t)).toEqual(false);
                expect(File.isFile(st_real + '/keep.txt')).toEqual(true);
            } finally {
                Fs.chmodSync(st_p, 0o755);
            }

            // removeEntrySecure TOCTOU mismatch simulation (dot_stat and current_st)
            const toctou_p = tmp.path + '/toctou_p';
            const toctou_t = toctou_p + '/target';
            FileUtils.mkdirP(toctou_t);
            Fs.chmodSync(toctou_p, 0o1777);
            const orig_lstat = Fs.lstatSync;
            const lstat_spy = vi.spyOn(Fs, 'lstatSync').mockImplementation((p, opts) => {
                if (typeof p === 'string' && p.endsWith('/.')) {
                    return { dev: 99999, ino: 99999, isDirectory: () => false };
                }
                return orig_lstat.call(Fs, p, opts);
            });
            const unlink_spy = vi.spyOn(Fs, 'unlinkSync').mockImplementation(() => {});
            try {
                expect(FileUtils.removeEntrySecure(toctou_t)).toEqual(null);
                expect(unlink_spy).toHaveBeenCalled();
            } finally {
                lstat_spy.mockRestore();
                unlink_spy.mockRestore();
                Fs.chmodSync(toctou_p, 0o755);
                FileUtils.rmRf(toctou_p);
            }

            // _removeIfFileOrSymlink when dest is an existing directory (false branch) and symlink (true branch)
            const rifs_src = tmp.path + '/rifs_src.txt';
            const rifs_dir = tmp.path + '/rifs_dir';
            const rifs_sym_src = tmp.path + '/rifs_sym_src.txt';
            File.write(rifs_src, 'rifs');
            FileUtils.mkdir(rifs_dir);
            FileUtils.lnS(rifs_src, rifs_sym_src);
            expect(() => FileUtils.linkEntry(rifs_src, rifs_dir, false, true)).toThrow();
            const rifs_sym_dst = tmp.path + '/rifs_sym_dst.txt';
            FileUtils.lnS(rifs_src, rifs_sym_dst);
            expect(FileUtils.copyEntry(rifs_src, rifs_sym_dst, false, false, true)).toEqual(null);

            // cpLr with remove_destination: true when dest file already exists
            const cplr_rd_src = tmp.path + '/cplr_rd_src.txt';
            const cplr_rd_dst = tmp.path + '/cplr_rd_dst.txt';
            File.write(cplr_rd_src, 'new_hard');
            File.write(cplr_rd_dst, 'old_hard');
            expect(FileUtils.cpLr(cplr_rd_src, cplr_rd_dst, { remove_destination: true })).toEqual(null);
            expect(File.read(cplr_rd_dst)).toEqual('new_hard');

            // _isSameEntry fallback when ino === 0
            const ino0_a = tmp.path + '/ino0_a.txt';
            const ino0_b = tmp.path + '/ino0_b.txt';
            File.write(ino0_a, 'a');
            File.write(ino0_b, 'b');
            const stat_spy = vi.spyOn(Fs, 'statSync').mockImplementation((p) => {
                return { dev: 0, ino: 0, size: 1, isDirectory: () => false, atime: new Date(), mtime: new Date(), mode: 0o100644 };
            });
            try {
                expect(() => FileUtils.cpLr(ino0_a, ino0_b, { remove_destination: true })).not.toThrow();
                expect(() => FileUtils.cpLr(ino0_a, ino0_a)).toThrow(/ArgumentError/);
            } finally {
                stat_spy.mockRestore();
            }

            // compareFile when readSync returns different byte counts and when openSync fails on second file
            const read_spy = vi.spyOn(Fs, 'readSync')
                .mockImplementationOnce(() => 5)
                .mockImplementationOnce(() => 4);
            try {
                expect(FileUtils.compareFile(cmp1, cmp2)).toEqual(false);
            } finally {
                read_spy.mockRestore();
            }
            const orig_open = Fs.openSync;
            let open_calls = 0;
            const open_spy = vi.spyOn(Fs, 'openSync').mockImplementation((p, flags) => {
                open_calls += 1;
                if (open_calls === 2) {
                    const err = new Error('EACCES');
                    err.code = 'EACCES';
                    throw err;
                }
                return orig_open.call(Fs, p, flags);
            });
            try {
                expect(() => FileUtils.compareFile(cmp1, cmp2)).toThrow(/EACCES/);
            } finally {
                open_spy.mockRestore();
            }

            // lnSr when target is same dir as dest parent (|| '.') and when parent cannot be realpathed
            FileUtils.cd(tmp.path, () => {
                expect(FileUtils.lnSr('.', 'dot_link')).toEqual(0);
                expect(Fs.readlinkSync('dot_link')).toEqual('.');
            });
            expect(() => FileUtils.lnSr(cmp1, tmp.path + '/no_such_parent/link.txt')).toThrow(/ENOENT/);

            // mkdirP race EEXIST on dir vs non-dir error
            const race_dir = tmp.path + '/race_dir';
            const race_file = tmp.path + '/race_file';
            File.write(race_file, 'block');
            expect(() => FileUtils.mkdirP(race_file + '/sub', { mode: 0o755 })).toThrow();
            const orig_mkdir = Fs.mkdirSync;
            const mkdir_spy = vi.spyOn(Fs, 'mkdirSync').mockImplementationOnce((p, o) => {
                orig_mkdir.call(Fs, p, o);
                const err = new Error('EEXIST');
                err.code = 'EEXIST';
                throw err;
            });
            try {
                expect(FileUtils.mkdirP(race_dir, { mode: 0o755 })).toEqual([race_dir]);
            } finally {
                mkdir_spy.mockRestore();
            }

            // rmdir parents non-ENOTEMPTY error rethrow
            const rmdir_p = tmp.path + '/rmdir_err/sub';
            FileUtils.mkdirP(rmdir_p);
            const orig_rmdir = Fs.rmdirSync;
            let rmdir_calls = 0;
            const rmdir_spy = vi.spyOn(Fs, 'rmdirSync').mockImplementation((p) => {
                rmdir_calls += 1;
                if (rmdir_calls === 2) {
                    const err = new Error('EACCES');
                    err.code = 'EACCES';
                    throw err;
                }
                return orig_rmdir.call(Fs, p);
            });
            try {
                expect(() => FileUtils.rmdir(rmdir_p, { parents: true })).toThrow(/EACCES/);
            } finally {
                rmdir_spy.mockRestore();
            }

            // chmodR and chownR on tree with symlink inside directory
            const walk_tree = tmp.path + '/walk_tree';
            FileUtils.mkdirP(walk_tree);
            File.write(walk_tree + '/f.txt', 'w');
            FileUtils.lnS(walk_tree + '/f.txt', walk_tree + '/s.txt');
            FileUtils.chmodR(0o755, walk_tree);
            FileUtils.chownR(uid, gid, walk_tree);
        });
    });

    describe('World 2 invariants', function () {
        it('has zero rb_ methods on FileUtils', function () {
            const rb_props = Object.getOwnPropertyNames(FileUtils).filter((name) => name.startsWith('rb_'));
            expect(rb_props).toEqual([]);
        });

        it('calls RubyNice.ensureRunningInNodeJs() on every public static method', function () {
            const RubyNice = require('./../src/ruby-nice/ruby-nice-class.js');
            const spy = vi.spyOn(RubyNice, 'ensureRunningInNodeJs').mockImplementation(() => {
                throw new Error('NotNode');
            });
            try {
                const methods = [
                    () => FileUtils.pwd(),
                    () => FileUtils.getwd(),
                    () => FileUtils.cd(tmp.path),
                    () => FileUtils.chdir(tmp.path),
                    () => FileUtils.isUptodate('a', []),
                    () => FileUtils.touch('a'),
                    () => FileUtils.copy('a', 'b'),
                    () => FileUtils.cp('a', 'b'),
                    () => FileUtils.copyFile('a', 'b'),
                    () => FileUtils.copyEntry('a', 'b'),
                    () => FileUtils.cpR('a', 'b'),
                    () => FileUtils.cpLr('a', 'b'),
                    () => FileUtils.install('a', 'b'),
                    () => FileUtils.mkdir('a'),
                    () => FileUtils.mkdirP('a'),
                    () => FileUtils.makedirs('a'),
                    () => FileUtils.mkpath('a'),
                    () => FileUtils.rmdir('a'),
                    () => FileUtils.move('a', 'b'),
                    () => FileUtils.mv('a', 'b'),
                    () => FileUtils.rm('a'),
                    () => FileUtils.remove('a'),
                    () => FileUtils.rmF('a'),
                    () => FileUtils.safeUnlink('a'),
                    () => FileUtils.removeFile('a'),
                    () => FileUtils.removeDir('a'),
                    () => FileUtils.removeEntry('a'),
                    () => FileUtils.removeEntrySecure('a'),
                    () => FileUtils.rmRf('a'),
                    () => FileUtils.rmtree('a'),
                    () => FileUtils.rmR('a'),
                    () => FileUtils.chmod(0o644, 'a'),
                    () => FileUtils.chmodR(0o644, 'a'),
                    () => FileUtils.chown(null, null, 'a'),
                    () => FileUtils.chownR(null, null, 'a'),
                    () => FileUtils.lnS('a', 'b'),
                    () => FileUtils.symlink('a', 'b'),
                    () => FileUtils.lnSf('a', 'b'),
                    () => FileUtils.lnSr('a', 'b'),
                    () => FileUtils.ln('a', 'b'),
                    () => FileUtils.link('a', 'b'),
                    () => FileUtils.linkEntry('a', 'b'),
                    () => FileUtils.compareFile('a', 'b'),
                    () => FileUtils.cmp('a', 'b'),
                    () => FileUtils.isIdentical('a', 'b'),
                    () => FileUtils.compareStream(Buffer.alloc(0), Buffer.alloc(0)),
                    () => FileUtils.copyStream(Buffer.alloc(0), { write() {} }),
                ];
                for (const fn of methods) {
                    expect(fn).toThrow('NotNode');
                }
            } finally {
                spy.mockRestore();
            }
        });
    });

    describe('compareStream()', function () {
        const makeChunkedReader = (buf, step) => {
            let offset = 0;
            return {
                read() {
                    if (offset >= buf.length) {
                        return null;
                    }
                    const slice = buf.subarray(offset, Math.min(buf.length, offset + step));
                    offset += slice.length;
                    return slice;
                },
            };
        };

        it('compares Buffers, Uint8Arrays, file paths, file descriptors, and sync reader objects', function () {
            const Fs = require('fs');
            expect(FileUtils.compareStream(Buffer.from('abc'), Buffer.from('abc'))).toBe(true);
            expect(FileUtils.compareStream(Buffer.from('abc'), Buffer.from('abd'))).toBe(false);
            expect(FileUtils.compareStream(Buffer.alloc(0), Buffer.alloc(0))).toBe(true);
            expect(FileUtils.compareStream(Buffer.from('abc'), Buffer.from('ab'))).toBe(false);
            expect(FileUtils.compareStream(Buffer.from('ab'), Buffer.from('abc'))).toBe(false);

            const u8 = new Uint8Array([97, 98, 99]);
            expect(FileUtils.compareStream(u8, Buffer.from('abc'))).toBe(true);

            const f1 = `${tmp.path}/s1.bin`;
            const f2 = `${tmp.path}/s2.bin`;
            const f3 = `${tmp.path}/s3.bin`;
            Fs.writeFileSync(f1, Buffer.from('stream content'));
            Fs.writeFileSync(f2, Buffer.from('stream content'));
            Fs.writeFileSync(f3, Buffer.from('stream differs'));
            expect(FileUtils.compareStream(f1, f2)).toBe(true);
            expect(FileUtils.compareStream(f1, f3)).toBe(false);

            const fd1 = Fs.openSync(f1, 'r');
            const fd2 = Fs.openSync(f2, 'r');
            try {
                expect(FileUtils.compareStream(fd1, fd2)).toBe(true);
            } finally {
                Fs.closeSync(fd1);
                Fs.closeSync(fd2);
            }

            // differing chunk sizes and string/Uint8Array return values
            const big = Buffer.alloc(75000, 0x41);
            big[70000] = 0x42;
            const big_copy = Buffer.from(big);
            const big_diff = Buffer.from(big);
            big_diff[70000] = 0x43;
            expect(FileUtils.compareStream(makeChunkedReader(big, 10000), makeChunkedReader(big_copy, 25000))).toBe(true);
            expect(FileUtils.compareStream(makeChunkedReader(big, 10000), makeChunkedReader(big_diff, 25000))).toBe(false);

            let sent_str = false;
            const str_reader = { read: () => (sent_str ? null : ((sent_str = true), 'abc')) };
            let sent_u8 = false;
            const u8_reader = { read: () => (sent_u8 ? undefined : ((sent_u8 = true), new Uint8Array([97, 98, 99]))) };
            expect(FileUtils.compareStream(str_reader, u8_reader)).toBe(true);
        });

        it('throws Ruby-style errors on invalid arguments or reader chunks', function () {
            expect(() => FileUtils.compareStream(Buffer.from('a'))).toThrow(/^ArgumentError/);
            expect(() => FileUtils.compareStream(null, Buffer.from('a'))).toThrow(/^TypeError/);
            expect(() => FileUtils.compareStream(-1, Buffer.from('a'))).toThrow(/^TypeError/);
            expect(() => FileUtils.compareStream(1.5, Buffer.from('a'))).toThrow(/^TypeError/);
            expect(() => FileUtils.compareStream({ read: () => 42 }, Buffer.from('a'))).toThrow(/^TypeError/);
        });
    });

    describe('copyStream()', function () {
        it('copies synchronously from Buffer, Uint8Array, path, fd, and sync reader to path, fd, and sync writer', function () {
            const Fs = require('fs');
            const out_chunks = [];
            const written_bytes = FileUtils.copyStream(Buffer.from('hello world'), {
                write(chunk) {
                    out_chunks.push(Buffer.from(chunk));
                },
            });
            expect(written_bytes).toBe(11);
            expect(Buffer.concat(out_chunks).toString('utf8')).toBe('hello world');

            // empty stream
            const empty_chunks = [];
            expect(FileUtils.copyStream(Buffer.alloc(0), { write: (c) => empty_chunks.push(c) })).toBe(0);
            expect(empty_chunks).toEqual([]);

            // > 70 KiB multi-chunk file path -> file path
            const src_path = `${tmp.path}/copy-src.bin`;
            const dst_path = `${tmp.path}/copy-dst.bin`;
            const payload = Buffer.alloc(75000, 0x5a);
            payload[65536] = 0x21;
            Fs.writeFileSync(src_path, payload);
            expect(FileUtils.copyStream(src_path, dst_path)).toBe(75000);
            expect(Buffer.compare(Fs.readFileSync(dst_path), payload)).toBe(0);

            // fd -> fd
            const dst_fd_path = `${tmp.path}/copy-fd.bin`;
            const src_fd = Fs.openSync(src_path, 'r');
            const dst_fd = Fs.openSync(dst_fd_path, 'w');
            try {
                expect(FileUtils.copyStream(src_fd, dst_fd)).toBe(75000);
            } finally {
                Fs.closeSync(src_fd);
                Fs.closeSync(dst_fd);
            }
            expect(Buffer.compare(Fs.readFileSync(dst_fd_path), payload)).toBe(0);
        });

        it('throws Ruby-style errors on invalid arguments', function () {
            expect(() => FileUtils.copyStream(Buffer.from('a'))).toThrow(/^ArgumentError/);
            expect(() => FileUtils.copyStream(Buffer.from('a'), null)).toThrow(/^TypeError/);
            expect(() => FileUtils.copyStream(Buffer.from('a'), -1)).toThrow(/^TypeError/);
            expect(() => FileUtils.copyStream(null, { write() {} })).toThrow(/^TypeError/);
        });
    });
});
