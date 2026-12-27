# Date Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 50 (35 exact, 15 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 20 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Date#ajd` | `getAjd()` | `rb_ajd()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#amjd` | `getAmjd()` | `rb_amjd()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#asctime` | `asctime()` | `rb_asctime()` | ✅ ported |  |
| `Date#ctime` | `asctime()` | `rb_ctime()` | ✅ ported |  |
| `Date#cwday` | `getCwday()` | `rb_cwday()` | ✅ ported |  |
| `Date#cweek` | `getCweek()` | `rb_cweek()` | ✅ ported |  |
| `Date#cwyear` | `getCwyear()` | `rb_cwyear()` | ✅ ported |  |
| `Date#day` | `getMday()` | `rb_day()` | ✅ ported |  |
| `Date#day_fraction` | `getDayFraction()` | `rb_day_fraction()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#downto` | `downto()` | `rb_downto()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#friday?` | `isFriday()` | `rb_friday__q()` | ✅ ported |  |
| `Date#gregorian?` | `isGregorian()` | `rb_gregorian__q()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#httpdate` | `httpdate()` | `rb_httpdate()` | ✅ ported |  |
| `Date#iso8601` | `iso8601()` | `rb_iso8601()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#jd` | `getJd()` | `rb_jd()` | ✅ ported |  |
| `Date#jisx0301` | `jisx0301()` | `rb_jisx0301()` | ✅ ported |  |
| `Date#julian?` | `isJulian()` | `rb_julian__q()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#ld` | `getLd()` | `rb_ld()` | ✅ ported |  |
| `Date#leap?` | `isLeap()` | `rb_leap__q()` | ✅ ported |  |
| `Date#mday` | `getMday()` | `rb_mday()` | ✅ ported |  |
| `Date#mjd` | `getMjd()` | `rb_mjd()` | ✅ ported |  |
| `Date#mon` | `getMon()` | `rb_mon()` | ✅ ported |  |
| `Date#monday?` | `isMonday()` | `rb_monday__q()` | ✅ ported |  |
| `Date#month` | `getMon()` | `rb_month()` | ✅ ported |  |
| `Date#next` | `succ()` | `rb_next()` | ✅ ported |  |
| `Date#next_day` | `nextDay()` | `rb_next_day()` | ✅ ported |  |
| `Date#next_month` | `nextMonth()` | `rb_next_month()` | ✅ ported |  |
| `Date#next_year` | `nextYear()` | `rb_next_year()` | ✅ ported |  |
| `Date#prev_day` | `prevDay()` | `rb_prev_day()` | ✅ ported |  |
| `Date#prev_month` | `prevMonth()` | `rb_prev_month()` | ✅ ported |  |
| `Date#prev_year` | `prevYear()` | `rb_prev_year()` | ✅ ported |  |
| `Date#rfc2822` | `rfc2822()` | `rb_rfc2822()` | ✅ ported |  |
| `Date#rfc3339` | `iso8601()` | `rb_rfc3339()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#rfc822` | `rfc2822()` | `rb_rfc822()` | ✅ ported |  |
| `Date#saturday?` | `isSaturday()` | `rb_saturday__q()` | ✅ ported |  |
| `Date#step` | `step()` | `rb_step()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#strftime` | `strftime()` | `rb_strftime()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#succ` | `succ()` | `rb_succ()` | ✅ ported |  |
| `Date#sunday?` | `isSunday()` | `rb_sunday__q()` | ✅ ported |  |
| `Date#thursday?` | `isThursday()` | `rb_thursday__q()` | ✅ ported |  |
| `Date#to_date` | `toDate()` | `rb_to_date()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#to_s` | `toS()` | `rb_to_s()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#to_time` | `toDate()` | `rb_to_time()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#tuesday?` | `isTuesday()` | `rb_tuesday__q()` | ✅ ported |  |
| `Date#upto` | `upto()` | `rb_upto()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#wday` | `getWday()` | `rb_wday()` | ✅ ported |  |
| `Date#wednesday?` | `isWednesday()` | `rb_wednesday__q()` | ✅ ported |  |
| `Date#xmlschema` | `iso8601()` | `rb_xmlschema()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Date#yday` | `getYday()` | `rb_yday()` | ✅ ported |  |
| `Date#year` | `rb_year()` | `rb_year()` | ✅ ported |  |
| `Date#-` | – | – | 🚫 not portable | Ruby operator |
| `Date#+` | – | – | 🚫 not portable | Ruby operator |
| `Date#<<` | – | – | 🚫 not portable | Ruby operator |
| `Date#<=>` | – | – | 🚫 not portable | Ruby operator |
| `Date#===` | – | – | 🚫 not portable | Ruby operator |
| `Date#>>` | – | – | 🚫 not portable | Ruby operator |
| `Date#deconstruct_keys` | – | – | 🚫 not portable | Ruby pattern matching protocol |
| `Date#england` | – | – | 🚫 not portable | Ruby historical Julian/Gregorian calendar reform day |
| `Date#eql?` | – | – | 🚫 not portable | Ruby object equality protocol |
| `Date#gregorian` | – | – | 🚫 not portable | Ruby historical Julian/Gregorian calendar reform day |
| `Date#hash` | – | – | 🚫 not portable | Ruby object hashing |
| `Date#infinite?` | – | – | 🚫 not portable | JS Date has no Date::Infinity representation |
| `Date#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `Date#italy` | – | – | 🚫 not portable | Ruby historical Julian/Gregorian calendar reform day |
| `Date#julian` | – | – | 🚫 not portable | Ruby historical Julian/Gregorian calendar reform day |
| `Date#marshal_dump` | – | – | 🚫 not portable | Ruby Marshal serialization protocol |
| `Date#marshal_load` | – | – | 🚫 not portable | Ruby Marshal serialization protocol |
| `Date#new_start` | – | – | 🚫 not portable | Ruby historical Julian/Gregorian calendar reform day |
| `Date#start` | – | – | 🚫 not portable | Ruby historical Julian/Gregorian calendar reform day |
| `Date#to_datetime` | – | – | 🚫 not portable | JS has no separate DateTime class |
