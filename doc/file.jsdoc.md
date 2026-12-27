<a name="File"></a>

## File
File class port of ruby

For Node.js only, does not work inside a browser.

* [File](#File)
    * [.FNM_NOESCAPE](#File.FNM_NOESCAPE) : <code>number</code>
    * [.FNM_PATHNAME](#File.FNM_PATHNAME) : <code>number</code>
    * [.FNM_DOTMATCH](#File.FNM_DOTMATCH) : <code>number</code>
    * [.FNM_CASEFOLD](#File.FNM_CASEFOLD) : <code>number</code>
    * [.FNM_EXTGLOB](#File.FNM_EXTGLOB) : <code>number</code>
    * [.FNM_SYSCASE](#File.FNM_SYSCASE) : <code>number</code>
    * [.delete(...file_name)](#File.delete) &rarr; <code>number</code>
    * [.getAbsolutePath(file_name, [dir_string])](#File.getAbsolutePath) &rarr; <code>string</code>
    * [.getAccessTime(file_name)](#File.getAccessTime) &rarr; <code>Date</code>
    * [.getBasename(file_name, [suffix])](#File.getBasename) &rarr; <code>string</code>
    * [.getBirthTime(file_name)](#File.getBirthTime) &rarr; <code>Date</code>
    * [.getDirname(file_name)](#File.getDirname) &rarr; <code>string</code>
    * [.getExtname(file_name)](#File.getExtname) &rarr; <code>string</code>
    * [.getMtime(file_name)](#File.getMtime) &rarr; <code>Date</code>
    * [.getCtime(file_name)](#File.getCtime) &rarr; <code>Date</code>
    * [.getSize(file_name)](#File.getSize) &rarr; <code>number</code>
    * [.expandPath(file_name, [dir_string])](#File.expandPath) &rarr; <code>string</code>
    * [.isDirectory(file_name)](#File.isDirectory) &rarr; <code>boolean</code>
    * [.isEmpty(file_name)](#File.isEmpty) &rarr; <code>boolean</code>
    * [.isExisting(file_name)](#File.isExisting) &rarr; <code>boolean</code>
    * [.isFile(file_name)](#File.isFile) &rarr; <code>boolean</code>
    * [.isAbsolutePath(file_name)](#File.isAbsolutePath) &rarr; <code>boolean</code>
    * [.getRealpath(file_name, [dir_string])](#File.getRealpath) &rarr; <code>string</code>
    * [.split(file_name)](#File.split) &rarr; <code>Array.&lt;string&gt;</code>
    * [.join(...paths)](#File.join) &rarr; <code>string</code>
    * [.normalizePath(path)](#File.normalizePath) &rarr; <code>string</code>
    * [.read(file_name, [opt])](#File.read) &rarr; <code>string</code>
    * [.readLines(file_name, [sep_or_opt], [opt])](#File.readLines) &rarr; <code>Array.&lt;string&gt;</code>
    * [.rename(file_name, new_path)](#File.rename)
    * [.readAsDataUri(file_name)](#File.readAsDataUri) &rarr; <code>string</code>
    * [.write(name, data, [opt])](#File.write) &rarr; <code>string</code>
    * [.getHomePath()](#File.getHomePath) &rarr; <code>string</code>
    * [.binread(file_name, [length], [offset])](#File.binread) &rarr; <code>Buffer</code> \| <code>null</code>
    * [.binwrite(file_name, data, [offset], [options])](#File.binwrite) &rarr; <code>number</code>
    * [.isReadable(file_name)](#File.isReadable) &rarr; <code>boolean</code>
    * [.isWritable(file_name)](#File.isWritable) &rarr; <code>boolean</code>
    * [.isExecutable(file_name)](#File.isExecutable) &rarr; <code>boolean</code>
    * [.isSymlink(file_name)](#File.isSymlink) &rarr; <code>boolean</code>
    * [.isZero(file_name)](#File.isZero) &rarr; <code>boolean</code>
    * [.getSizeOrNull(file_name)](#File.getSizeOrNull) &rarr; <code>number</code> \| <code>null</code>
    * [.chmod(mode_int, ...file_names)](#File.chmod) &rarr; <code>number</code>
    * [.chown(owner_int, group_int, ...file_names)](#File.chown) &rarr; <code>number</code>
    * [.symlink(old_name, new_name)](#File.symlink) &rarr; <code>number</code>
    * [.link(old_name, new_name)](#File.link) &rarr; <code>number</code>
    * [.readlink(file_name)](#File.readlink) &rarr; <code>string</code>
    * [.unlink(...file_names)](#File.unlink) &rarr; <code>number</code>
    * [.truncate(file_name, length)](#File.truncate) &rarr; <code>number</code>
    * [.foreach(file_name, sep_or_opt_or_fn, [opt_or_fn], [loop_function])](#File.foreach) &rarr; <code>null</code>
    * [.fnmatch(pattern, path, [flags])](#File.fnmatch) &rarr; <code>boolean</code>
    * [.isFnmatch(pattern, path, [flags])](#File.isFnmatch) &rarr; <code>boolean</code>
    * [.getRealDirpath(pathname, [dir_string])](#File.getRealDirpath) &rarr; <code>string</code>
    * [.stat(file_name)](#File.stat) &rarr; <code>Fs.Stats</code>
    * [.lstat(file_name)](#File.lstat) &rarr; <code>Fs.Stats</code>
    * [.isIdentical(file_1, file_2)](#File.isIdentical) &rarr; <code>boolean</code>
    * [.ftype(file_name)](#File.ftype) &rarr; <code>string</code>
    * [.utime(atime, mtime, ...file_names)](#File.utime) &rarr; <code>number</code>
    * [.lutime(atime, mtime, ...file_names)](#File.lutime) &rarr; <code>number</code>
    * [.umask([mask])](#File.umask) &rarr; <code>number</code>
    * [.path(file_name)](#File.path) &rarr; <code>string</code>
    * [.copyStream(src, dst, [copy_length], [src_offset])](#File.copyStream) &rarr; <code>number</code>

<a name="File.FNM_NOESCAPE"></a>

### File.FNM\_NOESCAPE : <code>number</code>
Disables `\` escaping in `File.fnmatch`.
<a name="File.FNM_PATHNAME"></a>

### File.FNM\_PATHNAME : <code>number</code>
Prevents `*`, `?`, and `[...]` from matching `/` in `File.fnmatch`.
<a name="File.FNM_DOTMATCH"></a>

### File.FNM\_DOTMATCH : <code>number</code>
Allows wildcards to match leading `.` in `File.fnmatch`.
<a name="File.FNM_CASEFOLD"></a>

### File.FNM\_CASEFOLD : <code>number</code>
Enables case-insensitive matching in `File.fnmatch`.
<a name="File.FNM_EXTGLOB"></a>

### File.FNM\_EXTGLOB : <code>number</code>
Enables `{a,b}` brace alternation in `File.fnmatch`.
<a name="File.FNM_SYSCASE"></a>

### File.FNM\_SYSCASE : <code>number</code>
System-default case sensitivity flag (`0` on POSIX, `FNM_CASEFOLD` on Windows).
<a name="File.delete"></a>

### File.delete(...file_name) &rarr; <code>number</code>
Delete file(s) synchronously

**Returns**: <code>number</code> - number of deleted files  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-delete  

| Param | Type |
| --- | --- |
| ...file_name | <code>string</code> | 


**Example**
```js
File.delete('temp.txt');
// => 1

File.delete('temp1.txt', 'temp2.txt');
// => 2
```
<a name="File.getAbsolutePath"></a>

### File.getAbsolutePath(file_name, [dir_string]) &rarr; <code>string</code>
Converts a pathname to an absolute pathname

'~' are not resolved.

**Returns**: <code>string</code> - absolute pathname  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-absolute_path  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path of the file to expand |
| [dir_string] | <code>string</code> | optional starting point of the given path |


**Example**
```js
File.getAbsolutePath('documents/letter.txt', '/home/user');
// => '/home/user/documents/letter.txt'

// current dir is '/tmp'
File.getAbsolutePath('/documents/letter.txt')
// => '/tmp/documents/letter.txt'
```
<a name="File.getAccessTime"></a>

### File.getAccessTime(file_name) &rarr; <code>Date</code>
Returns the last access time for the file as a Date object.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-atime  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.getAccessTime('myFile.txt');
// => Date
```
<a name="File.getBasename"></a>

### File.getBasename(file_name, [suffix]) &rarr; <code>string</code>
Get the last component of the given file name
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-basename  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> |  |
| [suffix] | <code>string</code> | If suffix is given and present at the end of file_name, it is removed. If suffix is '.*', any extension will be removed. |


**Example**
```js
File.getBasename('/home/user/documents/letter.txt')
 // => 'letter.txt'
```

**Example**
```js
File.getBasename('/home/user/documents/letter.txt','.txt')
 // => 'letter'
```

**Example**
```js
File.getBasename('/home/user/documents/image.jpg','.*')
 // => 'image'
```
<a name="File.getBirthTime"></a>

### File.getBirthTime(file_name) &rarr; <code>Date</code>
Returns the birth time for the file as a Date object.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-birthtime  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.getBirthTime('myFile.txt');
// => Date
```
<a name="File.getDirname"></a>

### File.getDirname(file_name) &rarr; <code>string</code>
Get all components of the given file name except of the last one
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-dirname  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.getDirname('/home/user/documents/letter.txt')
 // => '/home/user/documents'
```

**Example**
```js
File.getDirname('/home/user/documents/some_file_without_extension')
 // => '/home/user/documents'
```

**Example**
```js
File.getDirname('/home/user/documents/')
 // => '/home/user'

**Difference to Ruby:** Paths are normalized OS-independently to forward slashes, and Windows
drive-letter roots (e.g. `C:/file` → `C:/`) are always handled like Ruby on Windows.
```
<a name="File.getExtname"></a>

### File.getExtname(file_name) &rarr; <code>string</code>
Returns the extension (the portion of file name in path starting from the last period).

Leading dots in the basename are ignored, so dotfiles without another dot (e.g. `".profile"`)
return `""`.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-extname  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.getExtname('test.rb')
 // => '.rb'

 File.getExtname('a/b/d/test.rb')
 // => '.rb'

 File.getExtname('.profile')
 // => ''

 File.getExtname('.profile.sh')
 // => '.sh'
```
<a name="File.getMtime"></a>

### File.getMtime(file_name) &rarr; <code>Date</code>
Returns the modification time for the named file as a Date object.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-mtime  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.getMtime('myFile.txt');
 // => Date
```
<a name="File.getCtime"></a>

### File.getCtime(file_name) &rarr; <code>Date</code>
Returns the change time for the named file (the time at which directory entry
information about the file was changed, not the file itself) as a Date object.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-ctime  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.getCtime('myFile.txt');
 // => Date
```
<a name="File.getSize"></a>

### File.getSize(file_name) &rarr; <code>number</code>
Get the size of the given file in bytes

**Returns**: <code>number</code> - size in bytes  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-size  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.getSize('myFile.txt');
 // => 12345
```
<a name="File.expandPath"></a>

### File.expandPath(file_name, [dir_string]) &rarr; <code>string</code>
Converts a pathname to an absolute pathname

'~' is resolved to the home directory, '~user' to the given users home directory.

**Returns**: <code>string</code> - absolute pathname  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-expand_path  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path of the file to expand |
| [dir_string] | <code>string</code> | optional starting point of the given path |


**Example**
```js
File.expandPath('documents/letter.txt', '/home/user');
// => '/home/user/documents/letter.txt'

// current dir is '/tmp'
File.expandPath('/documents/letter.txt')
// => '/tmp/documents/letter.txt'

File.expandPath('~/documents/letter.txt')
// => '/home/current_user/documents/letter.txt'

File.expandPath('~otheruser/documents/letter.txt')
// => '/home/otheruser/documents/letter.txt'
```
<a name="File.isDirectory"></a>

### File.isDirectory(file_name) &rarr; <code>boolean</code>
Check if given file name exists and is a directory

**Returns**: <code>boolean</code> - true if file exists and is a directory, otherwise false  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-directory-3F  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path of the file to check |


**Example**
```js
File.isDirectory('/home/user/documents')
// => true
```
<a name="File.isEmpty"></a>

### File.isEmpty(file_name) &rarr; <code>boolean</code>
Check if given file exists but has no content

**Returns**: <code>boolean</code> - true if file exists and has zero content, otherwise false  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-empty-3F  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path of the file to check |


**Example**
```js
File.isEmpty('empty_file.txt')
// => true
```
<a name="File.isExisting"></a>

### File.isExisting(file_name) &rarr; <code>boolean</code>
Check if given file name exists

**Returns**: <code>boolean</code> - true if file exists, otherwise false  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-exist-3F  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path of the file to check |


**Example**
```js
File.isExisting('some_file.txt')
// => true
```
<a name="File.isFile"></a>

### File.isFile(file_name) &rarr; <code>boolean</code>
Check if given file name exists and is a file

**Returns**: <code>boolean</code> - true if file exists and is a file, otherwise false  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-file-3F  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path of the file to check |


**Example**
```js
File.isFile('/home/user/documents/letter.txt')
// => true

File.isFile('/home/user/documents')
// => false
```
<a name="File.isAbsolutePath"></a>

### File.isAbsolutePath(file_name) &rarr; <code>boolean</code>
Returns `true` if `file_name` is an absolute pathname, `false` otherwise.

**Difference to Ruby:** Evaluates both POSIX (`/`) and Windows (`C:/`, `C:\`)
absolute paths OS-independently, whereas Ruby on Linux treats Windows drive paths
as relative.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-absolute_path-3F  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.isAbsolutePath('/a/b')
 // => true

 File.isAbsolutePath('C:/a/b')
 // => true

 File.isAbsolutePath('a/b')
 // => false

 File.isAbsolutePath('~/a')
 // => false
```
<a name="File.getRealpath"></a>

### File.getRealpath(file_name, [dir_string]) &rarr; <code>string</code>
Returns the real (absolute) pathname of `file_name` in the actual filesystem,
resolving all symbolic links and relative path segments.

If `dir_string` is given, it is used as a base directory for resolving `file_name`.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-realpath  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 
| [dir_string] | <code>string</code> | 


**Example**
```js
File.getRealpath('link.txt', '/tmp/dir')
 // => '/tmp/dir/target.txt'
```
<a name="File.split"></a>

### File.split(file_name) &rarr; <code>Array.&lt;string&gt;</code>
Splits the given string into a directory and a file component and returns them in a
two-element array.

**Difference to Ruby:** Paths are normalized OS-independently to forward slashes, and
Windows drive-letter paths (e.g. `C:/a` → `['C:/', 'a']`) are handled like Ruby on Windows.

**Returns**: <code>Array.&lt;string&gt;</code> - `[dirname, basename]`  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-split  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.split('/home/gumby/.profile')
 // => ['/home/gumby', '.profile']

 File.split('/home/gumby/')
 // => ['/home', 'gumby']

 File.split('file.txt')
 // => ['.', 'file.txt']
```
<a name="File.join"></a>

### File.join(...paths) &rarr; <code>string</code>
Join all given path segments together.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-join  

| Param | Type |
| --- | --- |
| ...paths | <code>string</code> | 


**Example**
```js
File.join('/home/user', 'documents', 'letter.txt')
// => '/home/user/documents/letter.txt'

File.join('C:\\', 'Users\\user', 'documents', 'letter.txt')
// => 'C:/Users/user/documents/letter.txt'
```
<a name="File.normalizePath"></a>

### File.normalizePath(path) &rarr; <code>string</code>
Normalize path and replace all backslashes to slashes
and remove trailing slashes

**Returns**: <code>string</code> - normalized path  

| Param | Type |
| --- | --- |
| path | <code>string</code> | 


**Example**
```js
File.normalizePath('C:\\Users\\\\user\\documents\\/letter.txt')
// => 'C:/Users/user/documents/letter.txt'

File.normalizePath('/home/user/documents/')
// => '/home/user/documents'
```
<a name="File.read"></a>

### File.read(file_name, [opt]) &rarr; <code>string</code>
Read file and return its content synchronously
**See**: https://docs.ruby-lang.org/en/4.0/IO.html#method-c-read  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| file_name | <code>string</code> |  | path to file |
| [opt] | <code>Object</code> |  |  |
| [opt.encoding] | <code>&#x27;utf8&#x27;</code> \| <code>&#x27;binary&#x27;</code> \| <code>&#x27;buffer&#x27;</code> \| <code>&#x27;base64&#x27;</code> | <code>&#x27;utf8&#x27;</code> |  |
| [opt.length] | <code>Number</code> |  |  |
| [opt.offset] | <code>Number</code> |  |  |


**Example**
```js
const content = File.read('myFile.txt', { encoding: 'utf8', length: 100, offset: 10 });
```
<a name="File.readLines"></a>

### File.readLines(file_name, [sep_or_opt], [opt]) &rarr; <code>Array.&lt;string&gt;</code>
Reads the entire file specified by `file_name` as individual lines, and returns
those lines in an array.

Supports an optional line separator (`sep`, default `"\n"`, `""` for paragraph mode,
`null` for the whole file as one element) and options (`chomp`, `encoding`).
**See**: https://docs.ruby-lang.org/en/4.0/IO.html#method-c-readlines  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| file_name | <code>string</code> |  | path to file |
| [sep_or_opt] | <code>string</code> \| <code>null</code> \| <code>Object</code> | <code>&quot;&#x27;\\n&#x27;&quot;</code> |  |
| [opt] | <code>Object</code> |  |  |
| [opt.chomp] | <code>boolean</code> | <code>false</code> |  |
| [opt.encoding] | <code>string</code> | <code>&quot;&#x27;utf8&#x27;&quot;</code> |  |


**Example**
```js
File.readLines('myFile.txt');
 // => ['line1\n', 'line2\n']

 File.readLines('myFile.txt', { chomp: true });
 // => ['line1', 'line2']

 File.readLines('myFile.txt', '', { chomp: true });
 // => ['para1', 'para2\n']
```
<a name="File.rename"></a>

### File.rename(file_name, new_path)
Rename the given file
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-rename  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path to original file |
| new_path | <code>string</code> | path to new file |


**Example**
```js
File.rename('old_name.txt', 'new_name.txt');
```
<a name="File.readAsDataUri"></a>

### File.readAsDataUri(file_name) &rarr; <code>string</code>
Read a file and return as data URI that can be embedded on HTML for example

**Returns**: <code>string</code> - base64 encoded data URI  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path to file |


**Example**
```js
const data_uri = File.readAsDataUri('image.png');
// => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...'
```
<a name="File.write"></a>

### File.write(name, data, [opt]) &rarr; <code>string</code>
Write into file synchronously.
**See**: https://docs.ruby-lang.org/en/4.0/IO.html#method-c-write  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| name | <code>string</code> |  | path to file |
| data | <code>String</code> \| <code>Buffer</code> \| <code>TypedArray</code> \| <code>DataView</code> \| <code>Object</code> |  | data |
| [opt] | <code>Object</code> |  |  |
| [opt.encoding] | <code>&#x27;utf8&#x27;</code> \| <code>&#x27;binary&#x27;</code> \| <code>&#x27;buffer&#x27;</code> | <code>&#x27;utf8&#x27;</code> |  |
| [opt.flag] | <code>&#x27;rs+&#x27;</code> \| <code>&#x27;ws&#x27;</code> \| <code>&#x27;as&#x27;</code> | <code>&#x27;ws&#x27;</code> |  |


**Example**
```js
File.write('myFile.txt', 'Hello World!', { encoding: 'utf8', flag: 'ws' });
```
<a name="File.getHomePath"></a>

### File.getHomePath() &rarr; <code>string</code>
Get the absolute path of the current users home directory.

**Example**
```js
const home_path = File.getHomePath();
// => '/home/username'
```
<a name="File.binread"></a>

### File.binread(file_name, [length], [offset]) &rarr; <code>Buffer</code> \| <code>null</code>
Reads `length` bytes from the file starting at `offset` in binary mode
and returns a `Buffer` (or `null` if `length` is given and `offset` is at or past EOF).

**Difference to Ruby:** Returns a Node.js `Buffer` instead of an ASCII-8BIT `String`.
**See**: https://docs.ruby-lang.org/en/4.0/IO.html#method-c-binread  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| file_name | <code>string</code> |  | path to file |
| [length] | <code>number</code> \| <code>null</code> |  | number of bytes to read |
| [offset] | <code>number</code> \| <code>null</code> | <code>0</code> | byte offset to start reading from |


**Example**
```js
File.binread('data.bin');
 // => <Buffer ...>

 File.binread('data.bin', 4, 2);
 // => <Buffer ...>
```
<a name="File.binwrite"></a>

### File.binwrite(file_name, data, [offset], [options]) &rarr; <code>number</code>
Writes binary `data` to `file_name` and returns the number of bytes written.

When `offset` is omitted, truncates an existing file (or creates a new one).
When `offset` is given, creates the file if missing without truncating existing bytes
and writes starting at `offset`.

**Returns**: <code>number</code> - number of bytes written  
**See**: https://docs.ruby-lang.org/en/4.0/IO.html#method-c-binwrite  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path to file |
| data | <code>string</code> \| <code>Buffer</code> \| <code>Uint8Array</code> \| <code>\*</code> | bytes or string to write |
| [offset] | <code>number</code> \| <code>Object</code> \| <code>null</code> | byte offset or options object |
| [options] | <code>Object</code> | optional write options (`mode`, `encoding`) |


**Example**
```js
File.binwrite('data.bin', 'abc');
 // => 3

 File.binwrite('data.bin', 'XY', 3);
 // => 2
```
<a name="File.isReadable"></a>

### File.isReadable(file_name) &rarr; <code>boolean</code>
Returns `true` if the named file is readable by the current process, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-readable-3F  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.isReadable('myFile.txt');
 // => true
```
<a name="File.isWritable"></a>

### File.isWritable(file_name) &rarr; <code>boolean</code>
Returns `true` if the named file is writable by the current process, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-writable-3F  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.isWritable('myFile.txt');
 // => true
```
<a name="File.isExecutable"></a>

### File.isExecutable(file_name) &rarr; <code>boolean</code>
Returns `true` if the named file is executable by the current process, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-executable-3F  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.isExecutable('/bin/sh');
 // => true
```
<a name="File.isSymlink"></a>

### File.isSymlink(file_name) &rarr; <code>boolean</code>
Returns `true` if the named file is a symbolic link, `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-symlink-3F  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.isSymlink('link.txt');
 // => true
```
<a name="File.isZero"></a>

### File.isZero(file_name) &rarr; <code>boolean</code>
Returns `true` if the named file exists and has a zero size (and is not a directory),
`false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-zero-3F  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.isZero('empty.txt');
 // => true

 File.isZero('some_dir');
 // => false
```
<a name="File.getSizeOrNull"></a>

### File.getSizeOrNull(file_name) &rarr; <code>number</code> \| <code>null</code>
Returns the size of `file_name` in bytes, or `null` if `file_name` does not exist
or has zero size.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-size-3F  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.getSizeOrNull('empty.txt');
 // => null

 File.getSizeOrNull('24_bytes_file.txt');
 // => 24
```
<a name="File.chmod"></a>

### File.chmod(mode_int, ...file_names) &rarr; <code>number</code>
Changes permission bits on the named file(s) to the bit pattern represented by `mode_int`.
Returns the number of files processed.

**Returns**: <code>number</code> - number of files processed  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-chmod  

| Param | Type | Description |
| --- | --- | --- |
| mode_int | <code>number</code> | numeric permission mode |
| ...file_names | <code>string</code> | target file paths |


**Example**
```js
File.chmod(0o644, 'a.txt', 'b.txt');
 // => 2
```
<a name="File.chown"></a>

### File.chown(owner_int, group_int, ...file_names) &rarr; <code>number</code>
Changes the owner and group id of the named file(s) to the given numeric `owner_int`
and `group_int`. Passing `null` or `-1` leaves that id unchanged.
Returns the number of files processed.

**Returns**: <code>number</code> - number of files processed  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-chown  

| Param | Type | Description |
| --- | --- | --- |
| owner_int | <code>number</code> \| <code>null</code> | numeric uid (or `null`/`-1` to leave unchanged) |
| group_int | <code>number</code> \| <code>null</code> | numeric gid (or `null`/`-1` to leave unchanged) |
| ...file_names | <code>string</code> | target file paths |


**Example**
```js
File.chown(null, null, 'a.txt');
 // => 1
```
<a name="File.symlink"></a>

### File.symlink(old_name, new_name) &rarr; <code>number</code>
Creates a symbolic link called `new_name` for the existing file `old_name`.
Returns `0`.

**Returns**: <code>number</code> - 0 on success  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-symlink  

| Param | Type | Description |
| --- | --- | --- |
| old_name | <code>string</code> | target path |
| new_name | <code>string</code> | symlink path to create |


**Example**
```js
File.symlink('target.txt', 'link.txt');
 // => 0
```
<a name="File.link"></a>

### File.link(old_name, new_name) &rarr; <code>number</code>
Creates a new hard link `new_name` for the existing file `old_name`.
Returns `0`.

**Returns**: <code>number</code> - 0 on success  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-link  

| Param | Type | Description |
| --- | --- | --- |
| old_name | <code>string</code> | existing file path |
| new_name | <code>string</code> | new hard link path |


**Example**
```js
File.link('existing.txt', 'hardlink.txt');
 // => 0
```
<a name="File.readlink"></a>

### File.readlink(file_name) &rarr; <code>string</code>
Returns the path of the file referenced by the given symbolic link,
normalized with forward slashes.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-readlink  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path to symbolic link |


**Example**
```js
File.readlink('link.txt');
 // => 'target.txt'
```
<a name="File.unlink"></a>

### File.unlink(...file_names) &rarr; <code>number</code>
Deletes the named files, returning the number of names passed as arguments.
Alias of [delete](#File.delete).

**Returns**: <code>number</code> - number of deleted files  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-unlink  

| Param | Type |
| --- | --- |
| ...file_names | <code>string</code> | 


**Example**
```js
File.unlink('temp1.txt', 'temp2.txt');
 // => 2
```
<a name="File.truncate"></a>

### File.truncate(file_name, length) &rarr; <code>number</code>
Truncates the file `file_name` to be at most `length` bytes long (extending with
zero bytes if the file was shorter). Returns `0`.

**Returns**: <code>number</code> - 0 on success  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-truncate  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> |  |
| length | <code>number</code> | target byte length |


**Example**
```js
File.truncate('out.txt', 5);
 // => 0
```
<a name="File.foreach"></a>

### File.foreach(file_name, sep_or_opt_or_fn, [opt_or_fn], [loop_function]) &rarr; <code>null</code>
Executes `loop_function` for every line in `file_name`, where lines are separated
by `sep` (default `"\n"`). Iteration stops early if `loop_function` returns `false`.
Returns `null`.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/IO.html#method-c-foreach  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> | path to file |
| sep_or_opt_or_fn | <code>string</code> \| <code>null</code> \| <code>Object</code> \| <code>function</code> | separator, options, or callback |
| [opt_or_fn] | <code>Object</code> \| <code>function</code> | options or callback |
| [loop_function] | <code>function</code> | callback invoked per line |


**Example**
```js
File.foreach('lines.txt', { chomp: true }, (line) => {
     if (line === 'stop') return false;
     console.log(line);
 });
 // => null
```
<a name="File.fnmatch"></a>

### File.fnmatch(pattern, path, [flags]) &rarr; <code>boolean</code>
Returns `true` if `path` matches against `pattern`, `false` otherwise.

Supports `*`, `?`, `[...]` (including `[!...]` / `[^...]`), `\` escaping,
`{a,b}` alternation (`File.FNM_EXTGLOB`), `**\/` recursive segments (`File.FNM_PATHNAME`),
`File.FNM_NOESCAPE`, `File.FNM_DOTMATCH`, and `File.FNM_CASEFOLD`.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-fnmatch  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| pattern | <code>string</code> |  | glob pattern |
| path | <code>string</code> |  | path string to test |
| [flags] | <code>number</code> | <code>0</code> | bitmask of `File.FNM_*` flags |


**Example**
```js
File.fnmatch('cat', 'cat');
 // => true

 File.fnmatch('c{at,ub}s', 'cats', File.FNM_EXTGLOB);
 // => true

 File.fnmatch('**' + '/*.js', 'src/a/b.js', File.FNM_PATHNAME);
 // => true
```
<a name="File.isFnmatch"></a>

### File.isFnmatch(pattern, path, [flags]) &rarr; <code>boolean</code>
Returns `true` if `path` matches against `pattern`, `false` otherwise.
Alias of [fnmatch](#File.fnmatch).
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-fnmatch-3F  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| pattern | <code>string</code> |  | glob pattern |
| path | <code>string</code> |  | path string to test |
| [flags] | <code>number</code> | <code>0</code> | bitmask of `File.FNM_*` flags |


**Example**
```js
File.isFnmatch('*.txt', 'notes.txt');
 // => true
```
<a name="File.getRealDirpath"></a>

### File.getRealDirpath(pathname, [dir_string]) &rarr; <code>string</code>
Returns the real (absolute) pathname of `pathname` in the actual filesystem,
resolving all symlinks for existing prefix components even when the final
basename does not exist yet.

If `dir_string` is given, it is used as a base directory for resolving `pathname`.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-realdirpath  

| Param | Type |
| --- | --- |
| pathname | <code>string</code> | 
| [dir_string] | <code>string</code> | 


**Example**
```js
File.getRealDirpath('new_file.txt', '/tmp/dir');
 // => '/tmp/dir/new_file.txt'
```
<a name="File.stat"></a>

### File.stat(file_name) &rarr; <code>Fs.Stats</code>
Returns a Node.js `fs.Stats` object for the named file, following symbolic links.

**Difference to Ruby:** Returns a Node.js `fs.Stats` object instead of `File::Stat`.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-stat  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.stat('myFile.txt').isFile();
 // => true
```
<a name="File.lstat"></a>

### File.lstat(file_name) &rarr; <code>Fs.Stats</code>
Returns a Node.js `fs.Stats` object for the named file without following
the last symbolic link.

**Difference to Ruby:** Returns a Node.js `fs.Stats` object instead of `File::Stat`.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-lstat  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.lstat('link.txt').isSymbolicLink();
 // => true
```
<a name="File.isIdentical"></a>

### File.isIdentical(file_1, file_2) &rarr; <code>boolean</code>
Returns `true` if the named files are identical (same device and inode), `false` otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-identical-3F  

| Param | Type |
| --- | --- |
| file_1 | <code>string</code> | 
| file_2 | <code>string</code> | 


**Example**
```js
File.isIdentical('a.txt', 'hardlink_to_a.txt');
 // => true
```
<a name="File.ftype"></a>

### File.ftype(file_name) &rarr; <code>string</code>
Identifies the type of the named file; the return string is one of `'file'`,
`'directory'`, `'characterSpecial'`, `'blockSpecial'`, `'fifo'`, `'link'`,
`'socket'`, or `'unknown'`.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-ftype  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.ftype('myFile.txt');
 // => 'file'
```
<a name="File.utime"></a>

### File.utime(atime, mtime, ...file_names) &rarr; <code>number</code>
Sets the access and modification times of each named file to `atime` and `mtime`
(following symbolic links). Passing `null` uses the current time.
Returns the number of file names in the argument list.

**Returns**: <code>number</code> - number of files processed  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-utime  

| Param | Type | Description |
| --- | --- | --- |
| atime | <code>Date</code> \| <code>number</code> \| <code>null</code> | access time (`Date`, epoch seconds, or `null` for now) |
| mtime | <code>Date</code> \| <code>number</code> \| <code>null</code> | modification time (`Date`, epoch seconds, or `null` for now) |
| ...file_names | <code>string</code> |  |


**Example**
```js
File.utime(new Date(1000000), new Date(2000000), 'a.txt');
 // => 1
```
<a name="File.lutime"></a>

### File.lutime(atime, mtime, ...file_names) &rarr; <code>number</code>
Sets the access and modification times of each named file (including symbolic links
themselves without dereferencing) to `atime` and `mtime`. Passing `null` uses the current time.
Returns the number of file names in the argument list.

**Returns**: <code>number</code> - number of files processed  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-lutime  

| Param | Type | Description |
| --- | --- | --- |
| atime | <code>Date</code> \| <code>number</code> \| <code>null</code> | access time (`Date`, epoch seconds, or `null` for now) |
| mtime | <code>Date</code> \| <code>number</code> \| <code>null</code> | modification time (`Date`, epoch seconds, or `null` for now) |
| ...file_names | <code>string</code> |  |


**Example**
```js
File.lutime(1000, 2000, 'link.txt');
 // => 1
```
<a name="File.umask"></a>

### File.umask([mask]) &rarr; <code>number</code>
Returns the current umask value for this process. If the optional `mask` argument is
given, sets the umask to that value and returns the previous value.

**Returns**: <code>number</code> - current (or previous) umask value  
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-umask  

| Param | Type | Description |
| --- | --- | --- |
| [mask] | <code>number</code> | new umask value |


**Example**
```js
const old_mask = File.umask(0o022);
 File.umask(old_mask);
```
<a name="File.path"></a>

### File.path(file_name) &rarr; <code>string</code>
Returns the string representation of the path.
**See**: https://docs.ruby-lang.org/en/4.0/File.html#method-c-path  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
File.path('/dev/null');
 // => '/dev/null'
```
<a name="File.copyStream"></a>

### File.copyStream(src, dst, [copy_length], [src_offset]) &rarr; <code>number</code>
Copies `src` to `dst`, optionally limited to `copy_length` bytes starting at `src_offset`.
Returns the number of bytes copied.

**Returns**: <code>number</code> - number of bytes copied  
**See**: https://docs.ruby-lang.org/en/4.0/IO.html#method-c-copy_stream  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| src | <code>string</code> \| <code>Buffer</code> |  | source file path or `Buffer` |
| dst | <code>string</code> |  | destination file path |
| [copy_length] | <code>number</code> \| <code>null</code> |  | maximum number of bytes to copy |
| [src_offset] | <code>number</code> \| <code>null</code> | <code>0</code> | starting byte offset in `src` |


**Example**
```js
File.copyStream('src.bin', 'dst.bin');
 // => 10

 File.copyStream('src.bin', 'dst.bin', 4, 2);
 // => 4
```
