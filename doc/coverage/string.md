# String Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 4 (3 exact, 1 differs) | **Open:** 48 | **Native:** 13 | **Not portable:** 69 | **Portable coverage:** 7.7%

| Ruby | JS | Status | Note |
| --- | --- | --- | --- |
| `String#capitalize` | `capitalize()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#downcase` | `toDownCase()` | ✅ ported |  |
| `String#scan` | `scan()` | ✅ ported |  |
| `String#upcase` | `toUpCase()` | ✅ ported |  |
| `String#casecmp` | `casecmp()` | ❌ open |  |
| `String#casecmp?` | `isCasecmp()` | ❌ open |  |
| `String#center` | `center()` | ❌ open |  |
| `String#chars` | `chars()` | ❌ open |  |
| `String#chomp` | `chomp()` | ❌ open |  |
| `String#chop` | `chop()` | ❌ open |  |
| `String#chr` | `chr()` | ❌ open |  |
| `String#clear` | `clear()` | ❌ open |  |
| `String#codepoints` | `codepoints()` | ❌ open |  |
| `String#count` | `count()` | ❌ open |  |
| `String#delete` | `delete()` | ❌ open |  |
| `String#delete_prefix` | `deletePrefix()` | ❌ open |  |
| `String#delete_suffix` | `deleteSuffix()` | ❌ open |  |
| `String#each_char` | `eachChar()` | ❌ open |  |
| `String#each_codepoint` | `eachCodepoint()` | ❌ open |  |
| `String#each_grapheme_cluster` | `eachGraphemeCluster()` | ❌ open |  |
| `String#each_line` | `eachLine()` | ❌ open |  |
| `String#empty?` | `isEmpty()` | ❌ open |  |
| `String#grapheme_clusters` | `graphemeClusters()` | ❌ open |  |
| `String#gsub` | `gsub()` | ❌ open |  |
| `String#hex` | `hex()` | ❌ open |  |
| `String#insert` | `insert()` | ❌ open |  |
| `String#lines` | `lines()` | ❌ open |  |
| `String#ljust` | `ljust()` | ❌ open |  |
| `String#lstrip` | `lstrip()` | ❌ open |  |
| `String#next` | `next()` | ❌ open |  |
| `String#oct` | `oct()` | ❌ open |  |
| `String#ord` | `ord()` | ❌ open |  |
| `String#partition` | `partition()` | ❌ open |  |
| `String#prepend` | `prepend()` | ❌ open |  |
| `String#reverse` | `reverse()` | ❌ open |  |
| `String#rjust` | `rjust()` | ❌ open |  |
| `String#rpartition` | `rpartition()` | ❌ open |  |
| `String#rstrip` | `rstrip()` | ❌ open |  |
| `String#scrub` | `scrub()` | ❌ open |  |
| `String#slice` | `slice()` | ❌ open |  |
| `String#squeeze` | `squeeze()` | ❌ open |  |
| `String#strip` | `strip()` | ❌ open |  |
| `String#sub` | `sub()` | ❌ open |  |
| `String#succ` | `succ()` | ❌ open |  |
| `String#sum` | `sum()` | ❌ open |  |
| `String#swapcase` | `swapcase()` | ❌ open |  |
| `String#to_f` | `toF()` | ❌ open |  |
| `String#to_i` | `toI()` | ❌ open |  |
| `String#to_s` | `toS()` | ❌ open |  |
| `String#tr` | `tr()` | ❌ open |  |
| `String#tr_s` | `trS()` | ❌ open |  |
| `String#upto` | `upto()` | ❌ open |  |
| `String#concat` | – | 🟰 native | `concat()` |
| `String#end_with?` | – | 🟰 native | `endsWith()` |
| `String#include?` | – | 🟰 native | `includes()` |
| `String#index` | – | 🟰 native | `indexOf()` |
| `String#length` | – | 🟰 native | `.length` |
| `String#match` | – | 🟰 native | `match()` |
| `String#match?` | – | 🟰 native | `RegExp#test()` |
| `String#replace` | – | 🟰 native | `replace()` |
| `String#rindex` | – | 🟰 native | `lastIndexOf()` |
| `String#size` | – | 🟰 native | `.length` |
| `String#split` | – | 🟰 native | `split()` |
| `String#start_with?` | – | 🟰 native | `startsWith()` |
| `String#unicode_normalize` | – | 🟰 native | `normalize()` |
| `String#-@` | – | 🚫 not portable | Ruby operator |
| `String#[]` | – | 🚫 not portable | Ruby operator |
| `String#[]=` | – | 🚫 not portable | Ruby operator |
| `String#*` | – | 🚫 not portable | Ruby operator |
| `String#%` | – | 🚫 not portable | Ruby operator |
| `String#+` | – | 🚫 not portable | Ruby operator |
| `String#+@` | – | 🚫 not portable | Ruby operator |
| `String#<<` | – | 🚫 not portable | Ruby operator |
| `String#<=>` | – | 🚫 not portable | Ruby operator |
| `String#==` | – | 🚫 not portable | Ruby operator |
| `String#===` | – | 🚫 not portable | Ruby operator |
| `String#=~` | – | 🚫 not portable | Ruby operator |
| `String#append_as_bytes` | – | 🚫 not portable | JS strings are immutable |
| `String#ascii_only?` | – | 🚫 not portable | Ruby encoding model |
| `String#b` | – | 🚫 not portable | Ruby binary encoding view |
| `String#byteindex` | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#byterindex` | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#bytes` | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#bytesize` | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#byteslice` | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#bytesplice` | – | 🚫 not portable | JS strings are immutable |
| `String#capitalize!` | – | 🚫 not portable | JS strings are immutable |
| `String#chomp!` | – | 🚫 not portable | JS strings are immutable |
| `String#chop!` | – | 🚫 not portable | JS strings are immutable |
| `String#crypt` | – | 🚫 not portable | Unix crypt(3) binding |
| `String#dedup` | – | 🚫 not portable | Ruby string interning optimization |
| `String#delete_prefix!` | – | 🚫 not portable | JS strings are immutable |
| `String#delete_suffix!` | – | 🚫 not portable | JS strings are immutable |
| `String#delete!` | – | 🚫 not portable | JS strings are immutable |
| `String#downcase!` | – | 🚫 not portable | JS strings are immutable |
| `String#dump` | – | 🚫 not portable | Ruby escaped literal representation |
| `String#dup` | – | 🚫 not portable | JS strings are immutable primitives |
| `String#each_byte` | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#encode` | – | 🚫 not portable | Ruby encoding conversion model |
| `String#encode!` | – | 🚫 not portable | JS strings are immutable |
| `String#encoding` | – | 🚫 not portable | Ruby encoding model (JS uses UTF-16) |
| `String#eql?` | – | 🚫 not portable | Ruby object equality protocol |
| `String#force_encoding` | – | 🚫 not portable | Ruby encoding model (JS uses UTF-16) |
| `String#freeze` | – | 🚫 not portable | Ruby object freezing semantics |
| `String#getbyte` | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#gsub!` | – | 🚫 not portable | JS strings are immutable |
| `String#hash` | – | 🚫 not portable | Ruby object hashing |
| `String#inspect` | – | 🚫 not portable | Ruby debug representation |
| `String#intern` | – | 🚫 not portable | JS has no Ruby Symbol type |
| `String#lstrip!` | – | 🚫 not portable | JS strings are immutable |
| `String#next!` | – | 🚫 not portable | JS strings are immutable |
| `String#reverse!` | – | 🚫 not portable | JS strings are immutable |
| `String#rstrip!` | – | 🚫 not portable | JS strings are immutable |
| `String#scrub!` | – | 🚫 not portable | JS strings are immutable |
| `String#setbyte` | – | 🚫 not portable | JS strings are immutable |
| `String#slice!` | – | 🚫 not portable | JS strings are immutable |
| `String#squeeze!` | – | 🚫 not portable | JS strings are immutable |
| `String#strip!` | – | 🚫 not portable | JS strings are immutable |
| `String#sub!` | – | 🚫 not portable | JS strings are immutable |
| `String#succ!` | – | 🚫 not portable | JS strings are immutable |
| `String#swapcase!` | – | 🚫 not portable | JS strings are immutable |
| `String#to_c` | – | 🚫 not portable | JS has no Complex type |
| `String#to_r` | – | 🚫 not portable | JS has no Rational type |
| `String#to_str` | – | 🚫 not portable | Ruby implicit coercion protocol |
| `String#to_sym` | – | 🚫 not portable | JS has no Ruby Symbol type |
| `String#tr_s!` | – | 🚫 not portable | JS strings are immutable |
| `String#tr!` | – | 🚫 not portable | JS strings are immutable |
| `String#undump` | – | 🚫 not portable | Ruby escaped literal parser |
| `String#unicode_normalize!` | – | 🚫 not portable | JS strings are immutable |
| `String#unicode_normalized?` | – | 🚫 not portable | No native JS normalization check |
| `String#unpack` | – | 🚫 not portable | Ruby binary pack/unpack DSL |
| `String#unpack1` | – | 🚫 not portable | Ruby binary pack/unpack DSL |
| `String#upcase!` | – | 🚫 not portable | JS strings are immutable |
| `String#valid_encoding?` | – | 🚫 not portable | Ruby encoding model (JS uses UTF-16) |
