<a name="Date"></a>

## Date
RubyNice version to add methods directly to the class by monkey patching

* [Date](#Date)
    * [.isSunday()](#Date+isSunday) &rarr; <code>boolean</code>
    * [.isMonday()](#Date+isMonday) &rarr; <code>boolean</code>
    * [.isTuesday()](#Date+isTuesday) &rarr; <code>boolean</code>
    * [.isWednesday()](#Date+isWednesday) &rarr; <code>boolean</code>
    * [.isThursday()](#Date+isThursday) &rarr; <code>boolean</code>
    * [.isFriday()](#Date+isFriday) &rarr; <code>boolean</code>
    * [.isSaturday()](#Date+isSaturday) &rarr; <code>boolean</code>
    * [.isUtc()](#Date+isUtc) &rarr; <code>boolean</code>
    * [.isDst()](#Date+isDst) &rarr; <code>boolean</code>
    * [.isLeap()](#Date+isLeap) &rarr; <code>boolean</code>
    * [.isGregorian()](#Date+isGregorian) &rarr; <code>boolean</code>
    * [.isJulian()](#Date+isJulian) &rarr; <code>boolean</code>
    * [.strftime(format)](#Date+strftime) &rarr; <code>string</code>
    * [.iso8601([fraction_digits])](#Date+iso8601) &rarr; <code>string</code>
    * [.rfc2822()](#Date+rfc2822) &rarr; <code>string</code>
    * [.httpdate()](#Date+httpdate) &rarr; <code>string</code>
    * [.asctime()](#Date+asctime) &rarr; <code>string</code>
    * [.toS()](#Date+toS) &rarr; <code>string</code>
    * [.jisx0301()](#Date+jisx0301) &rarr; <code>string</code>
    * [.toI()](#Date+toI) &rarr; <code>number</code>
    * [.toF()](#Date+toF) &rarr; <code>number</code>
    * [.toA()](#Date+toA) &rarr; <code>Array.&lt;(number\|boolean\|string\|null)&gt;</code>
    * [.toDate()](#Date+toDate) &rarr; [<code>Date</code>](#Date)
    * [.getMon()](#Date+getMon) &rarr; <code>number</code>
    * [.getMday()](#Date+getMday) &rarr; <code>number</code>
    * [.rb_year()](#Date+rb_year) &rarr; <code>number</code>
    * [.getHour()](#Date+getHour) &rarr; <code>number</code>
    * [.getMin()](#Date+getMin) &rarr; <code>number</code>
    * [.getSec()](#Date+getSec) &rarr; <code>number</code>
    * [.getWday()](#Date+getWday) &rarr; <code>number</code>
    * [.getYday()](#Date+getYday) &rarr; <code>number</code>
    * [.getUsec()](#Date+getUsec) &rarr; <code>number</code>
    * [.getNsec()](#Date+getNsec) &rarr; <code>number</code>
    * [.getSubsec()](#Date+getSubsec) &rarr; <code>number</code>
    * [.getUtcOffset()](#Date+getUtcOffset) &rarr; <code>number</code>
    * [.getZone()](#Date+getZone) &rarr; <code>string</code> \| <code>null</code>
    * [.getCwday()](#Date+getCwday) &rarr; <code>number</code>
    * [.getCweek()](#Date+getCweek) &rarr; <code>number</code>
    * [.getCwyear()](#Date+getCwyear) &rarr; <code>number</code>
    * [.getJd()](#Date+getJd) &rarr; <code>number</code>
    * [.getMjd()](#Date+getMjd) &rarr; <code>number</code>
    * [.getLd()](#Date+getLd) &rarr; <code>number</code>
    * [.getAjd()](#Date+getAjd) &rarr; <code>number</code>
    * [.getAmjd()](#Date+getAmjd) &rarr; <code>number</code>
    * [.getDayFraction()](#Date+getDayFraction) &rarr; <code>number</code>
    * [.round([ndigits])](#Date+round) &rarr; [<code>Date</code>](#Date)
    * [.floor([ndigits])](#Date+floor) &rarr; [<code>Date</code>](#Date)
    * [.ceil([ndigits])](#Date+ceil) &rarr; [<code>Date</code>](#Date)
    * [.utc()](#Date+utc) &rarr; [<code>Date</code>](#Date)
    * [.getutc()](#Date+getutc) &rarr; [<code>Date</code>](#Date)
    * [.localtime([utc_offset])](#Date+localtime) &rarr; [<code>Date</code>](#Date)
    * [.getlocal([utc_offset])](#Date+getlocal) &rarr; [<code>Date</code>](#Date)
    * [.nextDay([n])](#Date+nextDay) &rarr; [<code>Date</code>](#Date)
    * [.prevDay([n])](#Date+prevDay) &rarr; [<code>Date</code>](#Date)
    * [.nextMonth([n])](#Date+nextMonth) &rarr; [<code>Date</code>](#Date)
    * [.prevMonth([n])](#Date+prevMonth) &rarr; [<code>Date</code>](#Date)
    * [.nextYear([n])](#Date+nextYear) &rarr; [<code>Date</code>](#Date)
    * [.prevYear([n])](#Date+prevYear) &rarr; [<code>Date</code>](#Date)
    * [.succ()](#Date+succ) &rarr; [<code>Date</code>](#Date)
    * [.upto(limit, loop_function)](#Date+upto) &rarr; [<code>Date</code>](#Date)
    * [.downto(limit, loop_function)](#Date+downto) &rarr; [<code>Date</code>](#Date)
    * [.step(limit, [step_or_fn], [loop_function])](#Date+step) &rarr; [<code>Date</code>](#Date)

<a name="Date+isSunday"></a>

### date.isSunday() &rarr; <code>boolean</code>
Returns `true` if the date falls on Sunday, `false` otherwise.

**Ruby alias:** `rb_sunday__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-sunday-3F
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-sunday-3F


**Example**
```js
new Date('2024-03-03T12:00:00Z').utc().isSunday()
     // => true
```
<a name="Date+isMonday"></a>

### date.isMonday() &rarr; <code>boolean</code>
Returns `true` if the date falls on Monday, `false` otherwise.

**Ruby alias:** `rb_monday__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-monday-3F
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-monday-3F


**Example**
```js
new Date('2024-03-04T12:00:00Z').utc().isMonday()
     // => true
```
<a name="Date+isTuesday"></a>

### date.isTuesday() &rarr; <code>boolean</code>
Returns `true` if the date falls on Tuesday, `false` otherwise.

**Ruby alias:** `rb_tuesday__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-tuesday-3F
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-tuesday-3F


**Example**
```js
new Date('2024-03-05T12:00:00Z').utc().isTuesday()
     // => true
```
<a name="Date+isWednesday"></a>

### date.isWednesday() &rarr; <code>boolean</code>
Returns `true` if the date falls on Wednesday, `false` otherwise.

**Ruby alias:** `rb_wednesday__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-wednesday-3F
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-wednesday-3F


**Example**
```js
new Date('2024-03-06T12:00:00Z').utc().isWednesday()
     // => true
```
<a name="Date+isThursday"></a>

### date.isThursday() &rarr; <code>boolean</code>
Returns `true` if the date falls on Thursday, `false` otherwise.

**Ruby alias:** `rb_thursday__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-thursday-3F
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-thursday-3F


**Example**
```js
new Date('2024-02-29T12:00:00Z').utc().isThursday()
     // => true
```
<a name="Date+isFriday"></a>

### date.isFriday() &rarr; <code>boolean</code>
Returns `true` if the date falls on Friday, `false` otherwise.

**Ruby alias:** `rb_friday__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-friday-3F
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-friday-3F


**Example**
```js
new Date('2024-03-01T12:00:00Z').utc().isFriday()
     // => true
```
<a name="Date+isSaturday"></a>

### date.isSaturday() &rarr; <code>boolean</code>
Returns `true` if the date falls on Saturday, `false` otherwise.

**Ruby alias:** `rb_saturday__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-saturday-3F
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-saturday-3F


**Example**
```js
new Date('2024-03-02T12:00:00Z').utc().isSaturday()
     // => true
```
<a name="Date+isUtc"></a>

### date.isUtc() &rarr; <code>boolean</code>
Returns `true` if the `Date` is in UTC mode, `false` otherwise.

**Difference to Ruby:** UTC vs local mode is tracked per instance via an internal `WeakSet`, defaulting to local timezone.

**Ruby aliases:** `rb_utc__q()`, `rb_gmt__q()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-utc-3F
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-gmt-3F


**Example**
```js
new Date().utc().isUtc()
     // => true
```
<a name="Date+isDst"></a>

### date.isDst() &rarr; <code>boolean</code>
Returns `true` if daylight saving time is active for this `Date` in its timezone mode, `false` otherwise.

**Ruby aliases:** `rb_dst__q()`, `rb_isdst()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-dst-3F
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-isdst


**Example**
```js
new Date().utc().isDst()
     // => false
```
<a name="Date+isLeap"></a>

### date.isLeap() &rarr; <code>boolean</code>
Returns `true` if the year of this `Date` is a leap year in the proleptic Gregorian calendar, `false` otherwise.

**Ruby alias:** `rb_leap__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-leap-3F  

**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().isLeap()
     // => true

     new Date('2100-01-01T00:00:00Z').utc().isLeap()
     // => false
```
<a name="Date+isGregorian"></a>

### date.isGregorian() &rarr; <code>boolean</code>
Returns `true` if the date uses the Gregorian calendar.

**Difference to Ruby:** JavaScript `Date` always uses the proleptic Gregorian calendar, so this always returns `true`.

**Ruby alias:** `rb_gregorian__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-gregorian-3F  

**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().isGregorian()
     // => true
```
<a name="Date+isJulian"></a>

### date.isJulian() &rarr; <code>boolean</code>
Returns `true` if the date uses the Julian calendar.

**Difference to Ruby:** JavaScript `Date` always uses the proleptic Gregorian calendar, so this always returns `false`.

**Ruby alias:** `rb_julian__q()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-julian-3F  

**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().isJulian()
     // => false
```
<a name="Date+strftime"></a>

### date.strftime(format) &rarr; <code>string</code>
Formats the `Date` according to the directives in the given `format` string, matching Ruby `Time#strftime` / `Date#strftime`.

Supports `%Y`, `%y`, `%C`, `%m`, `%_m`, `%-m`, `%B`, `%b`, `%h`, `%d`, `%-d`, `%e`, `%j`,
`%H`, `%k`, `%I`, `%l`, `%P`, `%p`, `%M`, `%S`, `%L`, `%N` (with optional precision like `%3N`, `%6N`, `%9N`),
`%Z`, `%z`, `%:z`, `%::z`, `%A`, `%a`, `%u`, `%w`, `%G`, `%g`, `%V`, `%U`, `%W`, `%s`,
`%F`, `%T`, `%R`, `%r`, `%D`, `%x`, `%X`, `%c`, `%n`, `%t`, and `%%`.

**Difference to Ruby:** Sub-second directives `%N` / `%9N` derive from JavaScript millisecond resolution (`ms * 1_000_000`).

**Ruby alias:** `rb_strftime()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-strftime
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-strftime


| Param | Type |
| --- | --- |
| format | <code>string</code> | 


**Example**
```js
new Date('2024-02-29T14:30:45.078Z').utc().strftime('%Y-%m-%d %H:%M:%S.%L %Z')
     // => '2024-02-29 14:30:45.078 UTC'
```
<a name="Date+iso8601"></a>

### date.iso8601([fraction_digits]) &rarr; <code>string</code>
Returns the ISO 8601 / XML Schema / RFC 3339 formatted string representation.

**Difference to Ruby:** Uses Ruby `Time#iso8601` timestamp format (`YYYY-MM-DDTHH:MM:SSZ` or offset) rather than `Date#iso8601` (`YYYY-MM-DD`), with millisecond precision.

**Ruby aliases:** `rb_iso8601()`, `rb_xmlschema()`, `rb_rfc3339()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-iso8601
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-xmlschema
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-iso8601
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-xmlschema
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-rfc3339


| Param | Type | Default |
| --- | --- | --- |
| [fraction_digits] | <code>number</code> | <code>0</code> | 


**Example**
```js
new Date('2024-02-29T14:30:45.123Z').utc().iso8601()
     // => '2024-02-29T14:30:45Z'

     new Date('2024-02-29T14:30:45.123Z').utc().iso8601(3)
     // => '2024-02-29T14:30:45.123Z'
```
<a name="Date+rfc2822"></a>

### date.rfc2822() &rarr; <code>string</code>
Returns the RFC 2822 / RFC 822 formatted date-time string.

**Ruby aliases:** `rb_rfc2822()`, `rb_rfc822()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-rfc2822
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-rfc822
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-rfc2822
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-rfc822


**Example**
```js
new Date('2024-02-29T12:30:45Z').utc().rfc2822()
     // => 'Thu, 29 Feb 2024 12:30:45 -0000'
```
<a name="Date+httpdate"></a>

### date.httpdate() &rarr; <code>string</code>
Returns the HTTP-date (RFC 7231 / RFC 2616) formatted string, always in `GMT`.

**Ruby alias:** `rb_httpdate()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-httpdate
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-httpdate


**Example**
```js
new Date('2024-02-29T12:30:45Z').httpdate()
     // => 'Thu, 29 Feb 2024 12:30:45 GMT'
```
<a name="Date+asctime"></a>

### date.asctime() &rarr; <code>string</code>
Returns a canonical 24-character string representation (`Ddd Mmm DD HH:MM:SS YYYY`).

**Ruby aliases:** `rb_asctime()`, `rb_ctime()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-asctime
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-ctime
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-asctime
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-ctime


**Example**
```js
new Date('2024-01-05T04:05:06Z').utc().asctime()
     // => 'Fri Jan  5 04:05:06 2024'
```
<a name="Date+toS"></a>

### date.toS() &rarr; <code>string</code>
Returns a Ruby-style string representation (`YYYY-MM-DD HH:MM:SS UTC` or `YYYY-MM-DD HH:MM:SS ±HHMM`).

**Difference to Ruby:** Follows Ruby `Time#to_s` format rather than `Date#to_s` (`YYYY-MM-DD`), because JavaScript `Date` models a timestamp.

**Ruby alias:** `rb_to_s()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_s
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-to_s


**Example**
```js
new Date('2024-02-29T12:30:45Z').utc().toS()
     // => '2024-02-29 12:30:45 UTC'
```
<a name="Date+jisx0301"></a>

### date.jisx0301() &rarr; <code>string</code>
Returns a string formatted according to JIS X 0301 (Japanese imperial era date format).

**Ruby alias:** `rb_jisx0301()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-jisx0301  

**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().jisx0301()
     // => 'R06.02.29'
```
<a name="Date+toI"></a>

### date.toI() &rarr; <code>number</code>
Returns the Unix epoch time as an integer number of seconds (floored).

**Ruby aliases:** `rb_to_i()`, `rb_tv_sec()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_i
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-tv_sec


**Example**
```js
new Date('2024-02-29T12:30:45.678Z').toI()
     // => 1709209845
```
<a name="Date+toF"></a>

### date.toF() &rarr; <code>number</code>
Returns the Unix epoch time as a floating-point number of seconds.

**Ruby alias:** `rb_to_f()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_f  

**Example**
```js
new Date('2024-02-29T12:30:45.500Z').toF()
     // => 1709209845.5
```
<a name="Date+toA"></a>

### date.toA() &rarr; <code>Array.&lt;(number\|boolean\|string\|null)&gt;</code>
Returns a 10-element array `[sec, min, hour, day, month, year, wday, yday, isdst, zone]`.

**Ruby alias:** `rb_to_a()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_a  

**Example**
```js
new Date('2024-02-29T12:30:45Z').utc().toA()
     // => [45, 30, 12, 29, 2, 2024, 4, 60, false, 'UTC']
```
<a name="Date+toDate"></a>

### date.toDate() &rarr; [<code>Date</code>](#Date)
Returns a new `Date` copy with the same timestamp and timezone mode.

**Difference to Ruby:** JavaScript has a single `Date` class for both date and time, so this returns a cloned `Date` instance.

**Ruby aliases:** `rb_to_date()`, `rb_to_time()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_date
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_time
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-to_date
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-to_time


**Example**
```js
const copy = new Date('2024-02-29T12:30:45Z').utc().toDate();
```
<a name="Date+getMon"></a>

### date.getMon() &rarr; <code>number</code>
Returns the 1-based month of the year (`1..12`).

Native `Date.prototype.getMonth()` (`0..11`) remains untouched.

**Ruby aliases:** `rb_mon()`, `rb_month()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-mon
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-month
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-mon
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-month


**Example**
```js
new Date('2024-02-29T12:30:45Z').utc().getMon()
     // => 2
```
<a name="Date+getMday"></a>

### date.getMday() &rarr; <code>number</code>
Returns the day of the month (`1..31`).

**Ruby aliases:** `rb_day()`, `rb_mday()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-day
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-mday
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-day
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-mday


**Example**
```js
new Date('2024-02-29T12:30:45Z').utc().getMday()
     // => 29
```
<a name="Date+rb_year"></a>

### date.rb\_year() &rarr; <code>number</code>
Returns the full year respecting the instance's UTC or local timezone mode.

Registered only as `rb_year()` because native `Date.prototype.getFullYear()` / `getYear()` already exist.
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-year
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-year


**Example**
```js
new Date('2024-02-29T12:30:45Z').utc().rb_year()
     // => 2024
```
<a name="Date+getHour"></a>

### date.getHour() &rarr; <code>number</code>
Returns the hour of the day (`0..23`).

Native `Date.prototype.getHours()` remains untouched.

**Ruby alias:** `rb_hour()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-hour  

**Example**
```js
new Date('2024-02-29T14:30:45Z').utc().getHour()
     // => 14
```
<a name="Date+getMin"></a>

### date.getMin() &rarr; <code>number</code>
Returns the minute of the hour (`0..59`).

Native `Date.prototype.getMinutes()` remains untouched.

**Ruby alias:** `rb_min()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-min  

**Example**
```js
new Date('2024-02-29T14:30:45Z').utc().getMin()
     // => 30
```
<a name="Date+getSec"></a>

### date.getSec() &rarr; <code>number</code>
Returns the second of the minute (`0..59`).

Native `Date.prototype.getSeconds()` remains untouched.

**Ruby alias:** `rb_sec()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-sec  

**Example**
```js
new Date('2024-02-29T14:30:45Z').utc().getSec()
     // => 45
```
<a name="Date+getWday"></a>

### date.getWday() &rarr; <code>number</code>
Returns the day of the week (`0..6`, where Sunday is `0`).

Native `Date.prototype.getDay()` remains untouched.

**Ruby alias:** `rb_wday()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-wday
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-wday


**Example**
```js
new Date('2024-02-29T14:30:45Z').utc().getWday()
     // => 4
```
<a name="Date+getYday"></a>

### date.getYday() &rarr; <code>number</code>
Returns the 1-based day of the year (`1..366`).

**Ruby alias:** `rb_yday()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-yday
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-yday


**Example**
```js
new Date('2024-02-29T14:30:45Z').utc().getYday()
     // => 60
```
<a name="Date+getUsec"></a>

### date.getUsec() &rarr; <code>number</code>
Returns the number of microseconds (`0..999000`).

**Difference to Ruby:** Derived from JavaScript `Date` millisecond resolution (`milliseconds * 1000`).

**Ruby aliases:** `rb_usec()`, `rb_tv_usec()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-usec
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-tv_usec


**Example**
```js
new Date('2024-02-29T14:30:45.123Z').getUsec()
     // => 123000
```
<a name="Date+getNsec"></a>

### date.getNsec() &rarr; <code>number</code>
Returns the number of nanoseconds (`0..999000000`).

**Difference to Ruby:** Derived from JavaScript `Date` millisecond resolution (`milliseconds * 1000000`).

**Ruby aliases:** `rb_nsec()`, `rb_tv_nsec()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-nsec
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-tv_nsec


**Example**
```js
new Date('2024-02-29T14:30:45.123Z').getNsec()
     // => 123000000
```
<a name="Date+getSubsec"></a>

### date.getSubsec() &rarr; <code>number</code>
Returns the fractional seconds as a floating-point number (`0..0.999`).

**Difference to Ruby:** Returns a JavaScript `number` (`milliseconds / 1000`) instead of a Ruby `Rational`.

**Ruby alias:** `rb_subsec()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-subsec  

**Example**
```js
new Date('2024-02-29T14:30:45.123Z').getSubsec()
     // => 0.123
```
<a name="Date+getUtcOffset"></a>

### date.getUtcOffset() &rarr; <code>number</code>
Returns the offset in seconds between this `Date`'s timezone mode and UTC.

**Ruby aliases:** `rb_utc_offset()`, `rb_gmt_offset()`, `rb_gmtoff()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-utc_offset
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-gmt_offset
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-gmtoff


**Example**
```js
new Date().utc().getUtcOffset()
     // => 0
```
<a name="Date+getZone"></a>

### date.getZone() &rarr; <code>string</code> \| <code>null</code>
Returns the timezone name string (e.g. `'UTC'`, `'EST'`, `'EDT'`), or `null` for a fixed numeric offset.

**Ruby alias:** `rb_zone()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-zone  

**Example**
```js
new Date().utc().getZone()
     // => 'UTC'
```
<a name="Date+getCwday"></a>

### date.getCwday() &rarr; <code>number</code>
Returns the ISO 8601 day of the week (`1..7`, Monday = `1`, Sunday = `7`).

**Ruby alias:** `rb_cwday()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-cwday  

**Example**
```js
new Date('2023-01-01T00:00:00Z').utc().getCwday()
     // => 7
```
<a name="Date+getCweek"></a>

### date.getCweek() &rarr; <code>number</code>
Returns the ISO 8601 calendar week number (`1..53`).

**Ruby alias:** `rb_cweek()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-cweek  

**Example**
```js
new Date('2023-01-01T00:00:00Z').utc().getCweek()
     // => 52
```
<a name="Date+getCwyear"></a>

### date.getCwyear() &rarr; <code>number</code>
Returns the ISO 8601 week-based year.

**Ruby alias:** `rb_cwyear()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-cwyear  

**Example**
```js
new Date('2023-01-01T00:00:00Z').utc().getCwyear()
     // => 2022
```
<a name="Date+getJd"></a>

### date.getJd() &rarr; <code>number</code>
Returns the Julian Day number.

**Ruby alias:** `rb_jd()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-jd  

**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().getJd()
     // => 2460370
```
<a name="Date+getMjd"></a>

### date.getMjd() &rarr; <code>number</code>
Returns the Modified Julian Day number.

**Ruby alias:** `rb_mjd()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-mjd  

**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().getMjd()
     // => 60369
```
<a name="Date+getLd"></a>

### date.getLd() &rarr; <code>number</code>
Returns the Lilian Day number.

**Ruby alias:** `rb_ld()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-ld  

**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().getLd()
     // => 161210
```
<a name="Date+getAjd"></a>

### date.getAjd() &rarr; <code>number</code>
Returns the Astronomical Julian Day number.

**Difference to Ruby:** Returns a JavaScript `number` instead of a Ruby `Rational`.

**Ruby alias:** `rb_ajd()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-ajd  

**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().getAjd()
     // => 2460369.5
```
<a name="Date+getAmjd"></a>

### date.getAmjd() &rarr; <code>number</code>
Returns the Astronomical Modified Julian Day number.

**Difference to Ruby:** Returns a JavaScript `number` instead of a Ruby `Rational`.

**Ruby alias:** `rb_amjd()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-amjd  

**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().getAmjd()
     // => 60369
```
<a name="Date+getDayFraction"></a>

### date.getDayFraction() &rarr; <code>number</code>
Returns the fraction of the day (`0..1)` elapsed since midnight in the current timezone mode.

**Difference to Ruby:** Returns a JavaScript `number` instead of a Ruby `Rational`.

**Ruby alias:** `rb_day_fraction()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-day_fraction  

**Example**
```js
new Date('2024-02-29T12:00:00Z').utc().getDayFraction()
     // => 0.5
```
<a name="Date+round"></a>

### date.round([ndigits]) &rarr; [<code>Date</code>](#Date)
Returns a new `Date` rounded to `ndigits` decimal digits in sub-second precision (default `0`).

Throws `ArgumentError` if `ndigits < 0`. Preserves UTC / timezone mode.

**Difference to Ruby:** Limited to JavaScript `Date` millisecond precision (`ndigits >= 3` returns an exact timestamp copy).

**Ruby alias:** `rb_round()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-round  

| Param | Type | Default |
| --- | --- | --- |
| [ndigits] | <code>number</code> | <code>0</code> | 


**Example**
```js
new Date('2024-02-29T14:30:45.678Z').utc().round().iso8601()
     // => '2024-02-29T14:30:46Z'
```
<a name="Date+floor"></a>

### date.floor([ndigits]) &rarr; [<code>Date</code>](#Date)
Returns a new `Date` floored to `ndigits` decimal digits in sub-second precision (default `0`).

Throws `ArgumentError` if `ndigits < 0`. Preserves UTC / timezone mode.

**Difference to Ruby:** Limited to JavaScript `Date` millisecond precision (`ndigits >= 3` returns an exact timestamp copy).

**Ruby alias:** `rb_floor()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-floor  

| Param | Type | Default |
| --- | --- | --- |
| [ndigits] | <code>number</code> | <code>0</code> | 


**Example**
```js
new Date('2024-02-29T14:30:45.678Z').utc().floor(2).iso8601(3)
     // => '2024-02-29T14:30:45.670Z'
```
<a name="Date+ceil"></a>

### date.ceil([ndigits]) &rarr; [<code>Date</code>](#Date)
Returns a new `Date` ceiled to `ndigits` decimal digits in sub-second precision (default `0`).

Throws `ArgumentError` if `ndigits < 0`. Preserves UTC / timezone mode.

**Difference to Ruby:** Limited to JavaScript `Date` millisecond precision (`ndigits >= 3` returns an exact timestamp copy).

**Ruby alias:** `rb_ceil()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-ceil  

| Param | Type | Default |
| --- | --- | --- |
| [ndigits] | <code>number</code> | <code>0</code> | 


**Example**
```js
new Date('2024-02-29T14:30:45.671Z').utc().ceil(2).iso8601(3)
     // => '2024-02-29T14:30:45.680Z'
```
<a name="Date+utc"></a>

### date.utc() &rarr; [<code>Date</code>](#Date)
Switches this `Date` to UTC mode in place and returns `this`.

**Difference to Ruby:** UTC mode is tracked in-memory via an internal `WeakSet` without mutating the underlying epoch timestamp.

**Ruby aliases:** `rb_utc()`, `rb_gmtime()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-utc
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-gmtime


**Example**
```js
new Date('2024-02-29T12:30:45Z').utc().isUtc()
     // => true
```
<a name="Date+getutc"></a>

### date.getutc() &rarr; [<code>Date</code>](#Date)
Returns a new `Date` copy with the same timestamp in UTC mode.

**Ruby aliases:** `rb_getutc()`, `rb_getgm()`
**See**

- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-getutc
- https://docs.ruby-lang.org/en/4.0/Time.html#method-i-getgm


**Example**
```js
new Date('2024-02-29T12:30:45Z').getutc().isUtc()
     // => true
```
<a name="Date+localtime"></a>

### date.localtime([utc_offset]) &rarr; [<code>Date</code>](#Date)
Switches this `Date` to local timezone mode (or the given fixed `utc_offset`) in place and returns `this`.

**Ruby alias:** `rb_localtime()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-localtime  

| Param | Type |
| --- | --- |
| [utc_offset] | <code>string</code> \| <code>number</code> | 


**Example**
```js
new Date('2024-02-29T12:30:45Z').utc().localtime().isUtc()
     // => false
```
<a name="Date+getlocal"></a>

### date.getlocal([utc_offset]) &rarr; [<code>Date</code>](#Date)
Returns a new `Date` copy in local timezone mode (or with the given fixed `utc_offset`).

**Ruby alias:** `rb_getlocal()`
**See**: https://docs.ruby-lang.org/en/4.0/Time.html#method-i-getlocal  

| Param | Type |
| --- | --- |
| [utc_offset] | <code>string</code> \| <code>number</code> | 


**Example**
```js
new Date('2024-02-29T12:30:45Z').utc().getlocal().isUtc()
     // => false
```
<a name="Date+nextDay"></a>

### date.nextDay([n]) &rarr; [<code>Date</code>](#Date)
Returns a new `Date` `n` days after `this` (default `1`).

**Ruby alias:** `rb_next_day()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-next_day  

| Param | Type | Default |
| --- | --- | --- |
| [n] | <code>number</code> | <code>1</code> | 


**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().nextDay().strftime('%F')
     // => '2024-03-01'
```
<a name="Date+prevDay"></a>

### date.prevDay([n]) &rarr; [<code>Date</code>](#Date)
Returns a new `Date` `n` days before `this` (default `1`).

**Ruby alias:** `rb_prev_day()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-prev_day  

| Param | Type | Default |
| --- | --- | --- |
| [n] | <code>number</code> | <code>1</code> | 


**Example**
```js
new Date('2024-03-01T00:00:00Z').utc().prevDay().strftime('%F')
     // => '2024-02-29'
```
<a name="Date+nextMonth"></a>

### date.nextMonth([n]) &rarr; [<code>Date</code>](#Date)
Returns a new `Date` `n` months after `this` (default `1`), clamping the day to the last day of the target month.

**Ruby alias:** `rb_next_month()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-next_month  

| Param | Type | Default |
| --- | --- | --- |
| [n] | <code>number</code> | <code>1</code> | 


**Example**
```js
new Date('2024-01-31T00:00:00Z').utc().nextMonth().strftime('%F')
     // => '2024-02-29'
```
<a name="Date+prevMonth"></a>

### date.prevMonth([n]) &rarr; [<code>Date</code>](#Date)
Returns a new `Date` `n` months before `this` (default `1`), clamping the day to the last day of the target month.

**Ruby alias:** `rb_prev_month()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-prev_month  

| Param | Type | Default |
| --- | --- | --- |
| [n] | <code>number</code> | <code>1</code> | 


**Example**
```js
new Date('2024-03-31T00:00:00Z').utc().prevMonth().strftime('%F')
     // => '2024-02-29'
```
<a name="Date+nextYear"></a>

### date.nextYear([n]) &rarr; [<code>Date</code>](#Date)
Returns a new `Date` `n` years after `this` (default `1`), clamping Feb 29 to Feb 28 in non-leap years.

**Ruby alias:** `rb_next_year()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-next_year  

| Param | Type | Default |
| --- | --- | --- |
| [n] | <code>number</code> | <code>1</code> | 


**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().nextYear().strftime('%F')
     // => '2025-02-28'
```
<a name="Date+prevYear"></a>

### date.prevYear([n]) &rarr; [<code>Date</code>](#Date)
Returns a new `Date` `n` years before `this` (default `1`), clamping Feb 29 to Feb 28 in non-leap years.

**Ruby alias:** `rb_prev_year()`
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-prev_year  

| Param | Type | Default |
| --- | --- | --- |
| [n] | <code>number</code> | <code>1</code> | 


**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().prevYear().strftime('%F')
     // => '2023-02-28'
```
<a name="Date+succ"></a>

### date.succ() &rarr; [<code>Date</code>](#Date)
Returns a new `Date` for the next calendar day (`nextDay(1)`).

**Ruby aliases:** `rb_succ()`, `rb_next()`
**See**

- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-succ
- https://docs.ruby-lang.org/en/4.0/Date.html#method-i-next


**Example**
```js
new Date('2024-02-29T00:00:00Z').utc().succ().strftime('%F')
     // => '2024-03-01'
```
<a name="Date+upto"></a>

### date.upto(limit, loop_function) &rarr; [<code>Date</code>](#Date)
Iterates day by day from `this` up to `limit` (inclusive), calling `loop_function` with each `Date`.

Breaks if `loop_function` returns `false`.

**Difference to Ruby:** Requires `loop_function` (no Enumerator return).

**Ruby alias:** `rb_upto()`

**Returns**: [<code>Date</code>](#Date) - returns `this`  
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-upto  

| Param | Type |
| --- | --- |
| limit | [<code>Date</code>](#Date) | 
| loop_function | [<code>dateLoopCallback</code>](#dateLoopCallback) | 


**Example**
```js
const start = new Date('2024-01-01T00:00:00Z').utc();
     const end = new Date('2024-01-03T00:00:00Z').utc();
     start.upto(end, (d) => console.log(d.strftime('%F')));
```
<a name="Date+downto"></a>

### date.downto(limit, loop_function) &rarr; [<code>Date</code>](#Date)
Iterates day by day from `this` down to `limit` (inclusive), calling `loop_function` with each `Date`.

Breaks if `loop_function` returns `false`.

**Difference to Ruby:** Requires `loop_function` (no Enumerator return).

**Ruby alias:** `rb_downto()`

**Returns**: [<code>Date</code>](#Date) - returns `this`  
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-downto  

| Param | Type |
| --- | --- |
| limit | [<code>Date</code>](#Date) | 
| loop_function | [<code>dateLoopCallback</code>](#dateLoopCallback) | 


**Example**
```js
const start = new Date('2024-01-03T00:00:00Z').utc();
     const end = new Date('2024-01-01T00:00:00Z').utc();
     start.downto(end, (d) => console.log(d.strftime('%F')));
```
<a name="Date+step"></a>

### date.step(limit, [step_or_fn], [loop_function]) &rarr; [<code>Date</code>](#Date)
Iterates from `this` to `limit` (inclusive) in steps of `step` days (default `1`).

Supports both `step(limit, loop_function)` and `step(limit, step_days, loop_function)`.
Breaks if `loop_function` returns `false`. Throws `ArgumentError` if `step === 0`.

**Difference to Ruby:** Requires `loop_function` (no Enumerator return) and throws `ArgumentError` when `step === 0` instead of looping infinitely.

**Ruby alias:** `rb_step()`

**Returns**: [<code>Date</code>](#Date) - returns `this`  
**See**: https://docs.ruby-lang.org/en/4.0/Date.html#method-i-step  

| Param | Type | Default |
| --- | --- | --- |
| limit | [<code>Date</code>](#Date) |  | 
| [step_or_fn] | <code>number</code> \| [<code>dateLoopCallback</code>](#dateLoopCallback) | <code>1</code> | 
| [loop_function] | [<code>dateLoopCallback</code>](#dateLoopCallback) |  | 


**Example**
```js
const start = new Date('2024-01-01T00:00:00Z').utc();
     const end = new Date('2024-01-05T00:00:00Z').utc();
     start.step(end, 2, (d) => console.log(d.strftime('%F')));
```
<a name="dateLoopCallback"></a>

## dateLoopCallback : <code>function</code>
**Kind**: global typedef  

| Param | Type |
| --- | --- |
| date | [<code>Date</code>](#Date) | 

