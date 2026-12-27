//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var RubyNice = require('./ruby-nice-class');
    var Fs = require('fs');
    var Glob = require('glob');
    require('./array');
    var File = require('./file');
    var Os = require('os');
}

//<!-- /MODULE -->//

/**
 * Dir class port of ruby.
 *
 * As JavaScript does not support bracket methods, we have a getter and setter instead.
 *
 * For Node.js only, does not work inside a browser.
 *
 */
class Dir {
    /**
     * Expands pattern, which is a pattern string or an Array of pattern
     * strings, and returns an array containing the matching filenames.
     *
     * @example
     *
     *   // find all js files in current directory
     *   Dir.glob('*.js');
     *
     *   // find all js files in specified directory
     *   Dir.glob('*.js', null, '/home/user/project');
     *
     *   // find all js and txt files in specified directory
     *   Dir.glob(['*.js', '*.txt'], null, '/home/user/project');
     *
     * @param {string|Array<string>} pattern
     * @param {object} options of npm package 'glob'
     * @param {string} base_path shortcut of options.cwd with higher prio
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-glob
     */
    static glob(pattern, options, base_path) {
        RubyNice.ensureRunningInNodeJs();
        const is_array = pattern instanceof Array && pattern.constructor.name === 'Array';
        if (!is_array) {
            pattern = [pattern];
        }
        let results = [];
        if (!options) options = {};
        if (base_path) {
            options.cwd = base_path;
        }
        pattern.eachWithIndex((elem) => {
            let final_path = File.normalizePath(elem);
            // WORKAROUND for windows platform:
            // if pattern is absolute with drive letter, set cwd and remove drive letter to work on first level, like C:/*
            // because node Glob.sync does not work on first level :-(
            const is_absolute_path = final_path[1] === ":";
            if(is_absolute_path) {
                final_path = final_path.substring(2);
                const drive_letter = File.normalizePath(elem).substring(0,2);
                options.cwd = drive_letter;
            }
            results.push(Glob.sync(final_path, options));
        });
        return results.flatten();
    }

    /**
     * Returns the path to the current working directory of this process as a string.
     *
     * @example
     *
     *  console.log(Dir.pwd());
     *  // => /home/user/project
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-pwd
     */
    static pwd() {
        RubyNice.ensureRunningInNodeJs();
        return process.cwd();
    }

    /**
     * Returns the path to the current working directory of this process as a string.
     * Alias of {@link Dir.pwd}.
     *
     * @example
     *
     *  console.log(Dir.getwd());
     *  // => /home/user/project
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-getwd
     */
    static getwd() {
        RubyNice.ensureRunningInNodeJs();
        const self = Dir;
        return self.pwd();
    }

