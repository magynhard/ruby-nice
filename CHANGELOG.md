# Changelog

All notable changes to this project will be documented in this file.

## [0.5.0] - 2026-12-27

### Added

- **100% Portable Ruby 4.0 Coverage across all 11 classes (468 ported / 0 open)**:
  - `Dir`: `foreach`, `getwd`, `rmdir`, `unlink`.
  - `Number` (`Float` & `Integer`): `isInfinite` (`rb_infinite__q`), `divmod` (`rb_divmod`), `modulo` (`rb_modulo`), `toF` (`rb_to_f`), `toI` (`rb_to_i`), `div` (`rb_div`), `ceildiv` (`rb_ceildiv`), `remainder` (`rb_remainder`), `gcd` (`rb_gcd`), `lcm` (`rb_lcm`), `gcdlcm` (`rb_gcdlcm`), `chr` (`rb_chr`), `ord` (`rb_ord`), `next` (`rb_next`), `succ` (`rb_succ`), `pred` (`rb_pred`).
  - `Hash` (`Object.prototype`): `hasAnyObject` (`rb_any__q`), `assocObject` (`rb_assoc`), `rassocObject` (`rb_rassoc`), `clearObject` (`rb_clear`), `compactBangObject` (`rb_compact__b`), `deleteIfObject` (`rb_delete_if`), `keepIfObject` (`rb_keep_if`), `filterBangObject` (`rb_filter__b`, `rb_select__b`), `rejectBangObject` (`rb_reject__b`), `eachObject` (`rb_each`), `eachPairObject` (`rb_each_pair`), `eachKeyObject` (`rb_each_key`), `eachValueObject` (`rb_each_value`), `fetchValuesObject` (`rb_fetch_values`), `flattenObject` (`rb_flatten`), `hasValueObject` (`rb_has_value__q`, `rb_value__q`), `keyObject` (`rb_key`), `sizeObject` (`rb_size`, `rb_length`), `replaceObject` (`rb_replace`), `shiftObject` (`rb_shift`), `storeObject` (`rb_store`), `toHObject` (`rb_to_h`), `toSObject` (`rb_to_s`), `transformKeysBangObject` (`rb_transform_keys__b`), `transformValuesBangObject` (`rb_transform_values__b`), `valuesAtObject` (`rb_values_at`).
- **Expanded `Env` (`ENV`) Coverage**:
  - Added `fetch`, `hasKey`, `hasValue`, `delete`, `getKeys`, `getValues`, `isEmpty`, `getSize`, `toH`, `toA`, `toS`, `slice`, `except`, `select`, `filter`, `reject`, `each`, `eachKey`, `eachValue`, `store`, `selectBang`, `filterBang`, `rejectBang`, `deleteIf`, `keepIf`, `clear`, `replace`, `update`, `mergeBang`, `shift`, `invert`, `key`, `assoc`, `rassoc`, `valuesAt`.
- **Expanded `FileUtils` Coverage**:
  - Added `touch`, `rm`, `remove`, `rmF`, `removeFile`, `safeUnlink`, `rmtree`, `mkdir`, `makedirs`, `mkpath`, `rmdir`, `removeDir`, `removeEntry`, `removeEntrySecure`, `chmod`, `chmodR`, `chown`, `chownR`, `lnS`, `symlink`, `lnSf`, `lnSr`, `ln`, `link`, `linkEntry`, `cmp`, `compareFile`, `isIdentical`, `compareStream`, `copyStream`, `install`, `copyFile`, `copyEntry`, `cpLr`, `pwd`, `getwd`, `cd`, `chdir`, `isUptodate`.
- **Expanded `File` Coverage**:
  - Added `binread`, `binwrite`, `isReadable`, `isWritable`, `isExecutable`, `isSymlink`, `isZero`, `getSizeOrNull`, `chmod`, `chown`, `symlink`, `link`, `readlink`, `unlink`, `truncate`, `foreach`, `fnmatch`, `isFnmatch`, `getRealDirpath`, `stat`, `lstat`, `isIdentical`, `ftype`, `utime`, `lutime`, `umask`, `path`, `copyStream`, and `FNM_*` constants (`FNM_NOESCAPE`, `FNM_PATHNAME`, `FNM_DOTMATCH`, `FNM_CASEFOLD`, `FNM_EXTGLOB`).
