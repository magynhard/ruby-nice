# Integer Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 4 (1 exact, 3 differs) | **Open:** 21 | **Native:** 6 | **Not portable:** 34 | **Portable coverage:** 16%

| Ruby | JS | Status | Note |
| --- | --- | --- | --- |
| `Integer#ceil` | `ceil()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Integer#floor` | `floor()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Integer#round` | `round()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Integer#times` | `timesWithIndex()` | ✅ ported |  |
| `Integer#ceildiv` | `ceildiv()` | ❌ open |  |
| `Integer#chr` | `chr()` | ❌ open |  |
| `Integer#digits` | `digits()` | ❌ open |  |
| `Integer#div` | `div()` | ❌ open |  |
| `Integer#divmod` | `divmod()` | ❌ open |  |
| `Integer#downto` | `downto()` | ❌ open |  |
| `Integer#even?` | `isEven()` | ❌ open |  |
| `Integer#gcd` | `gcd()` | ❌ open |  |
| `Integer#gcdlcm` | `gcdlcm()` | ❌ open |  |
| `Integer#lcm` | `lcm()` | ❌ open |  |
| `Integer#modulo` | `modulo()` | ❌ open |  |
| `Integer#next` | `next()` | ❌ open |  |
| `Integer#odd?` | `isOdd()` | ❌ open |  |
| `Integer#ord` | `ord()` | ❌ open |  |
| `Integer#pred` | `pred()` | ❌ open |  |
| `Integer#remainder` | `remainder()` | ❌ open |  |
| `Integer#succ` | `succ()` | ❌ open |  |
| `Integer#to_f` | `toF()` | ❌ open |  |
| `Integer#to_i` | `toI()` | ❌ open |  |
| `Integer#upto` | `upto()` | ❌ open |  |
| `Integer#zero?` | `isZero()` | ❌ open |  |
| `Integer#abs` | – | 🟰 native | `Math.abs()` |
| `Integer#integer?` | – | 🟰 native | `Number.isInteger()` |
| `Integer#magnitude` | – | 🟰 native | `Math.abs()` |
| `Integer#pow` | – | 🟰 native | `Math.pow() / **` |
| `Integer#to_s` | – | 🟰 native | `toString()` |
| `Integer#truncate` | – | 🟰 native | `Math.trunc()` |
| `Integer#-` | – | 🚫 not portable | Ruby operator |
| `Integer#-@` | – | 🚫 not portable | Ruby operator |
| `Integer#[]` | – | 🚫 not portable | Ruby operator |
| `Integer#*` | – | 🚫 not portable | Ruby operator |
| `Integer#**` | – | 🚫 not portable | Ruby operator |
| `Integer#/` | – | 🚫 not portable | Ruby operator |
| `Integer#&` | – | 🚫 not portable | Ruby operator |
| `Integer#%` | – | 🚫 not portable | Ruby operator |
| `Integer#^` | – | 🚫 not portable | Ruby operator |
| `Integer#+` | – | 🚫 not portable | Ruby operator |
| `Integer#<` | – | 🚫 not portable | Ruby operator |
| `Integer#<<` | – | 🚫 not portable | Ruby operator |
| `Integer#<=` | – | 🚫 not portable | Ruby operator |
| `Integer#<=>` | – | 🚫 not portable | Ruby operator |
| `Integer#==` | – | 🚫 not portable | Ruby operator |
| `Integer#===` | – | 🚫 not portable | Ruby operator |
| `Integer#>` | – | 🚫 not portable | Ruby operator |
| `Integer#>=` | – | 🚫 not portable | Ruby operator |
| `Integer#>>` | – | 🚫 not portable | Ruby operator |
| `Integer#\|` | – | 🚫 not portable | Ruby operator |
| `Integer#~` | – | 🚫 not portable | Ruby operator |
| `Integer#allbits?` | – | 🚫 not portable | Ruby arbitrary-precision bit ops |
| `Integer#anybits?` | – | 🚫 not portable | Ruby arbitrary-precision bit ops |
| `Integer#bit_length` | – | 🚫 not portable | Ruby arbitrary-precision bit ops |
| `Integer#coerce` | – | 🚫 not portable | Ruby numeric coercion protocol |
| `Integer#denominator` | – | 🚫 not portable | JS has no Rational type |
| `Integer#fdiv` | – | 🚫 not portable | Ruby integer/float division distinction |
| `Integer#inspect` | – | 🚫 not portable | Ruby debug representation |
| `Integer#nobits?` | – | 🚫 not portable | Ruby arbitrary-precision bit ops |
| `Integer#numerator` | – | 🚫 not portable | JS has no Rational type |
| `Integer#rationalize` | – | 🚫 not portable | JS has no Rational type |
| `Integer#size` | – | 🚫 not portable | Ruby machine-word integer size |
| `Integer#to_int` | – | 🚫 not portable | Ruby implicit coercion protocol |
| `Integer#to_r` | – | 🚫 not portable | JS has no Rational type |