    /**
     * Changes the current working directory of the process to the given string.
     *
     * When called without an argument, changes the directory to the value of the
     * environment variable HOME, or LOGDIR or the operating systems home directory by API.
     *
     * @example
     *
     * Dir.chdir('/home/user/project');
     *
     * Dir.chdir(); // changes to home directory
     *
     * @param {string} dir
     * @throws {Error} if directory can not be changed
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-chdir
     */
    static chdir(dir) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof dir === 'undefined') {
            dir = process.env.HOME || process.env.LOGDIR || Os.homedir();
        }
        process.chdir(dir);
    }

    /**
     * Deletes the given directory.
     *
     * **Difference to Ruby:** When `opts.recursive` is true, removes the directory and its contents
     * instead of raising `ENOTEMPTY`.
     *
     * @example
     *
     * Dir.delete('/path/to/directory');
     * // => 0
     *
     * @param {string} file_name
     * @param {Object} [opts={}]
     * @param {boolean} [opts.recursive=false] If true, perform a recursive directory removal. In recursive mode, operations are retried on failure
     * @param {number} [opts.max_retries=0] If an EBUSY, EMFILE, ENFILE, ENOTEMPTY, or EPERM error is encountered, Node.js retries the operation with a linear backoff wait of retryDelay milliseconds longer on each try. This option represents the number of retries. This option is ignored if the recursive option is not true
     * @param {number} [opts.retry_delay=100] The amount of time in milliseconds to wait between retries. This option is ignored if the recursive option is not true
     * @returns {number} 0 on success
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-delete
     */
    static delete(file_name, opts = {}) {
        RubyNice.ensureRunningInNodeJs();
        if (opts && opts.recursive) {
            const rm_opts = { recursive: true };
            if (opts.max_retries !== undefined) rm_opts.maxRetries = opts.max_retries;
            if (opts.retry_delay !== undefined) rm_opts.retryDelay = opts.retry_delay;
            Fs.rmSync(file_name, rm_opts);
        } else {
            Fs.rmdirSync(file_name);
        }
        return 0;
    }

    /**
     * Returns true if the named file is a directory, false otherwise.
     *
     * @example
     *
     * Dir.isExisting('/path/to/existing_directory'); // => true
     * Dir.isExisting('/path/to/not_existing_directory'); // => false
     *
     * @param {string} file_name
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-exist-3F
     */
    static isExisting(file_name) {
        RubyNice.ensureRunningInNodeJs();
        return File.isDirectory(file_name);
    }

    /**
     * Returns the home directory of the current user.
     *
     * @example
     *
     * Dir.getHome(); // => /home/username
     *
     * @return {string}
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-home
     */
    static getHome() {
        RubyNice.ensureRunningInNodeJs();
        return File.getHomePath();
    }

    /**
     * Makes a new directory named by `dir_name`, with permissions specified by the optional
     * parameter `permissions` (default `0o777`). Non-recursive; throws `ENOENT` if parent
     * directories do not exist and `EEXIST` if `dir_name` already exists.
     *
     * @example
     *
     * Dir.mkdir('/path/to/new_dir');
     * // => 0
     *
     * Dir.mkdir('/path/to/new_dir', 0o755);
     * // => 0
     *
     * @param {string} dir_name
     * @param {number} [permissions=0o777]
     * @returns {number} 0 on success
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-mkdir
     */
    static mkdir(dir_name, permissions = 0o777) {
        RubyNice.ensureRunningInNodeJs();
        Fs.mkdirSync(dir_name, permissions);
        return 0;
    }

    /**
     * Returns an array containing all of the filenames except for `.` and `..` in the given directory.
     * Includes hidden dotfiles.
     *
     * @example
     *
     * Dir.getChildren('/path/to/dir');
     * // => ['.hidden', 'file.txt', 'subdir']
     *
     * @param {string} dir_name
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-children
     */
    static getChildren(dir_name) {
        RubyNice.ensureRunningInNodeJs();
        return Fs.readdirSync(dir_name);
    }

    /**
     * Returns an array containing all of the filenames in the given directory, including `.` and `..`.
     *
     * @example
     *
     * Dir.getEntries('/path/to/dir');
     * // => ['.', '..', '.hidden', 'file.txt', 'subdir']
     *
     * @param {string} dir_name
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-entries
     */
    static getEntries(dir_name) {
        RubyNice.ensureRunningInNodeJs();
        return ['.', '..', ...Fs.readdirSync(dir_name)];
    }

    /**
     * Returns `true` if the named file is an empty directory, `false` if it is a non-empty directory.
     *
     * **Difference to Ruby:** Throws `ENOTDIR` when `dir_name` is a regular file instead of returning `false`.
     *
     * @example
     *
     * Dir.isEmpty('/path/to/empty_dir'); // => true
     * Dir.isEmpty('/path/to/non_empty_dir'); // => false
     *
     * @param {string} dir_name
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-empty-3F
     */
    static isEmpty(dir_name) {
        RubyNice.ensureRunningInNodeJs();
        return Fs.readdirSync(dir_name).length === 0;
    }

    /**
     * Calls the given callback once for each entry in the named directory (except `.` and `..`),
     * passing the filename of each entry as a parameter.
     *
     * Iteration stops early if the callback returns `false`.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Dir.eachChild('/path/to/dir', (child) => {
     *     if (child === 'stop.txt') return false;
     *     console.log(child);
     * });
     * // => null
     *
     * @param {string} dir_name
     * @param {Function} loop_function
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-each_child
     */
    static eachChild(dir_name, loop_function) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 2))');
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        const children = Fs.readdirSync(dir_name);
        for (const child of children) {
            if (loop_function(child) === false) {
                break;
            }
        }
        return null;
    }

    /**
     * Calls the given callback once for each entry in the named directory (including `.` and `..`),
     * passing the filename of each entry as a parameter.
     *
     * Iteration stops early if the callback returns `false`.
     *
     * **Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
     *
     * @example
     *
     * Dir.foreach('/path/to/dir', (entry) => {
     *     if (entry === 'stop.txt') return false;
     *     console.log(entry);
     * });
     * // => null
     *
     * @param {string} dir_name
     * @param {Function} loop_function
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-foreach
     */
    static foreach(dir_name, loop_function) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 2))');
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2))');
        }
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        const entries = ['.', '..', ...Fs.readdirSync(dir_name)];
        for (const entry of entries) {
            if (loop_function(entry) === false) {
                break;
            }
        }
        return null;
    }

    /**
     * Deletes the named empty directory.
     *
     * @example
     *
     * Dir.rmdir('/path/to/empty_directory');
     * // => 0
     *
     * @param {string} dir_name
     * @returns {number} 0 on success
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-rmdir
     */
    static rmdir(dir_name) {
        RubyNice.ensureRunningInNodeJs();
        const self = Dir;
        return self.delete(dir_name);
    }

    /**
     * Deletes the named empty directory.
     *
     * @example
     *
     * Dir.unlink('/path/to/empty_directory');
     * // => 0
     *
     * @param {string} dir_name
     * @returns {number} 0 on success
     * @see https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-unlink
     */
    static unlink(dir_name) {
        RubyNice.ensureRunningInNodeJs();
        const self = Dir;
        return self.delete(dir_name);
    }
}

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Dir;
}
//<!-- /MODULE -->//