# Changelog

All notable changes to this project will be documented in this file.

## [0.5.0] - 2026-12-28

### Added

- **Web Stdlib Expansion (8 new World 2 classes; 32-class Ruby 4.0 coverage matrix at 100% portable coverage)**:
  - `CGI` (`RubyNice.CGI`, Node + Browser): `escapeHTML`/`escapeHtml`/`h`, `unescapeHTML`/`unescapeHtml`, `escapeElement`, `unescapeElement`, `escape`, `unescape`, `escapeURIComponent`/`escapeUriComponent`, `unescapeURIComponent`/`unescapeUriComponent`, `parse`.
  - `URI` (`RubyNice.URI`, Node + Browser, static + instantiable): `parse`, `new`, `for`, `split`, `join`, `encodeWwwForm`, `decodeWwwForm`, `encodeWwwFormComponent`, `decodeWwwFormComponent`, `encodeUriComponent`, `decodeUriComponent`, `extract`, `regexp`, `schemeList`, `getEncoding`, and full `URI::Generic` instance API (`merge`/`mergeBang`, `normalize`/`normalizeBang`, `routeFrom`, `routeTo`, `select`, getters/setters).
  - `IPAddr` (`RubyNice.IPAddr`, Node + Browser, instantiable, `BigInt`-backed IPv4/IPv6): `new`, `newNtoh`, `ntop`, predicates (`isIpv4`, `isIpv6`, `includes`, `isLoopback`, `isPrivate`, `isLinkLocal`, `isIpv4Mapped`, `isIpv4Compat`), `cidr`, `getNetmask`, `getWildcardMask`, `hton`, `reverse`, `ip6Arpa`, `ip6Int`, `mask`, `succ`, `toRange` (returning `RubyNice.Range`), `ipv4Mapped`, `ipv4Compat`, `native`, bitwise operations, and `zone_id` accessors.
  - `Zlib` (`RubyNice.Zlib`, Node-only): `deflate`, `inflate`, `gzip`, `gunzip`, `crc32`, `crc32Combine`, `adler32`, `adler32Combine`, `crcTable`, `zlibVersion`, `Deflate.deflate`, `Inflate.inflate`, and standard constants.
  - `StringIO` (`RubyNice.StringIO`, Node + Browser, instantiable): full in-memory stream API compatible with `FileUtils.compareStream()` / `copyStream()`.
  - `Benchmark` (`RubyNice.Benchmark`, Node + Browser): `measure`, `realtime`, `ms`, `bm`, `bmbm`, `benchmark`, and `Benchmark.Tms`.
  - `Logger` (`RubyNice.Logger`, Node + Browser for console/stream/silent, Node-only for file paths): severity constants, predicates, bang setters, lazy callbacks, custom formatters, `withLevel`, `reopen`, `close`.
  - `StringScanner` (`RubyNice.StringScanner`, Node + Browser, instantiable): `scan`, `scanUntil`, `skip`, `skipUntil`, `check`, `checkUntil`, `exist`, `match`, `scanFull`, `searchFull`, `scanInteger`, `getch`, `getByte`, `scanByte`, `peek`, `peekByte`, `unscan`, captures, named captures, `valuesAt`.
- **Branding & Documentation**:
  - Added centered `ruby-nice` emblem logo (`assets/logo.png`) in `README.md`.
  - Added concrete `rb_*` Ruby mirror usage examples and Web Stdlib samples in `README.md`.
  - Added `TODO.md` documenting ActiveSupport/Rails ergonomics (`0.6.0+`), additional Ruby stdlib candidates, and tooling roadmap ideas.
