<a name="FileUtils"></a>

## FileUtils
FileUtils class port of ruby

For Node.js only, does not work inside a browser.

* [FileUtils](#FileUtils)
    * [.pwd()](#FileUtils.pwd) &rarr; <code>string</code>
    * [.getwd()](#FileUtils.getwd) &rarr; <code>string</code>
    * [.cd(dir, [options_or_fn], [fn])](#FileUtils.cd) &rarr; <code>\*</code> \| <code>number</code> \| <code>null</code>
    * [.chdir(dir, [options_or_fn], [fn])](#FileUtils.chdir) &rarr; <code>\*</code> \| <code>number</code> \| <code>null</code>
    * [.isUptodate(new_file, old_list)](#FileUtils.isUptodate) &rarr; <code>boolean</code>
    * [.touch(list, [options])](#FileUtils.touch) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.copy(src, dest, [mode])](#FileUtils.copy)
    * [.cp(src, dest, [mode])](#FileUtils.cp)
    * [.copyFile(src, dest, [preserve], [dereference])](#FileUtils.copyFile) &rarr; <code>null</code>
    * [.copyEntry(src, dest, [preserve], [dereference_root], [remove_destination])](#FileUtils.copyEntry) &rarr; <code>null</code>
    * [.cpR(src, dest, [mode])](#FileUtils.cpR)
    * ~~[.cp_r(src, dest, [mode])](#FileUtils.cp_r)~~
    * [.cpLr(src, dest, [options])](#FileUtils.cpLr) &rarr; <code>null</code>
    * [.install(src, dest, [options])](#FileUtils.install) &rarr; <code>null</code>
    * [.mkdir(list, [options])](#FileUtils.mkdir) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.mkdirP(file_name, [options])](#FileUtils.mkdirP) &rarr; <code>Array.&lt;string&gt;</code>
    * [.makedirs(list, [options])](#FileUtils.makedirs) &rarr; <code>Array.&lt;string&gt;</code>
    * [.mkpath(list, [options])](#FileUtils.mkpath) &rarr; <code>Array.&lt;string&gt;</code>
    * [.rmdir(list, [options])](#FileUtils.rmdir) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.move(source, dest, options)](#FileUtils.move)
    * [.mv(source, dest, options)](#FileUtils.mv)
    * [.rm(list, [options])](#FileUtils.rm) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.remove(list, [options])](#FileUtils.remove) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.rmF(list, [options])](#FileUtils.rmF) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.safeUnlink(...list)](#FileUtils.safeUnlink) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.removeFile(path, [force])](#FileUtils.removeFile) &rarr; <code>number</code> \| <code>null</code>
    * [.removeDir(path, [force])](#FileUtils.removeDir) &rarr; <code>number</code> \| <code>null</code>
    * [.removeEntry(path, [force])](#FileUtils.removeEntry) &rarr; <code>number</code> \| <code>null</code>
    * [.removeEntrySecure(path, [force])](#FileUtils.removeEntrySecure) &rarr; <code>null</code>
    * [.rmRf(file_name, [opt])](#FileUtils.rmRf) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.rmtree(list, [options])](#FileUtils.rmtree) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.rmR(file_name, [opt])](#FileUtils.rmR) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.chmod(mode, list, [options])](#FileUtils.chmod) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.chmodR(mode, list, [options])](#FileUtils.chmodR) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.chown(user, group, list, [options])](#FileUtils.chown) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.chownR(user, group, list, [options])](#FileUtils.chownR) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.lnS(src, dest, [options])](#FileUtils.lnS) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.symlink(src, dest, [options])](#FileUtils.symlink) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.lnSf(src, dest, [options])](#FileUtils.lnSf) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.lnSr(src, dest, [options])](#FileUtils.lnSr) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.ln(src, dest, [options])](#FileUtils.ln) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.link(src, dest, [options])](#FileUtils.link) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
    * [.linkEntry(src, dest, [dereference_root], [remove_destination])](#FileUtils.linkEntry) &rarr; <code>null</code>
    * [.compareFile(a, b)](#FileUtils.compareFile) &rarr; <code>boolean</code>
    * [.cmp(a, b)](#FileUtils.cmp) &rarr; <code>boolean</code>
    * [.isIdentical(a, b)](#FileUtils.isIdentical) &rarr; <code>boolean</code>
    * [.compareStream(a, b)](#FileUtils.compareStream) &rarr; <code>boolean</code>
    * [.copyStream(src, dest)](#FileUtils.copyStream) &rarr; <code>number</code>

<a name="FileUtils.pwd"></a>

### FileUtils.pwd() &rarr; <code>string</code>
Returns the path to the current working directory.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-pwd  

**Example**
```js
FileUtils.pwd();
// => '/home/user/project'
```
<a name="FileUtils.getwd"></a>

### FileUtils.getwd() &rarr; <code>string</code>
Returns the path to the current working directory (alias for `FileUtils.pwd()`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-getwd  

**Example**
```js
FileUtils.getwd();
// => '/home/user/project'
```
<a name="FileUtils.cd"></a>

### FileUtils.cd(dir, [options_or_fn], [fn]) &rarr; <code>\*</code> \| <code>number</code> \| <code>null</code>
Changes the current working directory to `dir`.

When a callback `fn` is given (as `(dir, fn)` or `(dir, options, fn)`), changes into `dir`,
invokes `fn(dir)`, restores the previous working directory in a `finally` block, and
returns the callback's return value. Without a callback, changes the process working
directory and returns `0`.

**Difference to Ruby:** Supports `{ noop }` option and accepts a trailing callback `(dir, fn)`
or `(dir, options, fn)` in place of a Ruby block.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cd  

| Param | Type | Default |
| --- | --- | --- |
| dir | <code>string</code> |  | 
| [options_or_fn] | <code>Object</code> \| <code>function</code> |  | 
| [options_or_fn.noop] | <code>boolean</code> | <code>false</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
FileUtils.cd('/tmp');
// => 0

FileUtils.cd('/tmp', (dir) => FileUtils.pwd());
// => '/tmp'
```
<a name="FileUtils.chdir"></a>

### FileUtils.chdir(dir, [options_or_fn], [fn]) &rarr; <code>\*</code> \| <code>number</code> \| <code>null</code>
Changes the current working directory (alias for `FileUtils.cd()`).

**Difference to Ruby:** Supports `{ noop }` option and accepts a trailing callback `(dir, fn)`
or `(dir, options, fn)` in place of a Ruby block.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-chdir  

| Param | Type | Default |
| --- | --- | --- |
| dir | <code>string</code> |  | 
| [options_or_fn] | <code>Object</code> \| <code>function</code> |  | 
| [options_or_fn.noop] | <code>boolean</code> | <code>false</code> | 
| [fn] | <code>function</code> |  | 


**Example**
```js
FileUtils.chdir('/tmp', (dir) => FileUtils.pwd());
// => '/tmp'
```
<a name="FileUtils.isUptodate"></a>

### FileUtils.isUptodate(new_file, old_list) &rarr; <code>boolean</code>
Returns `true` if `new_file` exists and its modification time is strictly newer than
all existing files in `old_list`; returns `false` otherwise (including when `new_file`
does not exist or has the exact same timestamp as an entry in `old_list`).

Missing entries in `old_list` are treated as infinitely old (do not make `new_file` out of date).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-uptodate-3F  

| Param | Type |
| --- | --- |
| new_file | <code>string</code> | 
| old_list | <code>string</code> \| <code>Array.&lt;string&gt;</code> | 


**Example**
```js
FileUtils.isUptodate('build.js', ['src.js', 'config.json']);
// => true
```
<a name="FileUtils.touch"></a>

### FileUtils.touch(list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Updates modification and access times of each path in `list`, creating empty files
if they do not exist (unless `{ nocreate: true }` is specified).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-touch  

| Param | Type | Default |
| --- | --- | --- |
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.mtime] | <code>Date</code> \| <code>number</code> |  | 
| [options.nocreate] | <code>boolean</code> | <code>false</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.touch('file.txt');
// => ['file.txt']

FileUtils.touch(['a.txt', 'b.txt'], { mtime: new Date('2025-01-01T00:00:00Z') });
// => ['a.txt', 'b.txt']
```
<a name="FileUtils.copy"></a>

### FileUtils.copy(src, dest, [mode])
Copy file
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-copy  

| Param | Type | Description |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to source file(s) |
| dest | <code>string</code> | path to destination |
| [mode] | <code>number</code> \| <code>fs.constants.COPYFILE\_EXCL</code> \| <code>fs.constants.COPYFILE\_FICLONE</code> \| <code>fs.constants.COPYFILE\_FICLONE\_FORCE</code> | specify behaviour of copy operation |


**Example**
```js
// copy single file
FileUtils.copy('source.txt', 'destination.txt');

// copy multiple files to a directory
FileUtils.copy(['file1.txt', 'file2.txt'], 'destination_directory');
```
<a name="FileUtils.cp"></a>

### FileUtils.cp(src, dest, [mode])
Copy file (alias for FileUtils.copy)
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cp  

| Param | Type | Description |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to source file(s) |
| dest | <code>string</code> | path to destination |
| [mode] | <code>number</code> \| <code>fs.constants.COPYFILE\_EXCL</code> \| <code>fs.constants.COPYFILE\_FICLONE</code> \| <code>fs.constants.COPYFILE\_FICLONE\_FORCE</code> | specify behaviour of copy operation |


**Example**
```js
// copy single file
FileUtils.cp('source.txt', 'destination.txt');

// copy multiple files to a directory
FileUtils.cp(['file1.txt', 'file2.txt'], 'destination_directory');
```
<a name="FileUtils.copyFile"></a>

### FileUtils.copyFile(src, dest, [preserve], [dereference]) &rarr; <code>null</code>
Copies a single file from `src` to `dest` (neither should be a directory).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-copy_file  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| src | <code>string</code> |  |  |
| dest | <code>string</code> |  |  |
| [preserve] | <code>boolean</code> | <code>false</code> | preserve timestamps and mode |
| [dereference] | <code>boolean</code> | <code>true</code> | dereference `src` when reading metadata |


**Example**
```js
FileUtils.copyFile('source.txt', 'destination.txt');
// => null
```
<a name="FileUtils.copyEntry"></a>

### FileUtils.copyEntry(src, dest, [preserve], [dereference_root], [remove_destination]) &rarr; <code>null</code>
Recursively copies a file, symbolic link, or directory from `src` to `dest`.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-copy_entry  

| Param | Type | Default |
| --- | --- | --- |
| src | <code>string</code> |  | 
| dest | <code>string</code> |  | 
| [preserve] | <code>boolean</code> | <code>false</code> | 
| [dereference_root] | <code>boolean</code> | <code>false</code> | 
| [remove_destination] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.copyEntry('src_dir', 'dest_dir');
// => null
```
<a name="FileUtils.cpR"></a>

### FileUtils.cpR(src, dest, [mode])
Copies src to dest. If src is a directory, this method copies all its contents recursively. If dest is a directory, copies src to dest/src.

src can be a list of files.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cp_r  

| Param | Type | Description |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to source file(s) |
| dest | <code>string</code> | path to destination |
| [mode] | <code>number</code> \| <code>fs.constants.COPYFILE\_EXCL</code> \| <code>fs.constants.COPYFILE\_FICLONE</code> \| <code>fs.constants.COPYFILE\_FICLONE\_FORCE</code> \| <code>Object</code> | specify behaviour of copy operation |


**Example**
```js
// copy single file or directory recursively
FileUtils.cpR('source_directory', 'destination_directory');

// copy multiple files to a directory recursively
FileUtils.cpR(['file1.txt', 'file2.txt'], 'destination_directory');
```
<a name="FileUtils.cp_r"></a>

### ~~FileUtils.cp\_r(src, dest, [mode])~~
***Deprecated***

Copies src to dest recursively (alias for FileUtils.cpR).

| Param | Type | Description |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to source file(s) |
| dest | <code>string</code> | path to destination |
| [mode] | <code>number</code> \| <code>fs.constants.COPYFILE\_EXCL</code> \| <code>fs.constants.COPYFILE\_FICLONE</code> \| <code>fs.constants.COPYFILE\_FICLONE\_FORCE</code> \| <code>Object</code> | specify behaviour of copy operation |

<a name="FileUtils.cpLr"></a>

### FileUtils.cpLr(src, dest, [options]) &rarr; <code>null</code>
Recursively creates hard links from `src` to `dest` (creating new directories for directory entries).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cp_lr  

| Param | Type | Default |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| dest | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.dereference_root] | <code>boolean</code> | <code>true</code> | 
| [options.remove_destination] | <code>boolean</code> | <code>false</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.cpLr('src_dir', 'dest_dir');
// => null
```
<a name="FileUtils.install"></a>

### FileUtils.install(src, dest, [options]) &rarr; <code>null</code>
Installs `src` (file or array of files) to `dest` (file path or directory), optionally
setting `mode`, `owner`, `group`, and preserving timestamps.

**Difference to Ruby:** `owner` and `group` accept numeric UID/GID integers or `null`
rather than system user/group name strings.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-install  

| Param | Type | Default |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| dest | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.mode] | <code>number</code> \| <code>string</code> |  | 
| [options.owner] | <code>number</code> \| <code>null</code> |  | 
| [options.group] | <code>number</code> \| <code>null</code> |  | 
| [options.preserve] | <code>boolean</code> | <code>false</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.install('app.js', 'bin/app.js', { mode: 0o755 });
// => null
```
<a name="FileUtils.mkdir"></a>

### FileUtils.mkdir(list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Creates one or more directories non-recursively.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mkdir  

| Param | Type | Default |
| --- | --- | --- |
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.mode] | <code>number</code> \| <code>string</code> |  | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.mkdir('new_dir');
// => ['new_dir']

FileUtils.mkdir(['dir1', 'dir2'], { mode: 0o755 });
// => ['dir1', 'dir2']
```
<a name="FileUtils.mkdirP"></a>

### FileUtils.mkdirP(file_name, [options]) &rarr; <code>Array.&lt;string&gt;</code>
Create directory recursively
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mkdir_p  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| file_name | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | path(s) to create |
| [options] | <code>Object</code> | <code>{}</code> |  |
| [options.mode] | <code>number</code> \| <code>string</code> |  |  |
| [options.noop] | <code>boolean</code> | <code>false</code> |  |


**Example**
```js
FileUtils.mkdirP('/path/to/create/directory');
```
<a name="FileUtils.makedirs"></a>

### FileUtils.makedirs(list, [options]) &rarr; <code>Array.&lt;string&gt;</code>
Create directory recursively (alias for `FileUtils.mkdirP()`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-makedirs  

| Param | Type | Default |
| --- | --- | --- |
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.mode] | <code>number</code> \| <code>string</code> |  | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.makedirs('a/b/c');
// => ['a/b/c']
```
<a name="FileUtils.mkpath"></a>

### FileUtils.mkpath(list, [options]) &rarr; <code>Array.&lt;string&gt;</code>
Create directory recursively (alias for `FileUtils.mkdirP()`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mkpath  

| Param | Type | Default |
| --- | --- | --- |
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.mode] | <code>number</code> \| <code>string</code> |  | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.mkpath(['a/b', 'c/d']);
// => ['a/b', 'c/d']
```
<a name="FileUtils.rmdir"></a>

### FileUtils.rmdir(list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Removes empty directories in `list`. When `{ parents: true }`, also removes empty
ancestor directories successively.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rmdir  

| Param | Type | Default |
| --- | --- | --- |
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.parents] | <code>boolean</code> | <code>false</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.rmdir('empty_dir');
// => ['empty_dir']

FileUtils.rmdir('a/b/c', { parents: true });
// => ['a/b/c']
```
<a name="FileUtils.move"></a>

### FileUtils.move(source, dest, options)
Move files from source to dest
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-move  

| Param | Type | Default |
| --- | --- | --- |
| source | <code>string</code> |  | 
| dest | <code>string</code> |  | 
| options | <code>Object</code> |  | 
| options.noop | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.move('source.txt', 'destination.txt');

FileUtils.move('/home/user/file.txt', '/home/user/documents/file.txt');
```
<a name="FileUtils.mv"></a>

### FileUtils.mv(source, dest, options)
Move files from source to dest (alias for FileUtils.move)
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mv  

| Param | Type | Default |
| --- | --- | --- |
| source | <code>string</code> |  | 
| dest | <code>string</code> |  | 
| options | <code>Object</code> |  | 
| options.noop | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.mv('source.txt', 'destination.txt');

FileUtils.mv('/home/user/file.txt', '/home/user/documents/file.txt');
```
<a name="FileUtils.rm"></a>

### FileUtils.rm(list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Removes files or symlinks in `list`.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm  

| Param | Type | Default |
| --- | --- | --- |
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.force] | <code>boolean</code> | <code>false</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.rm('temp.txt');
// => ['temp.txt']

FileUtils.rm(['a.txt', 'missing.txt'], { force: true });
// => ['a.txt', 'missing.txt']
```
<a name="FileUtils.remove"></a>

### FileUtils.remove(list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Removes files or symlinks in `list` (alias for `FileUtils.rm()`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-remove  

| Param | Type | Default |
| --- | --- | --- |
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.force] | <code>boolean</code> | <code>false</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.remove('temp.txt');
// => ['temp.txt']
```
<a name="FileUtils.rmF"></a>

### FileUtils.rmF(list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Forcefully removes files or symlinks in `list` (equivalent to `FileUtils.rm(list, { force: true })`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm_f  

| Param | Type | Default |
| --- | --- | --- |
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.rmF('missing.txt');
// => ['missing.txt']
```
<a name="FileUtils.safeUnlink"></a>

### FileUtils.safeUnlink(...list) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Forcefully removes files or symlinks (alias for `FileUtils.rmF()`), also accepting
variadic path arguments.

**Difference to Ruby:** Accepts variadic `(...list)` paths in addition to `(list, options)`.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-safe_unlink  

| Param | Type |
| --- | --- |
| ...list | <code>string</code> \| <code>Array.&lt;string&gt;</code> \| <code>Object</code> | 


**Example**
```js
FileUtils.safeUnlink('a.txt', 'b.txt');
// => ['a.txt', 'b.txt']
```
<a name="FileUtils.removeFile"></a>

### FileUtils.removeFile(path, [force]) &rarr; <code>number</code> \| <code>null</code>
Removes a single file or symbolic link at `path`.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-remove_file  

| Param | Type | Default |
| --- | --- | --- |
| path | <code>string</code> |  | 
| [force] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.removeFile('temp.txt');
// => 1
```
<a name="FileUtils.removeDir"></a>

### FileUtils.removeDir(path, [force]) &rarr; <code>number</code> \| <code>null</code>
Recursively removes the directory entry given by `path`. Throws `ENOTDIR` when `path`
is not a directory unless `force` is `true`.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-remove_dir  

| Param | Type | Default |
| --- | --- | --- |
| path | <code>string</code> |  | 
| [force] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.removeDir('old_dir');
// => 0
```
<a name="FileUtils.removeEntry"></a>

### FileUtils.removeEntry(path, [force]) &rarr; <code>number</code> \| <code>null</code>
Removes the filesystem entry at `path` (recursively if it is a directory).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-remove_entry  

| Param | Type | Default |
| --- | --- | --- |
| path | <code>string</code> |  | 
| [force] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.removeEntry('dir_or_file');
// => 0
```
<a name="FileUtils.removeEntrySecure"></a>

### FileUtils.removeEntrySecure(path, [force]) &rarr; <code>null</code>
Securely removes the entry at `path`, defending against TOCTOU symlink-swap races
when operating inside world-writable directories with the sticky bit set.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-remove_entry_secure  

| Param | Type | Default |
| --- | --- | --- |
| path | <code>string</code> |  | 
| [force] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.removeEntrySecure('/tmp/work_dir');
// => null
```
<a name="FileUtils.rmRf"></a>

### FileUtils.rmRf(file_name, [opt]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Deletes directory recursively including its contents, force=true
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm_rf  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| file_name | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | path(s) to delete recursively |
| [opt] | <code>Object</code> | <code>{}</code> |  |
| [opt.noop] | <code>boolean</code> | <code>false</code> |  |
| [opt.secure] | <code>boolean</code> | <code>false</code> |  |


**Example**
```js
FileUtils.rmRf('/path/to/delete/directory');
```
<a name="FileUtils.rmtree"></a>

### FileUtils.rmtree(list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Deletes directory recursively including its contents, force=true (alias for `FileUtils.rmRf()`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rmtree  

| Param | Type | Default |
| --- | --- | --- |
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 
| [options.secure] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.rmtree('/path/to/delete/directory');
```
<a name="FileUtils.rmR"></a>

### FileUtils.rmR(file_name, [opt]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Deletes directory recursively including its contents, optionally force
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm_r  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| file_name | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | path(s) to delete recursively |
| [opt] | <code>Object</code> |  | options |
| [opt.force] | <code>boolean</code> | <code>false</code> |  |
| [opt.noop] | <code>boolean</code> | <code>false</code> |  |
| [opt.secure] | <code>boolean</code> | <code>false</code> |  |


**Example**
```js
FileUtils.rmR('/path/to/delete/directory', { force: true });

FileUtils.rmR(['/path/to/delete/directory1', '/path/to/delete/directory2'], { force: false });
```
<a name="FileUtils.chmod"></a>

### FileUtils.chmod(mode, list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Changes permissions on the entries in `list` to `mode` (numeric octal or symbolic string).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-chmod  

| Param | Type | Default |
| --- | --- | --- |
| mode | <code>number</code> \| <code>string</code> |  | 
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.chmod(0o644, 'file.txt');
// => ['file.txt']

FileUtils.chmod('u=rwx,go=rx', ['a.sh', 'b.sh']);
// => ['a.sh', 'b.sh']
```
<a name="FileUtils.chmodR"></a>

### FileUtils.chmodR(mode, list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Recursively changes permissions on the entries in `list` and all descendants to `mode`.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-chmod_R  

| Param | Type | Default |
| --- | --- | --- |
| mode | <code>number</code> \| <code>string</code> |  | 
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 
| [options.force] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.chmodR(0o755, 'scripts_dir');
// => ['scripts_dir']
```
<a name="FileUtils.chown"></a>

### FileUtils.chown(user, group, list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Changes the owner (`user`) and group (`group`) on the entries in `list`.

**Difference to Ruby:** `user` and `group` accept numeric UID/GID integers, `-1`, or `null`
(leaving that field unchanged), rather than system user/group name strings.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-chown  

| Param | Type | Default |
| --- | --- | --- |
| user | <code>number</code> \| <code>null</code> |  | 
| group | <code>number</code> \| <code>null</code> |  | 
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.chown(1000, 1000, 'file.txt');
// => ['file.txt']
```
<a name="FileUtils.chownR"></a>

### FileUtils.chownR(user, group, list, [options]) &rarr; <code>Array.&lt;string&gt;</code> \| <code>null</code>
Recursively changes the owner (`user`) and group (`group`) on the entries in `list`
and all descendants.

**Difference to Ruby:** `user` and `group` accept numeric UID/GID integers, `-1`, or `null`
rather than system user/group name strings.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-chown_R  

| Param | Type | Default |
| --- | --- | --- |
| user | <code>number</code> \| <code>null</code> |  | 
| group | <code>number</code> \| <code>null</code> |  | 
| list | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 
| [options.force] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.chownR(1000, null, 'project_dir');
// => ['project_dir']
```
<a name="FileUtils.lnS"></a>

### FileUtils.lnS(src, dest, [options]) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
Creates symbolic link(s) pointing from `dest` to `src`.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-ln_s  

| Param | Type | Default |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| dest | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.force] | <code>boolean</code> | <code>false</code> | 
| [options.relative] | <code>boolean</code> | <code>false</code> | 
| [options.target_directory] | <code>boolean</code> | <code>true</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.lnS('target.txt', 'link.txt');
// => 0

FileUtils.lnS(['a.txt', 'b.txt'], 'dest_dir', { force: true });
// => ['a.txt', 'b.txt']
```
<a name="FileUtils.symlink"></a>

### FileUtils.symlink(src, dest, [options]) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
Creates symbolic link(s) (alias for `FileUtils.lnS()`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-symlink  

| Param | Type | Default |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| dest | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.force] | <code>boolean</code> | <code>false</code> | 
| [options.relative] | <code>boolean</code> | <code>false</code> | 
| [options.target_directory] | <code>boolean</code> | <code>true</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.symlink('target.txt', 'link.txt');
// => 0
```
<a name="FileUtils.lnSf"></a>

### FileUtils.lnSf(src, dest, [options]) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
Creates symbolic link(s), overwriting `dest` if it already exists (`force: true`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-ln_sf  

| Param | Type | Default |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| dest | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.lnSf('target.txt', 'existing_link.txt');
// => 0
```
<a name="FileUtils.lnSr"></a>

### FileUtils.lnSr(src, dest, [options]) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
Creates symbolic link(s) whose targets are computed relative to `dest`.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-ln_sr  

| Param | Type | Default |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| dest | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.force] | <code>boolean</code> | <code>false</code> | 
| [options.target_directory] | <code>boolean</code> | <code>true</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.lnSr('dir_a/target.txt', 'dir_b/link.txt');
// link.txt -> '../dir_a/target.txt'
// => 0
```
<a name="FileUtils.ln"></a>

### FileUtils.ln(src, dest, [options]) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
Creates hard link(s) from `dest` to `src`.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-ln  

| Param | Type | Default |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| dest | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.force] | <code>boolean</code> | <code>false</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.ln('source.txt', 'hardlink.txt');
// => 0
```
<a name="FileUtils.link"></a>

### FileUtils.link(src, dest, [options]) &rarr; <code>number</code> \| <code>Array.&lt;string&gt;</code> \| <code>null</code>
Creates hard link(s) (alias for `FileUtils.ln()`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-link  

| Param | Type | Default |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  | 
| dest | <code>string</code> |  | 
| [options] | <code>Object</code> | <code>{}</code> | 
| [options.force] | <code>boolean</code> | <code>false</code> | 
| [options.noop] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.link('source.txt', 'hardlink.txt');
// => 0
```
<a name="FileUtils.linkEntry"></a>

### FileUtils.linkEntry(src, dest, [dereference_root], [remove_destination]) &rarr; <code>null</code>
Creates a hard link at `dest` pointing to `src`; if `src` is a directory, creates `dest`
and recursively hard-links all descendant entries.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-link_entry  

| Param | Type | Default |
| --- | --- | --- |
| src | <code>string</code> |  | 
| dest | <code>string</code> |  | 
| [dereference_root] | <code>boolean</code> | <code>false</code> | 
| [remove_destination] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
FileUtils.linkEntry('src_dir', 'dest_dir');
// => null
```
<a name="FileUtils.compareFile"></a>

### FileUtils.compareFile(a, b) &rarr; <code>boolean</code>
Returns `true` if files `a` and `b` have identical byte-for-byte contents, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-compare_file  

| Param | Type |
| --- | --- |
| a | <code>string</code> | 
| b | <code>string</code> | 


**Example**
```js
FileUtils.compareFile('a.txt', 'b.txt');
// => true
```
<a name="FileUtils.cmp"></a>

### FileUtils.cmp(a, b) &rarr; <code>boolean</code>
Returns `true` if files `a` and `b` have identical byte-for-byte contents
(alias for `FileUtils.compareFile()`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cmp  

| Param | Type |
| --- | --- |
| a | <code>string</code> | 
| b | <code>string</code> | 


**Example**
```js
FileUtils.cmp('a.txt', 'b.txt');
// => true
```
<a name="FileUtils.isIdentical"></a>

### FileUtils.isIdentical(a, b) &rarr; <code>boolean</code>
Returns `true` if files `a` and `b` have identical byte-for-byte contents
(alias for `FileUtils.compareFile()`).
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-identical-3F  

| Param | Type |
| --- | --- |
| a | <code>string</code> | 
| b | <code>string</code> | 


**Example**
```js
FileUtils.isIdentical('a.txt', 'b.txt');
// => true
```
<a name="FileUtils.compareStream"></a>

### FileUtils.compareStream(a, b) &rarr; <code>boolean</code>
Returns `true` if two synchronous streams have identical byte-for-byte contents, `false` otherwise.
Accepts `Buffer`/`Uint8Array` instances, numeric file descriptors, file path strings, or
objects implementing a synchronous `read(size)` method returning a `Buffer`/`Uint8Array`/`string`/`null`.

**Difference to Ruby:** Node.js `Readable` streams are asynchronous; this method operates
synchronously on buffers, numeric file descriptors, file paths, or sync `{ read(size) }` adapters.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-compare_stream  

| Param | Type |
| --- | --- |
| a | <code>Buffer</code> \| <code>Uint8Array</code> \| <code>number</code> \| <code>string</code> \| <code>Object</code> | 
| b | <code>Buffer</code> \| <code>Uint8Array</code> \| <code>number</code> \| <code>string</code> \| <code>Object</code> | 


**Example**
```js
FileUtils.compareStream(Buffer.from('abc'), Buffer.from('abc'));
// => true
```
<a name="FileUtils.copyStream"></a>

### FileUtils.copyStream(src, dest) &rarr; <code>number</code>
Copies all bytes synchronously from `src` to `dest` and returns the total number of bytes copied.
`src` accepts a `Buffer`/`Uint8Array`, numeric file descriptor, file path string, or sync `{ read(size) }`
object. `dest` accepts a numeric file descriptor, file path string, or sync `{ write(chunk) }` object.

**Difference to Ruby:** Node.js streams are asynchronous; this method operates synchronously on
buffers (readable), numeric file descriptors, file paths, or sync `{ read }` / `{ write }` adapters.

**Returns**: <code>number</code> - total bytes copied  
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-copy_stream  

| Param | Type |
| --- | --- |
| src | <code>Buffer</code> \| <code>Uint8Array</code> \| <code>number</code> \| <code>string</code> \| <code>Object</code> | 
| dest | <code>number</code> \| <code>string</code> \| <code>Object</code> | 


**Example**
```js
const chunks = [];
FileUtils.copyStream(Buffer.from('hello world'), { write: (c) => chunks.push(c) });
// => 11
```
