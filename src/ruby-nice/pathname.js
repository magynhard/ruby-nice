//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Fs = require('fs');
    var Os = require('os');
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
    var File = require('./file');
    var Dir = require('./dir');
    var FileUtils = require('./file-utils');
    require('./array');
    require('./string');
}
//<!-- /MODULE -->//

/**
 * Pathname represents the name of a file or directory on the filesystem,
 * but not the file itself.
 *
 * For Node.js only, does not work inside a browser.
 */
class Pathname {
    /**
     * Creates a new `Pathname` instance from a string or `Pathname`.
     *
     * @example
     *
     * const pn = new Pathname('/usr/bin/ruby');
     * pn.toS(); // => '/usr/bin/ruby'
     *
     * @param {string|Pathname} path
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-new
     */
    constructor(path) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        this._path = Pathname._extractPath(path);
    }

    /**
     * Creates a new `Pathname` instance (Ruby-idiomatic factory alias for `new Pathname(path)`).
     *
     * @example
     *
     * const pn = Pathname.new('/usr/bin/ruby');
     * pn.basename().toS(); // => 'ruby'
     *
     * @param {string|Pathname} path
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-new
     */
    static new(path) {
        const self = Pathname;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        return new self(path);
    }

    /**
     * Returns the current working directory as a `Pathname`.
     *
     * @example
     *
     * Pathname.pwd().toS(); // => '/home/user/project'
     *
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-pwd
     */
    static pwd() {
        const self = Pathname;
        RubyNice.ensureRunningInNodeJs();
        return new self(File.normalizePath(Dir.pwd()));
    }

    /**
     * Returns the current working directory as a `Pathname` (alias of {@link Pathname.pwd}).
     *
     * @example
     *
     * Pathname.getwd().toS(); // => '/home/user/project'
     *
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-getwd
     */
    static getwd() {
        const self = Pathname;
        RubyNice.ensureRunningInNodeJs();
        return self.pwd();
    }

    /**
     * Expands `pattern` (a string or array of strings) and returns an array of matching `Pathname` objects.
     *
     * @example
     *
     * Pathname.glob('*.js', null, '/path/to/dir');
     * // => [Pathname('index.js'), ...]
     *
     * @param {string|Pathname|Array<string|Pathname>} pattern
     * @param {number|Object|null} [opts] `File.FNM_*` flags bitmask or glob options object
     * @param {string|Pathname|null} [base] base directory
     * @returns {Array<Pathname>}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-glob
     */
    static glob(pattern, opts = null, base = null) {
        const self = Pathname;
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length < 1 || arguments.length > 3) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1..3))`);
        }
        const resolved_pattern = Array.isArray(pattern)
            ? pattern.map((p) => self._extractPath(p))
            : self._extractPath(pattern);
        const glob_opts = {};
        let resolved_base = base !== null && typeof base !== 'undefined' ? self._extractPath(base) : undefined;
        if (typeof opts === 'number') {
            if ((opts & File.FNM_DOTMATCH) !== 0) {
                glob_opts.dot = true;
            }
            if ((opts & File.FNM_CASEFOLD) !== 0) {
                glob_opts.nocase = true;
            }
        } else if (Typifier.isObject(opts)) {
            Object.assign(glob_opts, opts);
            if (typeof opts.base !== 'undefined' && opts.base !== null && typeof resolved_base === 'undefined') {
                resolved_base = self._extractPath(opts.base);
            }
            delete glob_opts.base;
        } else if (opts !== null && typeof opts !== 'undefined') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(opts)} into Integer)`);
        }
        const matches = Dir.glob(resolved_pattern, glob_opts, resolved_base);
        return matches.map((m) => new self(m));
    }

    /**
     * Creates a temporary directory and returns its `Pathname`, or yields it to `fn` and
     * removes the directory tree automatically when `fn` finishes.
     *
     * @example
     *
     * Pathname.mktmpdir('work-', (dir) => {
     *     dir.join('hello.txt').write('world');
     *     return dir.join('hello.txt').read();
     * }); // => 'world'
     *
     * @param {string|Array<string>|Function|null} [prefix_suffix]
     * @param {string|Pathname|Function|null} [tmpdir]
     * @param {Function} [fn]
     * @returns {Pathname|*}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-mktmpdir
     */
    static mktmpdir(prefix_suffix = null, tmpdir = null, fn = null) {
        const self = Pathname;
        RubyNice.ensureRunningInNodeJs();
        let resolved_prefix = prefix_suffix;
        let resolved_tmpdir = tmpdir;
        let callback = fn;
        if (typeof resolved_prefix === 'function') {
            callback = resolved_prefix;
            resolved_prefix = null;
            resolved_tmpdir = null;
        } else if (typeof resolved_tmpdir === 'function') {
            callback = resolved_tmpdir;
            resolved_tmpdir = null;
        }
        if (callback !== null && typeof callback !== 'undefined' && typeof callback !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(callback)})`);
        }
        let prefix = 'd';
        let suffix = '';
        if (resolved_prefix !== null && typeof resolved_prefix !== 'undefined') {
            if (Array.isArray(resolved_prefix)) {
                if (resolved_prefix.length < 1 || resolved_prefix.length > 2) {
                    throw new Error(`ArgumentError (unexpected prefix_suffix array length ${resolved_prefix.length})`);
                }
                prefix = String(resolved_prefix[0]);
                suffix = resolved_prefix.length > 1 ? String(resolved_prefix[1]) : '';
            } else if (typeof resolved_prefix === 'string') {
                prefix = resolved_prefix;
            } else {
                throw new Error(`ArgumentError (unexpected prefix_suffix: ${Typifier.getType(resolved_prefix)})`);
            }
        }
        const base_tmp = (resolved_tmpdir !== null && typeof resolved_tmpdir !== 'undefined')
            ? self._extractPath(resolved_tmpdir)
            : File.normalizePath(Os.tmpdir());
        const date_str = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        let created_dir = null;
        for (let attempt = 0; attempt < 32; attempt += 1) {
            const rand = Math.random().toString(36).slice(2, 10);
            const dir_name = `${prefix}${date_str}-${process.pid}-${rand}${suffix}`;
            const candidate = base_tmp === '/' ? `/${dir_name}` : `${base_tmp.replace(/\/+$/, '')}/${dir_name}`;
            try {
                Fs.mkdirSync(candidate, { mode: 0o700 });
                created_dir = candidate;
                break;
            } catch (err) {
                if (!err || err.code !== 'EEXIST' || attempt === 31) {
                    throw err;
                }
            }
        }
        const pn = new self(File.normalizePath(created_dir));
        if (callback) {
            try {
                return callback(pn);
            } finally {
                FileUtils.rmRf(pn.toS());
            }
        }
        return pn;
    }

    /**
     * Joins the given pathnames onto `this`, returning a new `Pathname`.
     *
     * If any argument is an absolute path, it replaces the preceding accumulated path.
     *
     * @example
     *
     * new Pathname('/usr').join('bin', 'ruby').toS(); // => '/usr/bin/ruby'
     * new Pathname('/usr').join('/bin', 'ruby').toS(); // => '/bin/ruby'
     *
     * @param {...(string|Pathname)} args
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-join
     */
    join(...args) {
        RubyNice.ensureRunningInNodeJs();
        let acc = this._path;
        for (const arg of args) {
            const seg = Pathname._extractPath(arg);
            if (seg === '') {
                continue;
            }
            if (File.isAbsolutePath(seg)) {
                acc = seg;
            } else if (acc === '') {
                acc = seg;
            } else if (acc.endsWith('/') || acc.endsWith('\\')) {
                acc = acc + seg;
            } else {
                acc = `${acc}/${seg}`;
            }
        }
        return new Pathname(acc);
    }

    /**
     * Returns the directory portion of the path as a new `Pathname`.
     *
     * @example
     *
     * new Pathname('/usr/bin/ruby').dirname().toS(); // => '/usr/bin'
     *
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-dirname
     */
    dirname() {
        RubyNice.ensureRunningInNodeJs();
        return new Pathname(File.getDirname(this._path));
    }

    /**
     * Returns the last component of the path as a new `Pathname`.
     *
     * @example
     *
     * new Pathname('/usr/bin/ruby.exe').basename('.exe').toS(); // => 'ruby'
     *
     * @param {string} [suffix]
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-basename
     */
    basename(suffix) {
        RubyNice.ensureRunningInNodeJs();
        return new Pathname(File.getBasename(this._path, suffix));
    }

    /**
     * Returns the file extension (from the last period in the basename) as a string.
     *
     * @example
     *
     * new Pathname('archive.tar.gz').extname(); // => '.gz'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-extname
     */
    extname() {
        RubyNice.ensureRunningInNodeJs();
        return File.getExtname(this._path);
    }

    /**
     * Returns a new `Pathname` with `pattern` replaced by `replace`.
     *
     * @example
     *
     * new Pathname('a/b/c.txt').sub(/\.txt$/, '.md').toS(); // => 'a/b/c.md'
     *
     * @param {string|RegExp} pattern
     * @param {string|Function} replace
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-sub
     */
    sub(pattern, replace) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length !== 2) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 2))`);
        }
        return new Pathname(this._path.replace(pattern, replace));
    }

    /**
     * Returns a new `Pathname` with the extension replaced by `repl`.
     *
     * @example
     *
     * new Pathname('a/b.txt').subExt('.md').toS(); // => 'a/b.md'
     * new Pathname('.profile').subExt('.bak').toS(); // => '.profile.bak'
     *
     * @param {string} repl
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-sub_ext
     */
    subExt(repl) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        if (typeof repl !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(repl)} into String)`);
        }
        const ext = File.getExtname(this._path);
        const base = ext.length > 0 ? this._path.slice(0, this._path.length - ext.length) : this._path;
        return new Pathname(base + repl);
    }

    /**
     * Returns a lexically cleaned `Pathname` with redundant `.`, `..`, and `/` segments removed.
     *
     * @example
     *
     * new Pathname('a/./b/../c//d/').cleanpath().toS(); // => 'a/c/d'
     *
     * @param {boolean} [consider_symlink=false]
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-cleanpath
     */
    cleanpath(consider_symlink = false) {
        RubyNice.ensureRunningInNodeJs();
        const { prefix, parts } = Pathname._splitAll(this._path);
        if (!consider_symlink) {
            const stack = [];
            for (const part of parts) {
                if (part === '.') {
                    continue;
                }
                if (part === '..') {
                    if (stack.length > 0 && stack[stack.length - 1] !== '..') {
                        stack.pop();
                    } else if (!prefix) {
                        stack.push('..');
                    }
                } else {
                    stack.push(part);
                }
            }
            const joined = prefix + stack.join('/');
            return new Pathname(joined === '' ? '.' : joined);
        }
        // Symlink-aware cleanpath: resolve prefixes step by step when symlinks exist
        let cur = prefix || '.';
        for (let i = 0; i < parts.length; i += 1) {
            const part = parts[i];
            if (part === '.') {
                continue;
            }
            if (part === '..') {
                if (cur === '/' || /^[A-Za-z]:\/$/.test(cur)) {
                    continue;
                }
                if (cur === '.' || cur === '..' || cur.endsWith('/..')) {
                    cur = cur === '.' ? '..' : `${cur}/..`;
                    continue;
                }
                try {
                    const st = Fs.lstatSync(cur);
                    if (st.isSymbolicLink()) {
                        cur = File.normalizePath(Fs.realpathSync(cur));
                        if (cur === '/' || /^[A-Za-z]:\/$/.test(cur)) {
                            continue;
                        }
                    }
                } catch {
                    // Fall back to lexical parent removal when path does not exist
                }
                const last_slash = cur.lastIndexOf('/');
                if (last_slash === -1) {
                    cur = '.';
                } else if (last_slash === 0) {
                    cur = '/';
                } else {
                    const parent = cur.slice(0, last_slash);
                    cur = /^[A-Za-z]:$/.test(parent) ? `${parent}/` : parent;
                }
            } else if (cur === '.') {
                cur = part;
            } else if (cur === '/' || /^[A-Za-z]:\/$/.test(cur)) {
                cur = cur + part;
            } else {
                cur = `${cur}/${part}`;
            }
        }
        return new Pathname(cur === '' ? '.' : cur);
    }

    /**
     * Converts the pathname to an absolute `Pathname`.
     *
     * @example
     *
     * new Pathname('foo/bar').expandPath('/tmp').toS(); // => '/tmp/foo/bar'
     *
     * @param {string|Pathname} [default_dir]
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-expand_path
     */
    expandPath(default_dir) {
        RubyNice.ensureRunningInNodeJs();
        const dir = (typeof default_dir !== 'undefined' && default_dir !== null)
            ? Pathname._extractPath(default_dir)
            : '';
        return new Pathname(File.normalizePath(File.expandPath(this._path, dir)));
    }

    /**
     * Returns the real (absolute) `Pathname`, resolving symlinks for existing prefix
     * components even if the final component does not yet exist.
     *
     * @example
     *
     * new Pathname('new_file.txt').realdirpath('/tmp').toS();
     *
     * @param {string|Pathname} [basedir]
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-realdirpath
     */
    realdirpath(basedir) {
        RubyNice.ensureRunningInNodeJs();
        const dir = (typeof basedir !== 'undefined' && basedir !== null)
            ? Pathname._extractPath(basedir)
            : undefined;
        return new Pathname(File.getRealDirpath(this._path, dir));
    }

    /**
     * Returns the real (absolute) `Pathname` in the actual filesystem, resolving all symlinks.
     *
     * @example
     *
     * new Pathname('link.txt').realpath('/tmp').toS();
     *
     * @param {string|Pathname} [basedir]
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-realpath
     */
    realpath(basedir) {
        RubyNice.ensureRunningInNodeJs();
        const dir = (typeof basedir !== 'undefined' && basedir !== null)
            ? Pathname._extractPath(basedir)
            : undefined;
        return new Pathname(File.getRealpath(this._path, dir));
    }

    /**
     * Returns a relative `Pathname` from `base_directory` to `this`.
     *
     * Throws `ArgumentError` if one path is absolute and the other is relative, or if
     * they have different root prefixes.
     *
     * @example
     *
     * new Pathname('/a/b/c').relativePathFrom(new Pathname('/a')).toS(); // => 'b/c'
     * new Pathname('/a').relativePathFrom(new Pathname('/a/b/c')).toS(); // => '../..'
     *
     * @param {string|Pathname} base_directory
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-relative_path_from
     */
    relativePathFrom(base_directory) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length !== 1) {
            throw new Error(`ArgumentError (wrong number of arguments (given ${arguments.length}, expected 1))`);
        }
        const base_pn = base_directory instanceof Pathname ? base_directory : new Pathname(base_directory);
        const self_clean = this.cleanpath().toS();
        const base_clean = base_pn.cleanpath().toS();
        const self_split = Pathname._splitAll(self_clean);
        const base_split = Pathname._splitAll(base_clean);
        if (self_split.prefix.toLowerCase() !== base_split.prefix.toLowerCase()) {
            throw new Error(`ArgumentError (different prefix: ${JSON.stringify(self_split.prefix || this._path)} and ${JSON.stringify(base_split.prefix || base_pn._path)})`);
        }
        const self_parts = self_split.parts.filter((p) => p !== '.');
        const base_parts = base_split.parts.filter((p) => p !== '.');
        let common = 0;
        while (common < self_parts.length && common < base_parts.length && self_parts[common] === base_parts[common]) {
            common += 1;
        }
        const rem_base = base_parts.slice(common);
        if (rem_base.includes('..')) {
            throw new Error(`ArgumentError (base directory may not contain '..': ${base_pn._path})`);
        }
        const rem_self = self_parts.slice(common);
        const rel_parts = new Array(rem_base.length).fill('..').concat(rem_self);
        return new Pathname(rel_parts.length === 0 ? '.' : rel_parts.join('/'));
    }

    /**
     * Returns a two-element array `[dirname, basename]` of `Pathname` objects.
     *
     * @example
     *
     * new Pathname('/a/b').split().map(p => p.toS()); // => ['/a', 'b']
     *
     * @returns {Array<Pathname>}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-split
     */
    split() {
        RubyNice.ensureRunningInNodeJs();
        const [d, b] = File.split(this._path);
        return [new Pathname(d), new Pathname(b)];
    }

    /**
     * Returns the parent directory as a `Pathname`.
     *
     * @example
     *
     * new Pathname('/a/b').parent().toS(); // => '/a'
     * new Pathname('/').parent().toS(); // => '/'
     *
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-parent
     */
    parent() {
        RubyNice.ensureRunningInNodeJs();
        return this.join('..').cleanpath();
    }

    /**
     * Iterates over each ancestor pathname from `this` up to the root, calling `fn(pathname)`.
     * Returning `false` from `fn` breaks iteration early.
     *
     * **Difference to Ruby:** Requires a callback function.
     *
     * @example
     *
     * const list = [];
     * new Pathname('/a/b').ascend((p) => { list.push(p.toS()); });
     * // list => ['/a/b', '/a', '/']
     *
     * @param {function(Pathname): *} fn
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-ascend
     */
    ascend(fn) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        const prefixes = this._buildPrefixes();
        for (let i = prefixes.length - 1; i >= 0; i -= 1) {
            if (fn(new Pathname(prefixes[i])) === false) {
                break;
            }
        }
        return null;
    }

    /**
     * Iterates over each pathname from the root down to `this`, calling `fn(pathname)`.
     * Returning `false` from `fn` breaks iteration early.
     *
     * **Difference to Ruby:** Requires a callback function.
     *
     * @example
     *
     * const list = [];
     * new Pathname('/a/b').descend((p) => { list.push(p.toS()); });
     * // list => ['/', '/a', '/a/b']
     *
     * @param {function(Pathname): *} fn
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-descend
     */
    descend(fn) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        const prefixes = this._buildPrefixes();
        for (let i = 0; i < prefixes.length; i += 1) {
            if (fn(new Pathname(prefixes[i])) === false) {
                break;
            }
        }
        return null;
    }

    /**
     * Iterates over each filename component of the path as a string.
     * Returning `false` from `fn` breaks iteration early.
     *
     * **Difference to Ruby:** Requires a callback function.
     *
     * @example
     *
     * const names = [];
     * new Pathname('/a/b/c').eachFilename((name) => { names.push(name); });
     * // names => ['a', 'b', 'c']
     *
     * @param {function(string): *} fn
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-each_filename
     */
    eachFilename(fn) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        const { parts } = Pathname._splitAll(this._path);
        for (const part of parts) {
            if (fn(part) === false) {
                break;
            }
        }
        return null;
    }

    /**
     * Returns `true` if the path is absolute, `false` otherwise.
     *
     * @example
     *
     * new Pathname('/a/b').isAbsolute(); // => true
     * new Pathname('a/b').isAbsolute(); // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-absolute-3F
     */
    isAbsolute() {
        RubyNice.ensureRunningInNodeJs();
        return File.isAbsolutePath(this._path);
    }

    /**
     * Returns `true` if the path is relative, `false` otherwise.
     *
     * @example
     *
     * new Pathname('a/b').isRelative(); // => true
     * new Pathname('/a/b').isRelative(); // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-relative-3F
     */
    isRelative() {
        RubyNice.ensureRunningInNodeJs();
        return !this.isAbsolute();
    }

    /**
     * Returns `true` if the path is a root directory (`/` or `C:/`), `false` otherwise.
     *
     * @example
     *
     * new Pathname('/').isRoot(); // => true
     * new Pathname('/..').isRoot(); // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-root-3F
     */
    isRoot() {
        RubyNice.ensureRunningInNodeJs();
        const norm = this._path.replace(/\\/g, '/');
        return /^\/+$/.test(norm) || /^[A-Za-z]:\/+$/.test(norm);
    }

    /**
     * Returns `true` if `this` is a mountpoint, `false` otherwise.
     *
     * @example
     *
     * new Pathname('/').isMountpoint(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-mountpoint-3F
     */
    isMountpoint() {
        RubyNice.ensureRunningInNodeJs();
        try {
            const st1 = Fs.lstatSync(this._norm());
            const parent_path = this.join('..')._norm();
            const st2 = Fs.lstatSync(parent_path);
            return st1.dev !== st2.dev || st1.ino === st2.ino;
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the path exists on the filesystem.
     *
     * @example
     *
     * new Pathname('/tmp').isExisting(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-exist-3F
     */
    isExisting() {
        RubyNice.ensureRunningInNodeJs();
        return File.isExisting(this._norm());
    }

    /**
     * Returns `true` if the path exists and is a regular file.
     *
     * @example
     *
     * new Pathname('file.txt').isFile();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-file-3F
     */
    isFile() {
        RubyNice.ensureRunningInNodeJs();
        return File.isFile(this._norm());
    }

    /**
     * Returns `true` if the path exists and is a directory.
     *
     * @example
     *
     * new Pathname('/tmp').isDirectory(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-directory-3F
     */
    isDirectory() {
        RubyNice.ensureRunningInNodeJs();
        return File.isDirectory(this._norm());
    }

    /**
     * Returns `true` if the path is a symbolic link.
     *
     * @example
     *
     * new Pathname('link.txt').isSymlink();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-symlink-3F
     */
    isSymlink() {
        RubyNice.ensureRunningInNodeJs();
        return File.isSymlink(this._norm());
    }

    /**
     * Returns `true` if the path is an empty directory or an empty file.
     *
     * @example
     *
     * new Pathname('empty.txt').isEmpty(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-empty-3F
     */
    isEmpty() {
        RubyNice.ensureRunningInNodeJs();
        if (!this.isExisting()) {
            return false;
        }
        if (this.isDirectory()) {
            return Dir.isEmpty(this._norm());
        }
        return File.isZero(this._norm());
    }

    /**
     * Returns `true` if the path is readable by the effective user.
     *
     * @example
     *
     * new Pathname('file.txt').isReadable();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-readable-3F
     */
    isReadable() {
        RubyNice.ensureRunningInNodeJs();
        return File.isReadable(this._norm());
    }

    /**
     * Returns `true` if the path is writable by the effective user.
     *
     * @example
     *
     * new Pathname('file.txt').isWritable();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-writable-3F
     */
    isWritable() {
        RubyNice.ensureRunningInNodeJs();
        return File.isWritable(this._norm());
    }

    /**
     * Returns `true` if the path is executable by the effective user.
     *
     * @example
     *
     * new Pathname('/bin/sh').isExecutable();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-executable-3F
     */
    isExecutable() {
        RubyNice.ensureRunningInNodeJs();
        return File.isExecutable(this._norm());
    }

    /**
     * Returns `true` if the path exists and has zero size (and is not a directory).
     *
     * @example
     *
     * new Pathname('empty.txt').isZero();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-zero-3F
     */
    isZero() {
        RubyNice.ensureRunningInNodeJs();
        return File.isZero(this._norm());
    }

    /**
     * Returns `true` if `this` matches `pattern` according to `File.fnmatch`.
     *
     * @example
     *
     * new Pathname('notes.txt').isFnmatch('*.txt'); // => true
     *
     * @param {string} pattern
     * @param {number} [flags=0]
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-fnmatch-3F
     */
    isFnmatch(pattern, flags = 0) {
        RubyNice.ensureRunningInNodeJs();
        return File.fnmatch(pattern, this._path, flags);
    }

    /**
     * Returns `true` if `this` matches `pattern` (alias of {@link Pathname#isFnmatch}).
     *
     * @example
     *
     * new Pathname('notes.txt').fnmatch('*.txt'); // => true
     *
     * @param {string} pattern
     * @param {number} [flags=0]
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-fnmatch
     */
    fnmatch(pattern, flags = 0) {
        RubyNice.ensureRunningInNodeJs();
        return this.isFnmatch(pattern, flags);
    }

    /**
     * Reads the file contents as a string (or `Buffer` when `{ encoding: 'buffer' }` is passed).
     *
     * @example
     *
     * new Pathname('hello.txt').read(); // => 'hello world'
     *
     * @param {number|Object|null} [length_or_opt]
     * @param {number|null} [offset]
     * @param {Object} [opt]
     * @returns {string|Buffer}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-read
     */
    read(length_or_opt, offset, opt) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof length_or_opt === 'number') {
            const resolved = Object.assign({}, opt || {}, { length: length_or_opt });
            if (typeof offset === 'number') {
                resolved.offset = offset;
            }
            return File.read(this._norm(), resolved);
        }
        return File.read(this._norm(), length_or_opt);
    }

    /**
     * Reads binary bytes from the file.
     *
     * **Difference to Ruby:** Returns a Node.js `Buffer` instead of an ASCII-8BIT `String`.
     *
     * @example
     *
     * new Pathname('data.bin').binread(4, 0);
     *
     * @param {number|null} [length]
     * @param {number|null} [offset]
     * @returns {Buffer|null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-binread
     */
    binread(length, offset) {
        RubyNice.ensureRunningInNodeJs();
        return File.binread(this._norm(), length, offset);
    }

    /**
     * Writes `content` to the file and returns the number of bytes written.
     *
     * @example
     *
     * new Pathname('hello.txt').write('hello'); // => 5
     *
     * @param {string|Buffer|Uint8Array} content
     * @param {number|Object|null} [offset_or_opt]
     * @param {Object} [opt]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-write
     */
    write(content, offset_or_opt, opt) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof offset_or_opt === 'number') {
            return File.binwrite(this._norm(), content, offset_or_opt, opt);
        }
        File.write(this._norm(), content, offset_or_opt);
        if (Buffer.isBuffer(content) || ArrayBuffer.isView(content)) {
            return content.byteLength;
        }
        const encoding = (offset_or_opt && offset_or_opt.encoding && Buffer.isEncoding(offset_or_opt.encoding))
            ? offset_or_opt.encoding
            : 'utf8';
        return Buffer.byteLength(typeof content === 'string' ? content : String(content), encoding);
    }

    /**
     * Writes binary `content` to the file and returns the number of bytes written.
     *
     * @example
     *
     * new Pathname('data.bin').binwrite('abc'); // => 3
     *
     * @param {string|Buffer|Uint8Array} content
     * @param {number|Object|null} [offset]
     * @param {Object} [options]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-binwrite
     */
    binwrite(content, offset, options) {
        RubyNice.ensureRunningInNodeJs();
        return File.binwrite(this._norm(), content, offset, options);
    }

    /**
     * Reads all lines of the file into an array of strings.
     *
     * @example
     *
     * new Pathname('lines.txt').readlines({ chomp: true });
     *
     * @param {string|null|Object} [sep_or_opt='\n']
     * @param {Object} [opt]
     * @returns {Array<string>}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-readlines
     */
    readlines(sep_or_opt, opt) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 0) {
            return File.readLines(this._norm());
        }
        if (arguments.length === 1) {
            return File.readLines(this._norm(), sep_or_opt);
        }
        return File.readLines(this._norm(), sep_or_opt, opt);
    }

    /**
     * Iterates over each line in the file, invoking `fn(line)`. Returning `false` stops early.
     *
     * **Difference to Ruby:** Requires a callback function.
     *
     * @example
     *
     * new Pathname('lines.txt').eachLine((line) => { console.log(line); });
     *
     * @param {string|null|Object|Function} sep_or_opt_or_fn
     * @param {Object|Function} [opt_or_fn]
     * @param {Function} [fn]
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-each_line
     */
    eachLine(sep_or_opt_or_fn, opt_or_fn, fn) {
        RubyNice.ensureRunningInNodeJs();
        if (arguments.length === 1) {
            return File.foreach(this._norm(), sep_or_opt_or_fn);
        }
        if (arguments.length === 2) {
            return File.foreach(this._norm(), sep_or_opt_or_fn, opt_or_fn);
        }
        return File.foreach(this._norm(), sep_or_opt_or_fn, opt_or_fn, fn);
    }

    /**
     * Returns the size of the file in bytes.
     *
     * @example
     *
     * new Pathname('file.txt').getSize(); // => 24
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-size
     */
    getSize() {
        RubyNice.ensureRunningInNodeJs();
        return File.getSize(this._norm());
    }

    /**
     * Returns the size of the file in bytes, or `null` if missing or zero bytes.
     *
     * @example
     *
     * new Pathname('empty.txt').getSizeOrNull(); // => null
     *
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-size-3F
     */
    getSizeOrNull() {
        RubyNice.ensureRunningInNodeJs();
        return File.getSizeOrNull(this._norm());
    }

    /**
     * Returns an `fs.Stats` object for this path (following symbolic links).
     *
     * **Difference to Ruby:** Returns a Node.js `fs.Stats` object instead of `File::Stat`.
     *
     * @example
     *
     * new Pathname('file.txt').stat().isFile(); // => true
     *
     * @returns {Fs.Stats}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-stat
     */
    stat() {
        RubyNice.ensureRunningInNodeJs();
        return File.stat(this._norm());
    }

    /**
     * Returns an `fs.Stats` object for this path without following symbolic links.
     *
     * **Difference to Ruby:** Returns a Node.js `fs.Stats` object instead of `File::Stat`.
     *
     * @example
     *
     * new Pathname('link.txt').lstat().isSymbolicLink(); // => true
     *
     * @returns {Fs.Stats}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-lstat
     */
    lstat() {
        RubyNice.ensureRunningInNodeJs();
        return File.lstat(this._norm());
    }

    /**
     * Returns the file type string (`'file'`, `'directory'`, `'link'`, etc.).
     *
     * @example
     *
     * new Pathname('file.txt').ftype(); // => 'file'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-ftype
     */
    ftype() {
        RubyNice.ensureRunningInNodeJs();
        return File.ftype(this._norm());
    }

    /**
     * Returns the last access time as a `Date`.
     *
     * @example
     *
     * new Pathname('file.txt').atime(); // => Date
     *
     * @returns {Date}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-atime
     */
    atime() {
        RubyNice.ensureRunningInNodeJs();
        return File.getAccessTime(this._norm());
    }

    /**
     * Returns the last modification time as a `Date`.
     *
     * @example
     *
     * new Pathname('file.txt').mtime(); // => Date
     *
     * @returns {Date}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-mtime
     */
    mtime() {
        RubyNice.ensureRunningInNodeJs();
        return File.getMtime(this._norm());
    }

    /**
     * Returns the status change time as a `Date`.
     *
     * @example
     *
     * new Pathname('file.txt').ctime(); // => Date
     *
     * @returns {Date}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-ctime
     */
    ctime() {
        RubyNice.ensureRunningInNodeJs();
        return File.getCtime(this._norm());
    }

    /**
     * Returns the birth time as a `Date`.
     *
     * @example
     *
     * new Pathname('file.txt').birthtime(); // => Date
     *
     * @returns {Date}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-birthtime
     */
    birthtime() {
        RubyNice.ensureRunningInNodeJs();
        return File.getBirthTime(this._norm());
    }

    /**
     * Changes permission bits of the file, returning `1`.
     *
     * @example
     *
     * new Pathname('file.txt').chmod(0o644); // => 1
     *
     * @param {number} mode
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-chmod
     */
    chmod(mode) {
        RubyNice.ensureRunningInNodeJs();
        return File.chmod(mode, this._norm());
    }

    /**
     * Changes owner and group IDs of the file, returning `1`.
     *
     * @example
     *
     * new Pathname('file.txt').chown(null, null); // => 1
     *
     * @param {number|null} uid
     * @param {number|null} gid
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-chown
     */
    chown(uid, gid) {
        RubyNice.ensureRunningInNodeJs();
        return File.chown(uid, gid, this._norm());
    }

    /**
     * Updates access and modification times of the file, returning `1`.
     *
     * @example
     *
     * new Pathname('file.txt').utime(new Date(), new Date()); // => 1
     *
     * @param {Date|number|null} atime
     * @param {Date|number|null} mtime
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-utime
     */
    utime(atime, mtime) {
        RubyNice.ensureRunningInNodeJs();
        return File.utime(atime, mtime, this._norm());
    }

    /**
     * Updates access and modification times without following symlinks, returning `1`.
     *
     * @example
     *
     * new Pathname('link.txt').lutime(new Date(), new Date()); // => 1
     *
     * @param {Date|number|null} atime
     * @param {Date|number|null} mtime
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-lutime
     */
    lutime(atime, mtime) {
        RubyNice.ensureRunningInNodeJs();
        return File.lutime(atime, mtime, this._norm());
    }

    /**
     * Truncates the file to `length` bytes, returning `0`.
     *
     * @example
     *
     * new Pathname('file.txt').truncate(5); // => 0
     *
     * @param {number} length
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-truncate
     */
    truncate(length) {
        RubyNice.ensureRunningInNodeJs();
        return File.truncate(this._norm(), length);
    }

    /**
     * Renames the file or directory to `to`, returning `0`.
     *
     * @example
     *
     * new Pathname('old.txt').rename('new.txt'); // => 0
     *
     * @param {string|Pathname} to
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-rename
     */
    rename(to) {
        RubyNice.ensureRunningInNodeJs();
        File.rename(this._norm(), Pathname._extractPath(to));
        return 0;
    }

    /**
     * Unlinks the file or removes an empty directory.
     *
     * @example
     *
     * new Pathname('temp.txt').unlink(); // => 1
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-unlink
     */
    unlink() {
        RubyNice.ensureRunningInNodeJs();
        const target = this._norm();
        try {
            return File.unlink(target);
        } catch (err) {
            if (err && (err.code === 'EISDIR' || err.code === 'EPERM') && File.isDirectory(target)) {
                return Dir.delete(target);
            }
            throw err;
        }
    }

    /**
     * Deletes the file or empty directory (alias of {@link Pathname#unlink}).
     *
     * @example
     *
     * new Pathname('temp.txt').delete(); // => 1
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-delete
     */
    delete() {
        RubyNice.ensureRunningInNodeJs();
        return this.unlink();
    }

    /**
     * Creates a hard link at `this` pointing to `old`, returning `0`.
     *
     * @example
     *
     * new Pathname('hardlink.txt').makeLink('target.txt'); // => 0
     *
     * @param {string|Pathname} old
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-make_link
     */
    makeLink(old) {
        RubyNice.ensureRunningInNodeJs();
        return File.link(Pathname._extractPath(old), this._norm());
    }

    /**
     * Creates a symbolic link at `this` pointing to `old`, returning `0`.
     *
     * @example
     *
     * new Pathname('link.txt').makeSymlink('target.txt'); // => 0
     *
     * @param {string|Pathname} old
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-make_symlink
     */
    makeSymlink(old) {
        RubyNice.ensureRunningInNodeJs();
        return File.symlink(Pathname._extractPath(old), this._norm());
    }

    /**
     * Reads the target of the symbolic link as a new `Pathname`.
     *
     * @example
     *
     * new Pathname('link.txt').readlink().toS(); // => 'target.txt'
     *
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-readlink
     */
    readlink() {
        RubyNice.ensureRunningInNodeJs();
        return new Pathname(File.readlink(this._norm()));
    }

    /**
     * Creates a single directory at `this`, returning `0`.
     *
     * @example
     *
     * new Pathname('new_dir').mkdir(0o755); // => 0
     *
     * @param {number} [mode=0o777]
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-mkdir
     */
    mkdir(mode = 0o777) {
        RubyNice.ensureRunningInNodeJs();
        return Dir.mkdir(this._norm(), mode);
    }

    /**
     * Recursively creates this directory and any missing parent directories, returning `this`.
     *
     * @example
     *
     * new Pathname('a/b/c').mkpath(); // => Pathname('a/b/c')
     *
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-mkpath
     */
    mkpath() {
        RubyNice.ensureRunningInNodeJs();
        FileUtils.mkdirP(this._norm());
        return this;
    }

    /**
     * Removes this empty directory, returning `0`.
     *
     * @example
     *
     * new Pathname('empty_dir').rmdir(); // => 0
     *
     * @returns {number}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-rmdir
     */
    rmdir() {
        RubyNice.ensureRunningInNodeJs();
        return Dir.delete(this._norm());
    }

    /**
     * Recursively removes this directory tree, returning `this`.
     *
     * @example
     *
     * new Pathname('old_dir').rmtree(); // => Pathname('old_dir')
     *
     * @returns {Pathname}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-rmtree
     */
    rmtree() {
        RubyNice.ensureRunningInNodeJs();
        FileUtils.rmRf(this._norm());
        return this;
    }

    /**
     * Returns an array of child `Pathname` objects in this directory (excluding `.` and `..`).
     *
     * @example
     *
     * new Pathname('/tmp/dir').children();
     * new Pathname('/tmp/dir').children(false);
     *
     * @param {boolean} [with_directory=true]
     * @returns {Array<Pathname>}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-children
     */
    children(with_directory = true) {
        RubyNice.ensureRunningInNodeJs();
        const names = Dir.getChildren(this._norm());
        if (!with_directory || this._path === '.') {
            return names.map((n) => new Pathname(n));
        }
        return names.map((n) => this.join(n));
    }

    /**
     * Returns an array of entry `Pathname` objects in this directory (including `.` and `..`).
     *
     * @example
     *
     * new Pathname('/tmp/dir').entries().map(p => p.toS()); // => ['.', '..', ...]
     *
     * @returns {Array<Pathname>}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-entries
     */
    entries() {
        RubyNice.ensureRunningInNodeJs();
        return Dir.getEntries(this._norm()).map((n) => new Pathname(n));
    }

    /**
     * Iterates over each child `Pathname` in this directory (excluding `.` and `..`).
     * Returning `false` from `fn` breaks iteration early.
     *
     * **Difference to Ruby:** Requires a callback function.
     *
     * @example
     *
     * new Pathname('/tmp/dir').eachChild((child) => { console.log(child.toS()); });
     *
     * @param {boolean|Function} with_directory_or_fn
     * @param {Function} [fn]
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-each_child
     */
    eachChild(with_directory_or_fn, fn) {
        RubyNice.ensureRunningInNodeJs();
        let with_dir = true;
        let callback = fn;
        if (typeof with_directory_or_fn === 'function') {
            callback = with_directory_or_fn;
        } else {
            with_dir = Boolean(with_directory_or_fn);
        }
        if (typeof callback !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(callback)})`);
        }
        for (const child of this.children(with_dir)) {
            if (callback(child) === false) {
                break;
            }
        }
        return null;
    }

    /**
     * Iterates over each entry `Pathname` in this directory (including `.` and `..`).
     * Returning `false` from `fn` breaks iteration early.
     *
     * **Difference to Ruby:** Requires a callback function.
     *
     * @example
     *
     * new Pathname('/tmp/dir').eachEntry((entry) => { console.log(entry.toS()); });
     *
     * @param {function(Pathname): *} fn
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-each_entry
     */
    eachEntry(fn) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        for (const entry of this.entries()) {
            if (fn(entry) === false) {
                break;
            }
        }
        return null;
    }

    /**
     * Expands `pattern` relative to `this` directory and returns matching `Pathname` objects.
     *
     * @example
     *
     * new Pathname('/tmp/dir').glob('**' + '/*.txt');
     *
     * @param {string|Pathname|Array<string|Pathname>} pattern
     * @param {number|Object|null} [opts]
     * @returns {Array<Pathname>}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-glob
     */
    glob(pattern, opts = null) {
        RubyNice.ensureRunningInNodeJs();
        const matches = Pathname.glob(pattern, opts, this._norm());
        if (this._path === '.') {
            return matches;
        }
        return matches.map((m) => (m.isAbsolute() ? m : this.join(m)));
    }

    /**
     * Recursively traverses this pathname and its descendants, calling `fn(pathname)`.
     * Returning `false` from `fn` stops traversal early.
     *
     * **Difference to Ruby:** Requires a callback function.
     *
     * @example
     *
     * new Pathname('/tmp/dir').find((p) => { console.log(p.toS()); });
     *
     * @param {function(Pathname): *} fn
     * @returns {null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-find
     */
    find(fn) {
        RubyNice.ensureRunningInNodeJs();
        if (typeof fn !== 'function') {
            throw new Error(`TypeError (expected a function, got ${Typifier.getType(fn)})`);
        }
        const walk = (pn) => {
            if (fn(pn) === false) {
                return false;
            }
            let st;
            try {
                st = Fs.lstatSync(pn._norm());
            } catch {
                return true;
            }
            if (st.isDirectory()) {
                let kids;
                try {
                    kids = Dir.getChildren(pn._norm());
                } catch {
                    return true;
                }
                for (const name of kids) {
                    const child = pn._path === '.' ? new Pathname(name) : pn.join(name);
                    if (walk(child) === false) {
                        return false;
                    }
                }
            }
            return true;
        };
        walk(this);
        return null;
    }

    /**
     * Returns the string representation of this `Pathname`.
     *
     * @example
     *
     * new Pathname('/a/b').toS(); // => '/a/b'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-to_s
     */
    toS() {
        RubyNice.ensureRunningInNodeJs();
        return this._path;
    }

    /**
     * Returns the path string of this `Pathname` (alias of {@link Pathname#toS}).
     *
     * @example
     *
     * new Pathname('/a/b').toPath(); // => '/a/b'
     *
     * @returns {string}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-to_path
     */
    toPath() {
        RubyNice.ensureRunningInNodeJs();
        return this._path;
    }

    /**
     * Returns `true` if `other` is a `Pathname` with the exact same path string.
     *
     * @example
     *
     * new Pathname('/a/b').isEqual(new Pathname('/a/b')); // => true
     * new Pathname('/a/b').isEqual('/a/b'); // => false
     *
     * @param {*} other
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-3D-3D
     */
    isEqual(other) {
        RubyNice.ensureRunningInNodeJs();
        return other instanceof Pathname && this._path === other._path;
    }

    /**
     * Returns `true` if the path is a block special device.
     *
     * @example
     *
     * new Pathname('/dev/null').isBlockdev(); // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-blockdev-3F
     */
    isBlockdev() {
        RubyNice.ensureRunningInNodeJs();
        try {
            return File.stat(this._norm()).isBlockDevice();
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the path is a character special device.
     *
     * @example
     *
     * new Pathname('/dev/null').isChardev(); // => true (on POSIX)
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-chardev-3F
     */
    isChardev() {
        RubyNice.ensureRunningInNodeJs();
        try {
            return File.stat(this._norm()).isCharacterDevice();
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the path is a FIFO (named pipe).
     *
     * @example
     *
     * new Pathname('my.pipe').isPipe();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-pipe-3F
     */
    isPipe() {
        RubyNice.ensureRunningInNodeJs();
        try {
            return File.stat(this._norm()).isFIFO();
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the path is a Unix socket.
     *
     * @example
     *
     * new Pathname('app.sock').isSocket();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-socket-3F
     */
    isSocket() {
        RubyNice.ensureRunningInNodeJs();
        try {
            return File.stat(this._norm()).isSocket();
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the path is owned by the effective user ID of this process.
     *
     * @example
     *
     * new Pathname('file.txt').isOwned(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-owned-3F
     */
    isOwned() {
        RubyNice.ensureRunningInNodeJs();
        try {
            return typeof process.getuid === 'function' && File.stat(this._norm()).uid === process.getuid();
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the path's group ID matches the effective group ID of this process.
     *
     * @example
     *
     * new Pathname('file.txt').isGrpowned(); // => true
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-grpowned-3F
     */
    isGrpowned() {
        RubyNice.ensureRunningInNodeJs();
        try {
            return typeof process.getgid === 'function' && File.stat(this._norm()).gid === process.getgid();
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the path has the set-user-ID bit set.
     *
     * @example
     *
     * new Pathname('file.txt').isSetuid(); // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-setuid-3F
     */
    isSetuid() {
        RubyNice.ensureRunningInNodeJs();
        try {
            return (File.stat(this._norm()).mode & 0o4000) !== 0;
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the path has the set-group-ID bit set.
     *
     * @example
     *
     * new Pathname('file.txt').isSetgid(); // => false
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-setgid-3F
     */
    isSetgid() {
        RubyNice.ensureRunningInNodeJs();
        try {
            return (File.stat(this._norm()).mode & 0o2000) !== 0;
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the path has the sticky bit set.
     *
     * @example
     *
     * new Pathname('/tmp').isSticky(); // => true (on POSIX)
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-sticky-3F
     */
    isSticky() {
        RubyNice.ensureRunningInNodeJs();
        try {
            return (File.stat(this._norm()).mode & 0o1000) !== 0;
        } catch {
            return false;
        }
    }

    /**
     * Returns `true` if the path is readable by the real user ID.
     *
     * @example
     *
     * new Pathname('file.txt').isReadableReal();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-readable_real-3F
     */
    isReadableReal() {
        RubyNice.ensureRunningInNodeJs();
        return this.isReadable();
    }

    /**
     * Returns `true` if the path is writable by the real user ID.
     *
     * @example
     *
     * new Pathname('file.txt').isWritableReal();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-writable_real-3F
     */
    isWritableReal() {
        RubyNice.ensureRunningInNodeJs();
        return this.isWritable();
    }

    /**
     * Returns `true` if the path is executable by the real user ID.
     *
     * @example
     *
     * new Pathname('/bin/sh').isExecutableReal();
     *
     * @returns {boolean}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-executable_real-3F
     */
    isExecutableReal() {
        RubyNice.ensureRunningInNodeJs();
        return this.isExecutable();
    }

    /**
     * Returns permission bit `0o004` if the path is readable by others, or `null` otherwise.
     *
     * @example
     *
     * new Pathname('world_readable.txt').isWorldReadable(); // => 4
     *
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-world_readable-3F
     */
    isWorldReadable() {
        RubyNice.ensureRunningInNodeJs();
        try {
            const bits = File.stat(this._norm()).mode & 0o004;
            return bits !== 0 ? bits : null;
        } catch {
            return null;
        }
    }

    /**
     * Returns permission bit `0o002` if the path is writable by others, or `null` otherwise.
     *
     * @example
     *
     * new Pathname('private.txt').isWorldWritable(); // => null
     *
     * @returns {number|null}
     * @see https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-world_writable-3F
     */
    isWorldWritable() {
        RubyNice.ensureRunningInNodeJs();
        try {
            const bits = File.stat(this._norm()).mode & 0o002;
            return bits !== 0 ? bits : null;
        } catch {
            return null;
        }
    }

    /**
     * Returns a normalized path string for underlying Node/File calls, preserving `""` as `""`
     * and `'/'` as `'/'`.
     *
     * @returns {string}
     * @private
     */
    _norm() {
        if (this._path === '') {
            return '';
        }
        return File.normalizePath(this._path);
    }

    /**
     * Builds ordered path prefixes from shallowest to deepest for `ascend`/`descend`.
     *
     * @returns {Array<string>}
     * @private
     */
    _buildPrefixes() {
        const { prefix, parts } = Pathname._splitAll(this._path);
        const result = [];
        if (prefix) {
            result.push(prefix);
        }
        for (let i = 0; i < parts.length; i += 1) {
            const joined = parts.slice(0, i + 1).join('/');
            result.push(prefix + joined);
        }
        if (result.length === 0) {
            result.push(this._path === '' ? '' : '.');
        }
        return result;
    }

    /**
     * Extracts and validates a path string from a string or `Pathname`.
     *
     * @param {*} val
     * @returns {string}
     * @private
     */
    static _extractPath(val) {
        let str = null;
        if (val instanceof Pathname) {
            str = val._path;
        } else if (typeof val === 'string') {
            str = val;
        } else if (val && typeof val === 'object' && typeof val.toPath === 'function') {
            str = val.toPath();
        }
        if (typeof str !== 'string') {
            throw new Error(`TypeError (Pathname.new requires a String or Pathname, got ${Typifier.getType(val)})`);
        }
        if (str.includes('\0')) {
            throw new Error('ArgumentError (path name contains null byte)');
        }
        return str;
    }

    /**
     * Splits a path string into `{ prefix, parts }` using forward-slash normalization.
     *
     * @param {string} path_str
     * @returns {{ prefix: string, parts: Array<string> }}
     * @private
     */
    static _splitAll(path_str) {
        const norm = path_str.replace(/\\/g, '/').replace(/\/+/g, '/');
        let prefix = '';
        let rest = norm;
        if (/^[A-Za-z]:\//.test(norm)) {
            prefix = norm.slice(0, 3);
            rest = norm.slice(3);
        } else if (norm.startsWith('/')) {
            prefix = '/';
            rest = norm.slice(1);
        }
        const parts = rest.split('/').filter((p) => p.length > 0);
        return { prefix, parts };
    }
}

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Pathname;
}
//<!-- /MODULE -->//