- **Expanded `String` Coverage & Colliding `rb_*` Mirrors**:
  - Direct + `rb_*` mirrors: `gsub`, `partition`, `rpartition`, `count`, `delete`, `trS`, `casecmp`, `isCasecmp`, `ord`, `chr`, `codepoints`, `eachCodepoint`, `graphemeClusters`, `eachGraphemeCluster`, `eachChar`, `eachLine`, `toI`, `toF`, `hex`, `oct`, `insert`, `prepend`, `succ`, `next`, `upto`, `toS`, `sum`, `scrub`, `clear`.
  - Colliding `rb_*` mirrors (leaving native `String.prototype` untouched): `rb_sub`, `rb_split`, `rb_slice`, `rb_include__q`, `rb_start_with__q`, `rb_end_with__q`, `rb_index`, `rb_rindex`, `rb_match`, `rb_match__q`, `rb_length`, `rb_size`.
- **Expanded `Array` / `Enumerable` Coverage, Bang Methods & Colliding `rb_*` Mirrors**:
  - Extended `getMax` (`rb_max`) and `getMin` (`rb_min`) with optional count `n`, `null` count, and comparator support.
  - Direct + `rb_*` mirrors: `maxBy`, `minBy`, `minmax`, `minmaxBy`, `sortBy`, `sortByBang`, `filterMap`, `count`, `hasNone`, `hasOne`, `eachWithObject`, `takeWhile`, `dropWhile`, `reverseEach`, `dig`, `fetch`, `valuesAt`, `fetchValues`, `deleteAt`, `delete`, `deleteIf`, `keepIf`, `transpose`, `union`, `intersection`, `difference`, `isIntersecting`, `combination`, `repeatedCombination`, `permutation`, `repeatedPermutation`, `product`, `bsearch`, `bsearchIndex`, `assoc`, `rassoc`, `clear`, `insert`, `replace`, `cycle`, `eachIndex`, `grep`, `grepV`, `chunkWhile`, `sliceBefore`, `sliceAfter`, `sliceWhen`, `chain`, `eachEntry`, `toA`, `toH`, `toS`.
  - Missing Bang methods: `flattenBang`, `rotateBang`, `shuffleBang`, `mapBang`, `collectBang`, `filterBang`, `selectBang`, `rejectBang`, `sliceBang`.
  - Colliding `rb_*` mirrors (leaving native `Array.prototype` untouched): `rb_reverse` (non-mutating), `rb_reverse__b`, `rb_sort` (non-mutating), `rb_sort__b`, `rb_each`, `rb_map`, `rb_collect`, `rb_filter`, `rb_select`, `rb_find_all`, `rb_find`, `rb_detect`, `rb_find_index`, `rb_index`, `rb_rindex`, `rb_rfind`, `rb_include__q`, `rb_member__q`, `rb_all__q`, `rb_any__q`, `rb_slice`, `rb_flat_map`, `rb_collect_concat`, `rb_reduce`, `rb_inject`, `rb_entries`, `rb_length`, `rb_size`, `rb_join`, `rb_concat`, `rb_push`, `rb_append`, `rb_pop`, `rb_shift`, `rb_unshift`, `rb_prepend`, `rb_fill`, `rb_at`.
- **TypeScript Definitions (`.d.ts` / `.d.mts` / `.d.cts`)**:
  - Added full TypeScript declarations in `types/` covering World 1 `declare global` augmentations (`Object`, `Array`, `String`, `Number`, `Math` with direct methods and `rb_*` mirrors) and World 2 static classes (`RubyNice`, `Dir`, `Env`, `File`, `FileUtils`, `Math`, `System`), wired in `package.json` for root, browser, and subpath ESM/CJS/bundler imports.
  - Added `test:types` script and TypeScript test suites under `spec/types/`.
- **Browser Packaging & Bundler Support**:
  - Added browser-safe entry points (`src/esm/ruby-nice.browser.js`, `src/ruby-nice/ruby-nice.browser.js`) and `"browser"` export condition in `package.json`.
  - Included `dist/ruby-nice.min.js`, `dist/ruby-nice.bundle.js`, `dist/ruby-nice.bundle.min.js`, `types/**/*`, and `CHANGELOG.md` in `package.json` `files`.
  - Added `--minor` version bump support to `scripts/build.js`.

### Changed

- **Shallow Semantics for `Object.prototype.mapObject` and `Object.prototype.filterObject`**:
  - Removed `structuredClone` from `mapObject` (`rb_map`) and `filterObject` (`rb_filter`, `rb_select`) so function values, symbols, and nested object references pass through by shallow reference consistently with Ruby `Hash#map`/`select` and `rejectObject`/`compactObject`/`sliceObject`.
