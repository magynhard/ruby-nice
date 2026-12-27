# Time Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 54 (36 exact, 18 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 9 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `Time#asctime` | `asctime()` | `rb_asctime()` | ✅ ported |  |
| `Time#ceil` | `ceil()` | `rb_ceil()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#ctime` | `asctime()` | `rb_ctime()` | ✅ ported |  |
| `Time#day` | `getMday()` | `rb_day()` | ✅ ported |  |
| `Time#dst?` | `isDst()` | `rb_dst__q()` | ✅ ported |  |
| `Time#floor` | `floor()` | `rb_floor()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#friday?` | `isFriday()` | `rb_friday__q()` | ✅ ported |  |
| `Time#getgm` | `getutc()` | `rb_getgm()` | ✅ ported |  |
| `Time#getlocal` | `getlocal()` | `rb_getlocal()` | ✅ ported |  |
| `Time#getutc` | `getutc()` | `rb_getutc()` | ✅ ported |  |
| `Time#gmt_offset` | `getUtcOffset()` | `rb_gmt_offset()` | ✅ ported |  |
| `Time#gmt?` | `isUtc()` | `rb_gmt__q()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#gmtime` | `utc()` | `rb_gmtime()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#gmtoff` | `getUtcOffset()` | `rb_gmtoff()` | ✅ ported |  |
| `Time#hour` | `getHour()` | `rb_hour()` | ✅ ported |  |
| `Time#httpdate` | `httpdate()` | `rb_httpdate()` | ✅ ported |  |
| `Time#isdst` | `isDst()` | `rb_isdst()` | ✅ ported |  |
| `Time#iso8601` | `iso8601()` | `rb_iso8601()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#localtime` | `localtime()` | `rb_localtime()` | ✅ ported |  |
| `Time#mday` | `getMday()` | `rb_mday()` | ✅ ported |  |
| `Time#min` | `getMin()` | `rb_min()` | ✅ ported |  |
| `Time#mon` | `getMon()` | `rb_mon()` | ✅ ported |  |
| `Time#monday?` | `isMonday()` | `rb_monday__q()` | ✅ ported |  |
| `Time#month` | `getMon()` | `rb_month()` | ✅ ported |  |
| `Time#nsec` | `getNsec()` | `rb_nsec()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#rfc2822` | `rfc2822()` | `rb_rfc2822()` | ✅ ported |  |
| `Time#rfc822` | `rfc2822()` | `rb_rfc822()` | ✅ ported |  |
| `Time#round` | `round()` | `rb_round()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#saturday?` | `isSaturday()` | `rb_saturday__q()` | ✅ ported |  |
| `Time#sec` | `getSec()` | `rb_sec()` | ✅ ported |  |
| `Time#strftime` | `strftime()` | `rb_strftime()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#subsec` | `getSubsec()` | `rb_subsec()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#sunday?` | `isSunday()` | `rb_sunday__q()` | ✅ ported |  |
| `Time#thursday?` | `isThursday()` | `rb_thursday__q()` | ✅ ported |  |
| `Time#to_a` | `toA()` | `rb_to_a()` | ✅ ported |  |
| `Time#to_date` | `toDate()` | `rb_to_date()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#to_f` | `toF()` | `rb_to_f()` | ✅ ported |  |
| `Time#to_i` | `toI()` | `rb_to_i()` | ✅ ported |  |
| `Time#to_s` | `toS()` | `rb_to_s()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#to_time` | `toDate()` | `rb_to_time()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#tuesday?` | `isTuesday()` | `rb_tuesday__q()` | ✅ ported |  |
| `Time#tv_nsec` | `getNsec()` | `rb_tv_nsec()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#tv_sec` | `toI()` | `rb_tv_sec()` | ✅ ported |  |
| `Time#tv_usec` | `getUsec()` | `rb_tv_usec()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#usec` | `getUsec()` | `rb_usec()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#utc` | `utc()` | `rb_utc()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#utc_offset` | `getUtcOffset()` | `rb_utc_offset()` | ✅ ported |  |
| `Time#utc?` | `isUtc()` | `rb_utc__q()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#wday` | `getWday()` | `rb_wday()` | ✅ ported |  |
| `Time#wednesday?` | `isWednesday()` | `rb_wednesday__q()` | ✅ ported |  |
| `Time#xmlschema` | `iso8601()` | `rb_xmlschema()` | ⚠️ ported (differs) | See `src/ruby-nice/date.js` |
| `Time#yday` | `getYday()` | `rb_yday()` | ✅ ported |  |
| `Time#year` | `rb_year()` | `rb_year()` | ✅ ported |  |
| `Time#zone` | `getZone()` | `rb_zone()` | ✅ ported |  |
| `Time#-` | – | – | 🚫 not portable | Ruby operator |
| `Time#+` | – | – | 🚫 not portable | Ruby operator |
| `Time#<=>` | – | – | 🚫 not portable | Ruby operator |
| `Time#deconstruct_keys` | – | – | 🚫 not portable | Ruby pattern matching protocol |
| `Time#eql?` | – | – | 🚫 not portable | Ruby object equality protocol |
| `Time#hash` | – | – | 🚫 not portable | Ruby object hashing |
| `Time#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `Time#to_datetime` | – | – | 🚫 not portable | JS has no separate DateTime class |
| `Time#to_r` | – | – | 🚫 not portable | JS has no Rational type |
