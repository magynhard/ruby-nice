//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Fs = require('fs');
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
     * @param {number|fs.constants.COPYFILE_EXCL|fs.constants.COPYFILE_FICLONE|fs.constants.COPYFILE_FICLONE_FORCE} mode specify behaviour of copy operation
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-copy
     */
    static copy(src, dest, mode) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        if(Typifier.isArray(src)) {
            if(File.isDirectory(dest)) {
                src.eachWithIndex((file) => {
                   if(!File.isFile(file)) {
                       throw new Error(`Given 'src' in array of files is no valid file. File not found: '${file}'`);
                   }
                });
                src.eachWithIndex((file) => {
                    let final_dest = dest;
                    if(!final_dest.endsWith("/") && !final_dest.endsWith("\\")) {
                        final_dest += "/";
                    }
                    final_dest = final_dest + File.getBasename(file);
                    Fs.copyFileSync(file, final_dest, mode);
                });
            } else {
                throw new Error(`Parameter 'src' is a array of files. Then the parameter 'dest' must be a valid directory! Directory not found: '${dest}'`);
            }
        } else {
            if(!File.isFile(src)) {
                throw new Error(`Given 'src' file not found: '${src}'`);
            }
            // Add file name explicitly
            if(File.isDirectory(dest)) {
                if(!dest.endsWith("/") && !dest.endsWith("\\")) {
                    dest += "/";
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
     * FileUtils.copy('source.txt', 'destination.txt');
     *
     * // copy multiple files to a directory
     * FileUtils.copy(['file1.txt', 'file2.txt'], 'destination_directory');
     *
     * @param {string|Array<string>} src path(s) to source file(s)
     * @param {string} dest path to destination
     * @param {number|fs.constants.COPYFILE_EXCL|fs.constants.COPYFILE_FICLONE|fs.constants.COPYFILE_FICLONE_FORCE} mode specify behaviour of copy operation
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cp
     */
    static cp(src, dest, mode) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self.copy(src, dest, mode);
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
     * @param {number|fs.constants.COPYFILE_EXCL|fs.constants.COPYFILE_FICLONE|fs.constants.COPYFILE_FICLONE_FORCE} mode specify behaviour of copy operation
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cp_r
     */
    static cpR(src, dest, mode) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        if(!mode) {
            mode = {};
        }
        mode.recursive = true;
        if(Typifier.isArray(src)) {
            if(File.isDirectory(dest)) {
                src.eachWithIndex((path) => {
                    if(!File.isExisting(path)) {
                        throw new Error(`Given 'src' in array of files is no valid path. Path not found: '${path}'`);
                    }
                });
                src.eachWithIndex((file) => {
                    let final_dest = dest;
                    if(!final_dest.endsWith("/") && !final_dest.endsWith("\\")) {
                        final_dest += "/";
                    }
                    final_dest = final_dest + File.getBasename(file);
                    Fs.cpSync(file, final_dest, mode);
                });
            } else {
                throw new Error(`Parameter 'src' is a array of paths. Then the parameter 'dest' must be a valid directory! Directory not found: '${dest}'`);
            }
        } else {
            if(!File.isExisting(src)) {
                throw new Error(`Given 'src' path not found: '${src}'`);
            }
            // Add file name explicitly
            if(File.isDirectory(dest)) {
                if(!dest.endsWith("/") && !dest.endsWith("\\")) {
                    dest += "/";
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
     * @param {number|fs.constants.COPYFILE_EXCL|fs.constants.COPYFILE_FICLONE|fs.constants.COPYFILE_FICLONE_FORCE} mode specify behaviour of copy operation
     */
    static cp_r(src, dest, mode) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self.cpR(src, dest, mode);
    }

    /**
     * Create directory recursively
     *
     * @example
     *
     * FileUtils.mkdirP('/path/to/create/directory');
     *
     * @param {string|Array<string>} file_name path(s) to create
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mkdir_p
     */
    static mkdirP(file_name) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        if(!Typifier.isArray(file_name)) {
            file_name = [file_name];
        }
        file_name.eachWithIndex((path, index) => {
            Fs.mkdirSync(path, { recursive: true });
        });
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
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        if(options && options.noop) return;
        File.rename(source, dest);
    }

    /**
     * Move files from source to dest (alias for FileUtils.move)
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
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mv
     */
    static mv(source, dest, options = {}) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        self.move(source, dest, options);
    }

    /**
     * Deletes directory recursively including its contents, force=true
     *
     * @example
     *
     * FileUtils.rmRf('/path/to/delete/directory');
     *
     * @param {string|Array<string>} file_name path(s) to delete recursively
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm_rf
     */
    static rmRf(file_name) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        return self.rmR(file_name, { force: true });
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
     * @param {{force: boolean}} opt options
     * @see https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm_r
     */
    static rmR(file_name, opt) {
        const self = FileUtils;
        RubyNice.ensureRunningInNodeJs();
        if(!Typifier.isArray(file_name)) {
            file_name = [file_name];
        }
        file_name.eachWithIndex((path, index) => {
            Fs.rmSync(path, { recursive: true, force: opt ? opt.force : false });
        });
    }
}

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FileUtils;
}
//<!-- /MODULE -->//