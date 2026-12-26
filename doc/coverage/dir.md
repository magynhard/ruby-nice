# Dir Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 6 (5 exact, 1 differs) | **Open:** 9 | **Native:** 0 | **Not portable:** 5 | **Portable coverage:** 40%

| Ruby | JS | Status | Note |
| --- | --- | --- | --- |
| `Dir.chdir` | `chdir()` | ✅ ported |  |
| `Dir.delete` | `delete()` | ⚠️ ported (differs) | See `src/ruby-nice/dir.js` |
| `Dir.exist?` | `isExisting()` | ✅ ported |  |
| `Dir.glob` | `glob()` | ✅ ported |  |
| `Dir.home` | `getHome()` | ✅ ported |  |
| `Dir.pwd` | `pwd()` | ✅ ported |  |
| `Dir.children` | `getChildren()` | ❌ open |  |
| `Dir.each_child` | `eachChild()` | ❌ open |  |
| `Dir.empty?` | `isEmpty()` | ❌ open |  |
| `Dir.entries` | `getEntries()` | ❌ open |  |
| `Dir.foreach` | `foreach()` | ❌ open |  |
| `Dir.getwd` | `getPwd()` | ❌ open |  |
| `Dir.mkdir` | `mkdir()` | ❌ open |  |
| `Dir.rmdir` | `rmdir()` | ❌ open |  |
| `Dir.unlink` | `unlink()` | ❌ open |  |
| `Dir.[]` | – | 🚫 not portable | Ruby operator |
| `Dir.chroot` | – | 🚫 not portable | POSIX chroot(2) syscall |
| `Dir.fchdir` | – | 🚫 not portable | POSIX fchdir(2) syscall |
| `Dir.for_fd` | – | 🚫 not portable | Ruby Dir file descriptor wrapper |
| `Dir.open` | – | 🚫 not portable | Static-only class port (no Dir instances) |
