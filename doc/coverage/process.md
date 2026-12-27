# Process Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 31 (17 exact, 14 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 16 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Process.abort` | `abort()` | – | ✅ ported |  |
| `Process.argv0` | `argv0()` | – | ✅ ported |  |
| `Process.clock_getres` | `clockGetres()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.clock_gettime` | `clockGettime()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.detach` | `detach()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.egid` | `egid()` | – | ✅ ported |  |
| `Process.egid=` | `setEgid()` | – | ✅ ported |  |
| `Process.euid` | `euid()` | – | ✅ ported |  |
| `Process.euid=` | `setEuid()` | – | ✅ ported |  |
| `Process.exec` | `exec()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.exit` | `exit()` | – | ✅ ported |  |
| `Process.exit!` | `exitBang()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.getpriority` | `getpriority()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.gid` | `gid()` | – | ✅ ported |  |
| `Process.gid=` | `setGid()` | – | ✅ ported |  |
| `Process.groups` | `groups()` | – | ✅ ported |  |
| `Process.kill` | `kill()` | – | ✅ ported |  |
| `Process.last_status` | `lastStatus()` | – | ✅ ported |  |
| `Process.pid` | `pid()` | – | ✅ ported |  |
| `Process.ppid` | `ppid()` | – | ✅ ported |  |
| `Process.setpriority` | `setpriority()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.setproctitle` | `setproctitle()` | – | ✅ ported |  |
| `Process.spawn` | `spawn()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.times` | `times()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.uid` | `uid()` | – | ✅ ported |  |
| `Process.uid=` | `setUid()` | – | ✅ ported |  |
| `Process.wait` | `wait()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.wait2` | `wait2()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.waitall` | `waitall()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.waitpid` | `waitpid()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process.waitpid2` | `waitpid2()` | – | ⚠️ ported (differs) | See `src/ruby-nice/process.js` |
| `Process._fork` | – | – | 🚫 not portable | Node.js single-threaded event loop has no POSIX fork(2) |
| `Process.daemon` | – | – | 🚫 not portable | Node.js single-threaded event loop has no POSIX daemonize |
| `Process.fork` | – | – | 🚫 not portable | Node.js single-threaded event loop has no POSIX fork(2) |
| `Process.getpgid` | – | – | 🚫 not portable | POSIX process-group syscall not exposed by Node.js |
| `Process.getpgrp` | – | – | 🚫 not portable | POSIX process-group syscall not exposed by Node.js |
| `Process.getrlimit` | – | – | 🚫 not portable | POSIX resource limit syscall not exposed by Node.js |
| `Process.getsid` | – | – | 🚫 not portable | POSIX session-id syscall not exposed by Node.js |
| `Process.groups=` | – | – | 🚫 not portable | Ruby group-table mutator not exposed portably in Node.js |
| `Process.initgroups` | – | – | 🚫 not portable | POSIX initgroups(3) not exposed by Node.js |
| `Process.maxgroups` | – | – | 🚫 not portable | Ruby group-table limit not exposed portably in Node.js |
| `Process.maxgroups=` | – | – | 🚫 not portable | Ruby group-table limit not exposed portably in Node.js |
| `Process.setpgid` | – | – | 🚫 not portable | POSIX process-group syscall not exposed by Node.js |
| `Process.setpgrp` | – | – | 🚫 not portable | POSIX process-group syscall not exposed by Node.js |
| `Process.setrlimit` | – | – | 🚫 not portable | POSIX resource limit syscall not exposed by Node.js |
| `Process.setsid` | – | – | 🚫 not portable | POSIX session-id syscall not exposed by Node.js |
| `Process.warmup` | – | – | 🚫 not portable | Ruby GC/VM warmup hint |
