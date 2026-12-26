//<!-- MODULE -->//
if (typeof require === "function" && typeof module !== "undefined" && module.exports) {
    var Path = require("path");
    var Fs = require("fs");
    var Mime = require("mime");
    var RubyNice = require("./ruby-nice-class.js");
    var Os = require("os");
    require("./array");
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