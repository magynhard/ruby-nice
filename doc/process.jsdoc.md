<a name="Process"></a>

## Process
Process class port of Ruby's `Process` module.

For Node.js only, does not work inside a browser.

* [Process](#Process)
    * [.pid()](#Process.pid) &rarr; <code>number</code>
    * [.ppid()](#Process.ppid) &rarr; <code>number</code>
    * [.argv0()](#Process.argv0) &rarr; <code>string</code>
    * [.setproctitle(title)](#Process.setproctitle) &rarr; <code>string</code>
    * [.uid()](#Process.uid) &rarr; <code>number</code>
    * [.euid()](#Process.euid) &rarr; <code>number</code>
    * [.gid()](#Process.gid) &rarr; <code>number</code>
    * [.egid()](#Process.egid) &rarr; <code>number</code>
    * [.setUid(id)](#Process.setUid) &rarr; <code>number</code> \| <code>string</code>
    * [.setEuid(id)](#Process.setEuid) &rarr; <code>number</code> \| <code>string</code>
    * [.setGid(id)](#Process.setGid) &rarr; <code>number</code> \| <code>string</code>
    * [.setEgid(id)](#Process.setEgid) &rarr; <code>number</code> \| <code>string</code>
    * [.groups()](#Process.groups) &rarr; <code>Array.&lt;number&gt;</code>
    * [.getpriority(which, [who])](#Process.getpriority) &rarr; <code>number</code>
    * [.setpriority(which, who, prio)](#Process.setpriority) &rarr; <code>number</code>
    * [.clockGettime(clock_id, [unit])](#Process.clockGettime) &rarr; <code>number</code>
    * [.clockGetres(clock_id, [unit])](#Process.clockGetres) &rarr; <code>number</code>
    * [.times()](#Process.times) &rarr; <code>Object</code>
    * [.kill(signal, ...pids)](#Process.kill) &rarr; <code>number</code>
    * [.spawn(...raw_args)](#Process.spawn) &rarr; <code>number</code>
    * [.exec(...raw_args)](#Process.exec) &rarr; <code>number</code>
    * [.wait([pid], [flags])](#Process.wait) &rarr; <code>number</code> \| <code>null</code>
    * [.waitpid([pid], [flags])](#Process.waitpid) &rarr; <code>number</code> \| <code>null</code>
    * [.wait2([pid], [flags])](#Process.wait2) &rarr; <code>Array</code> \| <code>null</code>
    * [.waitpid2([pid], [flags])](#Process.waitpid2) &rarr; <code>Array</code> \| <code>null</code>
    * [.waitall()](#Process.waitall) &rarr; <code>Array.&lt;Array&gt;</code>
    * [.detach(pid)](#Process.detach) &rarr; <code>Object</code>
    * [.exit([status])](#Process.exit) &rarr; <code>never</code>
    * [.exitBang([status])](#Process.exitBang) &rarr; <code>never</code>
    * [.abort([msg])](#Process.abort) &rarr; <code>never</code>
    * [.lastStatus()](#Process.lastStatus) &rarr; <code>Object</code> \| <code>null</code>

<a name="Process.pid"></a>

### Process.pid() &rarr; <code>number</code>
Return the process ID of the current Node.js process.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-pid  

**Example**
```js
Process.pid();
```
<a name="Process.ppid"></a>

### Process.ppid() &rarr; <code>number</code>
Return the process ID of the parent process.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-ppid  

**Example**
```js
Process.ppid();
```
<a name="Process.argv0"></a>

### Process.argv0() &rarr; <code>string</code>
Return the original `argv[0]` value passed when Node.js started.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-argv0  

**Example**
```js
Process.argv0();
```
<a name="Process.setproctitle"></a>

### Process.setproctitle(title) &rarr; <code>string</code>
Set the process title (`process.title`) and return `title`.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-setproctitle  

| Param | Type |
| --- | --- |
| title | <code>string</code> | 


**Example**
```js
Process.setproctitle('my-worker');
```
<a name="Process.uid"></a>

### Process.uid() &rarr; <code>number</code>
Return the real user ID of this process (POSIX only).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-uid  

**Example**
```js
Process.uid();
```
<a name="Process.euid"></a>

### Process.euid() &rarr; <code>number</code>
Return the effective user ID of this process (POSIX only).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-euid  

**Example**
```js
Process.euid();
```
<a name="Process.gid"></a>

### Process.gid() &rarr; <code>number</code>
Return the real group ID of this process (POSIX only).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-gid  

**Example**
```js
Process.gid();
```
<a name="Process.egid"></a>

### Process.egid() &rarr; <code>number</code>
Return the effective group ID of this process (POSIX only).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-egid  

**Example**
```js
Process.egid();
```
<a name="Process.setUid"></a>

### Process.setUid(id) &rarr; <code>number</code> \| <code>string</code>
Set the real user ID of this process (POSIX only).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-uid-3D  

| Param | Type |
| --- | --- |
| id | <code>number</code> \| <code>string</code> | 


**Example**
```js
Process.setUid(1000);
```
<a name="Process.setEuid"></a>

### Process.setEuid(id) &rarr; <code>number</code> \| <code>string</code>
Set the effective user ID of this process (POSIX only).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-euid-3D  

| Param | Type |
| --- | --- |
| id | <code>number</code> \| <code>string</code> | 


**Example**
```js
Process.setEuid(1000);
```
<a name="Process.setGid"></a>

### Process.setGid(id) &rarr; <code>number</code> \| <code>string</code>
Set the real group ID of this process (POSIX only).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-gid-3D  

| Param | Type |
| --- | --- |
| id | <code>number</code> \| <code>string</code> | 


**Example**
```js
Process.setGid(1000);
```
<a name="Process.setEgid"></a>

### Process.setEgid(id) &rarr; <code>number</code> \| <code>string</code>
Set the effective group ID of this process (POSIX only).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-egid-3D  

| Param | Type |
| --- | --- |
| id | <code>number</code> \| <code>string</code> | 


**Example**
```js
Process.setEgid(1000);
```
<a name="Process.groups"></a>

### Process.groups() &rarr; <code>Array.&lt;number&gt;</code>
Return an array of supplementary group IDs for this process (POSIX only).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-groups  

**Example**
```js
Process.groups();
```
<a name="Process.getpriority"></a>

### Process.getpriority(which, [who]) &rarr; <code>number</code>
Return the scheduling priority for `who` (only `Process.PRIO_PROCESS` is supported in Node.js).

**Difference to Ruby:** Only `Process.PRIO_PROCESS` is supported because Node.js `os.getPriority()`
only exposes per-PID priority.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-getpriority  

| Param | Type | Default |
| --- | --- | --- |
| which | <code>number</code> |  | 
| [who] | <code>number</code> | <code>0</code> | 


**Example**
```js
Process.getpriority(Process.PRIO_PROCESS, 0);
```
<a name="Process.setpriority"></a>

### Process.setpriority(which, who, prio) &rarr; <code>number</code>
Set the scheduling priority for `who` (only `Process.PRIO_PROCESS` is supported in Node.js).

**Difference to Ruby:** Only `Process.PRIO_PROCESS` is supported because Node.js `os.setPriority()`
only exposes per-PID priority.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-setpriority  

| Param | Type |
| --- | --- |
| which | <code>number</code> | 
| who | <code>number</code> | 
| prio | <code>number</code> | 


**Example**
```js
Process.setpriority(Process.PRIO_PROCESS, 0, 0);
```
<a name="Process.clockGettime"></a>

### Process.clockGettime(clock_id, [unit]) &rarr; <code>number</code>
Return a timestamp from the specified clock in the requested unit.

**Difference to Ruby:** Uses Node.js timers (`Date.now()`, `process.hrtime.bigint()`, and
`process.cpuUsage()` for both `CLOCK_PROCESS_CPUTIME_ID` and `CLOCK_THREAD_CPUTIME_ID`).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-clock_gettime  

| Param | Type | Default |
| --- | --- | --- |
| clock_id | <code>number</code> |  | 
| [unit] | <code>string</code> | <code>&quot;&#x27;float_second&#x27;&quot;</code> | 


**Example**
```js
Process.clockGettime(Process.CLOCK_MONOTONIC);
Process.clockGettime(Process.CLOCK_REALTIME, 'millisecond');
```
<a name="Process.clockGetres"></a>

### Process.clockGetres(clock_id, [unit]) &rarr; <code>number</code>
Return the resolution of the specified clock in the requested unit.

**Difference to Ruby:** Resolution values are derived from Node.js timer APIs (1 ms for
`CLOCK_REALTIME`, 1 ns for `CLOCK_MONOTONIC`, 1 us for CPU clocks).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-clock_getres  

| Param | Type | Default |
| --- | --- | --- |
| clock_id | <code>number</code> |  | 
| [unit] | <code>string</code> | <code>&quot;&#x27;float_second&#x27;&quot;</code> | 


**Example**
```js
Process.clockGetres(Process.CLOCK_MONOTONIC);
```
<a name="Process.times"></a>

### Process.times() &rarr; <code>Object</code>
Return CPU usage times for the current process in seconds (`{ utime, stime, cutime, cstime }`).

**Difference to Ruby:** Returns a plain object instead of `Process::Tms`, and `cutime`/`cstime`
are `0` because Node.js `process.cpuUsage()` does not report reaped child CPU times.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-times  

**Example**
```js
const t = Process.times();
console.log(t.utime, t.stime);
```
<a name="Process.kill"></a>

### Process.kill(signal, ...pids) &rarr; <code>number</code>
Send a signal to one or more processes and return the number of signaled PIDs.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-kill  

| Param | Type |
| --- | --- |
| signal | <code>string</code> \| <code>number</code> | 
| ...pids | <code>number</code> | 


**Example**
```js
Process.kill(0, Process.pid()); // => 1
```
<a name="Process.spawn"></a>

### Process.spawn(...raw_args) &rarr; <code>number</code>
Spawn a child process asynchronously, track it for `wait`/`waitpid`/`detach`, and return its PID.

**Difference to Ruby:** Uses Node.js `child_process.spawn` and tracks the child handle in memory
so `wait`/`waitpid` can inspect completion without blocking Node's single-threaded event loop.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-spawn  

| Param | Type |
| --- | --- |
| ...raw_args | <code>string</code> \| <code>Object</code> | 


**Example**
```js
const pid = Process.spawn('node', '-e', 'process.exit(0)');
```
<a name="Process.exec"></a>

### Process.exec(...raw_args) &rarr; <code>number</code>
Execute a command synchronously, update `Process.lastStatus()`, and return the exit status code.

**Difference to Ruby:** Node.js cannot replace the current process via `execve(2)`, so
`Process.exec()` runs synchronously via `System.exec()` / `child_process.spawnSync()`, updates
`Process.lastStatus()`, and returns the numeric exit status.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-exec  

| Param | Type |
| --- | --- |
| ...raw_args | <code>string</code> \| <code>Object</code> | 


**Example**
```js
const code = Process.exec('node', '-e', 'process.exit(0)');
```
<a name="Process.wait"></a>

### Process.wait([pid], [flags]) &rarr; <code>number</code> \| <code>null</code>
Wait for a tracked child process (alias for `waitpid()`).

**Difference to Ruby:** Non-blocking check against tracked children spawned via `Process.spawn()`
so Node's single-threaded event loop never deadlocks; returns `null` if the child is still running.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-wait  

| Param | Type | Default |
| --- | --- | --- |
| [pid] | <code>number</code> | <code>-1</code> | 
| [flags] | <code>number</code> | <code>0</code> | 


**Example**
```js
Process.wait(pid, Process.WNOHANG);
```
<a name="Process.waitpid"></a>

### Process.waitpid([pid], [flags]) &rarr; <code>number</code> \| <code>null</code>
Wait for a specific tracked child process (or any tracked child when `pid === -1`) and return its PID.

**Difference to Ruby:** Performs a non-blocking check against tracked children spawned via
`Process.spawn()` so Node's single-threaded event loop never deadlocks; returns `null` if the child
has not yet emitted `'exit'`.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-waitpid  

| Param | Type | Default |
| --- | --- | --- |
| [pid] | <code>number</code> | <code>-1</code> | 
| [flags] | <code>number</code> | <code>0</code> | 


**Example**
```js
Process.waitpid(pid, Process.WNOHANG);
```
<a name="Process.wait2"></a>

### Process.wait2([pid], [flags]) &rarr; <code>Array</code> \| <code>null</code>
Wait for a tracked child process and return `[pid, status]` (alias for `waitpid2()`).

**Difference to Ruby:** Non-blocking check against tracked children spawned via `Process.spawn()`
so Node's single-threaded event loop never deadlocks; returns `null` if still running.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-wait2  

| Param | Type | Default |
| --- | --- | --- |
| [pid] | <code>number</code> | <code>-1</code> | 
| [flags] | <code>number</code> | <code>0</code> | 


**Example**
```js
Process.wait2(pid, Process.WNOHANG);
```
<a name="Process.waitpid2"></a>

### Process.waitpid2([pid], [flags]) &rarr; <code>Array</code> \| <code>null</code>
Wait for a specific tracked child process (or any tracked child when `pid === -1`) and return `[pid, status]`.

**Difference to Ruby:** Performs a non-blocking check against tracked children spawned via
`Process.spawn()` so Node's single-threaded event loop never deadlocks; returns `null` if the child
has not yet emitted `'exit'`.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-waitpid2  

| Param | Type | Default |
| --- | --- | --- |
| [pid] | <code>number</code> | <code>-1</code> | 
| [flags] | <code>number</code> | <code>0</code> | 


**Example**
```js
const pair = Process.waitpid2(pid, Process.WNOHANG);
```
<a name="Process.waitall"></a>

### Process.waitall() &rarr; <code>Array.&lt;Array&gt;</code>
Collect all exited tracked child processes and return an array of `[pid, status]` pairs.

**Difference to Ruby:** Non-blocking; returns only tracked children that have already exited.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-waitall  

**Example**
```js
Process.waitall();
```
<a name="Process.detach"></a>

### Process.detach(pid) &rarr; <code>Object</code>
Detach a child process spawned by `Process.spawn()` so the parent does not need to wait on it.

**Difference to Ruby:** Calls `child.unref()` and returns `{ pid, status }` instead of a Ruby `Thread`.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-detach  

| Param | Type |
| --- | --- |
| pid | <code>number</code> | 


**Example**
```js
const handle = Process.detach(pid);
```
<a name="Process.exit"></a>

### Process.exit([status]) &rarr; <code>never</code>
Terminate the current Node.js process with the given exit status (`0` by default).
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-exit  

| Param | Type | Default |
| --- | --- | --- |
| [status] | <code>number</code> \| <code>boolean</code> | <code>0</code> | 


**Example**
```js
Process.exit(0);
```
<a name="Process.exitBang"></a>

### Process.exitBang([status]) &rarr; <code>never</code>
Immediately terminate the current Node.js process with the given exit status (`0` by default).

**Difference to Ruby:** In Node.js, `exitBang()` delegates to `process.exit()` and does not
provide a separate `Kernel#at_exit` bypass mechanism.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-exit-21  

| Param | Type | Default |
| --- | --- | --- |
| [status] | <code>number</code> \| <code>boolean</code> | <code>0</code> | 


**Example**
```js
Process.exitBang(1);
```
<a name="Process.abort"></a>

### Process.abort([msg]) &rarr; <code>never</code>
Print an optional error message to `stderr` and terminate the process with exit code `1`.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-abort  

| Param | Type |
| --- | --- |
| [msg] | <code>string</code> | 


**Example**
```js
Process.abort('fatal error');
```
<a name="Process.lastStatus"></a>

### Process.lastStatus() &rarr; <code>Object</code> \| <code>null</code>
Return the status of the last completed child process from `exec`/`wait`/`waitpid`, or `null`.
**See**: https://docs.ruby-lang.org/en/4.0/Process.html#method-c-last_status  

**Example**
```js
Process.lastStatus();
```
