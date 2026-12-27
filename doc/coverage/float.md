# Float Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 11 (10 exact, 1 differs) | **Open:** 0 | **Native:** 6 | **Not portable:** 30 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Float#ceil` | `ceil()` | `rb_ceil()` | ✅ ported |  |
| `Float#divmod` | `divmod()` | `rb_divmod()` | ✅ ported |  |
| `Float#floor` | `floor()` | `rb_floor()` | ✅ ported |  |
| `Float#infinite?` | `isInfinite()` | `rb_infinite__q()` | ✅ ported |  |
| `Float#modulo` | `modulo()` | `rb_modulo()` | ✅ ported |  |
| `Float#negative?` | `isNegative()` | `rb_negative__q()` | ✅ ported |  |
| `Float#positive?` | `isPositive()` | `rb_positive__q()` | ✅ ported |  |
| `Float#round` | `round()` | `rb_round()` | ⚠️ ported (differs) | See `src/ruby-nice/number.js` |
| `Float#to_f` | `toF()` | `rb_to_f()` | ✅ ported |  |
| `Float#to_i` | `toI()` | `rb_to_i()` | ✅ ported |  |
| `Float#zero?` | `isZero()` | `rb_zero__q()` | ✅ ported |  |
| `Float#abs` | – | – | 🟰 native | `Math.abs()` |
| `Float#finite?` | – | – | 🟰 native | `Number.isFinite()` |
| `Float#magnitude` | – | – | 🟰 native | `Math.abs()` |
| `Float#nan?` | – | – | 🟰 native | `Number.isNaN()` |
| `Float#to_s` | – | – | 🟰 native | `toString()` |
| `Float#truncate` | – | – | 🟰 native | `Math.trunc()` |
| `Float#-` | – | – | 🚫 not portable | Ruby operator |
| `Float#-@` | – | – | 🚫 not portable | Ruby operator |
| `Float#*` | – | – | 🚫 not portable | Ruby operator |
| `Float#**` | – | – | 🚫 not portable | Ruby operator |
| `Float#/` | – | – | 🚫 not portable | Ruby operator |
| `Float#%` | – | – | 🚫 not portable | Ruby operator |
| `Float#+` | – | – | 🚫 not portable | Ruby operator |
| `Float#<` | – | – | 🚫 not portable | Ruby operator |
| `Float#<=` | – | – | 🚫 not portable | Ruby operator |
| `Float#<=>` | – | – | 🚫 not portable | Ruby operator |
| `Float#==` | – | – | 🚫 not portable | Ruby operator |
| `Float#===` | – | – | 🚫 not portable | Ruby operator |
| `Float#>` | – | – | 🚫 not portable | Ruby operator |
| `Float#>=` | – | – | 🚫 not portable | Ruby operator |
| `Float#angle` | – | – | 🚫 not portable | Ruby complex-plane angle |
| `Float#arg` | – | – | 🚫 not portable | Ruby complex-plane angle |
| `Float#coerce` | – | – | 🚫 not portable | Ruby numeric coercion protocol |
| `Float#denominator` | – | – | 🚫 not portable | JS has no Rational type |
| `Float#eql?` | – | – | 🚫 not portable | Ruby object equality protocol |
| `Float#fdiv` | – | – | 🚫 not portable | Ruby float division protocol |
| `Float#hash` | – | – | 🚫 not portable | Ruby object hashing |
| `Float#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `Float#next_float` | – | – | 🚫 not portable | Ruby IEEE-754 float stepping |
| `Float#numerator` | – | – | 🚫 not portable | JS has no Rational type |
| `Float#phase` | – | – | 🚫 not portable | Ruby complex-plane angle |
| `Float#prev_float` | – | – | 🚫 not portable | Ruby IEEE-754 float stepping |
| `Float#quo` | – | – | 🚫 not portable | Ruby numeric quotient protocol |
| `Float#rationalize` | – | – | 🚫 not portable | JS has no Rational type |
| `Float#to_int` | – | – | 🚫 not portable | Ruby implicit coercion protocol |
| `Float#to_r` | – | – | 🚫 not portable | JS has no Rational type |