- **Ruby 4.0 Expansion — Tier 1, Tier 2, and Tier 3 Modules (24-class coverage matrix: 894 ported / 0 open, 100% portable coverage)**:
  - **Tier 1**:
    - `Date` (`Time#` & portable `Date#` on `Date.prototype`): predicates (`isSunday`..`isSaturday`, `isUtc`, `isDst`, `isLeap`, `isGregorian`, `isJulian`), formatting (`strftime`, `iso8601`, `rfc2822`, `httpdate`, `asctime`, `toS`, `jisx0301`), accessors (`toI`, `toF`, `toA`, `toDate`, `getMon`, `getMday`, `rb_year`, `getHour`, `getMin`, `getSec`, `getWday`, `getYday`, `getUsec`, `getNsec`, `getSubsec`, `getUtcOffset`, `getZone`, `getCwday`, `getCweek`, `getCwyear`, `getJd`, `getMjd`, `getLd`, `getAjd`, `getAmjd`, `getDayFraction`), rounding (`round`, `floor`, `ceil`), timezone mode (`utc`, `getutc`, `localtime`, `getlocal`), and calendar iteration (`nextDay`, `prevDay`, `nextMonth`, `prevMonth`, `nextYear`, `prevYear`, `succ`, `upto`, `downto`, `step`).
    - `Set` (`Set.prototype`, leaving ES2025 native `Set` methods untouched): `isEmpty`, `toA`, `toS`, `toSet`, `join`, `classify`, `divide`, `flatten`, `flattenBang` (with cyclic-Set detection), `merge`, `subtract`, `replace`, `deleteIf`, `keepIf`, `filterBang`, `rejectBang`, `isSubset`, `isProperSubset`, `isSuperset`, `isProperSuperset`, `isDisjoint`, `intersects`, `addOrNull`, `deleteOrNull`, `mapSet`, `mapBang`, `rejectSet`, `reset`, `compareByIdentity`, `comparesByIdentity`, and `rb_*` mirrors (`rb_union`, `rb_intersection`, `rb_difference`, `rb_delete`, `rb_clear`, `rb_include__q`, `rb_member__q`, `rb_each`, `rb_add`, `rb_append`, `rb_size`, `rb_length`).
    - `SecureRandom` (`RubyNice.SecureRandom`, Web Crypto chunked): `bytes`, `randomBytes`, `hex`, `base64`, `urlsafeBase64`, `alphanumeric`, `uuid`, `uuidV4`, `uuidV7`, `randomNumber`, `rand`.
    - `Regexp` (`RubyNice.Regexp` + `RegExp.prototype` + hybrid `globalThis.RegExp`): `escape`, `quote`, `union`, `compile`, `tryConvert`, `isLinearTime`, `lastMatch` (`rb_last_match`), `matches`, `match`, `getNamedCaptures`, `getNames`, `isCasefold`, `getSource`, `getOptions`, `toS`, `hasFixedEncoding`, `getEncoding`, and `IGNORECASE`/`EXTENDED`/`MULTILINE`/`FIXEDENCODING`/`NOENCODING` constants.
  - **Tier 2**:
    - `Shellwords` (`RubyNice.Shellwords`): `escape`, `shellescape`, `join`, `shelljoin`, `split`, `shellsplit`, `shellwords`.
    - `Base64` (`RubyNice.Base64`): `encode64`, `decode64`, `strictEncode64`, `strictDecode64`, `urlsafeEncode64`, `urlsafeDecode64`.
    - `Digest` (`RubyNice.Digest`, Node-only): `hexencode`, `sha256`, `sha512`, `sha384`, `sha1`, `md5`, `hexdigest`, `base64digest`, `digest`, `file`, and instantiable `Digest.SHA256`, `Digest.SHA512`, `Digest.SHA384`, `Digest.SHA1`, `Digest.MD5` with non-destructive `copy()` reads and `*Bang()` reset methods.
  - **Tier 3**:
    - `Range` (`RubyNice.Range`, instantiable): `new`/`RubyNice.Range.new` supporting numeric, string, Date, and beginless/endless ranges, `getBegin`, `getEnd`, `excludesEnd`, `toA`, `getEntries`, `getFirst`, `getLast`, `each`, `step`, `reverseEach`, `includes`, `hasMember`, `covers`, `overlaps`, `getMin`, `getMax`, `minmax`, `getSize`, `count`, `bsearch`, `map`, `select`, `filter`, `reject`, `toS`, `toSet`, `isEqual`.
    - `Pathname` (`RubyNice.Pathname`, Node-only, instantiable): path manipulation, traversal (`ascend`, `descend`, `eachFilename`), predicates (including POSIX `Stats`-backed `isBlockdev`, `isChardev`, `isPipe`, `isSocket`, `isOwned`, `isGrpowned`, `isSetuid`, `isSetgid`, `isSticky`, `isWorldReadable`, `isWorldWritable`), and file/dir I/O helpers.
    - `CSV` (`RubyNice.CSV`, instantiable + static): RFC 4180 parser/generator (`parse`, `parseLine`, `generate`, `generateLine`, `generateLines`, `filter`, `instance`, `convert`, `headerConvert`) plus Node-only file helpers (`read`, `readlines`, `foreach`, `table`, `open`).
    - `Tempfile` (`RubyNice.Tempfile`, Node-only, instantiable): `new`, `open`, `create` with `[prefix, suffix]` basenames, automatic process-exit cleanup registry, and IO methods.
    - `Process` (`RubyNice.Process`, Node-only): `pid`, `ppid`, `argv0`, `setproctitle`, `uid`/`euid`/`gid`/`egid` & setters, `groups`, `getpriority`/`setpriority`, `clockGettime`, `clockGetres`, `times`, `kill`, `spawn`, `exec`, `wait`/`waitpid`/`wait2`/`waitpid2`/`waitall`, `detach`, `exit`, `exitBang`, `abort`, `lastStatus`.
