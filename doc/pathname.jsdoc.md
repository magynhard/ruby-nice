<a name="Pathname"></a>

## Pathname
Pathname represents the name of a file or directory on the filesystem,
but not the file itself.

For Node.js only, does not work inside a browser.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-new  

* [Pathname](#Pathname)
    * [new Pathname(path)](#new_Pathname_new)
    * _instance_
        * [.join(...args)](#Pathname+join) &rarr; [<code>Pathname</code>](#Pathname)
        * [.dirname()](#Pathname+dirname) &rarr; [<code>Pathname</code>](#Pathname)
        * [.basename([suffix])](#Pathname+basename) &rarr; [<code>Pathname</code>](#Pathname)
        * [.extname()](#Pathname+extname) &rarr; <code>string</code>
        * [.sub(pattern, replace)](#Pathname+sub) &rarr; [<code>Pathname</code>](#Pathname)
        * [.subExt(repl)](#Pathname+subExt) &rarr; [<code>Pathname</code>](#Pathname)
        * [.cleanpath([consider_symlink])](#Pathname+cleanpath) &rarr; [<code>Pathname</code>](#Pathname)
        * [.expandPath([default_dir])](#Pathname+expandPath) &rarr; [<code>Pathname</code>](#Pathname)
        * [.realdirpath([basedir])](#Pathname+realdirpath) &rarr; [<code>Pathname</code>](#Pathname)
        * [.realpath([basedir])](#Pathname+realpath) &rarr; [<code>Pathname</code>](#Pathname)
        * [.relativePathFrom(base_directory)](#Pathname+relativePathFrom) &rarr; [<code>Pathname</code>](#Pathname)
        * [.split()](#Pathname+split) &rarr; [<code>Array.&lt;Pathname&gt;</code>](#Pathname)
        * [.parent()](#Pathname+parent) &rarr; [<code>Pathname</code>](#Pathname)
        * [.ascend(fn)](#Pathname+ascend) &rarr; <code>null</code>
        * [.descend(fn)](#Pathname+descend) &rarr; <code>null</code>
        * [.eachFilename(fn)](#Pathname+eachFilename) &rarr; <code>null</code>
        * [.isAbsolute()](#Pathname+isAbsolute) &rarr; <code>boolean</code>
        * [.isRelative()](#Pathname+isRelative) &rarr; <code>boolean</code>
        * [.isRoot()](#Pathname+isRoot) &rarr; <code>boolean</code>
        * [.isMountpoint()](#Pathname+isMountpoint) &rarr; <code>boolean</code>
        * [.isExisting()](#Pathname+isExisting) &rarr; <code>boolean</code>
        * [.isFile()](#Pathname+isFile) &rarr; <code>boolean</code>
        * [.isDirectory()](#Pathname+isDirectory) &rarr; <code>boolean</code>
        * [.isSymlink()](#Pathname+isSymlink) &rarr; <code>boolean</code>
        * [.isEmpty()](#Pathname+isEmpty) &rarr; <code>boolean</code>
        * [.isReadable()](#Pathname+isReadable) &rarr; <code>boolean</code>
        * [.isWritable()](#Pathname+isWritable) &rarr; <code>boolean</code>
        * [.isExecutable()](#Pathname+isExecutable) &rarr; <code>boolean</code>
        * [.isZero()](#Pathname+isZero) &rarr; <code>boolean</code>
        * [.isFnmatch(pattern, [flags])](#Pathname+isFnmatch) &rarr; <code>boolean</code>
        * [.fnmatch(pattern, [flags])](#Pathname+fnmatch) &rarr; <code>boolean</code>
        * [.read([length_or_opt], [offset], [opt])](#Pathname+read) &rarr; <code>string</code> \| <code>Buffer</code>
        * [.binread([length], [offset])](#Pathname+binread) &rarr; <code>Buffer</code> \| <code>null</code>
        * [.write(content, [offset_or_opt], [opt])](#Pathname+write) &rarr; <code>number</code>
        * [.binwrite(content, [offset], [options])](#Pathname+binwrite) &rarr; <code>number</code>
        * [.readlines([sep_or_opt], [opt])](#Pathname+readlines) &rarr; <code>Array.&lt;string&gt;</code>
        * [.eachLine(sep_or_opt_or_fn, [opt_or_fn], [fn])](#Pathname+eachLine) &rarr; <code>null</code>
        * [.getSize()](#Pathname+getSize) &rarr; <code>number</code>
        * [.getSizeOrNull()](#Pathname+getSizeOrNull) &rarr; <code>number</code> \| <code>null</code>
        * [.stat()](#Pathname+stat) &rarr; <code>Fs.Stats</code>
        * [.lstat()](#Pathname+lstat) &rarr; <code>Fs.Stats</code>
        * [.ftype()](#Pathname+ftype) &rarr; <code>string</code>
        * [.atime()](#Pathname+atime) &rarr; <code>Date</code>
        * [.mtime()](#Pathname+mtime) &rarr; <code>Date</code>
        * [.ctime()](#Pathname+ctime) &rarr; <code>Date</code>
        * [.birthtime()](#Pathname+birthtime) &rarr; <code>Date</code>
        * [.chmod(mode)](#Pathname+chmod) &rarr; <code>number</code>
        * [.chown(uid, gid)](#Pathname+chown) &rarr; <code>number</code>
        * [.utime(atime, mtime)](#Pathname+utime) &rarr; <code>number</code>
        * [.lutime(atime, mtime)](#Pathname+lutime) &rarr; <code>number</code>
        * [.truncate(length)](#Pathname+truncate) &rarr; <code>number</code>
        * [.rename(to)](#Pathname+rename) &rarr; <code>number</code>
        * [.unlink()](#Pathname+unlink) &rarr; <code>number</code>
        * [.delete()](#Pathname+delete) &rarr; <code>number</code>
        * [.makeLink(old)](#Pathname+makeLink) &rarr; <code>number</code>
        * [.makeSymlink(old)](#Pathname+makeSymlink) &rarr; <code>number</code>
        * [.readlink()](#Pathname+readlink) &rarr; [<code>Pathname</code>](#Pathname)
        * [.mkdir([mode])](#Pathname+mkdir) &rarr; <code>number</code>
        * [.mkpath()](#Pathname+mkpath) &rarr; [<code>Pathname</code>](#Pathname)
        * [.rmdir()](#Pathname+rmdir) &rarr; <code>number</code>
        * [.rmtree()](#Pathname+rmtree) &rarr; [<code>Pathname</code>](#Pathname)
        * [.children([with_directory])](#Pathname+children) &rarr; [<code>Array.&lt;Pathname&gt;</code>](#Pathname)
        * [.entries()](#Pathname+entries) &rarr; [<code>Array.&lt;Pathname&gt;</code>](#Pathname)
        * [.eachChild(with_directory_or_fn, [fn])](#Pathname+eachChild) &rarr; <code>null</code>
        * [.eachEntry(fn)](#Pathname+eachEntry) &rarr; <code>null</code>
        * [.glob(pattern, [opts])](#Pathname+glob) &rarr; [<code>Array.&lt;Pathname&gt;</code>](#Pathname)
        * [.find(fn)](#Pathname+find) &rarr; <code>null</code>
        * [.toS()](#Pathname+toS) &rarr; <code>string</code>
        * [.toPath()](#Pathname+toPath) &rarr; <code>string</code>
        * [.isEqual(other)](#Pathname+isEqual) &rarr; <code>boolean</code>
        * [.isBlockdev()](#Pathname+isBlockdev) &rarr; <code>boolean</code>
        * [.isChardev()](#Pathname+isChardev) &rarr; <code>boolean</code>
        * [.isPipe()](#Pathname+isPipe) &rarr; <code>boolean</code>
        * [.isSocket()](#Pathname+isSocket) &rarr; <code>boolean</code>
        * [.isOwned()](#Pathname+isOwned) &rarr; <code>boolean</code>
        * [.isGrpowned()](#Pathname+isGrpowned) &rarr; <code>boolean</code>
        * [.isSetuid()](#Pathname+isSetuid) &rarr; <code>boolean</code>
        * [.isSetgid()](#Pathname+isSetgid) &rarr; <code>boolean</code>
        * [.isSticky()](#Pathname+isSticky) &rarr; <code>boolean</code>
        * [.isReadableReal()](#Pathname+isReadableReal) &rarr; <code>boolean</code>
        * [.isWritableReal()](#Pathname+isWritableReal) &rarr; <code>boolean</code>
        * [.isExecutableReal()](#Pathname+isExecutableReal) &rarr; <code>boolean</code>
        * [.isWorldReadable()](#Pathname+isWorldReadable) &rarr; <code>number</code> \| <code>null</code>
        * [.isWorldWritable()](#Pathname+isWorldWritable) &rarr; <code>number</code> \| <code>null</code>
    * _static_
        * [.new(path)](#Pathname.new) &rarr; [<code>Pathname</code>](#Pathname)
        * [.pwd()](#Pathname.pwd) &rarr; [<code>Pathname</code>](#Pathname)
        * [.getwd()](#Pathname.getwd) &rarr; [<code>Pathname</code>](#Pathname)
        * [.glob(pattern, [opts], [base])](#Pathname.glob) &rarr; [<code>Array.&lt;Pathname&gt;</code>](#Pathname)
        * [.mktmpdir([prefix_suffix], [tmpdir], [fn])](#Pathname.mktmpdir) &rarr; [<code>Pathname</code>](#Pathname) \| <code>\*</code>

<a name="new_Pathname_new"></a>

### new Pathname(path)
Creates a new `Pathname` instance from a string or `Pathname`.


| Param | Type |
| --- | --- |
| path | <code>string</code> \| [<code>Pathname</code>](#Pathname) | 


**Example**
```js
const pn = new Pathname('/usr/bin/ruby');
pn.toS(); // => '/usr/bin/ruby'
```
<a name="Pathname+join"></a>

### pathname.join(...args) &rarr; [<code>Pathname</code>](#Pathname)
Joins the given pathnames onto `this`, returning a new `Pathname`.

If any argument is an absolute path, it replaces the preceding accumulated path.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-join  

| Param | Type |
| --- | --- |
| ...args | <code>string</code> \| [<code>Pathname</code>](#Pathname) | 


**Example**
```js
new Pathname('/usr').join('bin', 'ruby').toS(); // => '/usr/bin/ruby'
new Pathname('/usr').join('/bin', 'ruby').toS(); // => '/bin/ruby'
```
<a name="Pathname+dirname"></a>

### pathname.dirname() &rarr; [<code>Pathname</code>](#Pathname)
Returns the directory portion of the path as a new `Pathname`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-dirname  

**Example**
```js
new Pathname('/usr/bin/ruby').dirname().toS(); // => '/usr/bin'
```
<a name="Pathname+basename"></a>

### pathname.basename([suffix]) &rarr; [<code>Pathname</code>](#Pathname)
Returns the last component of the path as a new `Pathname`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-basename  

| Param | Type |
| --- | --- |
| [suffix] | <code>string</code> | 


**Example**
```js
new Pathname('/usr/bin/ruby.exe').basename('.exe').toS(); // => 'ruby'
```
<a name="Pathname+extname"></a>

### pathname.extname() &rarr; <code>string</code>
Returns the file extension (from the last period in the basename) as a string.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-extname  

**Example**
```js
new Pathname('archive.tar.gz').extname(); // => '.gz'
```
<a name="Pathname+sub"></a>

### pathname.sub(pattern, replace) &rarr; [<code>Pathname</code>](#Pathname)
Returns a new `Pathname` with `pattern` replaced by `replace`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-sub  

| Param | Type |
| --- | --- |
| pattern | <code>string</code> \| <code>RegExp</code> | 
| replace | <code>string</code> \| <code>function</code> | 


**Example**
```js
new Pathname('a/b/c.txt').sub(/\.txt$/, '.md').toS(); // => 'a/b/c.md'
```
<a name="Pathname+subExt"></a>

### pathname.subExt(repl) &rarr; [<code>Pathname</code>](#Pathname)
Returns a new `Pathname` with the extension replaced by `repl`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-sub_ext  

| Param | Type |
| --- | --- |
| repl | <code>string</code> | 


**Example**
```js
new Pathname('a/b.txt').subExt('.md').toS(); // => 'a/b.md'
new Pathname('.profile').subExt('.bak').toS(); // => '.profile.bak'
```
<a name="Pathname+cleanpath"></a>

### pathname.cleanpath([consider_symlink]) &rarr; [<code>Pathname</code>](#Pathname)
Returns a lexically cleaned `Pathname` with redundant `.`, `..`, and `/` segments removed.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-cleanpath  

| Param | Type | Default |
| --- | --- | --- |
| [consider_symlink] | <code>boolean</code> | <code>false</code> | 


**Example**
```js
new Pathname('a/./b/../c//d/').cleanpath().toS(); // => 'a/c/d'
```
<a name="Pathname+expandPath"></a>

### pathname.expandPath([default_dir]) &rarr; [<code>Pathname</code>](#Pathname)
Converts the pathname to an absolute `Pathname`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-expand_path  

| Param | Type |
| --- | --- |
| [default_dir] | <code>string</code> \| [<code>Pathname</code>](#Pathname) | 


**Example**
```js
new Pathname('foo/bar').expandPath('/tmp').toS(); // => '/tmp/foo/bar'
```
<a name="Pathname+realdirpath"></a>

### pathname.realdirpath([basedir]) &rarr; [<code>Pathname</code>](#Pathname)
Returns the real (absolute) `Pathname`, resolving symlinks for existing prefix
components even if the final component does not yet exist.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-realdirpath  

| Param | Type |
| --- | --- |
| [basedir] | <code>string</code> \| [<code>Pathname</code>](#Pathname) | 


**Example**
```js
new Pathname('new_file.txt').realdirpath('/tmp').toS();
```
<a name="Pathname+realpath"></a>

### pathname.realpath([basedir]) &rarr; [<code>Pathname</code>](#Pathname)
Returns the real (absolute) `Pathname` in the actual filesystem, resolving all symlinks.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-realpath  

| Param | Type |
| --- | --- |
| [basedir] | <code>string</code> \| [<code>Pathname</code>](#Pathname) | 


**Example**
```js
new Pathname('link.txt').realpath('/tmp').toS();
```
<a name="Pathname+relativePathFrom"></a>

### pathname.relativePathFrom(base_directory) &rarr; [<code>Pathname</code>](#Pathname)
Returns a relative `Pathname` from `base_directory` to `this`.

Throws `ArgumentError` if one path is absolute and the other is relative, or if
they have different root prefixes.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-relative_path_from  

| Param | Type |
| --- | --- |
| base_directory | <code>string</code> \| [<code>Pathname</code>](#Pathname) | 


**Example**
```js
new Pathname('/a/b/c').relativePathFrom(new Pathname('/a')).toS(); // => 'b/c'
new Pathname('/a').relativePathFrom(new Pathname('/a/b/c')).toS(); // => '../..'
```
<a name="Pathname+split"></a>

### pathname.split() &rarr; [<code>Array.&lt;Pathname&gt;</code>](#Pathname)
Returns a two-element array `[dirname, basename]` of `Pathname` objects.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-split  

**Example**
```js
new Pathname('/a/b').split().map(p => p.toS()); // => ['/a', 'b']
```
<a name="Pathname+parent"></a>

### pathname.parent() &rarr; [<code>Pathname</code>](#Pathname)
Returns the parent directory as a `Pathname`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-parent  

**Example**
```js
new Pathname('/a/b').parent().toS(); // => '/a'
new Pathname('/').parent().toS(); // => '/'
```
<a name="Pathname+ascend"></a>

### pathname.ascend(fn) &rarr; <code>null</code>
Iterates over each ancestor pathname from `this` up to the root, calling `fn(pathname)`.
Returning `false` from `fn` breaks iteration early.

**Difference to Ruby:** Requires a callback function.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-ascend  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
const list = [];
new Pathname('/a/b').ascend((p) => { list.push(p.toS()); });
// list => ['/a/b', '/a', '/']
```
<a name="Pathname+descend"></a>

### pathname.descend(fn) &rarr; <code>null</code>
Iterates over each pathname from the root down to `this`, calling `fn(pathname)`.
Returning `false` from `fn` breaks iteration early.

**Difference to Ruby:** Requires a callback function.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-descend  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
const list = [];
new Pathname('/a/b').descend((p) => { list.push(p.toS()); });
// list => ['/', '/a', '/a/b']
```
<a name="Pathname+eachFilename"></a>

### pathname.eachFilename(fn) &rarr; <code>null</code>
Iterates over each filename component of the path as a string.
Returning `false` from `fn` breaks iteration early.

**Difference to Ruby:** Requires a callback function.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-each_filename  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
const names = [];
new Pathname('/a/b/c').eachFilename((name) => { names.push(name); });
// names => ['a', 'b', 'c']
```
<a name="Pathname+isAbsolute"></a>

### pathname.isAbsolute() &rarr; <code>boolean</code>
Returns `true` if the path is absolute, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-absolute-3F  

**Example**
```js
new Pathname('/a/b').isAbsolute(); // => true
new Pathname('a/b').isAbsolute(); // => false
```
<a name="Pathname+isRelative"></a>

### pathname.isRelative() &rarr; <code>boolean</code>
Returns `true` if the path is relative, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-relative-3F  

**Example**
```js
new Pathname('a/b').isRelative(); // => true
new Pathname('/a/b').isRelative(); // => false
```
<a name="Pathname+isRoot"></a>

### pathname.isRoot() &rarr; <code>boolean</code>
Returns `true` if the path is a root directory (`/` or `C:/`), `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-root-3F  

**Example**
```js
new Pathname('/').isRoot(); // => true
new Pathname('/..').isRoot(); // => false
```
<a name="Pathname+isMountpoint"></a>

### pathname.isMountpoint() &rarr; <code>boolean</code>
Returns `true` if `this` is a mountpoint, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-mountpoint-3F  

**Example**
```js
new Pathname('/').isMountpoint(); // => true
```
<a name="Pathname+isExisting"></a>

### pathname.isExisting() &rarr; <code>boolean</code>
Returns `true` if the path exists on the filesystem.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-exist-3F  

**Example**
```js
new Pathname('/tmp').isExisting(); // => true
```
<a name="Pathname+isFile"></a>

### pathname.isFile() &rarr; <code>boolean</code>
Returns `true` if the path exists and is a regular file.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-file-3F  

**Example**
```js
new Pathname('file.txt').isFile();
```
<a name="Pathname+isDirectory"></a>

### pathname.isDirectory() &rarr; <code>boolean</code>
Returns `true` if the path exists and is a directory.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-directory-3F  

**Example**
```js
new Pathname('/tmp').isDirectory(); // => true
```
<a name="Pathname+isSymlink"></a>

### pathname.isSymlink() &rarr; <code>boolean</code>
Returns `true` if the path is a symbolic link.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-symlink-3F  

**Example**
```js
new Pathname('link.txt').isSymlink();
```
<a name="Pathname+isEmpty"></a>

### pathname.isEmpty() &rarr; <code>boolean</code>
Returns `true` if the path is an empty directory or an empty file.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-empty-3F  

**Example**
```js
new Pathname('empty.txt').isEmpty(); // => true
```
<a name="Pathname+isReadable"></a>

### pathname.isReadable() &rarr; <code>boolean</code>
Returns `true` if the path is readable by the effective user.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-readable-3F  

**Example**
```js
new Pathname('file.txt').isReadable();
```
<a name="Pathname+isWritable"></a>

### pathname.isWritable() &rarr; <code>boolean</code>
Returns `true` if the path is writable by the effective user.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-writable-3F  

**Example**
```js
new Pathname('file.txt').isWritable();
```
<a name="Pathname+isExecutable"></a>

### pathname.isExecutable() &rarr; <code>boolean</code>
Returns `true` if the path is executable by the effective user.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-executable-3F  

**Example**
```js
new Pathname('/bin/sh').isExecutable();
```
<a name="Pathname+isZero"></a>

### pathname.isZero() &rarr; <code>boolean</code>
Returns `true` if the path exists and has zero size (and is not a directory).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-zero-3F  

**Example**
```js
new Pathname('empty.txt').isZero();
```
<a name="Pathname+isFnmatch"></a>

### pathname.isFnmatch(pattern, [flags]) &rarr; <code>boolean</code>
Returns `true` if `this` matches `pattern` according to `File.fnmatch`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-fnmatch-3F  

| Param | Type | Default |
| --- | --- | --- |
| pattern | <code>string</code> |  | 
| [flags] | <code>number</code> | <code>0</code> | 


**Example**
```js
new Pathname('notes.txt').isFnmatch('*.txt'); // => true
```
<a name="Pathname+fnmatch"></a>

### pathname.fnmatch(pattern, [flags]) &rarr; <code>boolean</code>
Returns `true` if `this` matches `pattern` (alias of [isFnmatch](#Pathname+isFnmatch)).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-fnmatch  

| Param | Type | Default |
| --- | --- | --- |
| pattern | <code>string</code> |  | 
| [flags] | <code>number</code> | <code>0</code> | 


**Example**
```js
new Pathname('notes.txt').fnmatch('*.txt'); // => true
```
<a name="Pathname+read"></a>

### pathname.read([length_or_opt], [offset], [opt]) &rarr; <code>string</code> \| <code>Buffer</code>
Reads the file contents as a string (or `Buffer` when `{ encoding: 'buffer' }` is passed).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-read  

| Param | Type |
| --- | --- |
| [length_or_opt] | <code>number</code> \| <code>Object</code> \| <code>null</code> | 
| [offset] | <code>number</code> \| <code>null</code> | 
| [opt] | <code>Object</code> | 


**Example**
```js
new Pathname('hello.txt').read(); // => 'hello world'
```
<a name="Pathname+binread"></a>

### pathname.binread([length], [offset]) &rarr; <code>Buffer</code> \| <code>null</code>
Reads binary bytes from the file.

**Difference to Ruby:** Returns a Node.js `Buffer` instead of an ASCII-8BIT `String`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-binread  

| Param | Type |
| --- | --- |
| [length] | <code>number</code> \| <code>null</code> | 
| [offset] | <code>number</code> \| <code>null</code> | 


**Example**
```js
new Pathname('data.bin').binread(4, 0);
```
<a name="Pathname+write"></a>

### pathname.write(content, [offset_or_opt], [opt]) &rarr; <code>number</code>
Writes `content` to the file and returns the number of bytes written.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-write  

| Param | Type |
| --- | --- |
| content | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> | 
| [offset_or_opt] | <code>number</code> \| <code>Object</code> \| <code>null</code> | 
| [opt] | <code>Object</code> | 


**Example**
```js
new Pathname('hello.txt').write('hello'); // => 5
```
<a name="Pathname+binwrite"></a>

### pathname.binwrite(content, [offset], [options]) &rarr; <code>number</code>
Writes binary `content` to the file and returns the number of bytes written.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-binwrite  

| Param | Type |
| --- | --- |
| content | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> | 
| [offset] | <code>number</code> \| <code>Object</code> \| <code>null</code> | 
| [options] | <code>Object</code> | 


**Example**
```js
new Pathname('data.bin').binwrite('abc'); // => 3
```
<a name="Pathname+readlines"></a>

### pathname.readlines([sep_or_opt], [opt]) &rarr; <code>Array.&lt;string&gt;</code>
Reads all lines of the file into an array of strings.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-readlines  

| Param | Type | Default |
| --- | --- | --- |
| [sep_or_opt] | <code>string</code> \| <code>null</code> \| <code>Object</code> | <code>&quot;&#x27;\\n&#x27;&quot;</code> | 
| [opt] | <code>Object</code> |  | 


**Example**
```js
new Pathname('lines.txt').readlines({ chomp: true });
```
<a name="Pathname+eachLine"></a>

### pathname.eachLine(sep_or_opt_or_fn, [opt_or_fn], [fn]) &rarr; <code>null</code>
Iterates over each line in the file, invoking `fn(line)`. Returning `false` stops early.

**Difference to Ruby:** Requires a callback function.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-each_line  

| Param | Type |
| --- | --- |
| sep_or_opt_or_fn | <code>string</code> \| <code>null</code> \| <code>Object</code> \| <code>function</code> | 
| [opt_or_fn] | <code>Object</code> \| <code>function</code> | 
| [fn] | <code>function</code> | 


**Example**
```js
new Pathname('lines.txt').eachLine((line) => { console.log(line); });
```
<a name="Pathname+getSize"></a>

### pathname.getSize() &rarr; <code>number</code>
Returns the size of the file in bytes.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-size  

**Example**
```js
new Pathname('file.txt').getSize(); // => 24
```
<a name="Pathname+getSizeOrNull"></a>

### pathname.getSizeOrNull() &rarr; <code>number</code> \| <code>null</code>
Returns the size of the file in bytes, or `null` if missing or zero bytes.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-size-3F  

**Example**
```js
new Pathname('empty.txt').getSizeOrNull(); // => null
```
<a name="Pathname+stat"></a>

### pathname.stat() &rarr; <code>Fs.Stats</code>
Returns an `fs.Stats` object for this path (following symbolic links).

**Difference to Ruby:** Returns a Node.js `fs.Stats` object instead of `File::Stat`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-stat  

**Example**
```js
new Pathname('file.txt').stat().isFile(); // => true
```
<a name="Pathname+lstat"></a>

### pathname.lstat() &rarr; <code>Fs.Stats</code>
Returns an `fs.Stats` object for this path without following symbolic links.

**Difference to Ruby:** Returns a Node.js `fs.Stats` object instead of `File::Stat`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-lstat  

**Example**
```js
new Pathname('link.txt').lstat().isSymbolicLink(); // => true
```
<a name="Pathname+ftype"></a>

### pathname.ftype() &rarr; <code>string</code>
Returns the file type string (`'file'`, `'directory'`, `'link'`, etc.).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-ftype  

**Example**
```js
new Pathname('file.txt').ftype(); // => 'file'
```
<a name="Pathname+atime"></a>

### pathname.atime() &rarr; <code>Date</code>
Returns the last access time as a `Date`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-atime  

**Example**
```js
new Pathname('file.txt').atime(); // => Date
```
<a name="Pathname+mtime"></a>

### pathname.mtime() &rarr; <code>Date</code>
Returns the last modification time as a `Date`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-mtime  

**Example**
```js
new Pathname('file.txt').mtime(); // => Date
```
<a name="Pathname+ctime"></a>

### pathname.ctime() &rarr; <code>Date</code>
Returns the status change time as a `Date`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-ctime  

**Example**
```js
new Pathname('file.txt').ctime(); // => Date
```
<a name="Pathname+birthtime"></a>

### pathname.birthtime() &rarr; <code>Date</code>
Returns the birth time as a `Date`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-birthtime  

**Example**
```js
new Pathname('file.txt').birthtime(); // => Date
```
<a name="Pathname+chmod"></a>

### pathname.chmod(mode) &rarr; <code>number</code>
Changes permission bits of the file, returning `1`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-chmod  

| Param | Type |
| --- | --- |
| mode | <code>number</code> | 


**Example**
```js
new Pathname('file.txt').chmod(0o644); // => 1
```
<a name="Pathname+chown"></a>

### pathname.chown(uid, gid) &rarr; <code>number</code>
Changes owner and group IDs of the file, returning `1`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-chown  

| Param | Type |
| --- | --- |
| uid | <code>number</code> \| <code>null</code> | 
| gid | <code>number</code> \| <code>null</code> | 


**Example**
```js
new Pathname('file.txt').chown(null, null); // => 1
```
<a name="Pathname+utime"></a>

### pathname.utime(atime, mtime) &rarr; <code>number</code>
Updates access and modification times of the file, returning `1`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-utime  

| Param | Type |
| --- | --- |
| atime | <code>Date</code> \| <code>number</code> \| <code>null</code> | 
| mtime | <code>Date</code> \| <code>number</code> \| <code>null</code> | 


**Example**
```js
new Pathname('file.txt').utime(new Date(), new Date()); // => 1
```
<a name="Pathname+lutime"></a>

### pathname.lutime(atime, mtime) &rarr; <code>number</code>
Updates access and modification times without following symlinks, returning `1`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-lutime  

| Param | Type |
| --- | --- |
| atime | <code>Date</code> \| <code>number</code> \| <code>null</code> | 
| mtime | <code>Date</code> \| <code>number</code> \| <code>null</code> | 


**Example**
```js
new Pathname('link.txt').lutime(new Date(), new Date()); // => 1
```
<a name="Pathname+truncate"></a>

### pathname.truncate(length) &rarr; <code>number</code>
Truncates the file to `length` bytes, returning `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-truncate  

| Param | Type |
| --- | --- |
| length | <code>number</code> | 


**Example**
```js
new Pathname('file.txt').truncate(5); // => 0
```
<a name="Pathname+rename"></a>

### pathname.rename(to) &rarr; <code>number</code>
Renames the file or directory to `to`, returning `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-rename  

| Param | Type |
| --- | --- |
| to | <code>string</code> \| [<code>Pathname</code>](#Pathname) | 


**Example**
```js
new Pathname('old.txt').rename('new.txt'); // => 0
```
<a name="Pathname+unlink"></a>

### pathname.unlink() &rarr; <code>number</code>
Unlinks the file or removes an empty directory.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-unlink  

**Example**
```js
new Pathname('temp.txt').unlink(); // => 1
```
<a name="Pathname+delete"></a>

### pathname.delete() &rarr; <code>number</code>
Deletes the file or empty directory (alias of [unlink](#Pathname+unlink)).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-delete  

**Example**
```js
new Pathname('temp.txt').delete(); // => 1
```
<a name="Pathname+makeLink"></a>

### pathname.makeLink(old) &rarr; <code>number</code>
Creates a hard link at `this` pointing to `old`, returning `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-make_link  

| Param | Type |
| --- | --- |
| old | <code>string</code> \| [<code>Pathname</code>](#Pathname) | 


**Example**
```js
new Pathname('hardlink.txt').makeLink('target.txt'); // => 0
```
<a name="Pathname+makeSymlink"></a>

### pathname.makeSymlink(old) &rarr; <code>number</code>
Creates a symbolic link at `this` pointing to `old`, returning `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-make_symlink  

| Param | Type |
| --- | --- |
| old | <code>string</code> \| [<code>Pathname</code>](#Pathname) | 


**Example**
```js
new Pathname('link.txt').makeSymlink('target.txt'); // => 0
```
<a name="Pathname+readlink"></a>

### pathname.readlink() &rarr; [<code>Pathname</code>](#Pathname)
Reads the target of the symbolic link as a new `Pathname`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-readlink  

**Example**
```js
new Pathname('link.txt').readlink().toS(); // => 'target.txt'
```
<a name="Pathname+mkdir"></a>

### pathname.mkdir([mode]) &rarr; <code>number</code>
Creates a single directory at `this`, returning `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-mkdir  

| Param | Type | Default |
| --- | --- | --- |
| [mode] | <code>number</code> | <code>0o777</code> | 


**Example**
```js
new Pathname('new_dir').mkdir(0o755); // => 0
```
<a name="Pathname+mkpath"></a>

### pathname.mkpath() &rarr; [<code>Pathname</code>](#Pathname)
Recursively creates this directory and any missing parent directories, returning `this`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-mkpath  

**Example**
```js
new Pathname('a/b/c').mkpath(); // => Pathname('a/b/c')
```
<a name="Pathname+rmdir"></a>

### pathname.rmdir() &rarr; <code>number</code>
Removes this empty directory, returning `0`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-rmdir  

**Example**
```js
new Pathname('empty_dir').rmdir(); // => 0
```
<a name="Pathname+rmtree"></a>

### pathname.rmtree() &rarr; [<code>Pathname</code>](#Pathname)
Recursively removes this directory tree, returning `this`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-rmtree  

**Example**
```js
new Pathname('old_dir').rmtree(); // => Pathname('old_dir')
```
<a name="Pathname+children"></a>

### pathname.children([with_directory]) &rarr; [<code>Array.&lt;Pathname&gt;</code>](#Pathname)
Returns an array of child `Pathname` objects in this directory (excluding `.` and `..`).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-children  

| Param | Type | Default |
| --- | --- | --- |
| [with_directory] | <code>boolean</code> | <code>true</code> | 


**Example**
```js
new Pathname('/tmp/dir').children();
new Pathname('/tmp/dir').children(false);
```
<a name="Pathname+entries"></a>

### pathname.entries() &rarr; [<code>Array.&lt;Pathname&gt;</code>](#Pathname)
Returns an array of entry `Pathname` objects in this directory (including `.` and `..`).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-entries  

**Example**
```js
new Pathname('/tmp/dir').entries().map(p => p.toS()); // => ['.', '..', ...]
```
<a name="Pathname+eachChild"></a>

### pathname.eachChild(with_directory_or_fn, [fn]) &rarr; <code>null</code>
Iterates over each child `Pathname` in this directory (excluding `.` and `..`).
Returning `false` from `fn` breaks iteration early.

**Difference to Ruby:** Requires a callback function.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-each_child  

| Param | Type |
| --- | --- |
| with_directory_or_fn | <code>boolean</code> \| <code>function</code> | 
| [fn] | <code>function</code> | 


**Example**
```js
new Pathname('/tmp/dir').eachChild((child) => { console.log(child.toS()); });
```
<a name="Pathname+eachEntry"></a>

### pathname.eachEntry(fn) &rarr; <code>null</code>
Iterates over each entry `Pathname` in this directory (including `.` and `..`).
Returning `false` from `fn` breaks iteration early.

**Difference to Ruby:** Requires a callback function.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-each_entry  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
new Pathname('/tmp/dir').eachEntry((entry) => { console.log(entry.toS()); });
```
<a name="Pathname+glob"></a>

### pathname.glob(pattern, [opts]) &rarr; [<code>Array.&lt;Pathname&gt;</code>](#Pathname)
Expands `pattern` relative to `this` directory and returns matching `Pathname` objects.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-glob  

| Param | Type | Default |
| --- | --- | --- |
| pattern | <code>string</code> \| [<code>Pathname</code>](#Pathname) \| <code>Array.&lt;(string\|Pathname)&gt;</code> |  | 
| [opts] | <code>number</code> \| <code>Object</code> \| <code>null</code> | <code></code> | 


**Example**
```js
new Pathname('/tmp/dir').glob('**' + '/*.txt');
```
<a name="Pathname+find"></a>

### pathname.find(fn) &rarr; <code>null</code>
Recursively traverses this pathname and its descendants, calling `fn(pathname)`.
Returning `false` from `fn` stops traversal early.

**Difference to Ruby:** Requires a callback function.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-find  

| Param | Type |
| --- | --- |
| fn | <code>function</code> | 


**Example**
```js
new Pathname('/tmp/dir').find((p) => { console.log(p.toS()); });
```
<a name="Pathname+toS"></a>

### pathname.toS() &rarr; <code>string</code>
Returns the string representation of this `Pathname`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-to_s  

**Example**
```js
new Pathname('/a/b').toS(); // => '/a/b'
```
<a name="Pathname+toPath"></a>

### pathname.toPath() &rarr; <code>string</code>
Returns the path string of this `Pathname` (alias of [toS](#Pathname+toS)).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-to_path  

**Example**
```js
new Pathname('/a/b').toPath(); // => '/a/b'
```
<a name="Pathname+isEqual"></a>

### pathname.isEqual(other) &rarr; <code>boolean</code>
Returns `true` if `other` is a `Pathname` with the exact same path string.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-3D-3D  

| Param | Type |
| --- | --- |
| other | <code>\*</code> | 


**Example**
```js
new Pathname('/a/b').isEqual(new Pathname('/a/b')); // => true
new Pathname('/a/b').isEqual('/a/b'); // => false
```
<a name="Pathname+isBlockdev"></a>

### pathname.isBlockdev() &rarr; <code>boolean</code>
Returns `true` if the path is a block special device.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-blockdev-3F  

**Example**
```js
new Pathname('/dev/null').isBlockdev(); // => false
```
<a name="Pathname+isChardev"></a>

### pathname.isChardev() &rarr; <code>boolean</code>
Returns `true` if the path is a character special device.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-chardev-3F  

**Example**
```js
new Pathname('/dev/null').isChardev(); // => true (on POSIX)
```
<a name="Pathname+isPipe"></a>

### pathname.isPipe() &rarr; <code>boolean</code>
Returns `true` if the path is a FIFO (named pipe).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-pipe-3F  

**Example**
```js
new Pathname('my.pipe').isPipe();
```
<a name="Pathname+isSocket"></a>

### pathname.isSocket() &rarr; <code>boolean</code>
Returns `true` if the path is a Unix socket.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-socket-3F  

**Example**
```js
new Pathname('app.sock').isSocket();
```
<a name="Pathname+isOwned"></a>

### pathname.isOwned() &rarr; <code>boolean</code>
Returns `true` if the path is owned by the effective user ID of this process.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-owned-3F  

**Example**
```js
new Pathname('file.txt').isOwned(); // => true
```
<a name="Pathname+isGrpowned"></a>

### pathname.isGrpowned() &rarr; <code>boolean</code>
Returns `true` if the path's group ID matches the effective group ID of this process.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-grpowned-3F  

**Example**
```js
new Pathname('file.txt').isGrpowned(); // => true
```
<a name="Pathname+isSetuid"></a>

### pathname.isSetuid() &rarr; <code>boolean</code>
Returns `true` if the path has the set-user-ID bit set.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-setuid-3F  

**Example**
```js
new Pathname('file.txt').isSetuid(); // => false
```
<a name="Pathname+isSetgid"></a>

### pathname.isSetgid() &rarr; <code>boolean</code>
Returns `true` if the path has the set-group-ID bit set.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-setgid-3F  

**Example**
```js
new Pathname('file.txt').isSetgid(); // => false
```
<a name="Pathname+isSticky"></a>

### pathname.isSticky() &rarr; <code>boolean</code>
Returns `true` if the path has the sticky bit set.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-sticky-3F  

**Example**
```js
new Pathname('/tmp').isSticky(); // => true (on POSIX)
```
<a name="Pathname+isReadableReal"></a>

### pathname.isReadableReal() &rarr; <code>boolean</code>
Returns `true` if the path is readable by the real user ID.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-readable_real-3F  

**Example**
```js
new Pathname('file.txt').isReadableReal();
```
<a name="Pathname+isWritableReal"></a>

### pathname.isWritableReal() &rarr; <code>boolean</code>
Returns `true` if the path is writable by the real user ID.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-writable_real-3F  

**Example**
```js
new Pathname('file.txt').isWritableReal();
```
<a name="Pathname+isExecutableReal"></a>

### pathname.isExecutableReal() &rarr; <code>boolean</code>
Returns `true` if the path is executable by the real user ID.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-executable_real-3F  

**Example**
```js
new Pathname('/bin/sh').isExecutableReal();
```
<a name="Pathname+isWorldReadable"></a>

### pathname.isWorldReadable() &rarr; <code>number</code> \| <code>null</code>
Returns permission bit `0o004` if the path is readable by others, or `null` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-world_readable-3F  

**Example**
```js
new Pathname('world_readable.txt').isWorldReadable(); // => 4
```
<a name="Pathname+isWorldWritable"></a>

### pathname.isWorldWritable() &rarr; <code>number</code> \| <code>null</code>
Returns permission bit `0o002` if the path is writable by others, or `null` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-i-world_writable-3F  

**Example**
```js
new Pathname('private.txt').isWorldWritable(); // => null
```
<a name="Pathname.new"></a>

### Pathname.new(path) &rarr; [<code>Pathname</code>](#Pathname)
Creates a new `Pathname` instance (Ruby-idiomatic factory alias for `new Pathname(path)`).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-new  

| Param | Type |
| --- | --- |
| path | <code>string</code> \| [<code>Pathname</code>](#Pathname) | 


**Example**
```js
const pn = Pathname.new('/usr/bin/ruby');
pn.basename().toS(); // => 'ruby'
```
<a name="Pathname.pwd"></a>

### Pathname.pwd() &rarr; [<code>Pathname</code>](#Pathname)
Returns the current working directory as a `Pathname`.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-pwd  

**Example**
```js
Pathname.pwd().toS(); // => '/home/user/project'
```
<a name="Pathname.getwd"></a>

### Pathname.getwd() &rarr; [<code>Pathname</code>](#Pathname)
Returns the current working directory as a `Pathname` (alias of [pwd](#Pathname.pwd)).
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-getwd  

**Example**
```js
Pathname.getwd().toS(); // => '/home/user/project'
```
<a name="Pathname.glob"></a>

### Pathname.glob(pattern, [opts], [base]) &rarr; [<code>Array.&lt;Pathname&gt;</code>](#Pathname)
Expands `pattern` (a string or array of strings) and returns an array of matching `Pathname` objects.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-glob  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| pattern | <code>string</code> \| [<code>Pathname</code>](#Pathname) \| <code>Array.&lt;(string\|Pathname)&gt;</code> |  |  |
| [opts] | <code>number</code> \| <code>Object</code> \| <code>null</code> | <code></code> | `File.FNM_*` flags bitmask or glob options object |
| [base] | <code>string</code> \| [<code>Pathname</code>](#Pathname) \| <code>null</code> | <code>null</code> | base directory |


**Example**
```js
Pathname.glob('*.js', null, '/path/to/dir');
// => [Pathname('index.js'), ...]
```
<a name="Pathname.mktmpdir"></a>

### Pathname.mktmpdir([prefix_suffix], [tmpdir], [fn]) &rarr; [<code>Pathname</code>](#Pathname) \| <code>\*</code>
Creates a temporary directory and returns its `Pathname`, or yields it to `fn` and
removes the directory tree automatically when `fn` finishes.
**See**: https://docs.ruby-lang.org/en/4.0/Pathname.html#method-c-mktmpdir  

| Param | Type | Default |
| --- | --- | --- |
| [prefix_suffix] | <code>string</code> \| <code>Array.&lt;string&gt;</code> \| <code>function</code> \| <code>null</code> | <code>null</code> | 
| [tmpdir] | <code>string</code> \| [<code>Pathname</code>](#Pathname) \| <code>function</code> \| <code>null</code> | <code>null</code> | 
| [fn] | <code>function</code> | <code></code> | 


**Example**
```js
Pathname.mktmpdir('work-', (dir) => {
    dir.join('hello.txt').write('world');
    return dir.join('hello.txt').read();
}); // => 'world'
```
