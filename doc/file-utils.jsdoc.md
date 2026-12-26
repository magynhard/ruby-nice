<a name="FileUtils"></a>

## FileUtils
FileUtils class port of ruby

For Node.js only, does not work inside a browser.

* [FileUtils](#FileUtils)
    * [.copy(src, dest, mode)](#FileUtils.copy)
    * [.cp(src, dest, mode)](#FileUtils.cp)
    * [.cpR(src, dest, mode)](#FileUtils.cpR)
    * ~~[.cp_r(src, dest, mode)](#FileUtils.cp_r)~~
    * [.mkdirP(file_name)](#FileUtils.mkdirP)
    * [.move(source, dest, options)](#FileUtils.move)
    * [.mv(source, dest, options)](#FileUtils.mv)
    * [.rmRf(file_name)](#FileUtils.rmRf)
    * [.rmR(file_name, opt)](#FileUtils.rmR)

<a name="FileUtils.copy"></a>

### FileUtils.copy(src, dest, mode)
Copy file
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-copy  

| Param | Type | Description |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to source file(s) |
| dest | <code>string</code> | path to destination |
| mode | <code>number</code> \| <code>fs.constants.COPYFILE\_EXCL</code> \| <code>fs.constants.COPYFILE\_FICLONE</code> \| <code>fs.constants.COPYFILE\_FICLONE\_FORCE</code> | specify behaviour of copy operation |


**Example**
```js
// copy single file
FileUtils.copy('source.txt', 'destination.txt');

// copy multiple files to a directory
FileUtils.copy(['file1.txt', 'file2.txt'], 'destination_directory');
```
<a name="FileUtils.cp"></a>

### FileUtils.cp(src, dest, mode)
Copy file (alias for FileUtils.copy)
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cp  

| Param | Type | Description |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to source file(s) |
| dest | <code>string</code> | path to destination |
| mode | <code>number</code> \| <code>fs.constants.COPYFILE\_EXCL</code> \| <code>fs.constants.COPYFILE\_FICLONE</code> \| <code>fs.constants.COPYFILE\_FICLONE\_FORCE</code> | specify behaviour of copy operation |


**Example**
```js
// copy single file
FileUtils.copy('source.txt', 'destination.txt');

// copy multiple files to a directory
FileUtils.copy(['file1.txt', 'file2.txt'], 'destination_directory');
```
<a name="FileUtils.cpR"></a>

### FileUtils.cpR(src, dest, mode)
Copies src to dest. If src is a directory, this method copies all its contents recursively. If dest is a directory, copies src to dest/src.

src can be a list of files.
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-cp_r  

| Param | Type | Description |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to source file(s) |
| dest | <code>string</code> | path to destination |
| mode | <code>number</code> \| <code>fs.constants.COPYFILE\_EXCL</code> \| <code>fs.constants.COPYFILE\_FICLONE</code> \| <code>fs.constants.COPYFILE\_FICLONE\_FORCE</code> | specify behaviour of copy operation |


**Example**
```js
// copy single file or directory recursively
FileUtils.cpR('source_directory', 'destination_directory');

// copy multiple files to a directory recursively
FileUtils.cpR(['file1.txt', 'file2.txt'], 'destination_directory');
```
<a name="FileUtils.cp_r"></a>

### ~~FileUtils.cp\_r(src, dest, mode)~~
***Deprecated***

Copies src to dest recursively (alias for FileUtils.cpR).

| Param | Type | Description |
| --- | --- | --- |
| src | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to source file(s) |
| dest | <code>string</code> | path to destination |
| mode | <code>number</code> \| <code>fs.constants.COPYFILE\_EXCL</code> \| <code>fs.constants.COPYFILE\_FICLONE</code> \| <code>fs.constants.COPYFILE\_FICLONE\_FORCE</code> | specify behaviour of copy operation |

<a name="FileUtils.mkdirP"></a>

### FileUtils.mkdirP(file_name)
Create directory recursively
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-mkdir_p  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to create |


**Example**
```js
FileUtils.mkdirP('/path/to/create/directory');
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
FileUtils.move('source.txt', 'destination.txt');

FileUtils.move('/home/user/file.txt', '/home/user/documents/file.txt');
```
<a name="FileUtils.rmRf"></a>

### FileUtils.rmRf(file_name)
Deletes directory recursively including its contents, force=true
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm_rf  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to delete recursively |


**Example**
```js
FileUtils.rmRf('/path/to/delete/directory');
```
<a name="FileUtils.rmR"></a>

### FileUtils.rmR(file_name, opt)
Deletes directory recursively including its contents, optionally force
**See**: https://docs.ruby-lang.org/en/4.0/FileUtils.html#method-c-rm_r  

| Param | Type | Description |
| --- | --- | --- |
| file_name | <code>string</code> \| <code>Array.&lt;string&gt;</code> | path(s) to delete recursively |
| opt | <code>Object</code> | options |


**Example**
```js
FileUtils.rmR('/path/to/delete/directory', { force: true });

FileUtils.rmR(['/path/to/delete/directory1', '/path/to/delete/directory2'], { force: false });
```
