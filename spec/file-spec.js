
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