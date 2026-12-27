# Digest Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 22 (19 exact, 3 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 2 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Digest.base64digest` | `base64digest()` | – | ✅ ported |  |
| `Digest.digest` | `digest()` | – | ⚠️ ported (differs) | See `src/ruby-nice/digest.js` |
| `Digest.file` | `file()` | – | ✅ ported |  |
| `Digest.hexdigest` | `hexdigest()` | – | ✅ ported |  |
| `Digest.hexencode` | `hexencode()` | – | ✅ ported |  |
| `Digest#==` | `isEqual()` | – | ✅ ported |  |
| `Digest#base64digest` | `base64digest()` | – | ✅ ported |  |
| `Digest#base64digest!` | `base64digestBang()` | – | ✅ ported |  |
| `Digest#block_length` | `getBlockLength()` | – | ✅ ported |  |
| `Digest#digest` | `digest()` | – | ⚠️ ported (differs) | See `src/ruby-nice/digest.js` |
| `Digest#digest_length` | `getDigestLength()` | – | ✅ ported |  |
| `Digest#digest!` | `digestBang()` | – | ⚠️ ported (differs) | See `src/ruby-nice/digest.js` |
| `Digest#file` | `file()` | – | ✅ ported |  |
| `Digest#hexdigest` | `hexdigest()` | – | ✅ ported |  |
| `Digest#hexdigest!` | `hexdigestBang()` | – | ✅ ported |  |
| `Digest#inspect` | `inspect()` | – | ✅ ported |  |
| `Digest#length` | `getLength()` | – | ✅ ported |  |
| `Digest#new` | `new()` | – | ✅ ported |  |
| `Digest#reset` | `reset()` | – | ✅ ported |  |
| `Digest#size` | `getSize()` | – | ✅ ported |  |
| `Digest#to_s` | `toS()` | – | ✅ ported |  |
| `Digest#update` | `update()` | – | ✅ ported |  |
| `Digest.const_missing` | – | – | 🚫 not portable | Ruby dynamic constant lookup hook |
| `Digest#<<` | – | – | 🚫 not portable | Ruby operator |
