# String Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 62 (51 exact, 11 differs) | **Open:** 0 | **Native:** 3 | **Not portable:** 69 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `String#capitalize` | `capitalize()` | `rb_capitalize()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#casecmp` | `casecmp()` | `rb_casecmp()` | ✅ ported |  |
| `String#casecmp?` | `equalsIgnoreCase()` | `rb_casecmp__q()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#center` | `center()` | `rb_center()` | ✅ ported |  |
| `String#chars` | `chars()` | `rb_chars()` | ✅ ported |  |
| `String#chomp` | `chomp()` | `rb_chomp()` | ✅ ported |  |
| `String#chop` | `chop()` | `rb_chop()` | ✅ ported |  |
| `String#chr` | `chr()` | `rb_chr()` | ✅ ported |  |
| `String#clear` | `clear()` | `rb_clear()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#codepoints` | `codepoints()` | `rb_codepoints()` | ✅ ported |  |
| `String#count` | `count()` | `rb_count()` | ✅ ported |  |
| `String#delete` | `delete()` | `rb_delete()` | ✅ ported |  |
| `String#delete_prefix` | `deletePrefix()` | `rb_delete_prefix()` | ✅ ported |  |
| `String#delete_suffix` | `deleteSuffix()` | `rb_delete_suffix()` | ✅ ported |  |
| `String#downcase` | `toDownCase()` | `rb_downcase()` | ✅ ported |  |
| `String#each_char` | `eachChar()` | `rb_each_char()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#each_codepoint` | `eachCodepoint()` | `rb_each_codepoint()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#each_grapheme_cluster` | `eachGraphemeCluster()` | `rb_each_grapheme_cluster()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#each_line` | `eachLine()` | `rb_each_line()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#empty?` | `isEmpty()` | `rb_empty__q()` | ✅ ported |  |
| `String#end_with?` | `rb_end_with__q()` | `rb_end_with__q()` | ✅ ported |  |
| `String#grapheme_clusters` | `graphemeClusters()` | `rb_grapheme_clusters()` | ✅ ported |  |
| `String#gsub` | `gsub()` | `rb_gsub()` | ✅ ported |  |
| `String#hex` | `hex()` | `rb_hex()` | ✅ ported |  |
| `String#include?` | `rb_include__q()` | `rb_include__q()` | ✅ ported |  |
| `String#index` | `rb_index()` | `rb_index()` | ✅ ported |  |
| `String#insert` | `insert()` | `rb_insert()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#length` | `rb_length()` | `rb_length()` | ✅ ported |  |
| `String#lines` | `lines()` | `rb_lines()` | ✅ ported |  |
| `String#ljust` | `ljust()` | `rb_ljust()` | ✅ ported |  |
| `String#lstrip` | `lstrip()` | `rb_lstrip()` | ✅ ported |  |
| `String#match` | `rb_match()` | `rb_match()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#match?` | `rb_match__q()` | `rb_match__q()` | ✅ ported |  |
| `String#next` | `next()` | `rb_next()` | ✅ ported |  |
| `String#oct` | `oct()` | `rb_oct()` | ✅ ported |  |
| `String#ord` | `ord()` | `rb_ord()` | ✅ ported |  |
| `String#partition` | `partition()` | `rb_partition()` | ✅ ported |  |
| `String#prepend` | `prepend()` | `rb_prepend()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#reverse` | `reverse()` | `rb_reverse()` | ✅ ported |  |
| `String#rindex` | `rb_rindex()` | `rb_rindex()` | ✅ ported |  |
| `String#rjust` | `rjust()` | `rb_rjust()` | ✅ ported |  |
| `String#rpartition` | `rpartition()` | `rb_rpartition()` | ✅ ported |  |
| `String#rstrip` | `rstrip()` | `rb_rstrip()` | ✅ ported |  |
| `String#scan` | `scan()` | `rb_scan()` | ✅ ported |  |
| `String#scrub` | `scrub()` | `rb_scrub()` | ⚠️ ported (differs) | See `src/ruby-nice/string.js` |
| `String#size` | `rb_size()` | `rb_size()` | ✅ ported |  |
| `String#slice` | `rb_slice()` | `rb_slice()` | ✅ ported |  |
| `String#split` | `rb_split()` | `rb_split()` | ✅ ported |  |
| `String#squeeze` | `squeeze()` | `rb_squeeze()` | ✅ ported |  |
| `String#start_with?` | `rb_start_with__q()` | `rb_start_with__q()` | ✅ ported |  |
| `String#strip` | `strip()` | `rb_strip()` | ✅ ported |  |
| `String#sub` | `rb_sub()` | `rb_sub()` | ✅ ported |  |
| `String#succ` | `succ()` | `rb_succ()` | ✅ ported |  |
| `String#sum` | `sum()` | `rb_sum()` | ✅ ported |  |
| `String#swapcase` | `swapcase()` | `rb_swapcase()` | ✅ ported |  |
| `String#to_f` | `toF()` | `rb_to_f()` | ✅ ported |  |
| `String#to_i` | `toI()` | `rb_to_i()` | ✅ ported |  |
| `String#to_s` | `toS()` | `rb_to_s()` | ✅ ported |  |
| `String#tr` | `tr()` | `rb_tr()` | ✅ ported |  |
| `String#tr_s` | `trS()` | `rb_tr_s()` | ✅ ported |  |
| `String#upcase` | `toUpCase()` | `rb_upcase()` | ✅ ported |  |
| `String#upto` | `upto()` | `rb_upto()` | ✅ ported |  |
| `String#concat` | – | – | 🟰 native | `concat()` |
| `String#replace` | – | – | 🟰 native | `replace()` |
| `String#unicode_normalize` | – | – | 🟰 native | `normalize()` |
| `String#-@` | – | – | 🚫 not portable | Ruby operator |
| `String#[]` | – | – | 🚫 not portable | Ruby operator |
| `String#[]=` | – | – | 🚫 not portable | Ruby operator |
| `String#*` | – | – | 🚫 not portable | Ruby operator |
| `String#%` | – | – | 🚫 not portable | Ruby operator |
| `String#+` | – | – | 🚫 not portable | Ruby operator |
| `String#+@` | – | – | 🚫 not portable | Ruby operator |
| `String#<<` | – | – | 🚫 not portable | Ruby operator |
| `String#<=>` | – | – | 🚫 not portable | Ruby operator |
| `String#==` | – | – | 🚫 not portable | Ruby operator |
| `String#===` | – | – | 🚫 not portable | Ruby operator |
| `String#=~` | – | – | 🚫 not portable | Ruby operator |
| `String#append_as_bytes` | – | – | 🚫 not portable | JS strings are immutable |
| `String#ascii_only?` | – | – | 🚫 not portable | Ruby encoding model |
| `String#b` | – | – | 🚫 not portable | Ruby binary encoding view |
| `String#byteindex` | – | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#byterindex` | – | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#bytes` | – | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#bytesize` | – | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#byteslice` | – | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#bytesplice` | – | – | 🚫 not portable | JS strings are immutable |
| `String#capitalize!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#chomp!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#chop!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#crypt` | – | – | 🚫 not portable | Unix crypt(3) binding |
| `String#dedup` | – | – | 🚫 not portable | Ruby string interning optimization |
| `String#delete_prefix!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#delete_suffix!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#delete!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#downcase!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#dump` | – | – | 🚫 not portable | Ruby escaped literal representation |
| `String#dup` | – | – | 🚫 not portable | JS strings are immutable primitives |
| `String#each_byte` | – | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#encode` | – | – | 🚫 not portable | Ruby encoding conversion model |
| `String#encode!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#encoding` | – | – | 🚫 not portable | Ruby encoding model (JS uses UTF-16) |
| `String#eql?` | – | – | 🚫 not portable | Ruby object equality protocol |
| `String#force_encoding` | – | – | 🚫 not portable | Ruby encoding model (JS uses UTF-16) |
| `String#freeze` | – | – | 🚫 not portable | Ruby object freezing semantics |
| `String#getbyte` | – | – | 🚫 not portable | Ruby byte-oriented string view |
| `String#gsub!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#hash` | – | – | 🚫 not portable | Ruby object hashing |
| `String#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `String#intern` | – | – | 🚫 not portable | JS has no Ruby Symbol type |
| `String#lstrip!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#next!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#reverse!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#rstrip!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#scrub!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#setbyte` | – | – | 🚫 not portable | JS strings are immutable |
| `String#slice!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#squeeze!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#strip!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#sub!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#succ!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#swapcase!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#to_c` | – | – | 🚫 not portable | JS has no Complex type |
| `String#to_r` | – | – | 🚫 not portable | JS has no Rational type |
| `String#to_str` | – | – | 🚫 not portable | Ruby implicit coercion protocol |
| `String#to_sym` | – | – | 🚫 not portable | JS has no Ruby Symbol type |
| `String#tr_s!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#tr!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#undump` | – | – | 🚫 not portable | Ruby escaped literal parser |
| `String#unicode_normalize!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#unicode_normalized?` | – | – | 🚫 not portable | No native JS normalization check |
| `String#unpack` | – | – | 🚫 not portable | Ruby binary pack/unpack DSL |
| `String#unpack1` | – | – | 🚫 not portable | Ruby binary pack/unpack DSL |
| `String#upcase!` | – | – | 🚫 not portable | JS strings are immutable |
| `String#valid_encoding?` | – | – | 🚫 not portable | Ruby encoding model (JS uses UTF-16) |
