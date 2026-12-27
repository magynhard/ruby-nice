# Integer Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 25 (21 exact, 4 differs) | **Open:** 0 | **Native:** 6 | **Not portable:** 34 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Integer#ceil` | `ceil()` | `rb_ceil()` | ✅ ported |  |
| `Integer#ceildiv` | `ceildiv()` | `rb_ceildiv()` | ✅ ported |  |
| `Integer#chr` | `chr()` | `rb_chr()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Integer#digits` | `digits()` | `rb_digits()` | ✅ ported |  |
| `Integer#div` | `div()` | `rb_div()` | ✅ ported |  |
| `Integer#divmod` | `divmod()` | `rb_divmod()` | ✅ ported |  |
| `Integer#downto` | `downto()` | `rb_downto()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Integer#even?` | `isEven()` | `rb_even__q()` | ✅ ported |  |
| `Integer#floor` | `floor()` | `rb_floor()` | ✅ ported |  |
| `Integer#gcd` | `gcd()` | `rb_gcd()` | ✅ ported |  |
| `Integer#gcdlcm` | `gcdlcm()` | `rb_gcdlcm()` | ✅ ported |  |
| `Integer#lcm` | `lcm()` | `rb_lcm()` | ✅ ported |  |
| `Integer#modulo` | `modulo()` | `rb_modulo()` | ✅ ported |  |
| `Integer#next` | `next()` | `rb_next()` | ✅ ported |  |
| `Integer#odd?` | `isOdd()` | `rb_odd__q()` | ✅ ported |  |
| `Integer#ord` | `ord()` | `rb_ord()` | ✅ ported |  |
| `Integer#pred` | `pred()` | `rb_pred()` | ✅ ported |  |
| `Integer#remainder` | `remainder()` | `rb_remainder()` | ✅ ported |  |
| `Integer#round` | `round()` | `rb_round()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Integer#succ` | `succ()` | `rb_succ()` | ✅ ported |  |
| `Integer#times` | `timesWithIndex()` | `rb_times()` | ✅ ported |  |
| `Integer#to_f` | `toF()` | `rb_to_f()` | ✅ ported |  |
| `Integer#to_i` | `toI()` | `rb_to_i()` | ✅ ported |  |
| `Integer#upto` | `upto()` | `rb_upto()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Integer#zero?` | `isZero()` | `rb_zero__q()` | ✅ ported |  |
| `Integer#abs` | – | – | 🟰 native | `Math.abs()` |
| `Integer#integer?` | – | – | 🟰 native | `Number.isInteger()` |
| `Integer#magnitude` | – | – | 🟰 native | `Math.abs()` |
| `Integer#pow` | – | – | 🟰 native | `Math.pow() / **` |
| `Integer#to_s` | – | – | 🟰 native | `toString()` |
| `Integer#truncate` | – | – | 🟰 native | `Math.trunc()` |
| `Integer#-` | – | – | 🚫 not portable | Ruby operator |
| `Integer#-@` | – | – | 🚫 not portable | Ruby operator |
| `Integer#[]` | – | – | 🚫 not portable | Ruby operator |
| `Integer#*` | – | – | 🚫 not portable | Ruby operator |
| `Integer#**` | – | – | 🚫 not portable | Ruby operator |
| `Integer#/` | – | – | 🚫 not portable | Ruby operator |
| `Integer#&` | – | – | 🚫 not portable | Ruby operator |
| `Integer#%` | – | – | 🚫 not portable | Ruby operator |
| `Integer#^` | – | – | 🚫 not portable | Ruby operator |
| `Integer#+` | – | – | 🚫 not portable | Ruby operator |
| `Integer#<` | – | – | 🚫 not portable | Ruby operator |
| `Integer#<<` | – | – | 🚫 not portable | Ruby operator |
| `Integer#<=` | – | – | 🚫 not portable | Ruby operator |
| `Integer#<=>` | – | – | 🚫 not portable | Ruby operator |
| `Integer#==` | – | – | 🚫 not portable | Ruby operator |
| `Integer#===` | – | – | 🚫 not portable | Ruby operator |
| `Integer#>` | – | – | 🚫 not portable | Ruby operator |
| `Integer#>=` | – | – | 🚫 not portable | Ruby operator |
| `Integer#>>` | – | – | 🚫 not portable | Ruby operator |
| `Integer#\|` | – | – | 🚫 not portable | Ruby operator |
| `Integer#~` | – | – | 🚫 not portable | Ruby operator |
| `Integer#allbits?` | – | – | 🚫 not portable | Ruby arbitrary-precision bit ops |
| `Integer#anybits?` | – | – | 🚫 not portable | Ruby arbitrary-precision bit ops |
| `Integer#bit_length` | – | – | 🚫 not portable | Ruby arbitrary-precision bit ops |
| `Integer#coerce` | – | – | 🚫 not portable | Ruby numeric coercion protocol |
| `Integer#denominator` | – | – | 🚫 not portable | JS has no Rational type |
| `Integer#fdiv` | – | – | 🚫 not portable | Ruby integer/float division distinction |
| `Integer#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `Integer#nobits?` | – | – | 🚫 not portable | Ruby arbitrary-precision bit ops |
| `Integer#numerator` | – | – | 🚫 not portable | JS has no Rational type |
| `Integer#rationalize` | – | – | 🚫 not portable | JS has no Rational type |
| `Integer#size` | – | – | 🚫 not portable | Ruby machine-word integer size |
| `Integer#to_int` | – | – | 🚫 not portable | Ruby implicit coercion protocol |
| `Integer#to_r` | – | – | 🚫 not portable | JS has no Rational type |
