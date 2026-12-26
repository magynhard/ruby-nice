# File Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 16 (15 exact, 1 differs) | **Open:** 35 | **Native:** 0 | **Not portable:** 17 | **Portable coverage:** 31.4%

| Ruby | JS | Status | Note |
| --- | --- | --- | --- |
| `File.absolute_path` | `getAbsolutePath()` | ✅ ported |  |
| `File.atime` | `getAccessTime()` | ✅ ported |  |
| `File.basename` | `getBasename()` | ✅ ported |  |
| `File.birthtime` | `getBirthTime()` | ✅ ported |  |
| `File.delete` | `delete()` | ✅ ported |  |
| `File.directory?` | `isDirectory()` | ✅ ported |  |
| `File.dirname` | `getDirname()` | ⚠️ ported (differs) | See `src/ruby-nice/file.js` |
| `File.empty?` | `isEmpty()` | ✅ ported |  |
| `File.exist?` | `isExisting()` | ✅ ported |  |
| `File.expand_path` | `expandPath()` | ✅ ported |  |
| `File.file?` | `isFile()` | ✅ ported |  |
| `File.join` | `join()` | ✅ ported |  |
| `File.read` | `read()` | ✅ ported |  |
| `File.rename` | `rename()` | ✅ ported |  |
| `File.size` | `getSize()` | ✅ ported |  |
| `File.write` | `write()` | ✅ ported |  |
| `File.absolute_path?` | `isAbsolutePath()` | ❌ open |  |
| `File.binread` | `binread()` | ❌ open |  |
| `File.binwrite` | `binwrite()` | ❌ open |  |
| `File.chmod` | `chmod()` | ❌ open |  |
| `File.chown` | `chown()` | ❌ open |  |
| `File.copy_stream` | `copyStream()` | ❌ open |  |
| `File.ctime` | `getCtime()` | ❌ open |  |
| `File.executable?` | `isExecutable()` | ❌ open |  |
| `File.extname` | `getExtname()` | ❌ open |  |
| `File.fnmatch` | `fnmatch()` | ❌ open |  |
| `File.fnmatch?` | `isFnmatch()` | ❌ open |  |
| `File.foreach` | `foreach()` | ❌ open |  |
| `File.ftype` | `ftype()` | ❌ open |  |
| `File.identical?` | `isIdentical()` | ❌ open |  |
| `File.link` | `link()` | ❌ open |  |
| `File.lstat` | `lstat()` | ❌ open |  |
| `File.lutime` | `lutime()` | ❌ open |  |
| `File.mtime` | `getMtime()` | ❌ open |  |
| `File.path` | `path()` | ❌ open |  |
| `File.readable?` | `isReadable()` | ❌ open |  |
| `File.readlines` | `readLines()` | ❌ open |  |
| `File.readlink` | `readLink()` | ❌ open |  |
| `File.realdirpath` | `getRealDirpath()` | ❌ open |  |
| `File.realpath` | `getRealpath()` | ❌ open |  |
| `File.size?` | `getSizeOrNull()` | ❌ open |  |
| `File.split` | `split()` | ❌ open |  |
| `File.stat` | `stat()` | ❌ open |  |
| `File.symlink` | `symlink()` | ❌ open |  |
| `File.symlink?` | `isSymlink()` | ❌ open |  |
| `File.truncate` | `truncate()` | ❌ open |  |
| `File.umask` | `umask()` | ❌ open |  |
| `File.unlink` | `unlink()` | ❌ open |  |
| `File.utime` | `utime()` | ❌ open |  |
| `File.writable?` | `isWritable()` | ❌ open |  |
| `File.zero?` | `isZero()` | ❌ open |  |
| `File.blockdev?` | – | 🚫 not portable | POSIX block device check |
| `File.chardev?` | – | 🚫 not portable | POSIX char device check |
| `File.executable_real?` | – | 🚫 not portable | POSIX real-uid permission check |
| `File.grpowned?` | – | 🚫 not portable | POSIX group ownership check |
| `File.lchmod` | – | 🚫 not portable | POSIX symlink chmod syscall |
| `File.lchown` | – | 🚫 not portable | POSIX symlink chown syscall |
| `File.mkfifo` | – | 🚫 not portable | POSIX named pipe syscall |
| `File.owned?` | – | 🚫 not portable | POSIX ownership check |
| `File.pipe?` | – | 🚫 not portable | POSIX named pipe check |
| `File.readable_real?` | – | 🚫 not portable | POSIX real-uid permission check |
| `File.setgid?` | – | 🚫 not portable | POSIX setgid bit check |
| `File.setuid?` | – | 🚫 not portable | POSIX setuid bit check |
| `File.socket?` | – | 🚫 not portable | POSIX socket file check |
| `File.sticky?` | – | 🚫 not portable | POSIX sticky bit check |
| `File.world_readable?` | – | 🚫 not portable | POSIX permission check |
| `File.world_writable?` | – | 🚫 not portable | POSIX permission check |
| `File.writable_real?` | – | 🚫 not portable | POSIX real-uid permission check |
