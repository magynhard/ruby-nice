//<!-- MODULE -->//
if (typeof require === "function" && typeof module !== "undefined" && module.exports) {
    var Path = require("path");
    var Fs = require("fs");
    var Mime = require("mime");
    var RubyNice = require("./ruby-nice-class.js");
    var Os = require("os");
    var Typifier = require("typifier");
    require("./array");
    require("./string");
}
//<!-- /MODULE -->//

/**
 * File class port of ruby
 *
 * For Node.js only, does not work inside a browser.
 *
 */
class File {

    /**
     * Delete file(s) synchronously
     *
     * @example
     *
     * File.delete('temp.txt');
     * // => 1
     *
     * File.delete('temp1.txt', 'temp2.txt');
     * // => 2
     *
     * @param {...string} file_name
     * @returns {number} number of deleted files
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-delete
     */
    static delete(...file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        let deleted_files = 0;
        for(const file of file_name) {
            Fs.unlinkSync(file);
            deleted_files += 1;
        }
        return deleted_files;
    }

    /**
     * Converts a pathname to an absolute pathname
     *
     * '~' are not resolved.
     *
     * @example
     *
     * File.getAbsolutePath('documents/letter.txt', '/home/user');
     * // => '/home/user/documents/letter.txt'
     *
     * // current dir is '/tmp'
     * File.getAbsolutePath('/documents/letter.txt')
     * // => '/tmp/documents/letter.txt'
     *
     * @param {string} file_name path of the file to expand
     * @param {string} [dir_string] optional starting point of the given path
     * @returns {string} absolute pathname
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-absolute_path
     */
    static getAbsolutePath(file_name, dir_string="") {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        let path = file_name;
        if(!dir_string) {
            path = process.cwd() + '/' + file_name;
        }
        return self.expandPath(path, dir_string, { expand_user_dir: false });
    }

    /**
     * Returns the last access time for the file as a Date object.
     *
     * @example
     *
     * File.getAccessTime('myFile.txt');
     * // => Date
     *
     * @param {string} file_name
     * @returns {Date}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-atime
     */
    static getAccessTime(file_name) {
        RubyNice.ensureRunningInNodeJs();
        return Fs.lstatSync(file_name).atime;
    }

