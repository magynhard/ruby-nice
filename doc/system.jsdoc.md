<a name="System"></a>

## System
'system' and `execute` port of ruby.

As JavaScript does not support back tick run, we have a method for that.

For Node.js only, does not work inside a browser.

* [System](#System)
    * [.run(command)](#System.run) &rarr; <code>string</code>
    * [.system(command)](#System.system) &rarr; <code>number</code>
    * [.exec(command)](#System.exec) &rarr; <code>Object</code>
    * [.execDetached(command)](#System.execDetached) &rarr; <code>Object</code>
    * [.getUserName()](#System.getUserName) &rarr; <code>string</code>

<a name="System.run"></a>

### System.run(command) &rarr; <code>string</code>
Run a system command synchronously and return the output (stdout/stderr).
**See**: https://docs.ruby-lang.org/en/4.0/Kernel.html#method-i-60  

| Param | Type |
| --- | --- |
| command | <code>string</code> | 


**Example**
```js
let output = System.run('ls -la');
```
<a name="System.system"></a>

### System.system(command) &rarr; <code>number</code>
Run a system command synchronously and return the return code.
**See**: https://docs.ruby-lang.org/en/4.0/Kernel.html#method-i-system  

| Param | Type |
| --- | --- |
| command | <code>string</code> | 


**Example**
```js
let return_code = System.system('ls -la');
```
<a name="System.exec"></a>

### System.exec(command) &rarr; <code>Object</code>
Run a system command synchronously and return the child process Object.

**Returns**: <code>Object</code> - child process object  
**See**: https://docs.ruby-lang.org/en/4.0/Kernel.html#method-i-exec  

| Param | Type |
| --- | --- |
| command | <code>string</code> | 


**Example**
```js
let child_process = System.exec('ls -la');
console.log(child_process.pid);
```
<a name="System.execDetached"></a>

### System.execDetached(command) &rarr; <code>Object</code>
Start a system command asynchronously and detach the process from the main process and return the child process Object.

**Returns**: <code>Object</code> - child process object  

| Param | Type |
| --- | --- |
| command | <code>string</code> | 


**Example**
```js
let child_process = System.execDetached('node long_running_script.js');
```
<a name="System.getUserName"></a>

### System.getUserName() &rarr; <code>string</code>
Get the current username.

Fist checks for USER or USERNAME environment variable, after using operating system API.

**Example**
```js
let user_name = System.getUserName();
console.log(`Current user: ${user_name}`);
```
