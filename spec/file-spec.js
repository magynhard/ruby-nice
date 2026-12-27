
const Fs = require('fs');
const Path = require('path');
var File = require('./../src/ruby-nice/file.js');
const { useTmpDir } = require('./helpers/tmp-dir.js');

describe('File', function () {
    const tmp = useTmpDir();
    describe('getAbsolutePath()', function () {
        it('get absolute path without dir_string', function () {
            const tmp_dir = tmp.path;
            process.chdir(tmp_dir);
            expect(File.getAbsolutePath(File.expandPath('/user/document1.txt'))).toEqual(File.expandPath(tmp_dir) + File.expandPath('/user/document1.txt'));
        });
        it('get absolute path with dir_string', function () {
            expect(File.getAbsolutePath(File.expandPath('/user/document2.txt'), File.expandPath('/home'))).toEqual(File.expandPath('/home/user/document2.txt'));
        });
    });
});


describe('File', function () {
    beforeEach(function () {
    });
    describe('getBasename()', function () {
        it('extracts basename without suffix parameter', function () {
            expect(File.getBasename('/home/user/document1.txt')).toEqual('document1.txt');
        });
        it('extracts basename with matching suffix', function () {
            expect(File.getBasename('/home/user/document2.txt', '.txt')).toEqual('document2');
        });
        it('extracts basename without matching suffix', function () {
            expect(File.getBasename('/home/user/document3.txt', '.bmp')).toEqual('document3.txt');
        });
        it('extracts basename with matching suffix .*', function () {
            expect(File.getBasename('/home/user/document4.txt', '.*')).toEqual('document4');
        });
        // slash at the end
        it('extracts basename with matching suffix .* and ending slash', function () {
            expect(File.getBasename('/home/user/document4.txt/', '.*')).toEqual('document4');
        });
        it('extracts basename with matching suffix and ending slash', function () {
            expect(File.getBasename('/home/user/document2.txt/', '.txt')).toEqual('document2');
        });
        // slash at the end with space
        it('extracts basename with matching suffix .* and ending slash', function () {
            expect(File.getBasename('/home/user/document4.txt/ ', '.*')).toEqual(' ');
        });
        it('extracts basename with matching suffix and ending slash', function () {
            expect(File.getBasename('/home/user/document2.txt/ ', '.txt')).toEqual(' ');
        });
        // without file extension
        it('extracts basename without suffix parameter without file extension', function () {
            expect(File.getBasename('/home/user/document10')).toEqual('document10');
        });
        it('extracts basename with matching suffix without file extension', function () {
            expect(File.getBasename('/home/user/document20', '.txt')).toEqual('document20');
        });
        it('extracts basename without matching suffix without file extension', function () {
            expect(File.getBasename('/home/user/document30', '.bmp')).toEqual('document30');
        });
        it('extracts basename with matching suffix .* without file extension', function () {
            expect(File.getBasename('/home/user/document40', '.*')).toEqual('document40');
        });
        it('"File.basename(\\"/\\")" → "/"', function () {
            expect(File.getBasename('/')).toEqual('/');
        });
        it('"File.basename(\\"\\")" → ""', function () {
            expect(File.getBasename('')).toEqual('');
        });
        it('"File.basename(\\"a/b/\\")" → "b"', function () {
            expect(File.getBasename('a/b/')).toEqual('b');
        });
    });
});



describe('File', function () {
    beforeEach(function () {
    });
    describe('getDirname()', function () {
        it('extracts dirname when file with extension', function () {
            expect(File.getDirname('/home/user/document1.txt')).toEqual('/home/user');
        });
        it('extracts dirname when file without extension', function () {
            expect(File.getDirname('/home/user/document2')).toEqual('/home/user');
        });
        it('extracts dirname when ending slash', function () {
            expect(File.getDirname('/home/user/document3/')).toEqual('/home/user');
        });
        it('extracts dirname when ending slash and space', function () {
            expect(File.getDirname('/home/user/document4/ ')).toEqual('/home/user/document4');
        });
        it('"File.dirname(\\"file.txt\\")" → "."', function () {
            expect(File.getDirname('file.txt')).toEqual('.');
        });
        it('"File.dirname(\\"\\")" → "."', function () {
            expect(File.getDirname('')).toEqual('.');
        });
        it('"File.dirname(\\"/\\")" → "/"', function () {
            expect(File.getDirname('/')).toEqual('/');
        });
        it('"File.dirname(\\"/a\\")" → "/"', function () {
            expect(File.getDirname('/a')).toEqual('/');
        });
        it('"File.dirname(\\"a/b\\")" → "a"', function () {
            expect(File.getDirname('a/b')).toEqual('a');
        });
        it('"File.dirname(\\"a/b/\\")" → "a"', function () {
            expect(File.getDirname('a/b/')).toEqual('a');
        });
        it('"File.dirname(\\"/home/user/documents/\\")" → "/home/user"', function () {
            expect(File.getDirname('/home/user/documents/')).toEqual('/home/user');
        });
        it('handles Windows drive-letter roots', function () {
            expect(File.getDirname('C:/file')).toEqual('C:/');
            expect(File.getDirname('C:/')).toEqual('C:/');
            expect(File.getDirname('C:\\\\file.txt')).toEqual('C:/');
        });
    });
    describe('normalizePath()', function () {
        it('keeps root slash', function () {
            expect(File.normalizePath('/')).toEqual('/');
            expect(File.normalizePath('///')).toEqual('/');
        });
        it('keeps Windows drive-letter root slash', function () {
            expect(File.normalizePath('C:/')).toEqual('C:/');
            expect(File.normalizePath('C:\\\\')).toEqual('C:/');
        });
    });
});



describe('File', function () {
    beforeEach(function () {
    });
    describe('getSize()', function () {
        it('gets the size of a file', function () {
            expect(File.getSize(__dirname + '/test_files/24_bytes_file.txt')).toEqual(24);
        });
    });
});


describe('File', function () {
    beforeEach(function () {
    });
    describe('isEmpty()', function () {
        it('checks a file for empty that does not exist', function () {
            expect(File.isEmpty(__dirname + '/test_files/does_not_exist.txt')).toEqual(false);
        });
        it('checks a file for empty that is not empty', function () {
            expect(File.isEmpty(__dirname + '/test_files/sample.txt')).toEqual(false);
        });
        it('checks a file that is empty', function () {
            expect(File.isEmpty(__dirname + '/test_files/empty.txt')).toEqual(true);
        });
    });
});


describe('File', function () {
    beforeEach(function () {
    });
    describe('isExisting()', function () {
        it('detects an existing file', function () {
            expect(File.isExisting(__dirname + '/test_files/sample.txt')).toEqual(true);
        });
        it('detects a not existing file', function () {
            expect(File.isExisting(__dirname + '/test_files/not_existing_sample.txt')).toEqual(false);
        });
    });
});



describe('File', function () {
    beforeEach(function () {
    });
    describe('expandPath()', function () {

        function getAbsoluteHomeDir() {
            if(process.env.HOME) {
                return process.env.HOME;
            } else if(process.env.HOMEPATH && process.env.HOMEDRIVE) {
                return process.env.HOMEDRIVE + process.env.HOMEPATH;
            } else if(process.env.USERPROFILE) {
                return process.env.USERPROFILE;
            } else {
                throw new Error(`Cannot detect home dir. Your operating system may be not supported.`);
            }
        }

        it('gets the users home path', function () {
            expect(File.getHomePath()).toEqual(getAbsoluteHomeDir().replace(/\\/g,'/'));
        });
        it('expands a path', function () {
            expect(File.expandPath('test/suppe').replace(/\\/g,'/')).toEqual(process.cwd().replace(/\\/g,'/') + '/test/suppe');
        });
        it('expands a path with double dots', function () {
            expect(File.expandPath('test/suppe/..').replace(/\\/g,'/')).toEqual(process.cwd().replace(/\\/g,'/') + '/test');
        });
        it('expands a path beginning at root', function () {
            expect(File.expandPath('/test/super').replace(/\\/g,'/')).toEqual(`${process.env.HOMEDRIVE ? process.env.HOMEDRIVE : ''}/test/super`);
        });
        it('expands a path ending with slash at root', function () {
            expect(File.expandPath('test/super/').replace(/\\/g,'/')).toEqual(process.cwd().replace(/\\/g,'/') + '/test/super');
        });
        it('expands a path with home tilde', function () {
            expect(File.expandPath('~/super/').replace(/\\/g,'/')).toEqual(getAbsoluteHomeDir().replace(/\\/g,'/') + '/super');
        });
        it('expands a path with home tilde of specific user', function () {
            expect(File.expandPath('~other/super/').replace(/\\/g,'/')).toEqual(File.getDirname(File.getHomePath()) + '/other/super');
        });
        it('expands a path with home tilde in start dir', function () {
            expect(File.expandPath('super/','~/bad').replace(/\\/g,'/')).toEqual(File.getHomePath() + '/bad/super');
        });
        it('expands a path with home tilde in path and start dir', function () {
            expect(File.expandPath('~/super/','~/bad').replace(/\\/g,'/')).toEqual(File.getHomePath() + '/super');
        });
    });
});



