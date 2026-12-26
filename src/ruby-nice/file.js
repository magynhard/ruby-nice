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
        if (opt && ['binary', 'buffer'].includes(opt.encoding)) encoding = null;
        let content = Fs.readFileSync(file_name, encoding);
        if (opt && opt.encoding !== 'base64') {
            if (opt.offset) content = content.slice(opt.offset);
            if (opt.length) content = content.slice(0, opt.length);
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
}

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = File;
}
//<!-- /MODULE -->//