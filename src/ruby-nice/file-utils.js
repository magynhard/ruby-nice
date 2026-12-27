//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Fs = require('fs');
    var Path = require('path');
    var File = require('./file');
    var RubyNice = require('./ruby-nice-class.js');
    var Typifier = require('typifier');
    require('./array');
}
//<!-- /MODULE -->//

/**
 * FileUtils class port of ruby
 *
 * For Node.js only, does not work inside a browser.
 *
 */
class FileUtils {

    /**
     * Returns the path to the current working directory.
     *
     * @example
     *
     * FileUtils.pwd();
     * // => '/home/user/project'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-pwd
     */
    static pwd() {
        RubyNice.ensureRunningInNodeJs();
        return process.cwd();
    }

    /**
     * Returns the path to the current working directory (alias for `FileUtils.pwd()`).
     *
     * @example
     *
     * FileUtils.getwd();
     * // => '/home/user/project'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-getwd
     */
    static getwd() {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.pwd();
    }

    /**
     * Changes the current working directory to `dir`.
     *
     * When a callback `fn` is given (as `(dir, fn)` or `(dir, options, fn)`), changes into `dir`,
     * invokes `fn(dir)`, restores the previous working directory in a `finally` block, and
     * returns the callback's return value. Without a callback, changes the process working
     * directory and returns `0`.
     *
     * **Difference to Ruby:** Supports `{ noop }` option and accepts a trailing callback `(dir, fn)`
     * or `(dir, options, fn)` in place of a Ruby block.
     *
     * @example
     *
     * FileUtils.cd('/tmp');
     * // => 0
     *
     * FileUtils.cd('/tmp', (dir) => FileUtils.pwd());
     * // => '/tmp'
     *
     * @param {string} dir
     * @param {Object|Function} [options_or_fn]
     * @param {boolean} [options_or_fn.noop=false]
     * @param {Function} [fn]
     * @returns {*|number|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cd
     */
    static cd(dir, options_or_fn, fn) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 3);
        self._assertString(dir);
        let options = {};
        let callback = null;
        if (arguments.length === 2) {
            if (typeof options_or_fn === 'function') {
                callback = options_or_fn;
            } else if (options_or_fn !== undefined && options_or_fn !== null) {
                options = self._normalizeOptions(options_or_fn);
            }
        } else if (arguments.length >= 3) {
            options = self._normalizeOptions(options_or_fn);
            if (fn !== undefined && fn !== null) {
                if (typeof fn !== 'function') {
                    throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
                }
                callback = fn;
            }
        }
        if (options.noop) {
            return null;
        }
        if (callback) {
            const original_cwd = process.cwd();
            process.chdir(dir);
            try {
                return callback(dir);
            } finally {
                process.chdir(original_cwd);
            }
        }
        process.chdir(dir);
        return 0;
    }

    /**
     * Changes the current working directory (alias for `FileUtils.cd()`).
     *
     * **Difference to Ruby:** Supports `{ noop }` option and accepts a trailing callback `(dir, fn)`
     * or `(dir, options, fn)` in place of a Ruby block.
     *
     * @example
     *
     * FileUtils.chdir('/tmp', (dir) => FileUtils.pwd());
     * // => '/tmp'
     *
     * @param {string} dir
     * @param {Object|Function} [options_or_fn]
     * @param {boolean} [options_or_fn.noop=false]
     * @param {Function} [fn]
     * @returns {*|number|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-chdir
     */
    static chdir(dir, options_or_fn, fn) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.cd(...arguments);
    }

    /**
     * Returns `true` if `new_file` exists and its modification time is strictly newer than
     * all existing files in `old_list`; returns `false` otherwise (including when `new_file`
     * does not exist or has the exact same timestamp as an entry in `old_list`).
     *
     * Missing entries in `old_list` are treated as infinitely old (do not make `new_file` out of date).
     *
     * @example
     *
     * FileUtils.isUptodate('build.js', ['src.js', 'config.json']);
     * // => true
     *
     * @param {string} new_file
     * @param {string|Array<string>} old_list
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-uptodate-3F
     */
    static isUptodate(new_file, old_list) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2);
        self._assertString(new_file);
        const old_paths = self._toPathList(old_list);
        if (!File.isExisting(new_file)) {
            return false;
        }
        const new_mtime_ms = Fs.statSync(new_file).mtimeMs;
        for (const old_file of old_paths) {
            if (File.isExisting(old_file)) {
                const old_mtime_ms = Fs.statSync(old_file).mtimeMs;
                if (!(new_mtime_ms > old_mtime_ms)) {
                    return false;
                }
            }
        }
        return true;
    }

    /**
     * Updates modification and access times of each path in `list`, creating empty files
     * if they do not exist (unless `{ nocreate: true }` is specified).
     *
     * @example
     *
     * FileUtils.touch('file.txt');
     * // => ['file.txt']
     *
     * FileUtils.touch(['a.txt', 'b.txt'], { mtime: new Date('2025-01-01T00:00:00Z') });
     * // => ['a.txt', 'b.txt']
     *
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {Date|number} [options.mtime]
     * @param {boolean} [options.nocreate=false]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-touch
     */
    static touch(list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 2);
        const paths = self._toPathList(list);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const has_custom_mtime = resolved_options.mtime !== undefined && resolved_options.mtime !== null;
        const target_time = has_custom_mtime ? resolved_options.mtime : new Date();
        const nocreate = Boolean(resolved_options.nocreate);
        for (const file_path of paths) {
            try {
                Fs.utimesSync(file_path, target_time, target_time);
            } catch (err) {
                if (err.code === 'ENOENT' && !nocreate) {
                    const fd = Fs.openSync(file_path, 'a');
                    Fs.closeSync(fd);
                    if (has_custom_mtime) {
                        Fs.utimesSync(file_path, target_time, target_time);
                    }
                } else {
                    throw err;
                }
            }
        }
        return paths;
    }

    /**
     * Copy file
     *
     * @example
     *
     * // copy single file
     * FileUtils.copy('source.txt', 'destination.txt');
     *
     * // copy multiple files to a directory
     * FileUtils.copy(['file1.txt', 'file2.txt'], 'destination_directory');
     *
     * @param {string|Array<string>} src path(s) to source file(s)
     * @param {string} dest path to destination
     * @param {number|fs.constants.COPYFILE_EXCL|fs.constants.COPYFILE_FICLONE|fs.constants.COPYFILE_FICLONE_FORCE} [mode] specify behaviour of copy operation
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-copy
     */
    static copy(src, dest, mode) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        if (Typifier.isArray(src)) {
            if (File.isDirectory(dest)) {
                src.eachWithIndex((file) => {
                    if (!File.isFile(file)) {
                        throw new Error(`Given 'src' in array of files is no valid file. File not found: '${file}'`);
                    }
                });
                src.eachWithIndex((file) => {
                    let final_dest = dest;
                    if (!final_dest.endsWith('/') && !final_dest.endsWith('\\')) {
                        final_dest += '/';
                    }
                    final_dest = final_dest + File.getBasename(file);
                    Fs.copyFileSync(file, final_dest, mode);
                });
            } else {
                throw new Error(`Parameter 'src' is a array of files. Then the parameter 'dest' must be a valid directory! Directory not found: '${dest}'`);
            }
        } else {
            if (!File.isFile(src)) {
                throw new Error(`Given 'src' file not found: '${src}'`);
            }
            if (File.isDirectory(dest)) {
                if (!dest.endsWith('/') && !dest.endsWith('\\')) {
                    dest += '/';
                }
                dest = dest + File.getBasename(src);
            }
            Fs.copyFileSync(src, dest, mode);
        }
    }

    /**
     * Copy file (alias for FileUtils.copy)
     *
     * @example
     *
     * // copy single file
     * FileUtils.cp('source.txt', 'destination.txt');
     *
     * // copy multiple files to a directory
     * FileUtils.cp(['file1.txt', 'file2.txt'], 'destination_directory');
     *
     * @param {string|Array<string>} src path(s) to source file(s)
     * @param {string} dest path to destination
     * @param {number|fs.constants.COPYFILE_EXCL|fs.constants.COPYFILE_FICLONE|fs.constants.COPYFILE_FICLONE_FORCE} [mode] specify behaviour of copy operation
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cp
     */
    static cp(src, dest, mode) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self.copy(src, dest, mode);
    }

    /**
     * Copies a single file from `src` to `dest` (neither should be a directory).
     *
     * @example
     *
     * FileUtils.copyFile('source.txt', 'destination.txt');
     * // => null
     *
     * @param {string} src
     * @param {string} dest
     * @param {boolean} [preserve=false] preserve timestamps and mode
     * @param {boolean} [dereference=true] dereference `src` when reading metadata
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-copy_file
     */
    static copyFile(src, dest, preserve = false, dereference = true) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 4);
        self._assertString(src);
        self._assertString(dest);
        const st = dereference ? Fs.statSync(src) : Fs.lstatSync(src);
        Fs.copyFileSync(src, dest);
        if (preserve) {
            if (!st.isSymbolicLink()) {
                Fs.utimesSync(dest, st.atime, st.mtime);
            }
            Fs.chmodSync(dest, st.mode & 0o7777);
        }
        return null;
    }

    /**
     * Recursively copies a file, symbolic link, or directory from `src` to `dest`.
     *
     * @example
     *
     * FileUtils.copyEntry('src_dir', 'dest_dir');
     * // => null
     *
     * @param {string} src
     * @param {string} dest
     * @param {boolean} [preserve=false]
     * @param {boolean} [dereference_root=false]
     * @param {boolean} [remove_destination=false]
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-copy_entry
     */
    static copyEntry(src, dest, preserve = false, dereference_root = false, remove_destination = false) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 5);
        self._assertString(src);
        self._assertString(dest);
        const actual_src = dereference_root ? Fs.realpathSync(src) : src;
        const st = Fs.lstatSync(actual_src);
        if (st.isSymbolicLink()) {
            if (remove_destination) {
                self._removeIfFileOrSymlink(dest);
            }
            Fs.symlinkSync(Fs.readlinkSync(actual_src), dest);
        } else if (st.isDirectory()) {
            if (!File.isExisting(dest) && self._isDescendantPath(dest, actual_src)) {
                throw new Error(`ArgumentError (cannot copy directory ${actual_src} to itself ${dest})`);
            }
            try {
                Fs.mkdirSync(dest);
            } catch (err) {
                if (!File.isDirectory(dest)) {
                    throw err;
                }
            }
            const children = Fs.readdirSync(actual_src);
            for (const child of children) {
                self.copyEntry(
                    Path.join(actual_src, child),
                    Path.join(dest, child),
                    preserve,
                    false,
                    remove_destination
                );
            }
            if (preserve) {
                Fs.utimesSync(dest, st.atime, st.mtime);
                Fs.chmodSync(dest, st.mode & 0o7777);
            }
        } else if (st.isFile()) {
            if (remove_destination) {
                self._removeIfFileOrSymlink(dest);
            }
            Fs.copyFileSync(actual_src, dest);
            if (preserve) {
                Fs.utimesSync(dest, st.atime, st.mtime);
                Fs.chmodSync(dest, st.mode & 0o7777);
            }
        } else {
            throw new Error(`RuntimeError (cannot handle special file: ${actual_src})`);
        }
        return null;
    }

    /**
     * Copies src to dest. If src is a directory, this method copies all its contents recursively. If dest is a directory, copies src to dest/src.
     *
     * src can be a list of files.
     *
     * @example
     *
     * // copy single file or directory recursively
     * FileUtils.cpR('source_directory', 'destination_directory');
     *
     * // copy multiple files to a directory recursively
     * FileUtils.cpR(['file1.txt', 'file2.txt'], 'destination_directory');
     *
     * @param {string|Array<string>} src path(s) to source file(s)
     * @param {string} dest path to destination
     * @param {number|fs.constants.COPYFILE_EXCL|fs.constants.COPYFILE_FICLONE|fs.constants.COPYFILE_FICLONE_FORCE|Object} [mode] specify behaviour of copy operation
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cp_r
     */
    static cpR(src, dest, mode) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        if (!mode) {
            mode = {};
        }
        mode.recursive = true;
        if (Typifier.isArray(src)) {
            if (File.isDirectory(dest)) {
                src.eachWithIndex((path) => {
                    if (!File.isExisting(path)) {
                        throw new Error(`Given 'src' in array of files is no valid path. Path not found: '${path}'`);
                    }
                });
                src.eachWithIndex((file) => {
                    let final_dest = dest;
                    if (!final_dest.endsWith('/') && !final_dest.endsWith('\\')) {
                        final_dest += '/';
                    }
                    final_dest = final_dest + File.getBasename(file);
                    Fs.cpSync(file, final_dest, mode);
                });
            } else {
                throw new Error(`Parameter 'src' is a array of paths. Then the parameter 'dest' must be a valid directory! Directory not found: '${dest}'`);
            }
        } else {
            if (!File.isExisting(src)) {
                throw new Error(`Given 'src' path not found: '${src}'`);
            }
            if (File.isDirectory(dest)) {
                if (!dest.endsWith('/') && !dest.endsWith('\\')) {
                    dest += '/';
                }
                dest = dest + File.getBasename(src);
            }
            Fs.cpSync(src, dest, mode);
        }
    }

    /**
     * Copies src to dest recursively (alias for FileUtils.cpR).
     *
     * @deprecated Use FileUtils.cpR().
     * @param {string|Array<string>} src path(s) to source file(s)
     * @param {string} dest path to destination
     * @param {number|fs.constants.COPYFILE_EXCL|fs.constants.COPYFILE_FICLONE|fs.constants.COPYFILE_FICLONE_FORCE|Object} [mode] specify behaviour of copy operation
     */
    static cp_r(src, dest, mode) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self.cpR(src, dest, mode);
    }

    /**
     * Recursively creates hard links from `src` to `dest` (creating new directories for directory entries).
     *
     * @example
     *
     * FileUtils.cpLr('src_dir', 'dest_dir');
     * // => null
     *
     * @param {string|Array<string>} src
     * @param {string} dest
     * @param {Object} [options={}]
     * @param {boolean} [options.dereference_root=true]
     * @param {boolean} [options.remove_destination=false]
     * @param {boolean} [options.noop=false]
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cp_lr
     */
    static cpLr(src, dest, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 3);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const dereference_root = resolved_options.dereference_root === undefined
            ? true
            : Boolean(resolved_options.dereference_root);
        const remove_destination = Boolean(resolved_options.remove_destination);
        self._eachSrcDest(src, dest, true, true, (s, d) => {
            self.linkEntry(s, d, dereference_root, remove_destination);
        });
        return null;
    }

    /**
     * Installs `src` (file or array of files) to `dest` (file path or directory), optionally
     * setting `mode`, `owner`, `group`, and preserving timestamps.
     *
     * **Difference to Ruby:** `owner` and `group` accept numeric UID/GID integers or `null`
     * rather than system user/group name strings.
     *
     * @example
     *
     * FileUtils.install('app.js', 'bin/app.js', { mode: 0o755 });
     * // => null
     *
     * @param {string|Array<string>} src
     * @param {string} dest
     * @param {Object} [options={}]
     * @param {number|string} [options.mode]
     * @param {number|null} [options.owner]
     * @param {number|null} [options.group]
     * @param {boolean} [options.preserve=false]
     * @param {boolean} [options.noop=false]
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-install
     */
    static install(src, dest, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 3);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const preserve = Boolean(resolved_options.preserve);
        const has_mode = resolved_options.mode !== undefined && resolved_options.mode !== null;
        const uid = (resolved_options.owner !== undefined && resolved_options.owner !== null)
            ? self._parseId(resolved_options.owner, 'owner')
            : null;
        const gid = (resolved_options.group !== undefined && resolved_options.group !== null)
            ? self._parseId(resolved_options.group, 'group')
            : null;
        if (Typifier.isArray(src) && File.isExisting(dest) && !File.isDirectory(dest)) {
            const err = new Error(`EEXIST: file already exists, mkdir '${dest}'`);
            err.code = 'EEXIST';
            throw err;
        }
        self._eachSrcDest(src, dest, true, true, (s, d) => {
            const st = Fs.statSync(s);
            if (!(File.isExisting(d) && self.compareFile(s, d))) {
                self.removeFile(d, true);
                const parent_dir = File.getDirname(d);
                if (parent_dir && parent_dir !== '.') {
                    Fs.mkdirSync(parent_dir, { recursive: true });
                }
                self.copyFile(s, d);
                if (preserve) {
                    Fs.utimesSync(d, st.atime, st.mtime);
                }
                if (has_mode) {
                    Fs.chmodSync(d, self._parseMode(resolved_options.mode, d));
                }
                if (uid !== null || gid !== null) {
                    Fs.chownSync(d, uid !== null ? uid : -1, gid !== null ? gid : -1);
                }
            }
        });
        return null;
    }

    /**
     * Creates one or more directories non-recursively.
     *
     * @example
     *
     * FileUtils.mkdir('new_dir');
     * // => ['new_dir']
     *
     * FileUtils.mkdir(['dir1', 'dir2'], { mode: 0o755 });
     * // => ['dir1', 'dir2']
     *
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {number|string} [options.mode]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mkdir
     */
    static mkdir(list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 2);
        const paths = self._toPathList(list);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const has_mode = resolved_options.mode !== undefined && resolved_options.mode !== null;
        const mode = has_mode ? self._parseMode(resolved_options.mode, null) : undefined;
        for (const dir of paths) {
            const clean_dir = dir === '/' ? dir : dir.replace(/\/+$/, '');
            Fs.mkdirSync(clean_dir, mode !== undefined ? { mode } : undefined);
            if (mode !== undefined) {
                Fs.chmodSync(clean_dir, mode);
            }
        }
        return paths;
    }

    /**
     * Create directory recursively
     *
     * @example
     *
     * FileUtils.mkdirP('/path/to/create/directory');
     *
     * @param {string|Array<string>} file_name path(s) to create
     * @param {Object} [options={}]
     * @param {number|string} [options.mode]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mkdir_p
     */
    static mkdirP(file_name, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 2);
        const paths = self._toPathList(file_name);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return paths;
        }
        const has_mode = resolved_options.mode !== undefined && resolved_options.mode !== null;
        const mode = has_mode ? self._parseMode(resolved_options.mode, null) : undefined;
        for (const item of paths) {
            if (mode !== undefined) {
                let current = item === '/' ? item : item.replace(/\/+$/, '');
                const stack = [];
                while (current && !File.isDirectory(current)) {
                    const parent = File.getDirname(current);
                    stack.push(current);
                    if (parent === current) {
                        break;
                    }
                    current = parent;
                }
                for (let i = stack.length - 1; i >= 0; --i) {
                    const dir = stack[i];
                    try {
                        Fs.mkdirSync(dir, { mode });
                        Fs.chmodSync(dir, mode);
                    } catch (err) {
                        if (!File.isDirectory(dir)) {
                            throw err;
                        }
                    }
                }
            } else {
                Fs.mkdirSync(item, { recursive: true });
            }
        }
        return paths;
    }

    /**
     * Create directory recursively (alias for `FileUtils.mkdirP()`).
     *
     * @example
     *
     * FileUtils.makedirs('a/b/c');
     * // => ['a/b/c']
     *
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {number|string} [options.mode]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-makedirs
     */
    static makedirs(list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.mkdirP(list, options);
    }

    /**
     * Create directory recursively (alias for `FileUtils.mkdirP()`).
     *
     * @example
     *
     * FileUtils.mkpath(['a/b', 'c/d']);
     * // => ['a/b', 'c/d']
     *
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {number|string} [options.mode]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mkpath
     */
    static mkpath(list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.mkdirP(list, options);
    }

    /**
     * Removes empty directories in `list`. When `{ parents: true }`, also removes empty
     * ancestor directories successively.
     *
     * @example
     *
     * FileUtils.rmdir('empty_dir');
     * // => ['empty_dir']
     *
     * FileUtils.rmdir('a/b/c', { parents: true });
     * // => ['a/b/c']
     *
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {boolean} [options.parents=false]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rmdir
     */
    static rmdir(list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 2);
        const paths = self._toPathList(list);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const parents = Boolean(resolved_options.parents);
        for (const dir of paths) {
            let current = dir === '/' ? dir : dir.replace(/\/+$/, '');
            Fs.rmdirSync(current);
            if (parents) {
                while (true) {
                    const parent = File.getDirname(current);
                    if (parent === '.' || parent === current || parent === '/' || /^[A-Za-z]:\/$/.test(parent)) {
                        break;
                    }
                    try {
                        Fs.rmdirSync(parent);
                        current = parent;
                    } catch (err) {
                        if (err.code === 'ENOTEMPTY' || err.code === 'EEXIST' || err.code === 'ENOENT') {
                            break;
                        }
                        throw err;
                    }
                }
            }
        }
        return paths;
    }

    /**
     * Move files from source to dest
     *
     * @example
     *
     * FileUtils.move('source.txt', 'destination.txt');
     *
     * FileUtils.move('/home/user/file.txt', '/home/user/documents/file.txt');
     *
     * @param {string} source
     * @param {string}  dest
     * @param {Object} options
     * @param {boolean} options.noop=false
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-move
     */
    static move(source, dest, options = {}) {
        RubyNice.ensureRunningInNodeJs();
        if (options && options.noop) return;
        File.rename(source, dest);
    }

    /**
     * Move files from source to dest (alias for FileUtils.move)
     *
     * @example
     *
     * FileUtils.mv('source.txt', 'destination.txt');
     *
     * FileUtils.mv('/home/user/file.txt', '/home/user/documents/file.txt');
     *
     * @param {string} source
     * @param {string}  dest
     * @param {Object} options
     * @param {boolean} options.noop=false
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mv
     */
    static mv(source, dest, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self.move(source, dest, options);
    }

    /**
     * Removes files or symlinks in `list`.
     *
     * @example
     *
     * FileUtils.rm('temp.txt');
     * // => ['temp.txt']
     *
     * FileUtils.rm(['a.txt', 'missing.txt'], { force: true });
     * // => ['a.txt', 'missing.txt']
     *
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {boolean} [options.force=false]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm
     */
    static rm(list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 2);
        const paths = self._toPathList(list);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const force = Boolean(resolved_options.force);
        for (const file_path of paths) {
            self.removeFile(file_path, force);
        }
        return paths;
    }

    /**
     * Removes files or symlinks in `list` (alias for `FileUtils.rm()`).
     *
     * @example
     *
     * FileUtils.remove('temp.txt');
     * // => ['temp.txt']
     *
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {boolean} [options.force=false]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-remove
     */
    static remove(list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.rm(list, options);
    }

    /**
     * Forcefully removes files or symlinks in `list` (equivalent to `FileUtils.rm(list, { force: true })`).
     *
     * @example
     *
     * FileUtils.rmF('missing.txt');
     * // => ['missing.txt']
     *
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm_f
     */
    static rmF(list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 2);
        const resolved_options = self._normalizeOptions(options);
        return self.rm(list, { ...resolved_options, force: true });
    }

    /**
     * Forcefully removes files or symlinks (alias for `FileUtils.rmF()`), also accepting
     * variadic path arguments.
     *
     * **Difference to Ruby:** Accepts variadic `(...list)` paths in addition to `(list, options)`.
     *
     * @example
     *
     * FileUtils.safeUnlink('a.txt', 'b.txt');
     * // => ['a.txt', 'b.txt']
     *
     * @param {...(string|Array<string>|Object)} list
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-safe_unlink
     */
    static safeUnlink(...list) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        if (list.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 1+))');
        }
        if (list.length === 1) {
            return self.rmF(list[0]);
        } else if (Typifier.isObject(list[list.length - 1])) {
            const options = list[list.length - 1];
            const items = list.slice(0, -1);
            const flat_paths = items.length === 1 ? items[0] : items.flat();
            return self.rmF(flat_paths, options);
        } else {
            return self.rmF(list.flat());
        }
    }

    /**
     * Removes a single file or symbolic link at `path`.
     *
     * @example
     *
     * FileUtils.removeFile('temp.txt');
     * // => 1
     *
     * @param {string} path
     * @param {boolean} [force=false]
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-remove_file
     */
    static removeFile(path, force = false) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 2);
        self._assertString(path);
        try {
            Fs.unlinkSync(path);
            return 1;
        } catch (err) {
            if (force) {
                return null;
            }
            throw err;
        }
    }

    /**
     * Recursively removes the directory entry given by `path`. Throws `ENOTDIR` when `path`
     * is not a directory unless `force` is `true`.
     *
     * @example
     *
     * FileUtils.removeDir('old_dir');
     * // => 0
     *
     * @param {string} path
     * @param {boolean} [force=false]
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-remove_dir
     */
    static removeDir(path, force = false) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 2);
        self._assertString(path);
        if (!force && !File.isDirectory(path)) {
            const err = new Error(`ENOTDIR: not a directory, rmdir '${path}'`);
            err.code = 'ENOTDIR';
            throw err;
        }
        const res = self.removeEntry(path, force);
        return res === null ? null : 0;
    }

    /**
     * Removes the filesystem entry at `path` (recursively if it is a directory).
     *
     * @example
     *
     * FileUtils.removeEntry('dir_or_file');
     * // => 0
     *
     * @param {string} path
     * @param {boolean} [force=false]
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-remove_entry
     */
    static removeEntry(path, force = false) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 2);
        self._assertString(path);
        try {
            const st = Fs.lstatSync(path);
            if (st.isDirectory()) {
                Fs.rmSync(path, { recursive: true, force: Boolean(force) });
                return 0;
            } else {
                Fs.unlinkSync(path);
                return 1;
            }
        } catch (err) {
            if (force) {
                return null;
            }
            throw err;
        }
    }

    /**
     * Securely removes the entry at `path`, defending against TOCTOU symlink-swap races
     * when operating inside world-writable directories with the sticky bit set.
     *
     * @example
     *
     * FileUtils.removeEntrySecure('/tmp/work_dir');
     * // => null
     *
     * @param {string} path
     * @param {boolean} [force=false]
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-remove_entry_secure
     */
    static removeEntrySecure(path, force = false) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 1, 2);
        self._assertString(path);
        try {
            const fullpath = File.expandPath(path);
            const st = Fs.lstatSync(fullpath);
            if (!st.isDirectory()) {
                Fs.unlinkSync(fullpath);
                return null;
            }
            const parent_dir = File.getDirname(fullpath);
            const parent_st = Fs.statSync(parent_dir);
            const is_world_writable = (parent_st.mode & 0o002) !== 0;
            if (!is_world_writable) {
                self.removeEntry(fullpath, force);
                return null;
            }
            const has_sticky = (parent_st.mode & 0o1000) !== 0;
            if (!has_sticky) {
                throw new Error(`ArgumentError (parent directory is world writable, FileUtils.removeEntrySecure does not work; abort: ${path})`);
            }
            const dot_stat = Fs.lstatSync(fullpath + '/.');
            const current_st = Fs.lstatSync(fullpath);
            if (st.dev !== dot_stat.dev || st.ino !== dot_stat.ino || st.dev !== current_st.dev || st.ino !== current_st.ino) {
                Fs.unlinkSync(fullpath);
                return null;
            }
            const lock_dirs = (dir_path) => {
                const entries = Fs.readdirSync(dir_path, { withFileTypes: true });
                for (const entry of entries) {
                    if (entry.isDirectory() && !entry.isSymbolicLink()) {
                        const child = Path.join(dir_path, entry.name);
                        Fs.chmodSync(child, 0o700);
                        lock_dirs(child);
                    }
                }
            };
            Fs.chmodSync(fullpath, 0o700);
            lock_dirs(fullpath);
            Fs.rmSync(fullpath, { recursive: true, force: Boolean(force) });
            return null;
        } catch (err) {
            if (force) {
                return null;
            }
            throw err;
        }
    }

    /**
     * Deletes directory recursively including its contents, force=true
     *
     * @example
     *
     * FileUtils.rmRf('/path/to/delete/directory');
     *
     * @param {string|Array<string>} file_name path(s) to delete recursively
     * @param {Object} [opt={}]
     * @param {boolean} [opt.noop=false]
     * @param {boolean} [opt.secure=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm_rf
     */
    static rmRf(file_name, opt = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        const resolved_options = self._normalizeOptions(opt);
        return self.rmR(file_name, { ...resolved_options, force: true });
    }

    /**
     * Deletes directory recursively including its contents, force=true (alias for `FileUtils.rmRf()`).
     *
     * @example
     *
     * FileUtils.rmtree('/path/to/delete/directory');
     *
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {boolean} [options.noop=false]
     * @param {boolean} [options.secure=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rmtree
     */
    static rmtree(list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.rmRf(list, options);
    }

    /**
     * Deletes directory recursively including its contents, optionally force
     *
     * @example
     *
     * FileUtils.rmR('/path/to/delete/directory', { force: true });
     *
     * FileUtils.rmR(['/path/to/delete/directory1', '/path/to/delete/directory2'], { force: false });
     *
     * @param {string|Array<string>} file_name path(s) to delete recursively
     * @param {Object} [opt] options
     * @param {boolean} [opt.force=false]
     * @param {boolean} [opt.noop=false]
     * @param {boolean} [opt.secure=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm_r
     */
    static rmR(file_name, opt) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        const paths = self._toPathList(file_name);
        const resolved_options = self._normalizeOptions(opt);
        if (resolved_options.noop) {
            return null;
        }
        const force = Boolean(resolved_options.force);
        const secure = Boolean(resolved_options.secure);
        for (const path of paths) {
            if (secure) {
                self.removeEntrySecure(path, force);
            } else {
                Fs.rmSync(path, { recursive: true, force });
            }
        }
        return paths;
    }

    /**
     * Changes permissions on the entries in `list` to `mode` (numeric octal or symbolic string).
     *
     * @example
     *
     * FileUtils.chmod(0o644, 'file.txt');
     * // => ['file.txt']
     *
     * FileUtils.chmod('u=rwx,go=rx', ['a.sh', 'b.sh']);
     * // => ['a.sh', 'b.sh']
     *
     * @param {number|string} mode
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-chmod
     */
    static chmod(mode, list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 3);
        const paths = self._toPathList(list);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        for (const file_path of paths) {
            self._chmodSingle(mode, file_path);
        }
        return paths;
    }

    /**
     * Recursively changes permissions on the entries in `list` and all descendants to `mode`.
     *
     * @example
     *
     * FileUtils.chmodR(0o755, 'scripts_dir');
     * // => ['scripts_dir']
     *
     * @param {number|string} mode
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {boolean} [options.noop=false]
     * @param {boolean} [options.force=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-chmod_R
     */
    static chmodR(mode, list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 3);
        const paths = self._toPathList(list);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const force = Boolean(resolved_options.force);
        const walk = (entry_path) => {
            try {
                const st = Fs.lstatSync(entry_path);
                self._chmodSingle(mode, entry_path, st);
                if (st.isDirectory()) {
                    const children = Fs.readdirSync(entry_path);
                    for (const child of children) {
                        walk(Path.join(entry_path, child));
                    }
                }
            } catch (err) {
                if (!force) {
                    throw err;
                }
            }
        };
        for (const root of paths) {
            walk(root);
        }
        return paths;
    }

    /**
     * Changes the owner (`user`) and group (`group`) on the entries in `list`.
     *
     * **Difference to Ruby:** `user` and `group` accept numeric UID/GID integers, `-1`, or `null`
     * (leaving that field unchanged), rather than system user/group name strings.
     *
     * @example
     *
     * FileUtils.chown(1000, 1000, 'file.txt');
     * // => ['file.txt']
     *
     * @param {number|null} user
     * @param {number|null} group
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {boolean} [options.noop=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-chown
     */
    static chown(user, group, list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 3, 4);
        const paths = self._toPathList(list);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const uid = self._parseId(user, 'user');
        const gid = self._parseId(group, 'group');
        for (const file_path of paths) {
            self._chownSingle(uid, gid, file_path);
        }
        return paths;
    }

    /**
     * Recursively changes the owner (`user`) and group (`group`) on the entries in `list`
     * and all descendants.
     *
     * **Difference to Ruby:** `user` and `group` accept numeric UID/GID integers, `-1`, or `null`
     * rather than system user/group name strings.
     *
     * @example
     *
     * FileUtils.chownR(1000, null, 'project_dir');
     * // => ['project_dir']
     *
     * @param {number|null} user
     * @param {number|null} group
     * @param {string|Array<string>} list
     * @param {Object} [options={}]
     * @param {boolean} [options.noop=false]
     * @param {boolean} [options.force=false]
     * @returns {Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-chown_R
     */
    static chownR(user, group, list, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 3, 4);
        const paths = self._toPathList(list);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const force = Boolean(resolved_options.force);
        const uid = self._parseId(user, 'user');
        const gid = self._parseId(group, 'group');
        const walk = (entry_path) => {
            try {
                const st = Fs.lstatSync(entry_path);
                self._chownSingle(uid, gid, entry_path, st);
                if (st.isDirectory()) {
                    const children = Fs.readdirSync(entry_path);
                    for (const child of children) {
                        walk(Path.join(entry_path, child));
                    }
                }
            } catch (err) {
                if (!force) {
                    throw err;
                }
            }
        };
        for (const root of paths) {
            walk(root);
        }
        return paths;
    }

    /**
     * Creates symbolic link(s) pointing from `dest` to `src`.
     *
     * @example
     *
     * FileUtils.lnS('target.txt', 'link.txt');
     * // => 0
     *
     * FileUtils.lnS(['a.txt', 'b.txt'], 'dest_dir', { force: true });
     * // => ['a.txt', 'b.txt']
     *
     * @param {string|Array<string>} src
     * @param {string} dest
     * @param {Object} [options={}]
     * @param {boolean} [options.force=false]
     * @param {boolean} [options.relative=false]
     * @param {boolean} [options.target_directory=true]
     * @param {boolean} [options.noop=false]
     * @returns {number|Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-ln_s
     */
    static lnS(src, dest, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 3);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.relative) {
            return self.lnSr(src, dest, resolved_options);
        } else if (resolved_options.noop) {
            return null;
        } else {
            const force = Boolean(resolved_options.force);
            const target_directory = resolved_options.target_directory === undefined
                ? true
                : Boolean(resolved_options.target_directory);
            self._eachSrcDest(src, dest, target_directory, false, (s, d) => {
                if (force) {
                    self.removeFile(d, true);
                }
                Fs.symlinkSync(s, d);
            });
            return Typifier.isArray(src) ? src : 0;
        }
    }

    /**
     * Creates symbolic link(s) (alias for `FileUtils.lnS()`).
     *
     * @example
     *
     * FileUtils.symlink('target.txt', 'link.txt');
     * // => 0
     *
     * @param {string|Array<string>} src
     * @param {string} dest
     * @param {Object} [options={}]
     * @param {boolean} [options.force=false]
     * @param {boolean} [options.relative=false]
     * @param {boolean} [options.target_directory=true]
     * @param {boolean} [options.noop=false]
     * @returns {number|Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-symlink
     */
    static symlink(src, dest, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.lnS(src, dest, options);
    }

    /**
     * Creates symbolic link(s), overwriting `dest` if it already exists (`force: true`).
     *
     * @example
     *
     * FileUtils.lnSf('target.txt', 'existing_link.txt');
     * // => 0
     *
     * @param {string|Array<string>} src
     * @param {string} dest
     * @param {Object} [options={}]
     * @param {boolean} [options.noop=false]
     * @returns {number|Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-ln_sf
     */
    static lnSf(src, dest, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 3);
        const resolved_options = self._normalizeOptions(options);
        return self.lnS(src, dest, { ...resolved_options, force: true });
    }

    /**
     * Creates symbolic link(s) whose targets are computed relative to `dest`.
     *
     * @example
     *
     * FileUtils.lnSr('dir_a/target.txt', 'dir_b/link.txt');
     * // link.txt -> '../dir_a/target.txt'
     * // => 0
     *
     * @param {string|Array<string>} src
     * @param {string} dest
     * @param {Object} [options={}]
     * @param {boolean} [options.force=false]
     * @param {boolean} [options.target_directory=true]
     * @param {boolean} [options.noop=false]
     * @returns {number|Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-ln_sr
     */
    static lnSr(src, dest, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 3);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const force = Boolean(resolved_options.force);
        const target_directory = resolved_options.target_directory === undefined
            ? true
            : Boolean(resolved_options.target_directory);
        self._eachSrcDest(src, dest, target_directory, false, (s, d) => {
            const dest_parent = File.getDirname(d);
            const logical_dest_parent = Path.resolve(dest_parent);
            const logical_src = Path.resolve(s);
            let rel_target = File.normalizePath(Path.relative(logical_dest_parent, logical_src)) || '.';
            try {
                const real_dest_parent = Fs.realpathSync(logical_dest_parent);
                const src_dir = Path.dirname(logical_src);
                const real_src = File.isExisting(src_dir)
                    ? Path.join(Fs.realpathSync(src_dir), Path.basename(logical_src))
                    : logical_src;
                const real_rel = File.normalizePath(Path.relative(real_dest_parent, real_src)) || '.';
                if (real_rel.split('/').length < rel_target.split('/').length) {
                    rel_target = real_rel;
                }
            } catch {
                // Fall back to logical relative path when parent/source cannot be realpathed
            }
            if (force) {
                self.removeFile(d, true);
            }
            Fs.symlinkSync(rel_target, d);
        });
        return Typifier.isArray(src) ? src : 0;
    }

    /**
     * Creates hard link(s) from `dest` to `src`.
     *
     * @example
     *
     * FileUtils.ln('source.txt', 'hardlink.txt');
     * // => 0
     *
     * @param {string|Array<string>} src
     * @param {string} dest
     * @param {Object} [options={}]
     * @param {boolean} [options.force=false]
     * @param {boolean} [options.noop=false]
     * @returns {number|Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-ln
     */
    static ln(src, dest, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 3);
        const resolved_options = self._normalizeOptions(options);
        if (resolved_options.noop) {
            return null;
        }
        const force = Boolean(resolved_options.force);
        self._eachSrcDest(src, dest, true, false, (s, d) => {
            if (force) {
                self.removeFile(d, true);
            }
            Fs.linkSync(s, d);
        });
        return Typifier.isArray(src) ? src : 0;
    }

    /**
     * Creates hard link(s) (alias for `FileUtils.ln()`).
     *
     * @example
     *
     * FileUtils.link('source.txt', 'hardlink.txt');
     * // => 0
     *
     * @param {string|Array<string>} src
     * @param {string} dest
     * @param {Object} [options={}]
     * @param {boolean} [options.force=false]
     * @param {boolean} [options.noop=false]
     * @returns {number|Array<string>|null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-link
     */
    static link(src, dest, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.ln(src, dest, options);
    }

    /**
     * Creates a hard link at `dest` pointing to `src`; if `src` is a directory, creates `dest`
     * and recursively hard-links all descendant entries.
     *
     * @example
     *
     * FileUtils.linkEntry('src_dir', 'dest_dir');
     * // => null
     *
     * @param {string} src
     * @param {string} dest
     * @param {boolean} [dereference_root=false]
     * @param {boolean} [remove_destination=false]
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-link_entry
     */
    static linkEntry(src, dest, dereference_root = false, remove_destination = false) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2, 4);
        self._assertString(src);
        self._assertString(dest);
        const st = dereference_root ? Fs.statSync(src) : Fs.lstatSync(src);
        if (st.isDirectory()) {
            if (!File.isExisting(dest) && self._isDescendantPath(dest, src)) {
                throw new Error(`ArgumentError (cannot link directory ${src} to itself ${dest})`);
            }
            try {
                Fs.mkdirSync(dest);
            } catch (err) {
                if (!File.isDirectory(dest)) {
                    throw err;
                }
            }
            const children = Fs.readdirSync(src);
            for (const child of children) {
                self.linkEntry(
                    Path.join(src, child),
                    Path.join(dest, child),
                    false,
                    remove_destination
                );
            }
        } else {
            if (remove_destination) {
                self._removeIfFileOrSymlink(dest);
            }
            const link_source = dereference_root ? Fs.realpathSync(src) : src;
            Fs.linkSync(link_source, dest);
        }
        return null;
    }

    /**
     * Returns `true` if files `a` and `b` have identical byte-for-byte contents, `false` otherwise.
     *
     * @example
     *
     * FileUtils.compareFile('a.txt', 'b.txt');
     * // => true
     *
     * @param {string} a
     * @param {string} b
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-compare_file
     */
    static compareFile(a, b) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2);
        self._assertString(a);
        self._assertString(b);
        const st_a = Fs.statSync(a);
        const st_b = Fs.statSync(b);
        if (st_a.size !== st_b.size) {
            return false;
        }
        if (st_a.isDirectory() || st_b.isDirectory()) {
            const err = new Error(`EISDIR: illegal operation on a directory, read`);
            err.code = 'EISDIR';
            throw err;
        }
        if (st_a.dev === st_b.dev && st_a.ino === st_b.ino && st_a.ino !== 0) {
            return true;
        }
        const chunk_size = 65536;
        const buf_a = Buffer.allocUnsafe(chunk_size);
        const buf_b = Buffer.allocUnsafe(chunk_size);
        let fd_a = null;
        let fd_b = null;
        try {
            fd_a = Fs.openSync(a, 'r');
            fd_b = Fs.openSync(b, 'r');
            while (true) {
                const bytes_a = Fs.readSync(fd_a, buf_a, 0, chunk_size, null);
                const bytes_b = Fs.readSync(fd_b, buf_b, 0, chunk_size, null);
                if (bytes_a !== bytes_b) {
                    return false;
                }
                if (bytes_a === 0) {
                    return true;
                }
                if (Buffer.compare(buf_a.subarray(0, bytes_a), buf_b.subarray(0, bytes_b)) !== 0) {
                    return false;
                }
            }
        } finally {
            if (fd_a !== null) {
                Fs.closeSync(fd_a);
            }
            if (fd_b !== null) {
                Fs.closeSync(fd_b);
            }
        }
    }

    /**
     * Returns `true` if files `a` and `b` have identical byte-for-byte contents
     * (alias for `FileUtils.compareFile()`).
     *
     * @example
     *
     * FileUtils.cmp('a.txt', 'b.txt');
     * // => true
     *
     * @param {string} a
     * @param {string} b
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cmp
     */
    static cmp(a, b) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.compareFile(a, b);
    }

    /**
     * Returns `true` if files `a` and `b` have identical byte-for-byte contents
     * (alias for `FileUtils.compareFile()`).
     *
     * @example
     *
     * FileUtils.isIdentical('a.txt', 'b.txt');
     * // => true
     *
     * @param {string} a
     * @param {string} b
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-identical-3F
     */
    static isIdentical(a, b) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.compareFile(a, b);
    }

    /**
     * Returns `true` if two synchronous streams have identical byte-for-byte contents, `false` otherwise.
     * Accepts `Buffer`/`Uint8Array` instances, numeric file descriptors, file path strings, or
     * objects implementing a synchronous `read(size)` method returning a `Buffer`/`Uint8Array`/`string`/`null`.
     *
     * **Difference to Ruby:** Node.js `Readable` streams are asynchronous; this method operates
     * synchronously on buffers, numeric file descriptors, file paths, or sync `{ read(size) }` adapters.
     *
     * @example
     *
     * FileUtils.compareStream(Buffer.from('abc'), Buffer.from('abc'));
     * // => true
     *
     * @param {Buffer|Uint8Array|number|string|{read: function(number): (Buffer|Uint8Array|string|null|undefined)}} a
     * @param {Buffer|Uint8Array|number|string|{read: function(number): (Buffer|Uint8Array|string|null|undefined)}} b
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-compare_stream
     */
    static compareStream(a, b) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2);
        const chunk_size = 65536;
        let reader_a = null;
        let reader_b = null;
        try {
            reader_a = self._openReadableStream(a);
            reader_b = self._openReadableStream(b);
            let rem_a = Buffer.alloc(0);
            let rem_b = Buffer.alloc(0);
            while (true) {
                if (rem_a.length === 0) {
                    rem_a = reader_a.read(chunk_size);
                }
                if (rem_b.length === 0) {
                    rem_b = reader_b.read(chunk_size);
                }
                if (rem_a.length === 0 && rem_b.length === 0) {
                    return true;
                }
                if (rem_a.length === 0 || rem_b.length === 0) {
                    return false;
                }
                const min_len = Math.min(rem_a.length, rem_b.length);
                if (Buffer.compare(rem_a.subarray(0, min_len), rem_b.subarray(0, min_len)) !== 0) {
                    return false;
                }
                rem_a = rem_a.subarray(min_len);
                rem_b = rem_b.subarray(min_len);
            }
        } finally {
            if (reader_a !== null) {
                reader_a.close();
            }
            if (reader_b !== null) {
                reader_b.close();
            }
        }
    }

    /**
     * Copies all bytes synchronously from `src` to `dest` and returns the total number of bytes copied.
     * `src` accepts a `Buffer`/`Uint8Array`, numeric file descriptor, file path string, or sync `{ read(size) }`
     * object. `dest` accepts a numeric file descriptor, file path string, or sync `{ write(chunk) }` object.
     *
     * **Difference to Ruby:** Node.js streams are asynchronous; this method operates synchronously on
     * buffers (readable), numeric file descriptors, file paths, or sync `{ read }` / `{ write }` adapters.
     *
     * @example
     *
     * const chunks = [];
     * FileUtils.copyStream(Buffer.from('hello world'), { write: (c) => chunks.push(c) });
     * // => 11
     *
     * @param {Buffer|Uint8Array|number|string|{read: function(number): (Buffer|Uint8Array|string|null|undefined)}} src
     * @param {number|string|{write: function(Buffer): any}} dest
     * @returns {number} total bytes copied
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-copy_stream
     */
    static copyStream(src, dest) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self._assertArgs(arguments.length, 2);
        const chunk_size = 65536;
        let reader = null;
        let writer = null;
        let total_bytes = 0;
        try {
            reader = self._openReadableStream(src);
            writer = self._openWritableStream(dest);
            while (true) {
                const chunk = reader.read(chunk_size);
                if (chunk.length === 0) {
                    return total_bytes;
                }
                writer.write(chunk);
                total_bytes += chunk.length;
            }
        } finally {
            if (reader !== null) {
                reader.close();
            }
            if (writer !== null) {
                writer.close();
            }
        }
    }

    /**
     * @private
     */
    static _openReadableStream(source) {
        if (Buffer.isBuffer(source) || ArrayBuffer.isView(source)) {
            const buf = Buffer.isBuffer(source)
                ? source
                : Buffer.from(source.buffer, source.byteOffset, source.byteLength);
            let offset = 0;
            return {
                read(size) {
                    if (offset >= buf.length) {
                        return Buffer.alloc(0);
                    } else {
                        const end = Math.min(buf.length, offset + size);
                        const slice = buf.subarray(offset, end);
                        offset = end;
                        return slice;
                    }
                },
                close() {},
            };
        } else if (typeof source === 'number' && Number.isInteger(source) && source >= 0) {
            return {
                read(size) {
                    const buf = Buffer.allocUnsafe(size);
                    const bytes = Fs.readSync(source, buf, 0, size, null);
                    return bytes === 0 ? Buffer.alloc(0) : buf.subarray(0, bytes);
                },
                close() {},
            };
        } else if (typeof source === 'string') {
            const fd = Fs.openSync(File.normalizePath(source), 'r');
            return {
                read(size) {
                    const buf = Buffer.allocUnsafe(size);
                    const bytes = Fs.readSync(fd, buf, 0, size, null);
                    return bytes === 0 ? Buffer.alloc(0) : buf.subarray(0, bytes);
                },
                close() {
                    Fs.closeSync(fd);
                },
            };
        } else if (source !== null && typeof source === 'object' && typeof source.read === 'function') {
            return {
                read(size) {
                    const chunk = source.read(size);
                    if (chunk === null || chunk === undefined) {
                        return Buffer.alloc(0);
                    } else if (Buffer.isBuffer(chunk)) {
                        return chunk;
                    } else if (ArrayBuffer.isView(chunk)) {
                        return Buffer.from(chunk.buffer, chunk.byteOffset, chunk.byteLength);
                    } else if (typeof chunk === 'string') {
                        return Buffer.from(chunk, 'utf8');
                    } else {
                        throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(chunk)} into String)`);
                    }
                },
                close() {},
            };
        } else {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(source)} into IO)`);
        }
    }

    /**
     * @private
     */
    static _openWritableStream(target) {
        if (typeof target === 'number' && Number.isInteger(target) && target >= 0) {
            return {
                write(chunk) {
                    let offset = 0;
                    while (offset < chunk.length) {
                        offset += Fs.writeSync(target, chunk, offset, chunk.length - offset);
                    }
                },
                close() {},
            };
        } else if (typeof target === 'string') {
            const fd = Fs.openSync(File.normalizePath(target), 'w');
            return {
                write(chunk) {
                    let offset = 0;
                    while (offset < chunk.length) {
                        offset += Fs.writeSync(fd, chunk, offset, chunk.length - offset);
                    }
                },
                close() {
                    Fs.closeSync(fd);
                },
            };
        } else if (target !== null && typeof target === 'object' && typeof target.write === 'function') {
            return {
                write(chunk) {
                    target.write(chunk);
                },
                close() {},
            };
        } else {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(target)} into IO)`);
        }
    }

    /**
     * @private
     */
    static _assertArgs(given, min, max) {
        if (given < min) {
            const expected = max ? `${min}..${max}` : `${min}`;
            throw new Error(`ArgumentError (wrong number of arguments (given ${given}, expected ${expected}))`);
        }
    }

    /**
     * @private
     */
    static _assertString(value) {
        if (typeof value !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(value)} into String)`);
        }
    }

    /**
     * @private
     */
    static _toPathList(list) {
        if (Typifier.isArray(list)) {
            const flat = list.flat(Infinity);
            for (const item of flat) {
                if (typeof item !== 'string') {
                    throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(item)} into String)`);
                }
            }
            return flat;
        } else if (typeof list === 'string') {
            return [list];
        } else {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(list)} into String)`);
        }
    }

    /**
     * @private
     */
    static _normalizeOptions(options) {
        if (options === undefined || options === null) {
            return {};
        }
        if (!Typifier.isObject(options)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(options)} into Hash)`);
        }
        return options;
    }

    /**
     * @private
     */
    static _isSameEntry(a, b) {
        try {
            const st_a = Fs.statSync(a);
            const st_b = Fs.statSync(b);
            if (st_a.ino !== 0 && st_b.ino !== 0) {
                return st_a.dev === st_b.dev && st_a.ino === st_b.ino;
            }
            return Fs.realpathSync(a) === Fs.realpathSync(b);
        } catch {
            return false;
        }
    }

    /**
     * @private
     */
    static _eachSrcDest(src, dest, target_directory, check_same, fn) {
        const self = FileUtils;
        if (typeof dest !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(dest)} into String)`);
        }
        if (Typifier.isArray(src)) {
            if (!target_directory && src.length > 1) {
                throw new Error(`ArgumentError (extra target ${JSON.stringify(src)})`);
            }
            for (const s of src) {
                if (typeof s !== 'string') {
                    throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(s)} into String)`);
                }
                const d = target_directory
                    ? File.join(dest, File.getBasename(s))
                    : dest;
                if (check_same && self._isSameEntry(s, d)) {
                    throw new Error(`ArgumentError (same file: ${s} and ${d})`);
                }
                fn(s, d);
            }
        } else {
            if (typeof src !== 'string') {
                throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(src)} into String)`);
            }
            const d = (target_directory && File.isDirectory(dest))
                ? File.join(dest, File.getBasename(src))
                : dest;
            if (check_same && self._isSameEntry(src, d)) {
                throw new Error(`ArgumentError (same file: ${src} and ${d})`);
            }
            fn(src, d);
        }
    }

    /**
     * @private
     */
    static _removeIfFileOrSymlink(target_path) {
        try {
            const st = Fs.lstatSync(target_path);
            if (st.isFile() || st.isSymbolicLink()) {
                Fs.unlinkSync(target_path);
            }
        } catch {
            // ignore missing destination
        }
    }

    /**
     * @private
     */
    static _isDescendantPath(descendant, ascendant) {
        const resolved_desc = Path.resolve(descendant);
        const resolved_asc = Path.resolve(ascendant);
        return resolved_desc === resolved_asc || resolved_desc.startsWith(resolved_asc + Path.sep);
    }

    /**
     * @private
     */
    static _parseId(id, label) {
        if (id === null || id === undefined) {
            return -1;
        } else if (typeof id === 'number' && Number.isInteger(id)) {
            return id;
        } else if (typeof id === 'string' && /^-?\d+$/.test(id)) {
            return parseInt(id, 10);
        } else {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(id)} into Integer for ${label})`);
        }
    }

    /**
     * @private
     */
    static _chmodSingle(mode, file_path, cached_lstat) {
        const self = FileUtils;
        const st = cached_lstat || Fs.lstatSync(file_path);
        const parsed_mode = self._parseMode(mode, file_path, st);
        if (st.isSymbolicLink()) {
            try {
                Fs.lchmodSync?.(file_path, parsed_mode);
            } catch {
                // lchmod is unsupported on most platforms (e.g. Linux)
            }
            return;
        }
        Fs.chmodSync(file_path, parsed_mode);
    }

    /**
     * @private
     */
    static _chownSingle(uid, gid, file_path, cached_lstat) {
        const st = cached_lstat || Fs.lstatSync(file_path);
        const resolved_uid = uid === -1 ? st.uid : uid;
        const resolved_gid = gid === -1 ? st.gid : gid;
        if (st.isSymbolicLink()) {
            if (typeof Fs.lchownSync === 'function') {
                Fs.lchownSync(file_path, resolved_uid, resolved_gid);
            }
            return;
        }
        Fs.chownSync(file_path, resolved_uid, resolved_gid);
    }

    /**
     * @private
     */
    static _userMask(target) {
        let mask = 0;
        for (const chr of target) {
            if (chr === 'u') {
                mask |= 0o4700;
            } else if (chr === 'g') {
                mask |= 0o2070;
            } else if (chr === 'o') {
                mask |= 0o1007;
            } else if (chr === 'a') {
                mask |= 0o7777;
            } else {
                throw new Error(`ArgumentError (invalid 'who' symbol in file mode: ${chr})`);
            }
        }
        return mask;
    }

    /**
     * @private
     */
    static _applyMask(mode, user_mask, op, mode_mask) {
        if (op === '=') {
            return (mode & ~user_mask) | (user_mask & mode_mask);
        } else if (op === '+') {
            return mode | (user_mask & mode_mask);
        } else {
            return mode & ~(user_mask & mode_mask);
        }
    }

    /**
     * @private
     */
    static _parseMode(mode, file_path, cached_lstat) {
        const self = FileUtils;
        if (typeof mode === 'number') {
            if (!Number.isInteger(mode) || mode < 0) {
                throw new Error(`ArgumentError (invalid file mode: ${mode})`);
            }
            return mode;
        } else if (typeof mode !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(mode)} into Integer)`);
        }
        if (file_path === null || file_path === undefined) {
            throw new Error(`ArgumentError (symbolic mode requires a file path: ${mode})`);
        }
        const st = cached_lstat || Fs.statSync(file_path);
        const is_dir = st.isDirectory();
        let current_mode = st.mode & 0o7777;
        const clauses = mode.split(',');
        for (const clause of clauses) {
            const parts = clause.split(/([=+-])/);
            if (parts.length < 3) {
                throw new Error(`ArgumentError (invalid file mode: ${mode})`);
            }
            const target = parts[0] === '' ? 'a' : parts[0];
            const user_mask = self._userMask(target);
            for (let idx = 1; idx < parts.length; idx += 2) {
                const op = parts[idx];
                const perm = parts[idx + 1] || '';
                let need_apply = (op === '=');
                let mode_mask = 0;
                for (const chr of perm) {
                    if (chr === 'r') {
                        mode_mask |= 0o444;
                    } else if (chr === 'w') {
                        mode_mask |= 0o222;
                    } else if (chr === 'x') {
                        mode_mask |= 0o111;
                    } else if (chr === 'X') {
                        if (is_dir) {
                            mode_mask |= 0o111;
                        }
                    } else if (chr === 's') {
                        mode_mask |= 0o6000;
                    } else if (chr === 't') {
                        mode_mask |= 0o1000;
                    } else if (chr === 'u' || chr === 'g' || chr === 'o') {
                        if (mode_mask !== 0) {
                            current_mode = self._applyMask(current_mode, user_mask, op, mode_mask);
                            mode_mask = 0;
                        }
                        need_apply = false;
                        const copy_mask = self._userMask(chr);
                        const bits = Math.floor((current_mode & copy_mask) / (copy_mask & 0o111)) * (user_mask & 0o111);
                        current_mode = self._applyMask(current_mode, user_mask, op, bits);
                    } else {
                        throw new Error(`ArgumentError (invalid 'perm' symbol in file mode: ${chr})`);
                    }
                }
                if (mode_mask !== 0 || need_apply) {
                    current_mode = self._applyMask(current_mode, user_mask, op, mode_mask);
                }
            }
        }
        return current_mode;
    }
}

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FileUtils;
}
//<!-- /MODULE -->//