describe('File', function () {
    beforeEach(function () {
    });
    describe('read()', function () {
        it('reads contents of a file', function () {
            expect(File.read(__dirname + '/test_files/sample.txt')).toContain("Here is some text");
        });
    });
});



describe('File', function () {
    beforeEach(function () {
    });
    describe('join()', function () {
        it('joins path segments together', function () {
            expect(File.join('/some', 'path', 'to', 'a', 'file.txt')).toEqual('/some/path/to/a/file.txt');
            expect(File.join('/some/', '/path/', '/to/', '/a/', '/file.txt')).toEqual('/some/path/to/a/file.txt');
            expect(File.join('some/', '/path/', '/to/', '/a/', '/file.txt')).toEqual('some/path/to/a/file.txt');
            expect(File.join('some', 'path', 'to', 'a', 'file.txt')).toEqual('some/path/to/a/file.txt');
            expect(File.join('some\\', '\\path\\', '\\to\\', '\\a\\', '\\file.txt')).toEqual('some/path/to/a/file.txt');
            expect(File.join('some\\', '/path/', '\\to\\', '/a/', '\\file.txt')).toEqual('some/path/to/a/file.txt');
            expect(File.join('some', '', 'path', '', 'to', '', 'a', '', 'file.txt')).toEqual('some/path/to/a/file.txt');
        });
    });
});