- **100% Portable Ruby 4.0 Coverage across all 11 core classes (468 ported / 0 open)**:
  - `Dir`: `foreach`, `getwd`, `rmdir`, `unlink`.
  - `Number` (`Float` & `Integer`): `isInfinite` (`rb_infinite__q`), `divmod` (`rb_divmod`), `modulo` (`rb_modulo`), `toF` (`rb_to_f`), `toI` (`rb_to_i`), `div` (`rb_div`), `ceildiv` (`rb_ceildiv`), `remainder` (`rb_remainder`), `gcd` (`rb_gcd`), `lcm` (`rb_lcm`), `gcdlcm` (`rb_gcdlcm`), `chr` (`rb_chr`), `ord` (`rb_ord`), `next` (`rb_next`), `succ` (`rb_succ`), `pred` (`rb_pred`).
  - `Hash` (`Object.prototype`): `hasAnyObject` (`rb_any__q`), `assocObject` (`rb_assoc`), `rassocObject` (`rb_rassoc`), `clearObject` (`rb_clear`), `compactBangObject` (`rb_compact__b`), `deleteIfObject` (`rb_delete_if`), `keepIfObject` (`rb_keep_if`), `filterBangObject` (`rb_filter__b`, `rb_select__b`), `rejectBangObject` (`rb_reject__b`), `eachObject` (`rb_each`), `eachPairObject` (`rb_each_pair`), `eachKeyObject` (`rb_each_key`), `eachValueObject` (`rb_each_value`), `fetchValuesObject` (`rb_fetch_values`), `flattenObject` (`rb_flatten`), `hasValueObject` (`rb_has_value__q`, `rb_value__q`), `keyObject` (`rb_key`), `sizeObject` (`rb_size`, `rb_length`), `replaceObject` (`rb_replace`), `shiftObject` (`rb_shift`), `storeObject` (`rb_store`), `toHObject` (`rb_to_h`), `toSObject` (`rb_to_s`), `transformKeysBangObject` (`rb_transform_keys__b`), `transformValuesBangObject` (`rb_transform_values__b`), `valuesAtObject` (`rb_values_at`).
- **Expanded `Env` (`ENV`) Coverage**:
  - Added `fetch`, `hasKey`, `hasValue`, `delete`, `getKeys`, `getValues`, `isEmpty`, `getSize`, `toH`, `toA`, `toS`, `slice`, `except`, `select`, `filter`, `reject`, `each`, `eachKey`, `eachValue`, `store`, `selectBang`, `filterBang`, `rejectBang`, `deleteIf`, `keepIf`, `clear`, `replace`, `update`, `mergeBang`, `shift`, `invert`, `key`, `assoc`, `rassoc`, `valuesAt`.
