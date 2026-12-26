# Float Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 3 (0 exact, 3 differs) | **Open:** 8 | **Native:** 6 | **Not portable:** 30 | **Portable coverage:** 27.3%

| Ruby | JS | Status | Note |
| --- | --- | --- | --- |
| `Float#ceil` | `ceil()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Float#floor` | `floor()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Float#round` | `round()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Float#divmod` | `divmod()` | ❌ open |  |
| `Float#infinite?` | `isInfinite()` | ❌ open |  |
| `Float#modulo` | `modulo()` | ❌ open |  |
| `Float#negative?` | `isNegative()` | ❌ open |  |
| `Float#positive?` | `isPositive()` | ❌ open |  |
| `Float#to_f` | `toF()` | ❌ open |  |
| `Float#to_i` | `toI()` | ❌ open |  |
| `Float#zero?` | `isZero()` | ❌ open |  |
| `Float#abs` | – | 🟰 native | `Math.abs()` |
| `Float#finite?` | – | 🟰 native | `Number.isFinite()` |
| `Float#magnitude` | – | 🟰 native | `Math.abs()` |
| `Float#nan?` | – | 🟰 native | `Number.isNaN()` |
| `Float#to_s` | – | 🟰 native | `toString()` |
| `Float#truncate` | – | 🟰 native | `Math.trunc()` |
| `Float#-` | – | 🚫 not portable | Ruby operator |
| `Float#-@` | – | 🚫 not portable | Ruby operator |
| `Float#*` | – | 🚫 not portable | Ruby operator |
| `Float#**` | – | 🚫 not portable | Ruby operator |
| `Float#/` | – | 🚫 not portable | Ruby operator |
| `Float#%` | – | 🚫 not portable | Ruby operator |
| `Float#+` | – | 🚫 not portable | Ruby operator |
| `Float#<` | – | 🚫 not portable | Ruby operator |
| `Float#<=` | – | 🚫 not portable | Ruby operator |
| `Float#<=>` | – | 🚫 not portable | Ruby operator |
| `Float#==` | – | 🚫 not portable | Ruby operator |
| `Float#===` | – | 🚫 not portable | Ruby operator |
| `Float#>` | – | 🚫 not portable | Ruby operator |
| `Float#>=` | – | 🚫 not portable | Ruby operator |
| `Float#angle` | – | 🚫 not portable | Ruby complex-plane angle |
| `Float#arg` | – | 🚫 not portable | Ruby complex-plane angle |
| `Float#coerce` | – | 🚫 not portable | Ruby numeric coercion protocol |
| `Float#denominator` | – | 🚫 not portable | JS has no Rational type |
| `Float#eql?` | – | 🚫 not portable | Ruby object equality protocol |
| `Float#fdiv` | – | 🚫 not portable | Ruby float division protocol |
| `Float#hash` | – | 🚫 not portable | Ruby object hashing |
| `Float#inspect` | – | 🚫 not portable | Ruby debug representation |
| `Float#next_float` | – | 🚫 not portable | Ruby IEEE-754 float stepping |
| `Float#numerator` | – | 🚫 not portable | JS has no Rational type |
| `Float#phase` | – | 🚫 not portable | Ruby complex-plane angle |
| `Float#prev_float` | – | 🚫 not portable | Ruby IEEE-754 float stepping |
| `Float#quo` | – | 🚫 not portable | Ruby numeric quotient protocol |
| `Float#rationalize` | – | 🚫 not portable | JS has no Rational type |
| `Float#to_int` | – | 🚫 not portable | Ruby implicit coercion protocol |
| `Float#to_r` | – | 🚫 not portable | JS has no Rational type |
