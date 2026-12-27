# SecureRandom Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 11 (9 exact, 2 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 1 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `SecureRandom.alphanumeric` | `alphanumeric()` | – | ✅ ported |  |
| `SecureRandom.base64` | `base64()` | – | ✅ ported |  |
| `SecureRandom.bytes` | `bytes()` | – | ⚠️ ported (differs) | See `src/ruby-nice/secure-random.js` |
| `SecureRandom.hex` | `hex()` | – | ✅ ported |  |
| `SecureRandom.rand` | `rand()` | – | ✅ ported |  |
| `SecureRandom.random_bytes` | `randomBytes()` | – | ⚠️ ported (differs) | See `src/ruby-nice/secure-random.js` |
| `SecureRandom.random_number` | `randomNumber()` | – | ✅ ported |  |
| `SecureRandom.urlsafe_base64` | `urlsafeBase64()` | – | ✅ ported |  |
| `SecureRandom.uuid` | `uuid()` | – | ✅ ported |  |
| `SecureRandom.uuid_v4` | `uuidV4()` | – | ✅ ported |  |
| `SecureRandom.uuid_v7` | `uuidV7()` | – | ✅ ported |  |
| `SecureRandom.gen_random` | – | – | 🚫 not portable | Ruby internal RNG seed helper |