- **Expanded `FileUtils` Coverage**:
  - Added `touch`, `rm`, `remove`, `rmF`, `removeFile`, `safeUnlink`, `rmtree`, `mkdir`, `makedirs`, `mkpath`, `rmdir`, `removeDir`, `removeEntry`, `removeEntrySecure`, `chmod`, `chmodR`, `chown`, `chownR`, `lnS`, `symlink`, `lnSf`, `lnSr`, `ln`, `link`, `linkEntry`, `cmp`, `compareFile`, `isIdentical`, `compareStream`, `copyStream`, `install`, `copyFile`, `copyEntry`, `cpLr`, `pwd`, `getwd`, `cd`, `chdir`, `isUptodate`.
- **Expanded `File` Coverage**:
  - Added `binread`, `binwrite`, `isReadable`, `isWritable`, `isExecutable`, `isSymlink`, `isZero`, `getSizeOrNull`, `chmod`, `chown`, `symlink`, `link`, `readlink`, `unlink`, `truncate`, `foreach`, `fnmatch`, `getRealDirpath`, `stat`, `lstat`, `isIdentical`, `ftype`, `utime`, `lutime`, `umask`, `path`, `copyStream`, and `FNM_*` constants (`FNM_NOESCAPE`, `FNM_PATHNAME`, `FNM_DOTMATCH`, `FNM_CASEFOLD`, `FNM_EXTGLOB`).
- **Expanded `String` Coverage & Colliding `rb_*` Mirrors**:
  - Direct + `rb_*` mirrors: `gsub`, `partition`, `rpartition`, `count`, `delete`, `trS`, `casecmp`, `equalsIgnoreCase`, `ord`, `chr`, `codepoints`, `eachCodepoint`, `graphemeClusters`, `eachGraphemeCluster`, `eachChar`, `eachLine`, `toI`, `toF`, `hex`, `oct`, `insert`, `prepend`, `succ`, `next`, `upto`, `toS`, `sum`, `scrub`, `clear`.
  - Colliding `rb_*` mirrors (leaving native `String.prototype` untouched): `rb_sub`, `rb_split`, `rb_slice`, `rb_include__q`, `rb_start_with__q`, `rb_end_with__q`, `rb_index`, `rb_rindex`, `rb_match`, `rb_match__q`, `rb_length`, `rb_size`.
- **Expanded `Array` / `Enumerable` Coverage, Bang Methods & Colliding `rb_*` Mirrors**:
  - Extended `getMax` (`rb_max`) and `getMin` (`rb_min`) with optional count `n`, `null` count, and comparator support.
  - Direct + `rb_*` mirrors: `maxBy`, `minBy`, `minmax`, `minmaxBy`, `sortBy`, `sortByBang`, `filterMap`, `count`, `hasNone`, `hasOne`, `eachWithObject`, `takeWhile`, `dropWhile`, `reverseEach`, `dig`, `fetch`, `valuesAt`, `fetchValues`, `deleteAt`, `delete`, `deleteIf`, `keepIf`, `transpose`, `union`, `intersection`, `difference`, `intersects`, `combination`, `repeatedCombination`, `permutation`, `repeatedPermutation`, `product`, `bsearch`, `bsearchIndex`, `assoc`, `rassoc`, `clear`, `insert`, `replace`, `cycle`, `eachIndex`, `grep`, `grepV`, `chunkWhile`, `sliceBefore`, `sliceAfter`, `sliceWhen`, `chain`, `eachEntry`, `toA`, `toH`, `toS`.
  - Missing Bang methods: `flattenBang`, `rotateBang`, `shuffleBang`, `mapBang`, `collectBang`, `filterBang`, `selectBang`, `rejectBang`, `sliceBang`.
  - Colliding `rb_*` mirrors (leaving native `Array.prototype` untouched): `rb_reverse` (non-mutating), `rb_reverse__b`, `rb_sort` (non-mutating), `rb_sort__b`, `rb_each`, `rb_map`, `rb_collect`, `rb_filter`, `rb_select`, `rb_find_all`, `rb_find`, `rb_detect`, `rb_find_index`, `rb_index`, `rb_rindex`, `rb_rfind`, `rb_include__q`, `rb_member__q`, `rb_all__q`, `rb_any__q`, `rb_slice`, `rb_flat_map`, `rb_collect_concat`, `rb_reduce`, `rb_inject`, `rb_entries`, `rb_length`, `rb_size`, `rb_join`, `rb_concat`, `rb_push`, `rb_append`, `rb_pop`, `rb_shift`, `rb_unshift`, `rb_prepend`, `rb_fill`, `rb_at`.
