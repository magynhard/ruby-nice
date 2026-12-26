<a name="File"></a>

## File
File class port of ruby

For Node.js only, does not work inside a browser.

* [File](#File)
    * [.delete(...file_name)](#File.delete) &rarr; <code>number</code>
    * [.getAbsolutePath(file_name, [dir_string])](#File.getAbsolutePath) &rarr; <code>string</code>
    * [.getAccessTime(file_name)](#File.getAccessTime) &rarr; <code>Date</code>
    * [.getBasename(file_name, [suffix])](#File.getBasename) &rarr; <code>string</code>
    * [.getBirthTime(file_name)](#File.getBirthTime) &rarr; <code>Date</code>
    * [.getDirname(file_name)](#File.getDirname) &rarr; <code>string</code>
    * [.getSize(file_name)](#File.getSize) &rarr; <code>number</code>
    * [.expandPath(file_name, [dir_string])](#File.expandPath) &rarr; <code>string</code>
    * [.isDirectory(file_name)](#File.isDirectory) &rarr; <code>boolean</code>
    * [.isEmpty(file_name)](#File.isEmpty) &rarr; <code>boolean</code>
    * [.isExisting(file_name)](#File.isExisting) &rarr; <code>boolean</code>
    * [.isFile(file_name)](#File.isFile) &rarr; <code>boolean</code>
    * [.join(...paths)](#File.join) &rarr; <code>string</code>
    * [.normalizePath(path)](#File.normalizePath) &rarr; <code>string</code>
    * [.read(file_name, [opt])](#File.read) &rarr; <code>string</code>
    * [.rename(file_name, new_path)](#File.rename)
    * [.readAsDataUri(file_name)](#File.readAsDataUri) &rarr; <code>string</code>
    * [.write(name, data, [opt])](#File.write) &rarr; <code>string</code>
    * [.getHomePath()](#File.getHomePath) &rarr; <code>string</code>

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