    /**
     * Get the last component of the given file name
     *
     * @example
     *  File.getBasename('/home/user/documents/letter.txt')
     *  // => 'letter.txt'
     *
     * @example
     *  File.getBasename('/home/user/documents/letter.txt','.txt')
     *  // => 'letter'
     *
     * @example
     *  File.getBasename('/home/user/documents/image.jpg','.*')
     *  // => 'image'
     *
     * @param {string} file_name
     * @param {string} [suffix] If suffix is given and present at the end of file_name, it is removed. If suffix is '.*', any extension will be removed.
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-basename
     */
    static getBasename(file_name, suffix) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        if (!file_name) {
            return '';
        }
        file_name = self.normalizePath(file_name);
        if (file_name === '/') {
            return '/';
        }
        let base_name = file_name.split('/').filter(e=>e !== '').getLast();
        if (suffix) {
            if (suffix === '.*' && base_name.includes('.')) {
                base_name = base_name.substring(0, base_name.lastIndexOf('.'));
            } else if (base_name.endsWith(suffix)) {
                base_name = base_name.substring(0, base_name.lastIndexOf(suffix));
            }
        }
        return base_name;
    }

    /**
     * Returns the birth time for the file as a Date object.
     *
     * @example
     *
     * File.getBirthTime('myFile.txt');
     * // => Date
     *
     * @param {string} file_name
     * @returns {Date}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-birthtime
     */
    static getBirthTime(file_name) {
        RubyNice.ensureRunningInNodeJs();
        return Fs.lstatSync(file_name).birthtime;
    }

    /**
     * Get all components of the given file name except of the last one
     *
     * @example
     *  File.getDirname('/home/user/documents/letter.txt')
     *  // => '/home/user/documents'
     *
     * @example
     *  File.getDirname('/home/user/documents/some_file_without_extension')
     *  // => '/home/user/documents'
     *
     * @example
     *  File.getDirname('/home/user/documents/')
     *  // => '/home/user'
     *
     * **Difference to Ruby:** Paths are normalized OS-independently to forward slashes, and Windows
     * drive-letter roots (e.g. `C:/file` → `C:/`) are always handled like Ruby on Windows.
     *
     * @param {string} file_name
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-dirname
     */
    static getDirname(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        if (!file_name) {
            return '.';
        }
        file_name = self.normalizePath(file_name);
        if (/^[A-Za-z]:\/$/.test(file_name)) {
            return file_name;
        }
        const last_slash_index = file_name.lastIndexOf('/');
        if (last_slash_index === -1) {
            return '.';
        }
        if (last_slash_index === 0) {
            return '/';
        }
        const dir_name = file_name.substring(0, last_slash_index);
        if (/^[A-Za-z]:$/.test(dir_name)) {
            return dir_name + '/';
        }
        return dir_name;
    }

    /**
     * Returns the extension (the portion of file name in path starting from the last period).
     *
     * Leading dots in the basename are ignored, so dotfiles without another dot (e.g. `".profile"`)
     * return `""`.
     *
     * @example
     *  File.getExtname('test.rb')
     *  // => '.rb'
     *
     *  File.getExtname('a/b/d/test.rb')
     *  // => '.rb'
     *
     *  File.getExtname('.profile')
     *  // => ''
     *
     *  File.getExtname('.profile.sh')
     *  // => '.sh'
     *
     * @param {string} file_name
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-extname
     */
    static getExtname(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof file_name !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(file_name)} into String)`);
        }
        const base_name = self.getBasename(file_name);
        const trimmed = base_name.replace(/^\.+/, '');
        const dot_index = trimmed.lastIndexOf('.');
        if (dot_index === -1) {
            return '';
        }
        return trimmed.slice(dot_index);
    }

    /**
     * Returns the modification time for the named file as a Date object.
     *
     * @example
     *  File.getMtime('myFile.txt');
     *  // => Date
     *
     * @param {string} file_name
     * @returns {Date}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-mtime
     */
    static getMtime(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof file_name !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(file_name)} into String)`);
        }
        return Fs.statSync(self.normalizePath(file_name)).mtime;
    }

    /**
     * Returns the change time for the named file (the time at which directory entry
     * information about the file was changed, not the file itself) as a Date object.
     *
     * @example
     *  File.getCtime('myFile.txt');
     *  // => Date
     *
     * @param {string} file_name
     * @returns {Date}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-ctime
     */
    static getCtime(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof file_name !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(file_name)} into String)`);
        }
        return Fs.statSync(self.normalizePath(file_name)).ctime;
    }

    /**
     * Get the size of the given file in bytes
     *
     * @example
     *  File.getSize('myFile.txt');
     *  // => 12345
     *
     * @param {string} file_name
     * @returns {number} size in bytes
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-size
     */
    static getSize(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        file_name = self.normalizePath(file_name);
        return Fs.statSync(file_name).size;
    }

    /**
     * Converts a pathname to an absolute pathname
     *
     * '~' is resolved to the home directory, '~user' to the given users home directory.
     *
     * @example
     *
     * File.expandPath('documents/letter.txt', '/home/user');
     * // => '/home/user/documents/letter.txt'
     *
     * // current dir is '/tmp'
     * File.expandPath('/documents/letter.txt')
     * // => '/tmp/documents/letter.txt'
     *
     * File.expandPath('~/documents/letter.txt')
     * // => '/home/current_user/documents/letter.txt'
     *
     * File.expandPath('~otheruser/documents/letter.txt')
     * // => '/home/otheruser/documents/letter.txt'
     *
     * @param {string} file_name path of the file to expand
     * @param {string} [dir_string] optional starting point of the given path
     * @returns {string} absolute pathname
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-expand_path
     */
    static expandPath(file_name, dir_string = "") {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        file_name = self.normalizePath(file_name);
        dir_string = self.normalizePath(dir_string);
        if(file_name.startsWith('~') && dir_string && dir_string.startsWith('~')) {
            return Path.resolve(self._resolveUserDirInPath(file_name));
        } else {
            file_name = dir_string ? self._resolveUserDirInPath(dir_string) + '/' + self._resolveUserDirInPath(file_name) : self._resolveUserDirInPath(file_name);
            return Path.resolve(file_name);
        }
    }

    /**
     * Check if given file name exists and is a directory
     *
     * @example
     *
     * File.isDirectory('/home/user/documents')
     * // => true
     *
     * @param {string} file_name path of the file to check
     * @returns {boolean} true if file exists and is a directory, otherwise false
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-directory-3F
     */
    static isDirectory(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        return self.isExisting(file_name) && Fs.lstatSync(file_name).isDirectory();
    }

    /**
     * Check if given file exists but has no content
     *
     * @example
     *
     * File.isEmpty('empty_file.txt')
     * // => true
     *
     * @param {string} file_name path of the file to check
     * @returns {boolean} true if file exists and has zero content, otherwise false
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-empty-3F
     */
    static isEmpty(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        return self.isExisting(file_name) && self.getSize(file_name) === 0;
    }

    /**
     * Check if given file name exists
     *
     * @example
     *
     * File.isExisting('some_file.txt')
     * // => true
     *
     * @param {string} file_name path of the file to check
     * @returns {boolean} true if file exists, otherwise false
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-exist-3F
     */
    static isExisting(file_name) {
        RubyNice.ensureRunningInNodeJs();
        return Fs.existsSync(file_name);
    }

    /**
     * Check if given file name exists and is a file
     *
     * @example
     *
     * File.isFile('/home/user/documents/letter.txt')
     * // => true
     *
     * File.isFile('/home/user/documents')
     * // => false
     *
     * @param {string} file_name path of the file to check
     * @returns {boolean} true if file exists and is a file, otherwise false
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-file-3F
     */
    static isFile(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        return self.isExisting(file_name) && Fs.lstatSync(file_name).isFile();
    }

    /**
     * Returns `true` if `file_name` is an absolute pathname, `false` otherwise.
     *
     * **Difference to Ruby:** Evaluates both POSIX (`/`) and Windows (`C:/`, `C:\`)
     * absolute paths OS-independently, whereas Ruby on Linux treats Windows drive paths
     * as relative.
     *
     * @example
     *  File.isAbsolutePath('/a/b')
     *  // => true
     *
     *  File.isAbsolutePath('C:/a/b')
     *  // => true
     *
     *  File.isAbsolutePath('a/b')
     *  // => false
     *
     *  File.isAbsolutePath('~/a')
     *  // => false
     *
     * @param {string} file_name
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-absolute_path-3F
     */
    static isAbsolutePath(file_name) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof file_name !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(file_name)} into String)`);
        }
        const normalized = file_name.replace(/\\/g, '/');
        return Path.posix.isAbsolute(normalized) || /^[A-Za-z]:\//.test(normalized);
    }

    /**
     * Returns the real (absolute) pathname of `file_name` in the actual filesystem,
     * resolving all symbolic links and relative path segments.
     *
     * If `dir_string` is given, it is used as a base directory for resolving `file_name`.
     *
     * @example
     *  File.getRealpath('link.txt', '/tmp/dir')
     *  // => '/tmp/dir/target.txt'
     *
     * @param {string} file_name
     * @param {string} [dir_string]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-realpath
     */
    static getRealpath(file_name, dir_string) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..2))');
        }
        if (typeof file_name !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(file_name)} into String)`);
        }
        if (typeof dir_string !== 'undefined' && dir_string !== null && typeof dir_string !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(dir_string)} into String)`);
        }
        if (file_name === '' && !dir_string) {
            const err = new Error("ENOENT: no such file or directory, realpath ''");
            err.code = 'ENOENT';
            throw err;
        }
        const target = dir_string ? self.expandPath(file_name, dir_string) : file_name;
        return self.normalizePath(Fs.realpathSync(target));
    }

    /**
     * Splits the given string into a directory and a file component and returns them in a
     * two-element array.
     *
     * **Difference to Ruby:** Paths are normalized OS-independently to forward slashes, and
     * Windows drive-letter paths (e.g. `C:/a` → `['C:/', 'a']`) are handled like Ruby on Windows.
     *
     * @example
     *  File.split('/home/gumby/.profile')
     *  // => ['/home/gumby', '.profile']
     *
     *  File.split('/home/gumby/')
     *  // => ['/home', 'gumby']
     *
     *  File.split('file.txt')
     *  // => ['.', 'file.txt']
     *
     * @param {string} file_name
     * @returns {Array<string>} `[dirname, basename]`
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-split
     */
    static split(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1))');
        }
        if (typeof file_name !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(file_name)} into String)`);
        }
        return [self.getDirname(file_name), self.getBasename(file_name)];
    }

    /**
     * Join all given path segments together.
     *
     * @example
     *
     * File.join('/home/user', 'documents', 'letter.txt')
     * // => '/home/user/documents/letter.txt'
     *
     * File.join('C:\\', 'Users\\user', 'documents', 'letter.txt')
     * // => 'C:/Users/user/documents/letter.txt'
     *
     * @param {...string} paths
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-join
     */
    static join(...paths) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        return self.normalizePath(Path.join(...paths));
    }

    /**
     * Normalize path and replace all backslashes to slashes
     * and remove trailing slashes
     *
     * @example
     *
     * File.normalizePath('C:\\Users\\\\user\\documents\\/letter.txt')
     * // => 'C:/Users/user/documents/letter.txt'
     *
     * File.normalizePath('/home/user/documents/')
     * // => '/home/user/documents'
     *
     * @param {string} path
     * @returns {string} normalized path
     */
    static normalizePath(path) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        return self._cutTrailingSlash(path.replace(/\\/g, '/').replace(/[/]+/g, '/'));
    }

    /**
     * Read file and return its content synchronously
     *
     * @example
     *
     * const content = File.read('myFile.txt', { encoding: 'utf8', length: 100, offset: 10 });
     *
     * @param {string} file_name path to file
     * @param {Object} [opt]
     * @param {'utf8' | 'binary' | 'buffer' | 'base64'} [opt.encoding='utf8']
     * @param {Number} [opt.length]
     * @param {Number} [opt.offset]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IO.html#method-c-read
     */
    static read(file_name, opt) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        let encoding = 'utf8';
        if (opt && ['binary', 'buffer'].includes(opt.encoding)) {
            encoding = null;
        }
        let content = Fs.readFileSync(file_name, encoding);
        if (opt && opt.encoding !== 'base64') {
            if (opt.offset) {
                content = content.slice(opt.offset);
            }
            if (opt.length) {
                content = content.slice(0, opt.length);
            }
        }
        return content;
    }

    /**
     * Reads the entire file specified by `file_name` as individual lines, and returns
     * those lines in an array.
     *
     * Supports an optional line separator (`sep`, default `"\n"`, `""` for paragraph mode,
     * `null` for the whole file as one element) and options (`chomp`, `encoding`).
     *
     * @example
     *  File.readLines('myFile.txt');
     *  // => ['line1\n', 'line2\n']
     *
     *  File.readLines('myFile.txt', { chomp: true });
     *  // => ['line1', 'line2']
     *
     *  File.readLines('myFile.txt', '', { chomp: true });
     *  // => ['para1', 'para2\n']
     *
     * @param {string} file_name path to file
     * @param {string|null|Object} [sep_or_opt='\n']
     * @param {Object} [opt]
     * @param {boolean} [opt.chomp=false]
     * @param {string} [opt.encoding='utf8']
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/IO.html#method-c-readlines
     */
    static readLines(file_name, sep_or_opt, opt) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1..3))');
        }
        if (typeof file_name !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(file_name)} into String)`);
        }
        let sep = '\n';
        let resolved_opt = {};
        if (arguments.length === 2) {
            if (Typifier.isObject(sep_or_opt)) {
                resolved_opt = sep_or_opt;
            } else if (typeof sep_or_opt !== 'undefined') {
                sep = sep_or_opt;
            }
        } else if (arguments.length >= 3) {
            if (typeof sep_or_opt !== 'undefined') {
                sep = sep_or_opt;
            }
            if (typeof opt !== 'undefined' && opt !== null) {
                if (!Typifier.isObject(opt)) {
                    throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(opt)} into Hash)`);
                }
                resolved_opt = opt;
            }
        }
        if (sep !== null && typeof sep !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(sep)} into String)`);
        }
        let encoding = 'utf8';
        if (typeof resolved_opt.encoding !== 'undefined' && resolved_opt.encoding !== null) {
            if (typeof resolved_opt.encoding !== 'string') {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(resolved_opt.encoding)} into String)`);
            }
            encoding = resolved_opt.encoding;
            if (!Buffer.isEncoding(encoding)) {
                throw new Error(`ArgumentError (unknown encoding name - ${encoding})`);
            }
        }
        const content = Fs.readFileSync(file_name, encoding);
        return content.lines(sep, resolved_opt);
    }

    /**
     * Rename the given file
     *
     * @example
     *
     * File.rename('old_name.txt', 'new_name.txt');
     *
     * @param {string} file_name path to original file
     * @param {string} new_path path to new file
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-rename
     */
    static rename(file_name, new_path) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        Fs.renameSync(file_name, new_path);
    }

    /**
     * Read a file and return as data URI that can be embedded on HTML for example
     *
     * @example
     *
     * const data_uri = File.readAsDataUri('image.png');
     * // => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...'
     *
     * @param {string} file_name path to file
     * @returns {string} base64 encoded data URI
     */
    static readAsDataUri(file_name) {
        RubyNice.ensureRunningInNodeJs();
        const mime = Mime.getType(file_name);
        if(mime) {
            const data = Fs.readFileSync(file_name, 'base64');
            return `data:${mime};base64,${data}`;
        } else {
            throw new Error(`No mime type found for file '${file_name}'`);
        }
    }

    /**
     * Write into file synchronously.
     *
     * @example
     *
     * File.write('myFile.txt', 'Hello World!', { encoding: 'utf8', flag: 'ws' });
     *
     * @param {string} name path to file
     * @param data {String|Buffer|TypedArray|DataView|Object} - data
     * @param {Object} [opt]
     * @param {'utf8' | 'binary' | 'buffer'} [opt.encoding='utf8']
     * @param {'rs+' | 'ws' | 'as'} [opt.flag='ws']
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/IO.html#method-c-write
     */
    static write(name, data, opt) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        let options = {encoding: 'utf8'};
        if (opt) {
            if (opt.flag) options.flag = opt.flag;
            if (['binary', 'buffer'].includes(opt.encoding)) options.encoding = null;
        }
        return Fs.writeFileSync(name, data, options);
    }

    /**
     * Get the absolute path of the current users home directory.
     *
     * @example
     *
     * const home_path = File.getHomePath();
     * // => '/home/username'
     *
     * @returns {string}
     */
    static getHomePath() {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        let home_path = null;
        if(process.env.HOME) {
            home_path = process.env.HOME;
        } else if(process.env.HOMEDIR && process.env.HOMEPATH) {
            home_path = process.env.HOMEDIR + process.env.HOMEPATH;
        } else if (process.env.USERPROFILE) {
            home_path = process.env.USERPROFILE;
        } else if(Os.homedir()) {
            home_path = Os.homedir();
        } else {
            throw new Error(`Could not determine path of your home directory. Your OS may be not supported yet.`);
        }
        return self.normalizePath(home_path);
    }

    /**
     * Cut a trailing slash at the end of the path
     *
     * @example
     *
     * File._cutTrailingSlash('/home/user/documents/')
     * // => '/home/user/documents'
     *
     * @param {string} path
     * @private
     */
    static _cutTrailingSlash(path) {
        if (path === '/' || /^[A-Za-z]:\/$/.test(path)) {
            return path;
        }
        if (path.endsWith('/')) {
            return path.substring(0, path.length - 1);
        } else {
            return path;
        }
    }

    /**
     * Resolves '~' and '~username' to user dirs inside given path
     *
     * @example
     *
     * File._resolveUserDirInPath('~/documents/letter.txt')
     * // => '/home/current_user/documents/letter.txt'
     *
     * File._resolveUserDirInPath('~otheruser/documents/letter.txt')
     * // => '/home/otheruser/documents/letter.txt'
     *
     * @param {string} path
     * @returns {string}
     * @private
     */
    static _resolveUserDirInPath(path) {
        const self = File;
        const user_home_regex = /^~([^\/]*)\//;
        const user_dir_match = path.match(user_home_regex);
        if(user_dir_match) {
            if(user_dir_match[1]) {
                path = self.getDirname(self.getHomePath()) + '/' + user_dir_match[1] + '/' + path.replace(user_home_regex, '');
            } else {
                path = path.replace(user_home_regex, self.getHomePath() + '/');
            }
        }
        return path;
    }

    /**
     * Reads `length` bytes from the file starting at `offset` in binary mode
     * and returns a `Buffer` (or `null` if `length` is given and `offset` is at or past EOF).
     *
     * **Difference to Ruby:** Returns a Node.js `Buffer` instead of an ASCII-8BIT `String`.
     *
     * @example
     *  File.binread('data.bin');
     *  // => <Buffer ...>
     *
     *  File.binread('data.bin', 4, 2);
     *  // => <Buffer ...>
     *
     * @param {string} file_name path to file
     * @param {number|null} [length] number of bytes to read
     * @param {number|null} [offset=0] byte offset to start reading from
     * @returns {Buffer|null}
     * @see https://docs.ruby-lang.org/en/4.0/IO.html#method-c-binread
     */
    static binread(file_name, length, offset) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1, 3);
        self._assertString(file_name);
        let has_length = false;
        let len = 0;
        if (typeof length !== 'undefined' && length !== null) {
            len = self._assertInt(length);
            if (len < 0) {
                throw new Error(`ArgumentError (negative length ${len} given)`);
            }
            has_length = true;
        }
        let off = 0;
        if (typeof offset !== 'undefined' && offset !== null) {
            off = self._assertInt(offset);
            if (off < 0) {
                const err = new Error(`EINVAL: invalid argument, binread '${file_name}'`);
                err.code = 'EINVAL';
                throw err;
            }
        }
        const buf = Fs.readFileSync(self.normalizePath(file_name));
        if (!has_length) {
            return off >= buf.length ? Buffer.alloc(0) : buf.subarray(off);
        }
        if (len === 0) {
            return Buffer.alloc(0);
        }
        if (off >= buf.length) {
            return null;
        }
        return buf.subarray(off, off + len);
    }

    /**
     * Writes binary `data` to `file_name` and returns the number of bytes written.
     *
     * When `offset` is omitted, truncates an existing file (or creates a new one).
     * When `offset` is given, creates the file if missing without truncating existing bytes
     * and writes starting at `offset`.
     *
     * @example
     *  File.binwrite('data.bin', 'abc');
     *  // => 3
     *
     *  File.binwrite('data.bin', 'XY', 3);
     *  // => 2
     *
     * @param {string} file_name path to file
     * @param {string|Buffer|Uint8Array|*} data bytes or string to write
     * @param {number|Object|null} [offset] byte offset or options object
     * @param {Object} [options] optional write options (`mode`, `encoding`)
     * @returns {number} number of bytes written
     * @see https://docs.ruby-lang.org/en/4.0/IO.html#method-c-binwrite
     */
    static binwrite(file_name, data, offset, options) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2, 4);
        self._assertString(file_name);
        let resolved_offset = offset;
        let resolved_options = options || {};
        if (arguments.length === 3 && Typifier.isObject(offset)) {
            resolved_options = offset;
            resolved_offset = null;
        } else if (typeof resolved_options !== 'undefined' && resolved_options !== null && !Typifier.isObject(resolved_options)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(resolved_options)} into Hash)`);
        }
        let encoding = 'utf8';
        if (resolved_options && typeof resolved_options.encoding !== 'undefined' && resolved_options.encoding !== null) {
            self._assertString(resolved_options.encoding);
            if (!Buffer.isEncoding(resolved_options.encoding)) {
                throw new Error(`ArgumentError (unknown encoding name - ${resolved_options.encoding})`);
            }
            encoding = resolved_options.encoding;
        }
        let buf;
        if (Buffer.isBuffer(data)) {
            buf = data;
        } else if (ArrayBuffer.isView(data)) {
            buf = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
        } else {
            buf = Buffer.from(typeof data === 'string' ? data : String(data), encoding);
        }
        const normalized_path = self.normalizePath(file_name);
        const mode = (resolved_options && typeof resolved_options.mode === 'number') ? resolved_options.mode : 0o666;
        if (typeof resolved_offset === 'undefined' || resolved_offset === null) {
            const write_opts = {};
            if (resolved_options && typeof resolved_options.mode === 'number') {
                write_opts.mode = resolved_options.mode;
            }
            Fs.writeFileSync(normalized_path, buf, write_opts);
            return buf.length;
        }
        const off = self._assertInt(resolved_offset);
        if (off < 0) {
            const err = new Error(`EINVAL: invalid argument, binwrite '${file_name}'`);
            err.code = 'EINVAL';
            throw err;
        }
        const fd = Fs.openSync(normalized_path, Fs.constants.O_RDWR | Fs.constants.O_CREAT, mode);
        try {
            return Fs.writeSync(fd, buf, 0, buf.length, off);
        } finally {
            Fs.closeSync(fd);
        }
    }

    /**
     * Returns `true` if the named file is readable by the current process, `false` otherwise.
     *
     * @example
     *  File.isReadable('myFile.txt');
     *  // => true
     *
     * @param {string} file_name
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-readable-3F
     */
    static isReadable(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        try {
            Fs.accessSync(self.normalizePath(file_name), Fs.constants.R_OK);
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the named file is writable by the current process, `false` otherwise.
     *
     * @example
     *  File.isWritable('myFile.txt');
     *  // => true
     *
     * @param {string} file_name
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-writable-3F
     */
    static isWritable(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        try {
            Fs.accessSync(self.normalizePath(file_name), Fs.constants.W_OK);
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the named file is executable by the current process, `false` otherwise.
     *
     * @example
     *  File.isExecutable('/bin/sh');
     *  // => true
     *
     * @param {string} file_name
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-executable-3F
     */
    static isExecutable(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        try {
            Fs.accessSync(self.normalizePath(file_name), Fs.constants.X_OK);
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the named file is a symbolic link, `false` otherwise.
     *
     * @example
     *  File.isSymlink('link.txt');
     *  // => true
     *
     * @param {string} file_name
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-symlink-3F
     */
    static isSymlink(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        try {
            return Fs.lstatSync(self.normalizePath(file_name)).isSymbolicLink();
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the named file exists and has a zero size (and is not a directory),
     * `false` otherwise.
     *
     * @example
     *  File.isZero('empty.txt');
     *  // => true
     *
     *  File.isZero('some_dir');
     *  // => false
     *
     * @param {string} file_name
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-zero-3F
     */
    static isZero(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        try {
            const st = Fs.statSync(self.normalizePath(file_name));
            return !st.isDirectory() && st.size === 0;
        } catch {
            return false;
        }
    }

    /**
     * Returns the size of `file_name` in bytes, or `null` if `file_name` does not exist
     * or has zero size.
     *
     * @example
     *  File.getSizeOrNull('empty.txt');
     *  // => null
     *
     *  File.getSizeOrNull('24_bytes_file.txt');
     *  // => 24
     *
     * @param {string} file_name
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-size-3F
     */
    static getSizeOrNull(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        try {
            const st = Fs.statSync(self.normalizePath(file_name));
            return st.size === 0 ? null : st.size;
        } catch {
            return null;
        }
    }

    /**
     * Changes permission bits on the named file(s) to the bit pattern represented by `mode_int`.
     * Returns the number of files processed.
     *
     * @example
     *  File.chmod(0o644, 'a.txt', 'b.txt');
     *  // => 2
     *
     * @param {number} mode_int numeric permission mode
     * @param {...string} file_names target file paths
     * @returns {number} number of files processed
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-chmod
     */
    static chmod(mode_int, ...file_names) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1, null);
        const mode = self._assertInt(mode_int);
        for (const file_name of file_names) {
            self._assertString(file_name);
            Fs.chmodSync(self.normalizePath(file_name), mode);
        }
        return file_names.length;
    }

    /**
     * Changes the owner and group id of the named file(s) to the given numeric `owner_int`
     * and `group_int`. Passing `null` or `-1` leaves that id unchanged.
     * Returns the number of files processed.
     *
     * @example
     *  File.chown(null, null, 'a.txt');
     *  // => 1
     *
     * @param {number|null} owner_int numeric uid (or `null`/`-1` to leave unchanged)
     * @param {number|null} group_int numeric gid (or `null`/`-1` to leave unchanged)
     * @param {...string} file_names target file paths
     * @returns {number} number of files processed
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-chown
     */
    static chown(owner_int, group_int, ...file_names) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2, null);
        const keep_owner = owner_int === null || typeof owner_int === 'undefined' || owner_int === -1;
        const keep_group = group_int === null || typeof group_int === 'undefined' || group_int === -1;
        const parsed_owner = keep_owner ? null : self._assertInt(owner_int);
        const parsed_group = keep_group ? null : self._assertInt(group_int);
        for (const file_name of file_names) {
            self._assertString(file_name);
            const normalized = self.normalizePath(file_name);
            let uid = parsed_owner;
            let gid = parsed_group;
            if (keep_owner || keep_group) {
                const st = Fs.statSync(normalized);
                if (keep_owner) uid = st.uid;
                if (keep_group) gid = st.gid;
            }
            Fs.chownSync(normalized, uid, gid);
        }
        return file_names.length;
    }

    /**
     * Creates a symbolic link called `new_name` for the existing file `old_name`.
     * Returns `0`.
     *
     * @example
     *  File.symlink('target.txt', 'link.txt');
     *  // => 0
     *
     * @param {string} old_name target path
     * @param {string} new_name symlink path to create
     * @returns {number} 0 on success
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-symlink
     */
    static symlink(old_name, new_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2);
        self._assertString(old_name);
        self._assertString(new_name);
        Fs.symlinkSync(old_name, self.normalizePath(new_name));
        return 0;
    }

    /**
     * Creates a new hard link `new_name` for the existing file `old_name`.
     * Returns `0`.
     *
     * @example
     *  File.link('existing.txt', 'hardlink.txt');
     *  // => 0
     *
     * @param {string} old_name existing file path
     * @param {string} new_name new hard link path
     * @returns {number} 0 on success
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-link
     */
    static link(old_name, new_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2);
        self._assertString(old_name);
        self._assertString(new_name);
        Fs.linkSync(self.normalizePath(old_name), self.normalizePath(new_name));
        return 0;
    }

    /**
     * Returns the path of the file referenced by the given symbolic link,
     * normalized with forward slashes.
     *
     * @example
     *  File.readlink('link.txt');
     *  // => 'target.txt'
     *
     * @param {string} file_name path to symbolic link
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-readlink
     */
    static readlink(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        return self.normalizePath(Fs.readlinkSync(self.normalizePath(file_name)));
    }

    /**
     * Deletes the named files, returning the number of names passed as arguments.
     * Alias of {@link File.delete}.
     *
     * @example
     *  File.unlink('temp1.txt', 'temp2.txt');
     *  // => 2
     *
     * @param {...string} file_names
     * @returns {number} number of deleted files
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-unlink
     */
    static unlink(...file_names) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        for (const file_name of file_names) {
            self._assertString(file_name);
        }
        return self.delete(...file_names);
    }

    /**
     * Truncates the file `file_name` to be at most `length` bytes long (extending with
     * zero bytes if the file was shorter). Returns `0`.
     *
     * @example
     *  File.truncate('out.txt', 5);
     *  // => 0
     *
     * @param {string} file_name
     * @param {number} length target byte length
     * @returns {number} 0 on success
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-truncate
     */
    static truncate(file_name, length) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2);
        self._assertString(file_name);
        const len = self._assertInt(length);
        if (len < 0) {
            const err = new Error(`EINVAL: invalid argument, truncate '${file_name}'`);
            err.code = 'EINVAL';
            throw err;
        }
        Fs.truncateSync(self.normalizePath(file_name), len);
        return 0;
    }

    /**
     * Executes `loop_function` for every line in `file_name`, where lines are separated
     * by `sep` (default `"\n"`). Iteration stops early if `loop_function` returns `false`.
     * Returns `null`.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *  File.foreach('lines.txt', { chomp: true }, (line) => {
     *      if (line === 'stop') return false;
     *      console.log(line);
     *  });
     *  // => null
     *
     * @param {string} file_name path to file
     * @param {string|null|Object|Function} sep_or_opt_or_fn separator, options, or callback
     * @param {Object|Function} [opt_or_fn] options or callback
     * @param {Function} [loop_function] callback invoked per line
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/IO.html#method-c-foreach
     */
    static foreach(file_name, sep_or_opt_or_fn, opt_or_fn, loop_function) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2, 4);
        self._assertString(file_name);
        let callback;
        let lines;
        if (arguments.length === 2) {
            callback = sep_or_opt_or_fn;
            self._assertFunction(callback);
            lines = self.readLines(file_name);
        } else if (arguments.length === 3) {
            callback = opt_or_fn;
            self._assertFunction(callback);
            lines = self.readLines(file_name, sep_or_opt_or_fn);
        } else {
            callback = loop_function;
            self._assertFunction(callback);
            lines = self.readLines(file_name, sep_or_opt_or_fn, opt_or_fn);
        }
        for (const line of lines) {
            if (callback(line) === false) {
                break;
            }
        }
        return null;
    }

    /**
     * Returns `true` if `path` matches against `pattern`, `false` otherwise.
     *
     * Supports `*`, `?`, `[...]` (including `[!...]` / `[^...]`), `\` escaping,
     * `{a,b}` alternation (`File.FNM_EXTGLOB`), `**\/` recursive segments (`File.FNM_PATHNAME`),
     * `File.FNM_NOESCAPE`, `File.FNM_DOTMATCH`, and `File.FNM_CASEFOLD`.
     *
     * @example
     *  File.fnmatch('cat', 'cat');
     *  // => true
     *
     *  File.fnmatch('c{at,ub}s', 'cats', File.FNM_EXTGLOB);
     *  // => true
     *
     *  File.fnmatch('**' + '/*.js', 'src/a/b.js', File.FNM_PATHNAME);
     *  // => true
     *
     * @param {string} pattern glob pattern
     * @param {string} path path string to test
     * @param {number} [flags=0] bitmask of `File.FNM_*` flags
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-fnmatch
     */
    static fnmatch(pattern, path, flags = 0) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2, 3);
        self._assertString(pattern);
        self._assertString(path);
        const resolved_flags = (typeof flags !== 'undefined' && flags !== null) ? self._assertInt(flags) : 0;
        const noescape = (resolved_flags & self.FNM_NOESCAPE) !== 0;
        const extglob = (resolved_flags & self.FNM_EXTGLOB) !== 0;
        const patterns = extglob ? self._expandExtglob(pattern, noescape) : [pattern];
        if (patterns === null) {
            return false;
        }
        for (const expanded_pat of patterns) {
            if (self._fnmatchCore(expanded_pat, 0, path, 0, resolved_flags)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Returns `true` if `path` matches against `pattern`, `false` otherwise.
     * Alias of {@link File.fnmatch}.
     *
     * @example
     *  File.isFnmatch('*.txt', 'notes.txt');
     *  // => true
     *
     * @param {string} pattern glob pattern
     * @param {string} path path string to test
     * @param {number} [flags=0] bitmask of `File.FNM_*` flags
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-fnmatch-3F
     */
    static isFnmatch(pattern, path, flags = 0) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2, 3);
        return self.fnmatch(pattern, path, flags);
    }

    /**
     * Returns the real (absolute) pathname of `pathname` in the actual filesystem,
     * resolving all symlinks for existing prefix components even when the final
     * basename does not exist yet.
     *
     * If `dir_string` is given, it is used as a base directory for resolving `pathname`.
     *
     * @example
     *  File.getRealDirpath('new_file.txt', '/tmp/dir');
     *  // => '/tmp/dir/new_file.txt'
     *
     * @param {string} pathname
     * @param {string} [dir_string]
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-realdirpath
     */
    static getRealDirpath(pathname, dir_string) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1, 2);
        self._assertString(pathname);
        if (typeof dir_string !== 'undefined' && dir_string !== null) {
            self._assertString(dir_string);
        }
        if (pathname === '' && !dir_string) {
            const err = new Error("ENOENT: no such file or directory, realdirpath ''");
            err.code = 'ENOENT';
            throw err;
        }
        const base_dir = dir_string ? self.expandPath(dir_string) : self.normalizePath(process.cwd());
        let raw_path;
        if (pathname === '') {
            raw_path = base_dir;
        } else if (self.isAbsolutePath(pathname)) {
            raw_path = self.normalizePath(pathname);
        } else {
            const norm_path = self.normalizePath(pathname);
            raw_path = base_dir === '/' ? '/' + norm_path : base_dir + '/' + norm_path;
        }
        return self._resolveRealDirpath(raw_path, 0);
    }

    /**
     * Returns a Node.js `fs.Stats` object for the named file, following symbolic links.
     *
     * **Difference to Ruby:** Returns a Node.js `fs.Stats` object instead of `File::Stat`.
     *
     * @example
     *  File.stat('myFile.txt').isFile();
     *  // => true
     *
     * @param {string} file_name
     * @returns {Fs.Stats}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-stat
     */
    static stat(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        return Fs.statSync(self.normalizePath(file_name));
    }

    /**
     * Returns a Node.js `fs.Stats` object for the named file without following
     * the last symbolic link.
     *
     * **Difference to Ruby:** Returns a Node.js `fs.Stats` object instead of `File::Stat`.
     *
     * @example
     *  File.lstat('link.txt').isSymbolicLink();
     *  // => true
     *
     * @param {string} file_name
     * @returns {Fs.Stats}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-lstat
     */
    static lstat(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        return Fs.lstatSync(self.normalizePath(file_name));
    }

    /**
     * Returns `true` if the named files are identical (same device and inode), `false` otherwise.
     *
     * @example
     *  File.isIdentical('a.txt', 'hardlink_to_a.txt');
     *  // => true
     *
     * @param {string} file_1
     * @param {string} file_2
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-identical-3F
     */
    static isIdentical(file_1, file_2) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2);
        self._assertString(file_1);
        self._assertString(file_2);
        try {
            const s1 = Fs.statSync(self.normalizePath(file_1));
            const s2 = Fs.statSync(self.normalizePath(file_2));
            if (s1.ino !== 0 && s2.ino !== 0) {
                return s1.dev === s2.dev && s1.ino === s2.ino;
            }
            return self.getRealpath(file_1) === self.getRealpath(file_2);
        } catch {
            return false;
        }
    }

    /**
     * Identifies the type of the named file; the return string is one of `'file'`,
     * `'directory'`, `'characterSpecial'`, `'blockSpecial'`, `'fifo'`, `'link'`,
     * `'socket'`, or `'unknown'`.
     *
     * @example
     *  File.ftype('myFile.txt');
     *  // => 'file'
     *
     * @param {string} file_name
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-ftype
     */
    static ftype(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        const st = Fs.lstatSync(self.normalizePath(file_name));
        if (st.isFile()) return 'file';
        if (st.isDirectory()) return 'directory';
        if (st.isSymbolicLink()) return 'link';
        if (st.isFIFO()) return 'fifo';
        if (st.isSocket()) return 'socket';
        if (st.isCharacterDevice()) return 'characterSpecial';
        if (st.isBlockDevice()) return 'blockSpecial';
        return 'unknown';
    }

    /**
     * Sets the access and modification times of each named file to `atime` and `mtime`
     * (following symbolic links). Passing `null` uses the current time.
     * Returns the number of file names in the argument list.
     *
     * @example
     *  File.utime(new Date(1000000), new Date(2000000), 'a.txt');
     *  // => 1
     *
     * @param {Date|number|null} atime access time (`Date`, epoch seconds, or `null` for now)
     * @param {Date|number|null} mtime modification time (`Date`, epoch seconds, or `null` for now)
     * @param {...string} file_names
     * @returns {number} number of files processed
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-utime
     */
    static utime(atime, mtime, ...file_names) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2, null);
        const resolved_atime = self._resolveTimestamp(atime);
        const resolved_mtime = self._resolveTimestamp(mtime);
        for (const file_name of file_names) {
            self._assertString(file_name);
            Fs.utimesSync(self.normalizePath(file_name), resolved_atime, resolved_mtime);
        }
        return file_names.length;
    }

    /**
     * Sets the access and modification times of each named file (including symbolic links
     * themselves without dereferencing) to `atime` and `mtime`. Passing `null` uses the current time.
     * Returns the number of file names in the argument list.
     *
     * @example
     *  File.lutime(1000, 2000, 'link.txt');
     *  // => 1
     *
     * @param {Date|number|null} atime access time (`Date`, epoch seconds, or `null` for now)
     * @param {Date|number|null} mtime modification time (`Date`, epoch seconds, or `null` for now)
     * @param {...string} file_names
     * @returns {number} number of files processed
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-lutime
     */
    static lutime(atime, mtime, ...file_names) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2, null);
        const resolved_atime = self._resolveTimestamp(atime);
        const resolved_mtime = self._resolveTimestamp(mtime);
        for (const file_name of file_names) {
            self._assertString(file_name);
            Fs.lutimesSync(self.normalizePath(file_name), resolved_atime, resolved_mtime);
        }
        return file_names.length;
    }

    /**
     * Returns the current umask value for this process. If the optional `mask` argument is
     * given, sets the umask to that value and returns the previous value.
     *
     * @example
     *  const old_mask = File.umask(0o022);
     *  File.umask(old_mask);
     *
     * @param {number} [mask] new umask value
     * @returns {number} current (or previous) umask value
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-umask
     */
    static umask(mask) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 0, 1);
        if (arguments.length === 0 || typeof mask === 'undefined' || mask === null) {
            return process.umask();
        }
        return process.umask(self._assertInt(mask));
    }

    /**
     * Returns the string representation of the path.
     *
     * @example
     *  File.path('/dev/null');
     *  // => '/dev/null'
     *
     * @param {string} file_name
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/File.html#method-c-path
     */
    static path(file_name) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 1);
        self._assertString(file_name);
        return file_name;
    }

    /**
     * Copies `src` to `dst`, optionally limited to `copy_length` bytes starting at `src_offset`.
     * Returns the number of bytes copied.
     *
     * @example
     *  File.copyStream('src.bin', 'dst.bin');
     *  // => 10
     *
     *  File.copyStream('src.bin', 'dst.bin', 4, 2);
     *  // => 4
     *
     * @param {string|Buffer} src source file path or `Buffer`
     * @param {string} dst destination file path
     * @param {number|null} [copy_length] maximum number of bytes to copy
     * @param {number|null} [src_offset=0] starting byte offset in `src`
     * @returns {number} number of bytes copied
     * @see https://docs.ruby-lang.org/en/4.0/IO.html#method-c-copy_stream
     */
    static copyStream(src, dst, copy_length, src_offset) {
        const self = File;
        RubyNice.ensureRunningInNodeJs();
        self._assertArity(arguments.length, 2, 4);
        if (typeof src !== 'string' && !Buffer.isBuffer(src)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(src)} into String)`);
        }
        self._assertString(dst);
        let has_length = false;
        let len = 0;
        if (typeof copy_length !== 'undefined' && copy_length !== null) {
            len = self._assertInt(copy_length);
            if (len < 0) {
                throw new Error(`ArgumentError (negative length ${len} given)`);
            }
            has_length = true;
        }
        let off = 0;
        if (typeof src_offset !== 'undefined' && src_offset !== null) {
            off = self._assertInt(src_offset);
            if (off < 0) {
                const err = new Error(`EINVAL: invalid argument, copyStream '${typeof src === 'string' ? src : '<Buffer>'}'`);
                err.code = 'EINVAL';
                throw err;
            }
        }
        const src_buf = Buffer.isBuffer(src) ? src : Fs.readFileSync(self.normalizePath(src));
        let slice;
        if (off >= src_buf.length) {
            slice = Buffer.alloc(0);
        } else if (!has_length) {
            slice = src_buf.subarray(off);
        } else {
            slice = src_buf.subarray(off, off + len);
        }
        Fs.writeFileSync(self.normalizePath(dst), slice);
        return slice.length;
    }

    /**
     * Validates argument count against `[min, max]`.
     *
     * @param {number} given
     * @param {number} min
     * @param {number|null} [max=min]
     * @private
     */
    static _assertArity(given, min, max = min) {
        if (given < min || (max !== null && given > max)) {
            const expected = max === null ? `${min}+` : (min === max ? `${min}` : `${min}..${max}`);
            throw new Error(`ArgumentError (wrong number of arguments (given ${given}, expected ${expected}))`);
        }
    }

    /**
     * Validates that `val` is a string.
     *
     * @param {*} val
     * @private
     */
    static _assertString(val) {
        if (typeof val !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(val)} into String)`);
        }
    }

    /**
     * Validates that `val` is a finite number and returns its truncated integer value.
     *
     * @param {*} val
     * @returns {number}
     * @private
     */
    static _assertInt(val) {
        if (typeof val !== 'number' || !Number.isFinite(val)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(val)} into Integer)`);
        }
        return Math.trunc(val);
    }

    /**
     * Validates that `val` is a function.
     *
     * @param {*} val
     * @private
     */
    static _assertFunction(val) {
        if (typeof val !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(val)})`);
        }
    }

    /**
     * Resolves a timestamp argument (`Date`, epoch seconds, or `null`) for `utime`/`lutime`.
     *
     * @param {Date|number|null|undefined} value
     * @returns {Date|number}
     * @private
     */
    static _resolveTimestamp(value) {
        if (value === null || typeof value === 'undefined') {
            return new Date();
        }
        if (value instanceof Date) {
            if (Number.isNaN(value.getTime())) {
                throw new Error('ArgumentError (invalid Date)');
            }
            return value;
        }
        if (typeof value === 'number' && Number.isFinite(value)) {
            return value;
        }
        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(value)} into Time)`);
    }

    /**
     * Recursively resolves `raw_path` for `getRealDirpath`, resolving broken symlinks and
     * verifying that the parent directory exists when the final component does not yet exist.
     *
     * @param {string} raw_path
     * @param {number} depth
     * @returns {string}
     * @private
     */
    static _resolveRealDirpath(raw_path, depth) {
        const self = File;
        if (depth > 40) {
            const err = new Error(`ELOOP: too many levels of symbolic links, realdirpath '${raw_path}'`);
            err.code = 'ELOOP';
            throw err;
        }
        const pre_base = Path.posix.basename(raw_path);
        if (pre_base === '.' || pre_base === '..') {
            const pre_parent = self.getDirname(raw_path);
            const real_pre_parent = self.normalizePath(Fs.realpathSync(pre_parent));
            return pre_base === '.' ? real_pre_parent : self.getDirname(real_pre_parent);
        }
        try {
            return self.normalizePath(Fs.realpathSync(raw_path));
        } catch (err) {
            if (!err || err.code !== 'ENOENT') {
                throw err;
            }
            try {
                const lst = Fs.lstatSync(raw_path);
                if (lst.isSymbolicLink()) {
                    const link_target = Fs.readlinkSync(raw_path);
                    const link_parent = self.getDirname(raw_path);
                    const next_raw = self.isAbsolutePath(link_target)
                        ? self.normalizePath(link_target)
                        : (link_parent === '/' ? '/' + self.normalizePath(link_target) : link_parent + '/' + self.normalizePath(link_target));
                    return self._resolveRealDirpath(next_raw, depth + 1);
                }
            } catch (lstat_err) {
                if (!lstat_err || lstat_err.code !== 'ENOENT') {
                    throw lstat_err;
                }
            }
            const base = Path.posix.basename(raw_path);
            if (!base || base === '/') {
                throw err;
            }
            const parent = self.getDirname(raw_path);
            const real_parent = self.normalizePath(Fs.realpathSync(parent));
            return real_parent === '/' ? '/' + base : real_parent + '/' + base;
        }
    }

    /**
     * Expands `{a,b}` extglob brace groups into an array of patterns, or returns `null`
     * if an unclosed `{` is encountered.
     *
     * @param {string} pattern
     * @param {boolean} noescape
     * @returns {Array<string>|null}
     * @private
     */
    static _expandExtglob(pattern, noescape) {
        const self = File;
        let open_idx = -1;
        for (let i = 0; i < pattern.length; i += 1) {
            if (!noescape && pattern[i] === '\\') {
                i += 1;
                continue;
            }
            if (pattern[i] === '{') {
                open_idx = i;
                break;
            }
        }
        if (open_idx === -1) {
            return [pattern];
        }
        let depth = 1;
        let close_idx = -1;
        const commas = [];
        for (let i = open_idx + 1; i < pattern.length; i += 1) {
            if (!noescape && pattern[i] === '\\') {
                i += 1;
                continue;
            }
            if (pattern[i] === '{') {
                depth += 1;
            } else if (pattern[i] === '}') {
                depth -= 1;
                if (depth === 0) {
                    close_idx = i;
                    break;
                }
            } else if (pattern[i] === ',' && depth === 1) {
                commas.push(i);
            }
        }
        if (close_idx === -1) {
            return null;
        }
        const prefix = pattern.slice(0, open_idx);
        const suffix = pattern.slice(close_idx + 1);
        const branches = [];
        let start = open_idx + 1;
        for (const comma_idx of commas) {
            branches.push(pattern.slice(start, comma_idx));
            start = comma_idx + 1;
        }
        branches.push(pattern.slice(start, close_idx));
        const results = [];
        for (const branch of branches) {
            const expanded = self._expandExtglob(prefix + branch + suffix, noescape);
            if (expanded === null) {
                return null;
            }
            results.push(...expanded);
        }
        return results;
    }

    /**
     * Core recursive Ruby `fnmatch` matcher.
     *
     * @param {string} pat
     * @param {number} pi
     * @param {string} str
     * @param {number} si
     * @param {number} flags
     * @returns {boolean}
     * @private
     */
    static _fnmatchCore(pat, pi, str, si, flags) {
        const self = File;
        const noescape = (flags & self.FNM_NOESCAPE) !== 0;
        const pathname = (flags & self.FNM_PATHNAME) !== 0;
        const dotmatch = (flags & self.FNM_DOTMATCH) !== 0;
        const casefold = (flags & self.FNM_CASEFOLD) !== 0;

        while (pi < pat.length) {
            const pch = pat[pi];
            const at_seg_start = si === 0 || (pathname && str[si - 1] === '/');
            const blocked_dot = !dotmatch && si < str.length && str[si] === '.' && at_seg_start;

            if (pch === '*') {
                if (pathname && (pi === 0 || pat[pi - 1] === '/') && pat.startsWith('**/', pi)) {
                    let next_pi = pi + 3;
                    while (pat.startsWith('**/', next_pi)) {
                        next_pi += 3;
                    }
                    if (self._fnmatchCore(pat, next_pi, str, si, flags)) {
                        return true;
                    }
                    let cur_si = si;
                    while (true) {
                        if (!dotmatch && cur_si < str.length && str[cur_si] === '.') {
                            break;
                        }
                        const slash_idx = str.indexOf('/', cur_si);
                        if (slash_idx === -1) {
                            break;
                        }
                        cur_si = slash_idx + 1;
                        if (self._fnmatchCore(pat, next_pi, str, cur_si, flags)) {
                            return true;
                        }
                    }
                    return false;
                }
                if (blocked_dot) {
                    return false;
                }
                while (pi < pat.length && pat[pi] === '*') {
                    pi += 1;
                }
                for (let k = si; k <= str.length; k += 1) {
                    if (self._fnmatchCore(pat, pi, str, k, flags)) {
                        return true;
                    }
                    if (k === str.length || (pathname && str[k] === '/')) {
                        break;
                    }
                }
                return false;
            }

            if (pch === '?') {
                if (si >= str.length || (pathname && str[si] === '/') || blocked_dot) {
                    return false;
                }
                pi += 1;
                si += 1;
                continue;
            }

            if (pch === '[') {
                if (si >= str.length || (pathname && str[si] === '/') || blocked_dot) {
                    return false;
                }
                const cls_res = self._matchCharClass(pat, pi + 1, str[si], noescape, casefold);
                if (cls_res === null || !cls_res.matched) {
                    return false;
                }
                pi = cls_res.next_pi;
                si += 1;
                continue;
            }

            let expected = pch;
            if (!noescape && pch === '\\') {
                if (pi + 1 >= pat.length) {
                    return false;
                }
                expected = pat[pi + 1];
                pi += 2;
            } else {
                pi += 1;
            }

            if (si >= str.length) {
                return false;
            }
            const actual = str[si];
            if (casefold) {
                if (expected.toLowerCase() !== actual.toLowerCase()) {
                    return false;
                }
            } else if (expected !== actual) {
                return false;
            }
            si += 1;
        }

        return si === str.length;
    }

    /**
     * Parses and evaluates a bracket character class `[...]` starting after `[`.
     *
     * @param {string} pat
     * @param {number} start_idx
     * @param {string} target_char
     * @param {boolean} noescape
     * @param {boolean} casefold
     * @returns {{ matched: boolean, next_pi: number }|null}
     * @private
     */
    static _matchCharClass(pat, start_idx, target_char, noescape, casefold) {
        let j = start_idx;
        let negated = false;
        if (j < pat.length && (pat[j] === '!' || pat[j] === '^')) {
            negated = true;
            j += 1;
        }
        if (j >= pat.length || pat[j] === ']') {
            return null;
        }
        const tc = casefold ? target_char.toLowerCase() : target_char;
        let in_set = false;
        while (j < pat.length && pat[j] !== ']') {
            let c1;
            if (!noescape && pat[j] === '\\') {
                if (j + 1 >= pat.length) {
                    return null;
                }
                c1 = pat[j + 1];
                j += 2;
            } else {
                c1 = pat[j];
                j += 1;
            }
            if (j + 1 < pat.length && pat[j] === '-' && pat[j + 1] !== ']') {
                j += 1;
                let c2;
                if (!noescape && pat[j] === '\\') {
                    if (j + 1 >= pat.length) {
                        return null;
                    }
                    c2 = pat[j + 1];
                    j += 2;
                } else {
                    c2 = pat[j];
                    j += 1;
                }
                const low = casefold ? c1.toLowerCase() : c1;
                const high = casefold ? c2.toLowerCase() : c2;
                if (low <= high && tc >= low && tc <= high) {
                    in_set = true;
                }
            } else {
                const cmp = casefold ? c1.toLowerCase() : c1;
                if (tc === cmp) {
                    in_set = true;
                }
            }
        }
        if (j >= pat.length || pat[j] !== ']') {
            return null;
        }
        return {
            matched: negated ? !in_set : in_set,
            next_pi: j + 1,
        };
    }
}

/**
 * Disables `\` escaping in `File.fnmatch`.
 *
 * @type {number}
 */
File.FNM_NOESCAPE = 1;

/**
 * Prevents `*`, `?`, and `[...]` from matching `/` in `File.fnmatch`.
 *
 * @type {number}
 */
File.FNM_PATHNAME = 2;

/**
 * Allows wildcards to match leading `.` in `File.fnmatch`.
 *
 * @type {number}
 */
File.FNM_DOTMATCH = 4;

/**
 * Enables case-insensitive matching in `File.fnmatch`.
 *
 * @type {number}
 */
File.FNM_CASEFOLD = 8;

/**
 * Enables `{a,b}` brace alternation in `File.fnmatch`.
 *
 * @type {number}
 */
File.FNM_EXTGLOB = 16;

/**
 * System-default case sensitivity flag (`0` on POSIX, `FNM_CASEFOLD` on Windows).
 *
 * @type {number}
 */
File.FNM_SYSCASE = process.platform === 'win32' ? 8 : 0;

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = File;
}
//<!-- /MODULE -->//