describe('File (Ruby 4.0 expansions)', function () {
    const tmp = useTmpDir();

    describe('getExtname()', function () {
        it('returns extension for standard filenames and paths', function () {
            expect(File.getExtname('test.rb')).toEqual('.rb');
            expect(File.getExtname('a/b/d/test.rb')).toEqual('.rb');
            expect(File.getExtname('.a/b/d/test.rb')).toEqual('.rb');
            expect(File.getExtname('foo.')).toEqual('.');
            expect(File.getExtname('noext')).toEqual('');
            expect(File.getExtname('/dir.with.dots/file')).toEqual('');
            expect(File.getExtname('a.txt/')).toEqual('.txt');
            expect(File.getExtname('C:\\dir\\file.tar.gz')).toEqual('.gz');
            expect(File.getExtname('日本語.txt')).toEqual('.txt');
        });

        it('handles dotfiles, multi-dots, empty strings, and root paths per Ruby 4.0', function () {
            expect(File.getExtname('.')).toEqual('');
            expect(File.getExtname('..')).toEqual('');
            expect(File.getExtname('...')).toEqual('');
            expect(File.getExtname('..a')).toEqual('');
            expect(File.getExtname('.profile')).toEqual('');
            expect(File.getExtname('.profile.sh')).toEqual('.sh');
            expect(File.getExtname('/.profile')).toEqual('');
            expect(File.getExtname('/.profile.sh')).toEqual('.sh');
            expect(File.getExtname('a..')).toEqual('.');
            expect(File.getExtname('.a..')).toEqual('.');
            expect(File.getExtname('')).toEqual('');
            expect(File.getExtname('/')).toEqual('');
        });

        it('throws ArgumentError/TypeError on invalid arguments', function () {
            expect(() => File.getExtname()).toThrow(/ArgumentError/);
            expect(() => File.getExtname(null)).toThrow(/TypeError/);
            expect(() => File.getExtname(123)).toThrow(/TypeError/);
        });
    });

    describe('getMtime()', function () {
        it('returns modification time as a Date object and reflects updates', function () {
            const file_path = Path.join(tmp.path, 'mtime.txt');
            Fs.writeFileSync(file_path, 'hello');
            const target_time = new Date(1700000000000);
            Fs.utimesSync(file_path, target_time, target_time);

            const mtime = File.getMtime(file_path);
            expect(mtime).toBeInstanceOf(Date);
            expect(mtime.getTime()).toEqual(target_time.getTime());
        });

        it('follows symlinks and normalizes paths', function () {
            const sub_dir = Path.join(tmp.path, 'sub');
            Fs.mkdirSync(sub_dir);
            const target = Path.join(sub_dir, 'target.txt');
            Fs.writeFileSync(target, 'data');
            const target_time = new Date(1650000000000);
            Fs.utimesSync(target, target_time, target_time);

            const link = Path.join(tmp.path, 'link.txt');
            Fs.symlinkSync(target, link);

            expect(File.getMtime(link).getTime()).toEqual(target_time.getTime());
            process.chdir(tmp.path);
            expect(File.getMtime('sub\\target.txt').getTime()).toEqual(target_time.getTime());
        });

        it('propagates ENOENT and validates arguments', function () {
            let caught = null;
            try {
                File.getMtime(Path.join(tmp.path, 'missing.txt'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toBeNull();
            expect(caught.code).toEqual('ENOENT');

            expect(() => File.getMtime()).toThrow(/ArgumentError/);
            expect(() => File.getMtime(null)).toThrow(/TypeError/);
        });
    });

    describe('getCtime()', function () {
        it('returns change time as a Date object', function () {
            const file_path = Path.join(tmp.path, 'ctime.txt');
            Fs.writeFileSync(file_path, 'hello');
            const ctime = File.getCtime(file_path);
            expect(ctime).toBeInstanceOf(Date);
            expect(ctime.getTime()).toBeGreaterThan(0);

            const link = Path.join(tmp.path, 'ctime_link.txt');
            Fs.symlinkSync(file_path, link);
            expect(File.getCtime(link)).toBeInstanceOf(Date);
        });

        it('propagates ENOENT and validates arguments', function () {
            let caught = null;
            try {
                File.getCtime(Path.join(tmp.path, 'missing.txt'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toBeNull();
            expect(caught.code).toEqual('ENOENT');

            expect(() => File.getCtime()).toThrow(/ArgumentError/);
            expect(() => File.getCtime(null)).toThrow(/TypeError/);
        });
    });

    describe('readLines()', function () {
        it('"File.readlines(file)" reads lines preserving line endings and chomp option', function () {
            const file_path = Path.join(tmp.path, 'lines.txt');
            Fs.writeFileSync(file_path, 'a\nb\n\nc\r\n');

            expect(File.readLines(file_path)).toEqual(['a\n', 'b\n', '\n', 'c\r\n']);
            expect(File.readLines(file_path, { chomp: true })).toEqual(['a', 'b', '', 'c']);
        });

        it('supports paragraph mode (sep = ""), custom sep, and sep = null', function () {
            const file_path = Path.join(tmp.path, 'para.txt');
            Fs.writeFileSync(file_path, 'a\nb\n\nc\r\n');

            expect(File.readLines(file_path, '')).toEqual(['a\nb\n\n', 'c\r\n']);
            expect(File.readLines(file_path, '', { chomp: true })).toEqual(['a\nb', 'c\r\n']);
            expect(File.readLines(file_path, 'b')).toEqual(['a\nb', '\n\nc\r\n']);
            expect(File.readLines(file_path, 'b', { chomp: true })).toEqual(['a\n', '\n\nc\r\n']);
            expect(File.readLines(file_path, null)).toEqual(['a\nb\n\nc\r\n']);
            expect(File.readLines(file_path, null, { chomp: true })).toEqual(['a\nb\n\nc\r\n']);
        });

        it('returns [] for an empty file and handles Unicode and custom encoding', function () {
            const empty_path = Path.join(tmp.path, 'empty.txt');
            Fs.writeFileSync(empty_path, '');
            expect(File.readLines(empty_path)).toEqual([]);
            expect(File.readLines(empty_path, { chomp: true })).toEqual([]);
            expect(File.readLines(empty_path, null)).toEqual([]);

            const unicode_path = Path.join(tmp.path, 'unicode.txt');
            Fs.writeFileSync(unicode_path, 'hello 🌍\n日本語\n', 'utf8');
            expect(File.readLines(unicode_path, { chomp: true, encoding: 'utf8' })).toEqual(['hello 🌍', '日本語']);

            const latin1_path = Path.join(tmp.path, 'latin1.txt');
            Fs.writeFileSync(latin1_path, Buffer.from([0xe9, 0x0a]));
            expect(File.readLines(latin1_path, { encoding: 'latin1', chomp: true })).toEqual(['é']);
        });

        it('propagates ENOENT and throws on invalid arguments/options', function () {
            let caught = null;
            try {
                File.readLines(Path.join(tmp.path, 'missing.txt'));
            } catch (err) {
                caught = err;
            }
            expect(caught).not.toBeNull();
            expect(caught.code).toEqual('ENOENT');

            const file_path = Path.join(tmp.path, 'valid.txt');
            Fs.writeFileSync(file_path, 'a\n');

            expect(() => File.readLines()).toThrow(/ArgumentError/);
            expect(() => File.readLines(null)).toThrow(/TypeError/);
            expect(() => File.readLines(file_path, 123)).toThrow(/TypeError/);
            expect(() => File.readLines(file_path, '\n', 123)).toThrow(/TypeError/);
            expect(() => File.readLines(file_path, { encoding: 123 })).toThrow(/TypeError/);
            expect(() => File.readLines(file_path, { encoding: 'not-a-valid-encoding' })).toThrow(/ArgumentError/);
        });
    });

    describe('isAbsolutePath()', function () {
        it('detects POSIX and Windows absolute paths OS-independently', function () {
            expect(File.isAbsolutePath('/a/b')).toEqual(true);
            expect(File.isAbsolutePath('/')).toEqual(true);
            expect(File.isAbsolutePath('//server/share')).toEqual(true);
            expect(File.isAbsolutePath('\\\\server\\share')).toEqual(true);
            expect(File.isAbsolutePath('C:/a/b')).toEqual(true);
            expect(File.isAbsolutePath('C:\\a\\b')).toEqual(true);
            expect(File.isAbsolutePath('c:/')).toEqual(true);
        });

        it('returns false for relative, tilde, empty, and drive-relative paths', function () {
            expect(File.isAbsolutePath('a/b')).toEqual(false);
            expect(File.isAbsolutePath('~/a')).toEqual(false);
            expect(File.isAbsolutePath('')).toEqual(false);
            expect(File.isAbsolutePath('.')).toEqual(false);
            expect(File.isAbsolutePath('..')).toEqual(false);
            expect(File.isAbsolutePath('C:')).toEqual(false);
            expect(File.isAbsolutePath('C:a/b')).toEqual(false);
        });

        it('throws ArgumentError/TypeError on invalid arguments', function () {
            expect(() => File.isAbsolutePath()).toThrow(/ArgumentError/);
            expect(() => File.isAbsolutePath(null)).toThrow(/TypeError/);
            expect(() => File.isAbsolutePath(123)).toThrow(/TypeError/);
        });
    });

    describe('getRealpath()', function () {
        it('resolves symlinks, relative paths, and optional dir_string', function () {
            const sub_dir = Path.join(tmp.path, 'sub');
            Fs.mkdirSync(sub_dir);
            const target = Path.join(sub_dir, 'real.txt');
            Fs.writeFileSync(target, 'real');
            const link = Path.join(tmp.path, 'link.txt');
            Fs.symlinkSync(target, link);
            const dir_link = Path.join(tmp.path, 'dir_link');
            Fs.symlinkSync(sub_dir, dir_link);

            const expected_target = File.normalizePath(target);
            expect(File.getRealpath(link)).toEqual(expected_target);
            expect(File.getRealpath('link.txt', tmp.path)).toEqual(expected_target);
            expect(File.getRealpath('real.txt', dir_link)).toEqual(expected_target);
            expect(File.getRealpath('../sub/real.txt', sub_dir)).toEqual(expected_target);
            expect(File.getRealpath('', tmp.path)).toEqual(File.normalizePath(tmp.path));

            process.chdir(tmp.path);
            expect(File.getRealpath('link.txt')).toEqual(expected_target);
        });

        it('propagates ENOENT and validates arguments', function () {
            let caught_missing = null;
            try {
                File.getRealpath(Path.join(tmp.path, 'missing.txt'));
            } catch (err) {
                caught_missing = err;
            }
            expect(caught_missing).not.toBeNull();
            expect(caught_missing.code).toEqual('ENOENT');

            let caught_empty = null;
            try {
                File.getRealpath('');
            } catch (err) {
                caught_empty = err;
            }
            expect(caught_empty).not.toBeNull();
            expect(caught_empty.code).toEqual('ENOENT');

            expect(() => File.getRealpath()).toThrow(/ArgumentError/);
            expect(() => File.getRealpath(null)).toThrow(/TypeError/);
            expect(() => File.getRealpath('a.txt', 123)).toThrow(/TypeError/);
        });
    });

    describe('split()', function () {
        it('splits POSIX, relative, empty, root, and Windows paths', function () {
            expect(File.split('/home/gumby/.profile')).toEqual(['/home/gumby', '.profile']);
            expect(File.split('/home/gumby/')).toEqual(['/home', 'gumby']);
            expect(File.split('file.txt')).toEqual(['.', 'file.txt']);
            expect(File.split('/')).toEqual(['/', '/']);
            expect(File.split('')).toEqual(['.', '']);
            expect(File.split('.')).toEqual(['.', '.']);
            expect(File.split('..')).toEqual(['.', '..']);
            expect(File.split('a/b/')).toEqual(['a', 'b']);
            expect(File.split('/a')).toEqual(['/', 'a']);
            expect(File.split('//a/b')).toEqual(['/a', 'b']);
            expect(File.split('C:/a')).toEqual(['C:/', 'a']);
            expect(File.split('C:\\a\\b.txt')).toEqual(['C:/a', 'b.txt']);
            expect(File.split('/dir/日本語.txt')).toEqual(['/dir', '日本語.txt']);
        });

        it('throws ArgumentError/TypeError on invalid arguments', function () {
            expect(() => File.split()).toThrow(/ArgumentError/);
            expect(() => File.split(null)).toThrow(/TypeError/);
            expect(() => File.split(123)).toThrow(/TypeError/);
        });
    });
});

describe('File (Ruby 4.0 functional gaps)', function () {
    const tmp = useTmpDir();

    it('exposes zero rb_ aliases on World 2 File class', function () {
        const rb_keys = Object.getOwnPropertyNames(File).filter((k) => k.startsWith('rb_'));
        expect(rb_keys).toEqual([]);
    });

    describe('binread()', function () {
        it('"File.binread(file, [length, offset])" reads binary Buffer slices per Ruby 4.0', function () {
            const p = Path.join(tmp.path, 'data.bin');
            Fs.writeFileSync(p, Buffer.from('0123456789'));
            const empty_p = Path.join(tmp.path, 'empty.bin');
            Fs.writeFileSync(empty_p, '');

            expect(Buffer.isBuffer(File.binread(p))).toEqual(true);
            expect(File.binread(p).toString()).toEqual('0123456789');
            expect(File.binread(p, 4).toString()).toEqual('0123');
            expect(File.binread(p, 4, 3).toString()).toEqual('3456');
            expect(File.binread(p, null, 7).toString()).toEqual('789');
            expect(File.binread(p, 0, 100)).toEqual(Buffer.alloc(0));
            expect(File.binread(p, 0, 0)).toEqual(Buffer.alloc(0));
            expect(File.binread(p, 4, 100)).toBeNull();
            expect(File.binread(p, 4, 10)).toBeNull();
            expect(File.binread(p, null, 10)).toEqual(Buffer.alloc(0));
            expect(File.binread(p, null, 11)).toEqual(Buffer.alloc(0));
            expect(File.binread(empty_p, null, 0)).toEqual(Buffer.alloc(0));
            expect(File.binread(empty_p, 4, 0)).toBeNull();
        });

        it('reads raw binary bytes without UTF-8 corruption', function () {
            const p = Path.join(tmp.path, 'raw.bin');
            const raw = Buffer.from([0x00, 0xff, 0x80, 0xfe, 0x0a]);
            Fs.writeFileSync(p, raw);
            expect(File.binread(p)).toEqual(raw);
            expect(File.binread(p, 2, 1)).toEqual(Buffer.from([0xff, 0x80]));
        });

        it('throws ArgumentError/TypeError/ENOENT/EINVAL on invalid inputs', function () {
            const p = Path.join(tmp.path, 'data.bin');
            Fs.writeFileSync(p, '0123456789');
            expect(() => File.binread()).toThrow(/ArgumentError/);
            expect(() => File.binread(p, 1, 0, 99)).toThrow(/ArgumentError/);
            expect(() => File.binread(null)).toThrow(/TypeError/);
            expect(() => File.binread(p, 'bad')).toThrow(/TypeError/);
            expect(() => File.binread(p, 2, 'bad')).toThrow(/TypeError/);
            expect(() => File.binread(p, -1)).toThrow(/ArgumentError/);

            let einval = null;
            try {
                File.binread(p, 1, -1);
            } catch (err) {
                einval = err;
            }
            expect(einval).not.toBeNull();
            expect(einval.code).toEqual('EINVAL');

            let enoent = null;
            try {
                File.binread(Path.join(tmp.path, 'missing.bin'));
            } catch (err) {
                enoent = err;
            }
            expect(enoent).not.toBeNull();
            expect(enoent.code).toEqual('ENOENT');
        });
    });

    describe('binwrite()', function () {
        it('"File.binwrite(file, data)" truncates/creates and returns byte count', function () {
            const p = Path.join(tmp.path, 'bw1.bin');
            expect(File.binwrite(p, 'abc')).toEqual(3);
            expect(Fs.readFileSync(p)).toEqual(Buffer.from('abc'));
            expect(File.binwrite(p, 123)).toEqual(3);
            expect(Fs.readFileSync(p)).toEqual(Buffer.from('123'));
            expect(File.binwrite(p, '')).toEqual(0);
            expect(Fs.readFileSync(p).length).toEqual(0);
        });

        it('"File.binwrite(file, data, offset)" creates if missing without truncating existing bytes', function () {
            const p_new = Path.join(tmp.path, 'bw_new.bin');
            expect(File.binwrite(p_new, 'XY', 3)).toEqual(2);
            expect(Fs.readFileSync(p_new)).toEqual(Buffer.from([0x00, 0x00, 0x00, 0x58, 0x59]));

            const p_exist = Path.join(tmp.path, 'bw_exist.bin');
            Fs.writeFileSync(p_exist, 'hello world');
            expect(File.binwrite(p_exist, 'WORLD', 6)).toEqual(5);
            expect(Fs.readFileSync(p_exist).toString()).toEqual('hello WORLD');

            expect(File.binwrite(p_exist, '', 3)).toEqual(0);
            expect(Fs.readFileSync(p_exist).toString()).toEqual('hello WORLD');

            const p_buf = Path.join(tmp.path, 'bw_buf.bin');
            const raw = Buffer.from([0xde, 0xad, 0xbe, 0xef]);
            expect(File.binwrite(p_buf, raw, { mode: 0o600 })).toEqual(4);
            expect(Fs.readFileSync(p_buf)).toEqual(raw);
        });

        it('throws ArgumentError/TypeError/EINVAL on invalid inputs', function () {
            const p = Path.join(tmp.path, 'bw_err.bin');
            expect(() => File.binwrite()).toThrow(/ArgumentError/);
            expect(() => File.binwrite(p)).toThrow(/ArgumentError/);
            expect(() => File.binwrite(null, 'a')).toThrow(/TypeError/);
            expect(() => File.binwrite(p, 'a', 'bad_offset')).toThrow(/TypeError/);
            expect(() => File.binwrite(p, 'a', 0, 'bad_opts')).toThrow(/TypeError/);
            expect(() => File.binwrite(p, 'a', { encoding: 'invalid-enc' })).toThrow(/ArgumentError/);

            let einval = null;
            try {
                File.binwrite(p, 'a', -1);
            } catch (err) {
                einval = err;
            }
            expect(einval).not.toBeNull();
            expect(einval.code).toEqual('EINVAL');
        });
    });

    describe('isReadable(), isWritable(), isExecutable()', function () {
        it('checks file access permissions and returns false for missing files', function () {
            const f = Path.join(tmp.path, 'perm.txt');
            const missing = Path.join(tmp.path, 'missing.txt');
            Fs.writeFileSync(f, 'hi');
            Fs.chmodSync(f, 0o644);

            expect(File.isReadable(f)).toEqual(true);
            expect(File.isWritable(f)).toEqual(true);
            expect(File.isExecutable(f)).toEqual(false);

            Fs.chmodSync(f, 0o755);
            expect(File.isExecutable(f)).toEqual(true);

            expect(File.isReadable(missing)).toEqual(false);
            expect(File.isWritable(missing)).toEqual(false);
            expect(File.isExecutable(missing)).toEqual(false);
        });

        it('validates arguments', function () {
            expect(() => File.isReadable()).toThrow(/ArgumentError/);
            expect(() => File.isReadable(123)).toThrow(/TypeError/);
            expect(() => File.isWritable()).toThrow(/ArgumentError/);
            expect(() => File.isWritable(null)).toThrow(/TypeError/);
            expect(() => File.isExecutable()).toThrow(/ArgumentError/);
            expect(() => File.isExecutable({})).toThrow(/TypeError/);
        });
    });

    describe('isSymlink(), symlink(), link(), readlink()', function () {
        it('"File.symlink" / "File.readlink" / "File.symlink?" work for valid and broken symlinks', function () {
            const target = Path.join(tmp.path, 'target.txt');
            const link_path = Path.join(tmp.path, 'sym.txt');
            const broken_link = Path.join(tmp.path, 'broken_sym.txt');
            Fs.writeFileSync(target, 'content');

            expect(File.symlink('target.txt', link_path)).toEqual(0);
            expect(File.isSymlink(link_path)).toEqual(true);
            expect(File.isSymlink(target)).toEqual(false);
            expect(File.readlink(link_path)).toEqual('target.txt');

            expect(File.symlink('nonexistent.txt', broken_link)).toEqual(0);
            expect(File.isSymlink(broken_link)).toEqual(true);
            expect(File.readlink(broken_link)).toEqual('nonexistent.txt');
            expect(File.isSymlink(Path.join(tmp.path, 'missing.txt'))).toEqual(false);
        });

        it('"File.link" creates hard links', function () {
            const orig = Path.join(tmp.path, 'orig.txt');
            const hard = Path.join(tmp.path, 'hard.txt');
            Fs.writeFileSync(orig, 'shared');

            expect(File.link(orig, hard)).toEqual(0);
            expect(File.isSymlink(hard)).toEqual(false);
            expect(File.isIdentical(orig, hard)).toEqual(true);
            expect(Fs.readFileSync(hard, 'utf8')).toEqual('shared');
        });

        it('validates arguments and propagates OS errors', function () {
            const regular = Path.join(tmp.path, 'reg.txt');
            Fs.writeFileSync(regular, 'x');

            expect(() => File.isSymlink()).toThrow(/ArgumentError/);
            expect(() => File.isSymlink(123)).toThrow(/TypeError/);
            expect(() => File.symlink('a')).toThrow(/ArgumentError/);
            expect(() => File.symlink(null, 'b')).toThrow(/TypeError/);
            expect(() => File.symlink('a', null)).toThrow(/TypeError/);
            expect(() => File.link('a')).toThrow(/ArgumentError/);
            expect(() => File.link(null, 'b')).toThrow(/TypeError/);
            expect(() => File.link('a', null)).toThrow(/TypeError/);
            expect(() => File.readlink()).toThrow(/ArgumentError/);
            expect(() => File.readlink(123)).toThrow(/TypeError/);

            expect(() => File.readlink(regular)).toThrow();
        });
    });

    describe('isZero() and getSizeOrNull()', function () {
        it('"File.zero?" and "File.size?" match Ruby 4.0 on files, empty files, directories, and symlinks', function () {
            const empty_f = Path.join(tmp.path, 'empty.txt');
            const data_f = Path.join(tmp.path, 'data.txt');
            const sub_d = Path.join(tmp.path, 'subdir');
            const sym_data = Path.join(tmp.path, 'sym_data');
            const sym_empty = Path.join(tmp.path, 'sym_empty');
            const broken = Path.join(tmp.path, 'broken');
            const missing = Path.join(tmp.path, 'missing');

            Fs.writeFileSync(empty_f, '');
            Fs.writeFileSync(data_f, '0123456789');
            Fs.mkdirSync(sub_d);
            Fs.symlinkSync(data_f, sym_data);
            Fs.symlinkSync(empty_f, sym_empty);
            Fs.symlinkSync('missing_target', broken);

            expect(File.isZero(empty_f)).toEqual(true);
            expect(File.isZero(data_f)).toEqual(false);
            expect(File.isZero(sub_d)).toEqual(false);
            expect(File.isZero(missing)).toEqual(false);
            expect(File.isZero(sym_data)).toEqual(false);
            expect(File.isZero(sym_empty)).toEqual(true);
            expect(File.isZero(broken)).toEqual(false);

            expect(File.getSizeOrNull(empty_f)).toBeNull();
            expect(File.getSizeOrNull(data_f)).toEqual(10);
            expect(File.getSizeOrNull(sym_data)).toEqual(10);
            expect(File.getSizeOrNull(sym_empty)).toBeNull();
            expect(File.getSizeOrNull(broken)).toBeNull();
            expect(File.getSizeOrNull(missing)).toBeNull();
        });

        it('validates arguments', function () {
            expect(() => File.isZero()).toThrow(/ArgumentError/);
            expect(() => File.isZero(null)).toThrow(/TypeError/);
            expect(() => File.getSizeOrNull()).toThrow(/ArgumentError/);
            expect(() => File.getSizeOrNull(123)).toThrow(/TypeError/);
        });
    });

    describe('chmod(), chown(), unlink(), truncate()', function () {
        it('"File.chmod" sets permissions on multiple files and returns count', function () {
            const f1 = Path.join(tmp.path, 'c1.txt');
            const f2 = Path.join(tmp.path, 'c2.txt');
            Fs.writeFileSync(f1, '1');
            Fs.writeFileSync(f2, '2');

            expect(File.chmod(0o644)).toEqual(0);
            expect(File.chmod(0o750, f1, f2)).toEqual(2);
            expect(Fs.statSync(f1).mode & 0o777).toEqual(0o750);
            expect(Fs.statSync(f2).mode & 0o777).toEqual(0o750);

            expect(() => File.chmod()).toThrow(/ArgumentError/);
            expect(() => File.chmod('644', f1)).toThrow(/TypeError/);
            expect(() => File.chmod(0o644, 123)).toThrow(/TypeError/);
        });

        it('"File.chown" preserves uid/gid for null/-1 and returns count', function () {
            const f1 = Path.join(tmp.path, 'ow1.txt');
            Fs.writeFileSync(f1, '1');
            const st = Fs.statSync(f1);

            expect(File.chown(null, null)).toEqual(0);
            expect(File.chown(null, null, f1)).toEqual(1);
            expect(File.chown(-1, -1, f1)).toEqual(1);
            expect(File.chown(st.uid, st.gid, f1)).toEqual(1);

            expect(() => File.chown()).toThrow(/ArgumentError/);
            expect(() => File.chown(null)).toThrow(/ArgumentError/);
            expect(() => File.chown('root', null, f1)).toThrow(/TypeError/);
            expect(() => File.chown(null, 'wheel', f1)).toThrow(/TypeError/);
            expect(() => File.chown(null, null, 123)).toThrow(/TypeError/);
        });

        it('"File.unlink" deletes files and returns count', function () {
            const f1 = Path.join(tmp.path, 'u1.txt');
            const f2 = Path.join(tmp.path, 'u2.txt');
            Fs.writeFileSync(f1, '1');
            Fs.writeFileSync(f2, '2');

            expect(File.unlink()).toEqual(0);
            expect(File.unlink(f1, f2)).toEqual(2);
            expect(Fs.existsSync(f1)).toEqual(false);
            expect(Fs.existsSync(f2)).toEqual(false);

            expect(() => File.unlink(123)).toThrow(/TypeError/);
        });

        it('"File.truncate" shrinks or zero-extends files and returns 0', function () {
            const f = Path.join(tmp.path, 'trunc.bin');
            Fs.writeFileSync(f, '0123456789');

            expect(File.truncate(f, 4)).toEqual(0);
            expect(Fs.readFileSync(f)).toEqual(Buffer.from('0123'));
            expect(File.truncate(f, 7)).toEqual(0);
            expect(Fs.readFileSync(f)).toEqual(Buffer.from([0x30, 0x31, 0x32, 0x33, 0x00, 0x00, 0x00]));

            expect(() => File.truncate(f)).toThrow(/ArgumentError/);
            expect(() => File.truncate(null, 0)).toThrow(/TypeError/);
            expect(() => File.truncate(f, 'bad')).toThrow(/TypeError/);

            let einval = null;
            try {
                File.truncate(f, -1);
            } catch (err) {
                einval = err;
            }
            expect(einval).not.toBeNull();
            expect(einval.code).toEqual('EINVAL');
        });
    });

    describe('foreach()', function () {
        it('"File.foreach" iterates lines with optional separator/options and supports early break', function () {
            const f = Path.join(tmp.path, 'fe.txt');
            Fs.writeFileSync(f, 'a\nb\n\nc\r\n');

            const collected = [];
            expect(File.foreach(f, (line) => {
                collected.push(line);
            })).toBeNull();
            expect(collected).toEqual(['a\n', 'b\n', '\n', 'c\r\n']);

            const chomped = [];
            expect(File.foreach(f, { chomp: true }, (line) => {
                chomped.push(line);
            })).toBeNull();
            expect(chomped).toEqual(['a', 'b', '', 'c']);

            const para = [];
            expect(File.foreach(f, '', { chomp: true }, (line) => {
                para.push(line);
            })).toBeNull();
            expect(para).toEqual(['a\nb', 'c\r\n']);

            const broken = [];
            expect(File.foreach(f, { chomp: true }, (line) => {
                if (line === 'b') {
                    return false;
                }
                broken.push(line);
            })).toBeNull();
            expect(broken).toEqual(['a']);
        });

        it('validates arguments', function () {
            const f = Path.join(tmp.path, 'fe_err.txt');
            Fs.writeFileSync(f, 'a\n');
            expect(() => File.foreach(f)).toThrow(/ArgumentError/);
            expect(() => File.foreach(null, () => {})).toThrow(/TypeError/);
            expect(() => File.foreach(f, 'not-a-fn')).toThrow(/TypeError/);
            expect(() => File.foreach(f, { chomp: true }, 'not-a-fn')).toThrow(/TypeError/);
            expect(() => File.foreach(f, '\n', { chomp: true }, 'not-a-fn')).toThrow(/TypeError/);
        });
    });

    describe('fnmatch() and isFnmatch()', function () {
        it('defines Ruby FNM_* constants', function () {
            expect(File.FNM_NOESCAPE).toEqual(1);
            expect(File.FNM_PATHNAME).toEqual(2);
            expect(File.FNM_DOTMATCH).toEqual(4);
            expect(File.FNM_CASEFOLD).toEqual(8);
            expect(File.FNM_EXTGLOB).toEqual(16);
            expect(typeof File.FNM_SYSCASE).toEqual('number');
        });

        it('matches Ruby 4.0 File.fnmatch / File.fnmatch? semantics and flags', function () {
            expect(File.fnmatch('cat', 'cat')).toEqual(true);
            expect(File.fnmatch('cat', 'category')).toEqual(false);
            expect(File.fnmatch('c?t', 'cat')).toEqual(true);
            expect(File.fnmatch('c*', 'cats')).toEqual(true);
            expect(File.fnmatch('', '')).toEqual(true);
            expect(File.isFnmatch('*.txt', 'notes.txt')).toEqual(true);

            // FNM_EXTGLOB
            expect(File.fnmatch('c{at,ub}s', 'cats')).toEqual(false);
            expect(File.fnmatch('c{at,ub}s', 'cats', File.FNM_EXTGLOB)).toEqual(true);
            expect(File.fnmatch('{a,{b,c}}', 'c', File.FNM_EXTGLOB)).toEqual(true);
            expect(File.fnmatch('{a,}', 'a', File.FNM_EXTGLOB)).toEqual(true);
            expect(File.fnmatch('{a,}', '', File.FNM_EXTGLOB)).toEqual(true);
            expect(File.fnmatch('{a\\,b,c}', 'a,b', File.FNM_EXTGLOB)).toEqual(true);
            expect(File.fnmatch('[{a,b}]', 'a', File.FNM_EXTGLOB)).toEqual(true);
            expect(File.fnmatch('[{a,b}]', 'b', File.FNM_EXTGLOB)).toEqual(true);
            expect(File.fnmatch('[{a,b}]', '{', File.FNM_EXTGLOB)).toEqual(false);
            expect(File.fnmatch('[{a,b}]', '[a', File.FNM_EXTGLOB)).toEqual(false);
            expect(File.fnmatch('{a', '{a', File.FNM_EXTGLOB)).toEqual(false);

            // FNM_PATHNAME
            expect(File.fnmatch('?', '/', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('*', '/', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('[!a-z]', '/', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('a/*/b', 'a//b', File.FNM_PATHNAME)).toEqual(true);
            expect(File.fnmatch('**', 'a/b/c', 0)).toEqual(true);
            expect(File.fnmatch('**', 'a/b/c', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('a/**', 'a/b/c', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('a/**', 'a/', File.FNM_PATHNAME)).toEqual(true);
            expect(File.fnmatch('a/**', 'a', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('**/*.rb', 'a/b/c.rb', File.FNM_PATHNAME)).toEqual(true);
            expect(File.fnmatch('**/*.rb', 'c.rb', File.FNM_PATHNAME)).toEqual(true);
            expect(File.fnmatch('a/**/**/b', 'a/b', File.FNM_PATHNAME)).toEqual(true);
            expect(File.fnmatch('a/**/b', 'a/x/y/b', File.FNM_PATHNAME)).toEqual(true);
            expect(File.fnmatch('a/**b', 'a/x/y/b', File.FNM_PATHNAME)).toEqual(false);

            // FNM_DOTMATCH
            expect(File.fnmatch('*', '.profile')).toEqual(false);
            expect(File.fnmatch('*.txt', '.txt')).toEqual(false);
            expect(File.fnmatch('?', '.a')).toEqual(false);
            expect(File.fnmatch('[.]a', '.a')).toEqual(false);
            expect(File.fnmatch('.*', '.profile')).toEqual(true);
            expect(File.fnmatch('\\.*', '.txt')).toEqual(true);
            expect(File.fnmatch('*', '.profile', File.FNM_DOTMATCH)).toEqual(true);
            expect(File.fnmatch('[.]a', '.a', File.FNM_DOTMATCH)).toEqual(true);
            expect(File.fnmatch('a/*', 'a/.b', 0)).toEqual(true);
            expect(File.fnmatch('a/*', 'a/.b', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('a/*', 'a/.b', File.FNM_PATHNAME | File.FNM_DOTMATCH)).toEqual(true);
            expect(File.fnmatch('*/.profile', 'a/.profile', File.FNM_PATHNAME)).toEqual(true);
            expect(File.fnmatch('*/.profile', '.a/.profile', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('**/*.rb', '.a/c.rb', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('**/*.rb', '.a/c.rb', File.FNM_PATHNAME | File.FNM_DOTMATCH)).toEqual(true);

            // FNM_CASEFOLD
            expect(File.fnmatch('CAT', 'cat')).toEqual(false);
            expect(File.fnmatch('CAT', 'cat', File.FNM_CASEFOLD)).toEqual(true);
            expect(File.fnmatch('[a-c]', 'B', File.FNM_CASEFOLD)).toEqual(true);
            expect(File.fnmatch('[A-C]', 'b', File.FNM_CASEFOLD)).toEqual(true);

            // FNM_NOESCAPE & character classes
            expect(File.fnmatch('\\a', 'a')).toEqual(true);
            expect(File.fnmatch('\\a', '\\a', File.FNM_NOESCAPE)).toEqual(true);
            expect(File.fnmatch('\\', '\\')).toEqual(false);
            expect(File.fnmatch('[^a-z]', 'b')).toEqual(false);
            expect(File.fnmatch('[!a-z]', 'b')).toEqual(false);
            expect(File.fnmatch('[!a-z]', '5')).toEqual(true);
            expect(File.fnmatch('[a\\-c]', '-')).toEqual(true);
            expect(File.fnmatch('[-a]', '-')).toEqual(true);
            expect(File.fnmatch('[a-]', '-')).toEqual(true);
            expect(File.fnmatch('[]]', ']')).toEqual(false);
            expect(File.fnmatch('[!]]', 'a')).toEqual(false);
            expect(File.fnmatch('[a-c', 'a')).toEqual(false);
        });

        it('validates arguments', function () {
            expect(() => File.fnmatch('a')).toThrow(/ArgumentError/);
            expect(() => File.fnmatch('a', 'b', 0, 1)).toThrow(/ArgumentError/);
            expect(() => File.fnmatch(null, 'a')).toThrow(/TypeError/);
            expect(() => File.fnmatch('a', null)).toThrow(/TypeError/);
            expect(() => File.fnmatch('a', 'a', 'bad')).toThrow(/TypeError/);
            expect(() => File.isFnmatch('a')).toThrow(/ArgumentError/);
        });
    });

    describe('getRealDirpath()', function () {
        it('"File.realdirpath" resolves existing prefixes when final component does not exist', function () {
            const sub = Path.join(tmp.path, 'sub');
            Fs.mkdirSync(sub);
            const target = Path.join(sub, 'existing.txt');
            Fs.writeFileSync(target, 'ok');
            const dir_link = Path.join(tmp.path, 'dir_link');
            Fs.symlinkSync(sub, dir_link);
            const broken = Path.join(tmp.path, 'broken_link');
            Fs.symlinkSync('missing_target.txt', broken);

            expect(File.getRealDirpath('newfile.txt', tmp.path)).toEqual(File.normalizePath(tmp.path) + '/newfile.txt');
            expect(File.getRealDirpath('newfile.txt', dir_link)).toEqual(File.normalizePath(sub) + '/newfile.txt');
            expect(File.getRealDirpath(broken)).toEqual(File.normalizePath(tmp.path) + '/missing_target.txt');
            expect(File.getRealDirpath('existing.txt', dir_link)).toEqual(File.normalizePath(target));
            expect(File.getRealDirpath('sub/..', tmp.path)).toEqual(File.normalizePath(tmp.path));

            process.chdir(tmp.path);
            expect(File.getRealDirpath('newfile.txt')).toEqual(File.normalizePath(tmp.path) + '/newfile.txt');
        });

        it('throws ENOENT if parent directory does not exist and validates arguments', function () {
            let err_parent = null;
            try {
                File.getRealDirpath(Path.join(tmp.path, 'no_such_dir', 'newfile.txt'));
            } catch (err) {
                err_parent = err;
            }
            expect(err_parent).not.toBeNull();
            expect(err_parent.code).toEqual('ENOENT');

            let err_dotdot = null;
            try {
                File.getRealDirpath('sub/nonexistent/..', tmp.path);
            } catch (err) {
                err_dotdot = err;
            }
            expect(err_dotdot).not.toBeNull();
            expect(err_dotdot.code).toEqual('ENOENT');

            expect(() => File.getRealDirpath()).toThrow(/ArgumentError/);
            expect(() => File.getRealDirpath(null)).toThrow(/TypeError/);
            expect(() => File.getRealDirpath('a', 123)).toThrow(/TypeError/);
        });
    });

    describe('stat(), lstat(), isIdentical(), ftype()', function () {
        it('inspects stat, lstat, identical?, and ftype on files, directories, symlinks, and hardlinks', function () {
            const f1 = Path.join(tmp.path, 'f1.txt');
            const f2 = Path.join(tmp.path, 'f2.txt');
            const d = Path.join(tmp.path, 'dir');
            const sym = Path.join(tmp.path, 'sym');
            const hard = Path.join(tmp.path, 'hard');
            const broken = Path.join(tmp.path, 'broken');

            Fs.writeFileSync(f1, 'hello');
            Fs.writeFileSync(f2, 'hello');
            Fs.mkdirSync(d);
            Fs.symlinkSync(f1, sym);
            Fs.linkSync(f1, hard);
            Fs.symlinkSync('missing', broken);

            expect(File.stat(f1).isFile()).toEqual(true);
            expect(File.stat(sym).isFile()).toEqual(true);
            expect(File.lstat(sym).isSymbolicLink()).toEqual(true);
            expect(File.lstat(broken).isSymbolicLink()).toEqual(true);

            expect(File.isIdentical(f1, f1)).toEqual(true);
            expect(File.isIdentical(f1, sym)).toEqual(true);
            expect(File.isIdentical(f1, hard)).toEqual(true);
            expect(File.isIdentical(f1, f2)).toEqual(false);
            expect(File.isIdentical(f1, Path.join(tmp.path, 'nope'))).toEqual(false);

            expect(File.ftype(f1)).toEqual('file');
            expect(File.ftype(d)).toEqual('directory');
            expect(File.ftype(sym)).toEqual('link');
            expect(File.ftype(broken)).toEqual('link');
        });

        it('validates arguments and propagates ENOENT', function () {
            expect(() => File.stat()).toThrow(/ArgumentError/);
            expect(() => File.stat(null)).toThrow(/TypeError/);
            expect(() => File.lstat()).toThrow(/ArgumentError/);
            expect(() => File.lstat(null)).toThrow(/TypeError/);
            expect(() => File.isIdentical('a')).toThrow(/ArgumentError/);
            expect(() => File.isIdentical(null, 'b')).toThrow(/TypeError/);
            expect(() => File.isIdentical('a', null)).toThrow(/TypeError/);
            expect(() => File.ftype()).toThrow(/ArgumentError/);
            expect(() => File.ftype(null)).toThrow(/TypeError/);

            expect(() => File.stat(Path.join(tmp.path, 'missing'))).toThrow();
            expect(() => File.lstat(Path.join(tmp.path, 'missing'))).toThrow();
            expect(() => File.ftype(Path.join(tmp.path, 'missing'))).toThrow();
        });
    });

    describe('utime() and lutime()', function () {
        it('"File.utime" and "File.lutime" update timestamps and return file count', function () {
            const f = Path.join(tmp.path, 't.txt');
            const sym = Path.join(tmp.path, 't_sym');
            Fs.writeFileSync(f, 'time');
            Fs.symlinkSync(f, sym);

            expect(File.utime(1000, 2000, f)).toEqual(1);
            expect(Math.trunc(Fs.statSync(f).atimeMs / 1000)).toEqual(1000);
            expect(Math.trunc(Fs.statSync(f).mtimeMs / 1000)).toEqual(2000);

            expect(File.utime(new Date(3000000), new Date(4000000), f)).toEqual(1);
            expect(Fs.statSync(f).mtimeMs).toEqual(4000000);

            expect(File.utime(null, null, f)).toEqual(1);
            expect(File.utime(1000, 2000)).toEqual(0);

            expect(File.lutime(1500, 2500, sym)).toEqual(1);
            expect(Math.trunc(Fs.lstatSync(sym).mtimeMs / 1000)).toEqual(2500);

            expect(() => File.utime(1000)).toThrow(/ArgumentError/);
            expect(() => File.utime('bad', 2000, f)).toThrow(/TypeError/);
            expect(() => File.utime(new Date('invalid'), 2000, f)).toThrow(/ArgumentError/);
            expect(() => File.utime(1000, 2000, 123)).toThrow(/TypeError/);
            expect(() => File.lutime(1000)).toThrow(/ArgumentError/);
            expect(() => File.lutime(1000, 2000, 123)).toThrow(/TypeError/);
        });
    });

    describe('umask(), path(), copyStream()', function () {
        it('"File.umask" reads and updates process umask', function () {
            const orig = File.umask();
            expect(typeof orig).toEqual('number');
            expect(File.umask(0o022)).toEqual(orig);
            expect(File.umask()).toEqual(0o022);
            expect(File.umask(orig)).toEqual(0o022);

            expect(() => File.umask(0, 1)).toThrow(/ArgumentError/);
            expect(() => File.umask('022')).toThrow(/TypeError/);
        });

        it('"File.path" returns string path or throws TypeError', function () {
            expect(File.path('/dev/null')).toEqual('/dev/null');
            expect(File.path('a\\b')).toEqual('a\\b');
            expect(() => File.path()).toThrow(/ArgumentError/);
            expect(() => File.path(123)).toThrow(/TypeError/);
        });

        it('"File.copyStream" copies full, sliced, and out-of-bounds streams', function () {
            const src = Path.join(tmp.path, 'src.bin');
            const dst1 = Path.join(tmp.path, 'dst1.bin');
            const dst2 = Path.join(tmp.path, 'dst2.bin');
            const dst3 = Path.join(tmp.path, 'dst3.bin');
            const dst4 = Path.join(tmp.path, 'dst4.bin');
            Fs.writeFileSync(src, '0123456789');

            expect(File.copyStream(src, dst1)).toEqual(10);
            expect(Fs.readFileSync(dst1, 'utf8')).toEqual('0123456789');

            expect(File.copyStream(src, dst2, 4, 3)).toEqual(4);
            expect(Fs.readFileSync(dst2, 'utf8')).toEqual('3456');

            expect(File.copyStream(src, dst3, 4, 100)).toEqual(0);
            expect(Fs.readFileSync(dst3).length).toEqual(0);

            expect(File.copyStream(Buffer.from('abcdef'), dst4, 3, 2)).toEqual(3);
            expect(Fs.readFileSync(dst4, 'utf8')).toEqual('cde');

            expect(() => File.copyStream(src)).toThrow(/ArgumentError/);
            expect(() => File.copyStream(src, dst1, -1)).toThrow(/ArgumentError/);
            expect(() => File.copyStream(123, dst1)).toThrow(/TypeError/);
            expect(() => File.copyStream(src, 123)).toThrow(/TypeError/);
            expect(() => File.copyStream(src, dst1, 'bad')).toThrow(/TypeError/);
            expect(() => File.copyStream(src, dst1, 2, 'bad')).toThrow(/TypeError/);

            let einval = null;
            try {
                File.copyStream(src, dst1, 2, -1);
            } catch (err) {
                einval = err;
            }
            expect(einval).not.toBeNull();
            expect(einval.code).toEqual('EINVAL');

            expect(File.copyStream(src, dst4, null, 2)).toEqual(8);
            expect(Fs.readFileSync(dst4, 'utf8')).toEqual('23456789');
            expect(File.copyStream(src, dst4, 3, null)).toEqual(3);
            expect(Fs.readFileSync(dst4, 'utf8')).toEqual('012');
            expect(File.copyStream(src, dst4, null, null)).toEqual(10);
            expect(Fs.readFileSync(dst4, 'utf8')).toEqual('0123456789');
            expect(() => File.copyStream(Buffer.from('abc'), dst4, 1, -1)).toThrow(/EINVAL/);
        });
    });

    describe('additional branch & legacy coverage', function () {
        it('covers getAccessTime, getBirthTime, isDirectory, isFile, rename, write, read(opt), readAsDataUri', function () {
            const f = Path.join(tmp.path, 'note.txt');
            const d = Path.join(tmp.path, 'sub');
            Fs.mkdirSync(d);

            File.write(f, 'Hello World!', { encoding: 'utf8', flag: 'w' });
            expect(File.read(f)).toEqual('Hello World!');
            expect(File.read(f, { offset: 6, length: 5 })).toEqual('World');
            expect(Buffer.isBuffer(File.read(f, { encoding: 'buffer' }))).toEqual(true);
            expect(File.read(f, { encoding: 'base64' })).toContain('Hello World!');

            const bin_f = Path.join(tmp.path, 'raw.bin');
            File.write(bin_f, Buffer.from([1, 2, 3]), { encoding: 'binary' });
            expect(File.read(bin_f, { encoding: 'binary' })).toEqual(Buffer.from([1, 2, 3]));
            File.write(bin_f, 'plain');

            expect(File.getAccessTime(f)).toBeInstanceOf(Date);
            expect(File.getBirthTime(f)).toBeInstanceOf(Date);
            expect(File.isDirectory(d)).toEqual(true);
            expect(File.isDirectory(f)).toEqual(false);
            expect(File.isDirectory(Path.join(tmp.path, 'nope'))).toEqual(false);
            expect(File.isFile(f)).toEqual(true);
            expect(File.isFile(d)).toEqual(false);
            expect(File.isFile(Path.join(tmp.path, 'nope'))).toEqual(false);

            const data_uri = File.readAsDataUri(f);
            expect(data_uri.startsWith('data:text/plain;base64,')).toEqual(true);
            expect(() => File.readAsDataUri(Path.join(tmp.path, 'unknown_ext_file.zzzzzz999'))).toThrow(/No mime type found/);

            const renamed = Path.join(tmp.path, 'renamed.txt');
            File.rename(f, renamed);
            expect(File.isExisting(renamed)).toEqual(true);
            expect(File.isExisting(f)).toEqual(false);
        });

        it('covers getHomePath fallback branches safely', function () {
            const orig_home = process.env.HOME;
            const orig_homedir = process.env.HOMEDIR;
            const orig_homepath = process.env.HOMEPATH;
            const orig_userprofile = process.env.USERPROFILE;
            try {
                delete process.env.HOME;
                process.env.HOMEDIR = 'C:';
                process.env.HOMEPATH = '\\Users\\alice';
                expect(File.getHomePath()).toEqual('C:/Users/alice');

                delete process.env.HOMEDIR;
                delete process.env.HOMEPATH;
                process.env.USERPROFILE = 'C:\\Users\\bob';
                expect(File.getHomePath()).toEqual('C:/Users/bob');

                delete process.env.USERPROFILE;
                expect(typeof File.getHomePath()).toEqual('string');
            } finally {
                if (typeof orig_home === 'undefined') delete process.env.HOME;
                else process.env.HOME = orig_home;
                if (typeof orig_homedir === 'undefined') delete process.env.HOMEDIR;
                else process.env.HOMEDIR = orig_homedir;
                if (typeof orig_homepath === 'undefined') delete process.env.HOMEPATH;
                else process.env.HOMEPATH = orig_homepath;
                if (typeof orig_userprofile === 'undefined') delete process.env.USERPROFILE;
                else process.env.USERPROFILE = orig_userprofile;
            }
        });

        it('covers remaining binread, binwrite, readLines, chown, utime, lutime, umask, and getRealDirpath branches', function () {
            const f = Path.join(tmp.path, 'extra.bin');
            expect(File.binwrite(f, new Uint8Array([65, 66, 67]))).toEqual(3);
            expect(File.binwrite(f, 'DE', 1, { mode: 0o644, encoding: 'latin1' })).toEqual(2);
            expect(File.binwrite(f, 'Z', null, { mode: 0o644 })).toEqual(1);
            expect(File.binread(f, null, null).toString()).toEqual('Z');
            expect(() => File.binwrite(f, 'a', 0, {}, 1)).toThrow(/ArgumentError/);
            expect(() => File.binwrite(f, 'a', { encoding: 123 })).toThrow(/TypeError/);

            Fs.writeFileSync(f, 'line1\nline2\n');
            expect(File.readLines(f, undefined)).toEqual(['line1\n', 'line2\n']);
            expect(File.readLines(f, undefined, { chomp: true })).toEqual(['line1', 'line2']);
            expect(File.readLines(f, '\n', null)).toEqual(['line1\n', 'line2\n']);
            expect(File.readLines(f, '\n', undefined)).toEqual(['line1\n', 'line2\n']);

            const st = Fs.statSync(f);
            expect(File.chown(st.uid, null, f)).toEqual(1);
            expect(File.chown(null, st.gid, f)).toEqual(1);

            const sym = Path.join(tmp.path, 'extra_sym');
            Fs.symlinkSync(f, sym);
            expect(File.utime(null, 2000, f)).toEqual(1);
            expect(File.utime(1000, null, f)).toEqual(1);
            expect(File.lutime(null, null, sym)).toEqual(1);
            expect(File.lutime(new Date(1000000), new Date(2000000), sym)).toEqual(1);
            expect(() => File.lutime('bad', 2000, sym)).toThrow(/TypeError/);
            expect(() => File.lutime(1000, 'bad', sym)).toThrow(/TypeError/);

            const orig_umask = File.umask(null);
            expect(typeof orig_umask).toEqual('number');
            expect(File.umask(undefined)).toEqual(orig_umask);

            expect(() => File.getRealDirpath('')).toThrow();
            expect(File.getRealDirpath('', tmp.path)).toEqual(File.normalizePath(tmp.path));
            expect(File.getRealDirpath(Path.join(tmp.path, 'missing_abs.txt'))).toEqual(File.normalizePath(tmp.path) + '/missing_abs.txt');
            expect(File.getRealDirpath('missing_null_dir.txt', null)).toEqual(File.normalizePath(process.cwd()) + '/missing_null_dir.txt');
            expect(File.getRealDirpath('/')).toEqual('/');
            expect(File.getRealDirpath('/definitely_nonexistent_root_entry_xyz')).toEqual('/definitely_nonexistent_root_entry_xyz');
            expect(() => File.getRealDirpath('extra.bin/child', tmp.path)).toThrow();
            expect(() => File.getRealDirpath('no_such/.', tmp.path)).toThrow();
            expect(() => File.getRealDirpath('no_such/..', tmp.path)).toThrow();

            const broken_abs = Path.join(tmp.path, 'broken_abs_link');
            Fs.symlinkSync(Path.join(tmp.path, 'nonexistent_target.txt'), broken_abs);
            expect(File.getRealDirpath(broken_abs)).toEqual(File.normalizePath(tmp.path) + '/nonexistent_target.txt');

            const broken_rel = Path.join(tmp.path, 'broken_rel_link');
            Fs.symlinkSync('rel_missing.txt', broken_rel);
            expect(File.getRealDirpath(broken_rel)).toEqual(File.normalizePath(tmp.path) + '/rel_missing.txt');

            const loop_a = Path.join(tmp.path, 'loop_a');
            const loop_b = Path.join(tmp.path, 'loop_b');
            Fs.symlinkSync(loop_b, loop_a);
            Fs.symlinkSync(loop_a, loop_b);
            expect(() => File.getRealDirpath(loop_a)).toThrow();

            if (process.platform !== 'win32') {
                if (Fs.existsSync('/dev/null')) {
                    expect(File.ftype('/dev/null')).toEqual('characterSpecial');
                }
                const fifo_p = Path.join(tmp.path, 'test_fifo');
                require('child_process').execFileSync('mkfifo', [fifo_p]);
                expect(File.ftype(fifo_p)).toEqual('fifo');
            }
        });

        it('covers remaining fnmatch extglob, pathname, dotmatch, casefold, and char class branches', function () {
            expect(File.fnmatch('abc', 'abc', File.FNM_EXTGLOB)).toEqual(true);
            expect(File.fnmatch('\\{a,b\\}', '{a,b}', File.FNM_EXTGLOB)).toEqual(true);
            expect(File.fnmatch('\\{a,b\\}', '\\a', File.FNM_EXTGLOB | File.FNM_NOESCAPE)).toEqual(true);
            expect(File.fnmatch('{\\a,b}', '\\a', File.FNM_EXTGLOB | File.FNM_NOESCAPE)).toEqual(true);
            expect(File.fnmatch('{a,{b}', 'a', File.FNM_EXTGLOB)).toEqual(false);
            expect(File.fnmatch('{a,b}{c', 'ac', File.FNM_EXTGLOB)).toEqual(false);
            expect(File.fnmatch('a/**/**/d', 'a/b/c/d', File.FNM_PATHNAME)).toEqual(true);
            expect(File.fnmatch('a/**/d', 'a/.b/d', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('a/**/d', 'a/.b/d', File.FNM_PATHNAME | File.FNM_DOTMATCH)).toEqual(true);
            expect(File.fnmatch('a/**/d', 'a/b', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('**/d', 'x', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('a**/b', 'a/x/b', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('a?', 'a')).toEqual(false);
            expect(File.fnmatch('a[b]', 'a')).toEqual(false);
            expect(File.fnmatch('a[/]b', 'a/b', File.FNM_PATHNAME)).toEqual(false);
            expect(File.fnmatch('a\\', 'a')).toEqual(false);
            expect(File.fnmatch('\\a', '')).toEqual(false);
            expect(File.fnmatch('a', 'B', File.FNM_CASEFOLD)).toEqual(false);
            expect(File.fnmatch('ab', 'a')).toEqual(false);

            // Character class edge cases
            expect(File.fnmatch('[\\a-\\c]', 'b')).toEqual(true);
            expect(File.fnmatch('[a\\]', 'a')).toEqual(false);
            expect(File.fnmatch('[a-\\]', 'a')).toEqual(false);
            expect(File.fnmatch('[a-\\', 'a')).toEqual(false);
            expect(File.fnmatch('[a\\', 'a')).toEqual(false);
            expect(File.fnmatch('[\\', 'a')).toEqual(false);
            expect(File.fnmatch('[a', 'a')).toEqual(false);
            expect(File.fnmatch('[a-c]', 'Z', File.FNM_CASEFOLD)).toEqual(false);
            expect(File.fnmatch('[A]', 'a', File.FNM_CASEFOLD)).toEqual(true);
            expect(File.fnmatch('[A]', 'z', File.FNM_CASEFOLD)).toEqual(false);
            expect(File.fnmatch('[a-c]', 'z')).toEqual(false);
            expect(File.fnmatch('[c-a]', 'b')).toEqual(false);
            expect(File.fnmatch('[a-c]', 'b', File.FNM_NOESCAPE)).toEqual(true);
            expect(File.fnmatch('[\\a-c]', '\\', File.FNM_NOESCAPE)).toEqual(true);
            expect(File.fnmatch('[a-\\c]', 'b', File.FNM_NOESCAPE)).toEqual(false);
        });
    });
});

