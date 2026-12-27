<a name="Dir"></a>

## Dir
Dir class port of ruby.

As JavaScript does not support bracket methods, we have a getter and setter instead.

For Node.js only, does not work inside a browser.

* [Dir](#Dir)
    * [.glob(pattern, options, base_path)](#Dir.glob) &rarr; <code>Array.&lt;string&gt;</code>
    * [.pwd()](#Dir.pwd) &rarr; <code>string</code>
    * [.getwd()](#Dir.getwd) &rarr; <code>string</code>
    * [.chdir(dir)](#Dir.chdir)
    * [.delete(file_name, [opts])](#Dir.delete) &rarr; <code>number</code>
    * [.isExisting(file_name)](#Dir.isExisting) &rarr; <code>boolean</code>
    * [.getHome()](#Dir.getHome) &rarr; <code>string</code>
    * [.mkdir(dir_name, [permissions])](#Dir.mkdir) &rarr; <code>number</code>
    * [.getChildren(dir_name)](#Dir.getChildren) &rarr; <code>Array.&lt;string&gt;</code>
    * [.getEntries(dir_name)](#Dir.getEntries) &rarr; <code>Array.&lt;string&gt;</code>
    * [.isEmpty(dir_name)](#Dir.isEmpty) &rarr; <code>boolean</code>
    * [.eachChild(dir_name, loop_function)](#Dir.eachChild) &rarr; <code>null</code>
    * [.foreach(dir_name, loop_function)](#Dir.foreach) &rarr; <code>null</code>
    * [.rmdir(dir_name)](#Dir.rmdir) &rarr; <code>number</code>
    * [.unlink(dir_name)](#Dir.unlink) &rarr; <code>number</code>

<a name="Dir.glob"></a>

### Dir.glob(pattern, options, base_path) &rarr; <code>Array.&lt;string&gt;</code>
Expands pattern, which is a pattern string or an Array of pattern
strings, and returns an array containing the matching filenames.
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-glob  

| Param | Type | Description |
| --- | --- | --- |
| pattern | <code>string</code> \| <code>Array.&lt;string&gt;</code> |  |
| options | <code>object</code> | of npm package 'glob' |
| base_path | <code>string</code> | shortcut of options.cwd with higher prio |


**Example**
```js
// find all js files in current directory
  Dir.glob('*.js');

  // find all js files in specified directory
  Dir.glob('*.js', null, '/home/user/project');

  // find all js and txt files in specified directory
  Dir.glob(['*.js', '*.txt'], null, '/home/user/project');
```
<a name="Dir.pwd"></a>

### Dir.pwd() &rarr; <code>string</code>
Returns the path to the current working directory of this process as a string.
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-pwd  

**Example**
```js
console.log(Dir.pwd());
 // => /home/user/project
```
<a name="Dir.getwd"></a>

### Dir.getwd() &rarr; <code>string</code>
Returns the path to the current working directory of this process as a string.
Alias of [pwd](#Dir.pwd).
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-getwd  

**Example**
```js
console.log(Dir.getwd());
 // => /home/user/project
```
<a name="Dir.chdir"></a>

### Dir.chdir(dir)
Changes the current working directory of the process to the given string.

When called without an argument, changes the directory to the value of the
environment variable HOME, or LOGDIR or the operating systems home directory by API.
**Throws**:

- <code>Error</code> if directory can not be changed

**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-chdir  

| Param | Type |
| --- | --- |
| dir | <code>string</code> | 


**Example**
```js
Dir.chdir('/home/user/project');

Dir.chdir(); // changes to home directory
```
<a name="Dir.delete"></a>

### Dir.delete(file_name, [opts]) &rarr; <code>number</code>
Deletes the given directory.

**Difference to Ruby:** When `opts.recursive` is true, removes the directory and its contents
instead of raising `ENOTEMPTY`.

**Returns**: <code>number</code> - 0 on success  
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-delete  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| file_name | <code>string</code> |  |  |
| [opts] | <code>Object</code> | <code>{}</code> |  |
| [opts.recursive] | <code>boolean</code> | <code>false</code> | If true, perform a recursive directory removal. In recursive mode, operations are retried on failure |
| [opts.max_retries] | <code>number</code> | <code>0</code> | If an EBUSY, EMFILE, ENFILE, ENOTEMPTY, or EPERM error is encountered, Node.js retries the operation with a linear backoff wait of retryDelay milliseconds longer on each try. This option represents the number of retries. This option is ignored if the recursive option is not true |
| [opts.retry_delay] | <code>number</code> | <code>100</code> | The amount of time in milliseconds to wait between retries. This option is ignored if the recursive option is not true |


**Example**
```js
Dir.delete('/path/to/directory');
// => 0
```
<a name="Dir.isExisting"></a>

### Dir.isExisting(file_name) &rarr; <code>boolean</code>
Returns true if the named file is a directory, false otherwise.
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-exist-3F  

| Param | Type |
| --- | --- |
| file_name | <code>string</code> | 


**Example**
```js
Dir.isExisting('/path/to/existing_directory'); // => true
Dir.isExisting('/path/to/not_existing_directory'); // => false
```
<a name="Dir.getHome"></a>

### Dir.getHome() &rarr; <code>string</code>
Returns the home directory of the current user.
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-home  

**Example**
```js
Dir.getHome(); // => /home/username
```
<a name="Dir.mkdir"></a>

### Dir.mkdir(dir_name, [permissions]) &rarr; <code>number</code>
Makes a new directory named by `dir_name`, with permissions specified by the optional
parameter `permissions` (default `0o777`). Non-recursive; throws `ENOENT` if parent
directories do not exist and `EEXIST` if `dir_name` already exists.

**Returns**: <code>number</code> - 0 on success  
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-mkdir  

| Param | Type | Default |
| --- | --- | --- |
| dir_name | <code>string</code> |  | 
| [permissions] | <code>number</code> | <code>0o777</code> | 


**Example**
```js
Dir.mkdir('/path/to/new_dir');
// => 0

Dir.mkdir('/path/to/new_dir', 0o755);
// => 0
```
<a name="Dir.getChildren"></a>

### Dir.getChildren(dir_name) &rarr; <code>Array.&lt;string&gt;</code>
Returns an array containing all of the filenames except for `.` and `..` in the given directory.
Includes hidden dotfiles.
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-children  

| Param | Type |
| --- | --- |
| dir_name | <code>string</code> | 


**Example**
```js
Dir.getChildren('/path/to/dir');
// => ['.hidden', 'file.txt', 'subdir']
```
<a name="Dir.getEntries"></a>

### Dir.getEntries(dir_name) &rarr; <code>Array.&lt;string&gt;</code>
Returns an array containing all of the filenames in the given directory, including `.` and `..`.
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-entries  

| Param | Type |
| --- | --- |
| dir_name | <code>string</code> | 


**Example**
```js
Dir.getEntries('/path/to/dir');
// => ['.', '..', '.hidden', 'file.txt', 'subdir']
```
<a name="Dir.isEmpty"></a>

### Dir.isEmpty(dir_name) &rarr; <code>boolean</code>
Returns `true` if the named file is an empty directory, `false` if it is a non-empty directory.

**Difference to Ruby:** Throws `ENOTDIR` when `dir_name` is a regular file instead of returning `false`.
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-empty-3F  

| Param | Type |
| --- | --- |
| dir_name | <code>string</code> | 


**Example**
```js
Dir.isEmpty('/path/to/empty_dir'); // => true
Dir.isEmpty('/path/to/non_empty_dir'); // => false
```
<a name="Dir.eachChild"></a>

### Dir.eachChild(dir_name, loop_function) &rarr; <code>null</code>
Calls the given callback once for each entry in the named directory (except `.` and `..`),
passing the filename of each entry as a parameter.

Iteration stops early if the callback returns `false`.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-each_child  

| Param | Type |
| --- | --- |
| dir_name | <code>string</code> | 
| loop_function | <code>function</code> | 


**Example**
```js
Dir.eachChild('/path/to/dir', (child) => {
    if (child === 'stop.txt') return false;
    console.log(child);
});
// => null
```
<a name="Dir.foreach"></a>

### Dir.foreach(dir_name, loop_function) &rarr; <code>null</code>
Calls the given callback once for each entry in the named directory (including `.` and `..`),
passing the filename of each entry as a parameter.

Iteration stops early if the callback returns `false`.

**Difference to Ruby:** Requires a callback function (does not return an enumerator when omitted).
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-foreach  

| Param | Type |
| --- | --- |
| dir_name | <code>string</code> | 
| loop_function | <code>function</code> | 


**Example**
```js
Dir.foreach('/path/to/dir', (entry) => {
    if (entry === 'stop.txt') return false;
    console.log(entry);
});
// => null
```
<a name="Dir.rmdir"></a>

### Dir.rmdir(dir_name) &rarr; <code>number</code>
Deletes the named empty directory.

**Returns**: <code>number</code> - 0 on success  
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-rmdir  

| Param | Type |
| --- | --- |
| dir_name | <code>string</code> | 


**Example**
```js
Dir.rmdir('/path/to/empty_directory');
// => 0
```
<a name="Dir.unlink"></a>

### Dir.unlink(dir_name) &rarr; <code>number</code>
Deletes the named empty directory.

**Returns**: <code>number</code> - 0 on success  
**See**: https://docs.ruby-lang.org/en/4.0/Dir.html#method-c-unlink  

| Param | Type |
| --- | --- |
| dir_name | <code>string</code> | 


**Example**
```js
Dir.unlink('/path/to/empty_directory');
// => 0
```
