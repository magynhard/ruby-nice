# Pathname Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 88 (78 exact, 10 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 13 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Pathname.getwd` | `getwd()` | – | ✅ ported |  |
| `Pathname.glob` | `glob()` | – | ✅ ported |  |
| `Pathname.mktmpdir` | `mktmpdir()` | – | ✅ ported |  |
| `Pathname.pwd` | `pwd()` | – | ✅ ported |  |
| `Pathname#==` | `isEqual()` | – | ✅ ported |  |
| `Pathname#absolute?` | `isAbsolute()` | – | ✅ ported |  |
| `Pathname#ascend` | `ascend()` | – | ⚠️ ported (differs) | See `src/ruby-nice/pathname.js` |
| `Pathname#atime` | `atime()` | – | ✅ ported |  |
| `Pathname#basename` | `basename()` | – | ✅ ported |  |
| `Pathname#binread` | `binread()` | – | ⚠️ ported (differs) | See `src/ruby-nice/pathname.js` |
| `Pathname#binwrite` | `binwrite()` | – | ✅ ported |  |
| `Pathname#birthtime` | `birthtime()` | – | ✅ ported |  |
| `Pathname#blockdev?` | `isBlockdev()` | – | ✅ ported |  |
| `Pathname#chardev?` | `isChardev()` | – | ✅ ported |  |
| `Pathname#children` | `children()` | – | ✅ ported |  |
| `Pathname#chmod` | `chmod()` | – | ✅ ported |  |
| `Pathname#chown` | `chown()` | – | ✅ ported |  |
| `Pathname#cleanpath` | `cleanpath()` | – | ✅ ported |  |
| `Pathname#ctime` | `ctime()` | – | ✅ ported |  |
| `Pathname#delete` | `delete()` | – | ✅ ported |  |
| `Pathname#descend` | `descend()` | – | ⚠️ ported (differs) | See `src/ruby-nice/pathname.js` |
| `Pathname#directory?` | `isDirectory()` | – | ✅ ported |  |
| `Pathname#dirname` | `dirname()` | – | ✅ ported |  |
| `Pathname#each_child` | `eachChild()` | – | ⚠️ ported (differs) | See `src/ruby-nice/pathname.js` |
| `Pathname#each_entry` | `eachEntry()` | – | ⚠️ ported (differs) | See `src/ruby-nice/pathname.js` |
| `Pathname#each_filename` | `eachFilename()` | – | ⚠️ ported (differs) | See `src/ruby-nice/pathname.js` |
| `Pathname#each_line` | `eachLine()` | – | ⚠️ ported (differs) | See `src/ruby-nice/pathname.js` |
| `Pathname#empty?` | `isEmpty()` | – | ✅ ported |  |
| `Pathname#entries` | `entries()` | – | ✅ ported |  |
| `Pathname#executable_real?` | `isExecutableReal()` | – | ✅ ported |  |
| `Pathname#executable?` | `isExecutable()` | – | ✅ ported |  |
| `Pathname#exist?` | `isExisting()` | – | ✅ ported |  |
| `Pathname#expand_path` | `expandPath()` | – | ✅ ported |  |
| `Pathname#extname` | `extname()` | – | ✅ ported |  |
| `Pathname#file?` | `isFile()` | – | ✅ ported |  |
| `Pathname#find` | `find()` | – | ⚠️ ported (differs) | See `src/ruby-nice/pathname.js` |
| `Pathname#fnmatch` | `fnmatch()` | – | ✅ ported |  |
| `Pathname#fnmatch?` | `isFnmatch()` | – | ✅ ported |  |
| `Pathname#ftype` | `ftype()` | – | ✅ ported |  |
| `Pathname#glob` | `glob()` | – | ✅ ported |  |
| `Pathname#grpowned?` | `isGrpowned()` | – | ✅ ported |  |
| `Pathname#join` | `join()` | – | ✅ ported |  |
| `Pathname#lstat` | `lstat()` | – | ⚠️ ported (differs) | See `src/ruby-nice/pathname.js` |
| `Pathname#lutime` | `lutime()` | – | ✅ ported |  |
| `Pathname#make_link` | `makeLink()` | – | ✅ ported |  |
| `Pathname#make_symlink` | `makeSymlink()` | – | ✅ ported |  |
| `Pathname#mkdir` | `mkdir()` | – | ✅ ported |  |
| `Pathname#mkpath` | `mkpath()` | – | ✅ ported |  |
| `Pathname#mountpoint?` | `isMountpoint()` | – | ✅ ported |  |
| `Pathname#mtime` | `mtime()` | – | ✅ ported |  |
| `Pathname#owned?` | `isOwned()` | – | ✅ ported |  |
| `Pathname#parent` | `parent()` | – | ✅ ported |  |
| `Pathname#pipe?` | `isPipe()` | – | ✅ ported |  |
| `Pathname#read` | `read()` | – | ✅ ported |  |
| `Pathname#readable_real?` | `isReadableReal()` | – | ✅ ported |  |
| `Pathname#readable?` | `isReadable()` | – | ✅ ported |  |
| `Pathname#readlines` | `readlines()` | – | ✅ ported |  |
| `Pathname#readlink` | `readlink()` | – | ✅ ported |  |
| `Pathname#realdirpath` | `realdirpath()` | – | ✅ ported |  |
| `Pathname#realpath` | `realpath()` | – | ✅ ported |  |
| `Pathname#relative_path_from` | `relativePathFrom()` | – | ✅ ported |  |
| `Pathname#relative?` | `isRelative()` | – | ✅ ported |  |
| `Pathname#rename` | `rename()` | – | ✅ ported |  |
| `Pathname#rmdir` | `rmdir()` | – | ✅ ported |  |
| `Pathname#rmtree` | `rmtree()` | – | ✅ ported |  |
| `Pathname#root?` | `isRoot()` | – | ✅ ported |  |
| `Pathname#setgid?` | `isSetgid()` | – | ✅ ported |  |
| `Pathname#setuid?` | `isSetuid()` | – | ✅ ported |  |
| `Pathname#size` | `getSize()` | – | ✅ ported |  |
| `Pathname#size?` | `getSizeOrNull()` | – | ✅ ported |  |
| `Pathname#socket?` | `isSocket()` | – | ✅ ported |  |
| `Pathname#split` | `split()` | – | ✅ ported |  |
| `Pathname#stat` | `stat()` | – | ⚠️ ported (differs) | See `src/ruby-nice/pathname.js` |
| `Pathname#sticky?` | `isSticky()` | – | ✅ ported |  |
| `Pathname#sub` | `sub()` | – | ✅ ported |  |
| `Pathname#sub_ext` | `subExt()` | – | ✅ ported |  |
| `Pathname#symlink?` | `isSymlink()` | – | ✅ ported |  |
| `Pathname#to_path` | `toPath()` | – | ✅ ported |  |
| `Pathname#to_s` | `toS()` | – | ✅ ported |  |
| `Pathname#truncate` | `truncate()` | – | ✅ ported |  |
| `Pathname#unlink` | `unlink()` | – | ✅ ported |  |
| `Pathname#utime` | `utime()` | – | ✅ ported |  |
| `Pathname#world_readable?` | `isWorldReadable()` | – | ✅ ported |  |
| `Pathname#world_writable?` | `isWorldWritable()` | – | ✅ ported |  |
| `Pathname#writable_real?` | `isWritableReal()` | – | ✅ ported |  |
| `Pathname#writable?` | `isWritable()` | – | ✅ ported |  |
| `Pathname#write` | `write()` | – | ✅ ported |  |
| `Pathname#zero?` | `isZero()` | – | ✅ ported |  |
| `Pathname#/` | – | – | 🚫 not portable | Ruby operator |
| `Pathname#+` | – | – | 🚫 not portable | Ruby operator |
| `Pathname#<=>` | – | – | 🚫 not portable | Ruby operator |
| `Pathname#===` | – | – | 🚫 not portable | Ruby operator |
| `Pathname#eql?` | – | – | 🚫 not portable | Ruby object equality protocol |
| `Pathname#freeze` | – | – | 🚫 not portable | Ruby object freezing semantics |
| `Pathname#hash` | – | – | 🚫 not portable | Ruby object hashing |
| `Pathname#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `Pathname#lchmod` | – | – | 🚫 not portable | POSIX symlink chmod syscall (not exposed on Node node:fs on Linux) |
| `Pathname#lchown` | – | – | 🚫 not portable | POSIX symlink chown syscall (not exposed on Node node:fs on Linux) |
| `Pathname#open` | – | – | 🚫 not portable | Ruby IO file handle streaming API |
| `Pathname#opendir` | – | – | 🚫 not portable | Ruby Dir handle streaming API |
| `Pathname#sysopen` | – | – | 🚫 not portable | POSIX low-level fd open |
