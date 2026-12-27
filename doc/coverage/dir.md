# Dir Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 15 (11 exact, 4 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 5 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Dir.chdir` | `chdir()` | – | ✅ ported |  |
| `Dir.children` | `getChildren()` | – | ✅ ported |  |
| `Dir.delete` | `delete()` | – | ⚠️ ported (differs) | See `src/ruby-nice/dir.js` |
| `Dir.each_child` | `eachChild()` | – | ⚠️ ported (differs) | See `src/ruby-nice/dir.js` |
| `Dir.empty?` | `isEmpty()` | – | ⚠️ ported (differs) | See `src/ruby-nice/dir.js` |
| `Dir.entries` | `getEntries()` | – | ✅ ported |  |
| `Dir.exist?` | `isExisting()` | – | ✅ ported |  |
| `Dir.foreach` | `foreach()` | – | ⚠️ ported (differs) | See `src/ruby-nice/dir.js` |
| `Dir.getwd` | `getwd()` | – | ✅ ported |  |
| `Dir.glob` | `glob()` | – | ✅ ported |  |
| `Dir.home` | `getHome()` | – | ✅ ported |  |
| `Dir.mkdir` | `mkdir()` | – | ✅ ported |  |
| `Dir.pwd` | `pwd()` | – | ✅ ported |  |
| `Dir.rmdir` | `rmdir()` | – | ✅ ported |  |
| `Dir.unlink` | `unlink()` | – | ✅ ported |  |
| `Dir.[]` | – | – | 🚫 not portable | Ruby operator |
| `Dir.chroot` | – | – | 🚫 not portable | POSIX chroot(2) syscall |
| `Dir.fchdir` | – | – | 🚫 not portable | POSIX fchdir(2) syscall |
| `Dir.for_fd` | – | – | 🚫 not portable | Ruby Dir file descriptor wrapper |
| `Dir.open` | – | – | 🚫 not portable | Static-only class port (no Dir instances) |
