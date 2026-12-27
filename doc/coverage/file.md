# File Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 51 (44 exact, 7 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 17 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `File.absolute_path` | `getAbsolutePath()` | – | ✅ ported |  |
| `File.absolute_path?` | `isAbsolutePath()` | – | ⚠️ ported (differs) | See `src/ruby-nice/file.js` |
| `File.atime` | `getAccessTime()` | – | ✅ ported |  |
| `File.basename` | `getBasename()` | – | ✅ ported |  |
| `File.binread` | `binread()` | – | ⚠️ ported (differs) | See `src/ruby-nice/file.js` |
| `File.binwrite` | `binwrite()` | – | ✅ ported |  |
| `File.birthtime` | `getBirthTime()` | – | ✅ ported |  |
| `File.chmod` | `chmod()` | – | ✅ ported |  |
| `File.chown` | `chown()` | – | ✅ ported |  |
| `File.copy_stream` | `copyStream()` | – | ✅ ported |  |
| `File.ctime` | `getCtime()` | – | ✅ ported |  |
| `File.delete` | `delete()` | – | ✅ ported |  |
| `File.directory?` | `isDirectory()` | – | ✅ ported |  |
| `File.dirname` | `getDirname()` | – | ⚠️ ported (differs) | See `src/ruby-nice/file.js` |
| `File.empty?` | `isEmpty()` | – | ✅ ported |  |
| `File.executable?` | `isExecutable()` | – | ✅ ported |  |
| `File.exist?` | `isExisting()` | – | ✅ ported |  |
| `File.expand_path` | `expandPath()` | – | ✅ ported |  |
| `File.extname` | `getExtname()` | – | ✅ ported |  |
| `File.file?` | `isFile()` | – | ✅ ported |  |
| `File.fnmatch` | `fnmatch()` | – | ✅ ported |  |
| `File.fnmatch?` | `isFnmatch()` | – | ✅ ported |  |
| `File.foreach` | `foreach()` | – | ⚠️ ported (differs) | See `src/ruby-nice/file.js` |
| `File.ftype` | `ftype()` | – | ✅ ported |  |
| `File.identical?` | `isIdentical()` | – | ✅ ported |  |
| `File.join` | `join()` | – | ✅ ported |  |
| `File.link` | `link()` | – | ✅ ported |  |
| `File.lstat` | `lstat()` | – | ⚠️ ported (differs) | See `src/ruby-nice/file.js` |
| `File.lutime` | `lutime()` | – | ✅ ported |  |
| `File.mtime` | `getMtime()` | – | ✅ ported |  |
| `File.path` | `path()` | – | ✅ ported |  |
| `File.read` | `read()` | – | ✅ ported |  |
| `File.readable?` | `isReadable()` | – | ✅ ported |  |
| `File.readlines` | `readLines()` | – | ✅ ported |  |
| `File.readlink` | `readlink()` | – | ✅ ported |  |
| `File.realdirpath` | `getRealDirpath()` | – | ✅ ported |  |
| `File.realpath` | `getRealpath()` | – | ✅ ported |  |
| `File.rename` | `rename()` | – | ✅ ported |  |
| `File.size` | `getSize()` | – | ✅ ported |  |
| `File.size?` | `getSizeOrNull()` | – | ✅ ported |  |
| `File.split` | `split()` | – | ⚠️ ported (differs) | See `src/ruby-nice/file.js` |
| `File.stat` | `stat()` | – | ⚠️ ported (differs) | See `src/ruby-nice/file.js` |
| `File.symlink` | `symlink()` | – | ✅ ported |  |
| `File.symlink?` | `isSymlink()` | – | ✅ ported |  |
| `File.truncate` | `truncate()` | – | ✅ ported |  |
| `File.umask` | `umask()` | – | ✅ ported |  |
| `File.unlink` | `unlink()` | – | ✅ ported |  |
| `File.utime` | `utime()` | – | ✅ ported |  |
| `File.writable?` | `isWritable()` | – | ✅ ported |  |
| `File.write` | `write()` | – | ✅ ported |  |
| `File.zero?` | `isZero()` | – | ✅ ported |  |
| `File.blockdev?` | – | – | 🚫 not portable | POSIX block device check |
| `File.chardev?` | – | – | 🚫 not portable | POSIX char device check |
| `File.executable_real?` | – | – | 🚫 not portable | POSIX real-uid permission check |
| `File.grpowned?` | – | – | 🚫 not portable | POSIX group ownership check |
| `File.lchmod` | – | – | 🚫 not portable | POSIX symlink chmod syscall |
| `File.lchown` | – | – | 🚫 not portable | POSIX symlink chown syscall |
| `File.mkfifo` | – | – | 🚫 not portable | POSIX named pipe syscall |
| `File.owned?` | – | – | 🚫 not portable | POSIX ownership check |
| `File.pipe?` | – | – | 🚫 not portable | POSIX named pipe check |
| `File.readable_real?` | – | – | 🚫 not portable | POSIX real-uid permission check |
| `File.setgid?` | – | – | 🚫 not portable | POSIX setgid bit check |
| `File.setuid?` | – | – | 🚫 not portable | POSIX setuid bit check |
| `File.socket?` | – | – | 🚫 not portable | POSIX socket file check |
| `File.sticky?` | – | – | 🚫 not portable | POSIX sticky bit check |
| `File.world_readable?` | – | – | 🚫 not portable | POSIX permission check |
| `File.world_writable?` | – | – | 🚫 not portable | POSIX permission check |
| `File.writable_real?` | – | – | 🚫 not portable | POSIX real-uid permission check |