- **TypeScript Definitions (`.d.ts` / `.d.mts` / `.d.cts`)**:
  - Added full TypeScript declarations in `types/` covering all 32 classes — World 1 `declare global` augmentations (`Object`, `Array`, `String`, `Number`, `Date`, `Set`, `RegExp`, and hybrid `globalThis.Math` / `globalThis.RegExp` with direct methods and `rb_*` mirrors) and all 24 World 2 static and instantiable `RubyNice.*` classes (`Dir`, `Env`, `File`, `FileUtils`, `Math`, `System`, `SecureRandom`, `Regexp`, `Shellwords`, `Base64`, `Digest`, `Range`, `Pathname`, `CSV`, `Tempfile`, `Process`, `CGI`, `URI`, `IPAddr`, `Zlib`, `StringIO`, `Benchmark`, `Logger`, `StringScanner`), wired in `package.json` for root, browser, and subpath ESM/CJS/bundler imports.
  - Added `test:types` script and TypeScript test suites under `spec/types/`.
- **Browser Packaging & Bundler Support**:
  - Added browser-safe entry points (`src/esm/ruby-nice.browser.js`, `src/ruby-nice/ruby-nice.browser.js`) and `"browser"` export condition in `package.json`.
  - Included `dist/ruby-nice.min.js`, `dist/ruby-nice.bundle.js`, `dist/ruby-nice.bundle.min.js`, `types/**/*`, and `CHANGELOG.md` in `package.json` `files`.
  - Added `--minor` version bump support to `scripts/build.js`.

### Changed

- **Minimum Node.js Version (`>= 22.0.0`)**:
  - Raised `engines.node` from `>=16.7.0` to `>=22.0.0`.
- **Browser Build Target (Terser ES2020)**:
  - Replaced Babel/ES5 transpilation with Terser targeting ES2020 for minified browser bundles.
- **Two-World Architecture & No-Override Rule**:
  - Introduced `RubyNice.definePatchMethod()` and unconditional 1:1 `rb_<snake_case>` mirrors (`?` → `__q`, `!` → `__b`) on patched built-ins without ever overriding native JS methods; World 2 `RubyNice.*` classes expose pure `camelCase` only.
- **3-Way Predicate Naming Convention (Option A)**:
  - Standardized `?` predicates into `isX()` (state/adjective/type), `hasX()` (possession/presence), and `<verb>s()` (transitive verbs/options such as `includes`, `covers`, `overlaps`, `excludesEnd`, `intersects`, `matches`, `returnsHeaders`, `writesHeaders`, `skipsBlanks`, `forcesQuotes`, `usesLiberalParsing`), grandfathering `File.isExisting`/`Dir.isExisting`/`Pathname.isExisting` and eliminating redundant `isFnmatch` / double `isIs*` prefixes.
- **Ruby-Style Error Policy**:
  - Programmer errors and invalid receivers/arguments now throw explicit Ruby-style `Error` instances (`ArgumentError`, `TypeError`, `RangeError`, `NoMethodError`, `Math::DomainError`) instead of logging `console.warn` or returning silently.
- **Ruby 4.0 Parity Fixes**:
  - Aligned `Number#round`/`ceil`/`floor`, `File.getDirname`/`getBasename`, and `String#toUpCase`/`toDownCase` (plus added `capitalize`) with Ruby 4.0 semantics.
- **Shallow Semantics for `Object.prototype.mapObject` and `Object.prototype.filterObject`**:
  - Removed `structuredClone` from `mapObject` (`rb_map`) and `filterObject` (`rb_filter`, `rb_select`) so function values, symbols, and nested object references pass through by shallow reference consistently with Ruby `Hash#map`/`select` and `rejectObject`/`compactObject`/`sliceObject`.
