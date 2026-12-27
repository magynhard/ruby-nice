//<!-- MODULE -->//
if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    var Typifier = require('typifier');
    var RubyNice = require('./ruby-nice-class');
}
//<!-- /MODULE -->//

//<!-- DOC -->//
/* v8 ignore start */
/**
 * out of scope function only for jsdoc documentation generation purpose
 */
(function () {
    /* eslint-disable no-unused-vars */
    /**
     * RubyNice version to add methods directly to the class by monkey patching
     */
    class Date {
        /**
         * Returns `true` if the date falls on Sunday, `false` otherwise.
         *
         * **Ruby alias:** `rb_sunday__q()`
         *
         * @example
         *      new Date('2024-03-03T12:00:00Z').utc().isSunday()
         *      // => true
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-sunday-3F
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-sunday-3F
         */
        isSunday() {
        }

        /**
         * Returns `true` if the date falls on Monday, `false` otherwise.
         *
         * **Ruby alias:** `rb_monday__q()`
         *
         * @example
         *      new Date('2024-03-04T12:00:00Z').utc().isMonday()
         *      // => true
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-monday-3F
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-monday-3F
         */
        isMonday() {
        }

        /**
         * Returns `true` if the date falls on Tuesday, `false` otherwise.
         *
         * **Ruby alias:** `rb_tuesday__q()`
         *
         * @example
         *      new Date('2024-03-05T12:00:00Z').utc().isTuesday()
         *      // => true
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-tuesday-3F
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-tuesday-3F
         */
        isTuesday() {
        }

        /**
         * Returns `true` if the date falls on Wednesday, `false` otherwise.
         *
         * **Ruby alias:** `rb_wednesday__q()`
         *
         * @example
         *      new Date('2024-03-06T12:00:00Z').utc().isWednesday()
         *      // => true
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-wednesday-3F
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-wednesday-3F
         */
        isWednesday() {
        }

        /**
         * Returns `true` if the date falls on Thursday, `false` otherwise.
         *
         * **Ruby alias:** `rb_thursday__q()`
         *
         * @example
         *      new Date('2024-02-29T12:00:00Z').utc().isThursday()
         *      // => true
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-thursday-3F
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-thursday-3F
         */
        isThursday() {
        }

        /**
         * Returns `true` if the date falls on Friday, `false` otherwise.
         *
         * **Ruby alias:** `rb_friday__q()`
         *
         * @example
         *      new Date('2024-03-01T12:00:00Z').utc().isFriday()
         *      // => true
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-friday-3F
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-friday-3F
         */
        isFriday() {
        }

        /**
         * Returns `true` if the date falls on Saturday, `false` otherwise.
         *
         * **Ruby alias:** `rb_saturday__q()`
         *
         * @example
         *      new Date('2024-03-02T12:00:00Z').utc().isSaturday()
         *      // => true
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-saturday-3F
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-saturday-3F
         */
        isSaturday() {
        }

        /**
         * Returns `true` if the `Date` is in UTC mode, `false` otherwise.
         *
         * **Difference to Ruby:** UTC vs local mode is tracked per instance via an internal `WeakSet`, defaulting to local timezone.
         *
         * **Ruby aliases:** `rb_utc__q()`, `rb_gmt__q()`
         *
         * @example
         *      new Date().utc().isUtc()
         *      // => true
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-utc-3F
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-gmt-3F
         */
        isUtc() {
        }

        /**
         * Returns `true` if daylight saving time is active for this `Date` in its timezone mode, `false` otherwise.
         *
         * **Ruby aliases:** `rb_dst__q()`, `rb_isdst()`
         *
         * @example
         *      new Date().utc().isDst()
         *      // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-dst-3F
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-isdst
         */
        isDst() {
        }

        /**
         * Returns `true` if the year of this `Date` is a leap year in the proleptic Gregorian calendar, `false` otherwise.
         *
         * **Ruby alias:** `rb_leap__q()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().isLeap()
         *      // => true
         *
         *      new Date('2100-01-01T00:00:00Z').utc().isLeap()
         *      // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-leap-3F
         */
        isLeap() {
        }

        /**
         * Returns `true` if the date uses the Gregorian calendar.
         *
         * **Difference to Ruby:** JavaScript `Date` always uses the proleptic Gregorian calendar, so this always returns `true`.
         *
         * **Ruby alias:** `rb_gregorian__q()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().isGregorian()
         *      // => true
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-gregorian-3F
         */
        isGregorian() {
        }

        /**
         * Returns `true` if the date uses the Julian calendar.
         *
         * **Difference to Ruby:** JavaScript `Date` always uses the proleptic Gregorian calendar, so this always returns `false`.
         *
         * **Ruby alias:** `rb_julian__q()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().isJulian()
         *      // => false
         *
         * @returns {boolean}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-julian-3F
         */
        isJulian() {
        }

        /**
         * Formats the `Date` according to the directives in the given `format` string, matching Ruby `Time#strftime` / `Date#strftime`.
         *
         * Supports `%Y`, `%y`, `%C`, `%m`, `%_m`, `%-m`, `%B`, `%b`, `%h`, `%d`, `%-d`, `%e`, `%j`,
         * `%H`, `%k`, `%I`, `%l`, `%P`, `%p`, `%M`, `%S`, `%L`, `%N` (with optional precision like `%3N`, `%6N`, `%9N`),
         * `%Z`, `%z`, `%:z`, `%::z`, `%A`, `%a`, `%u`, `%w`, `%G`, `%g`, `%V`, `%U`, `%W`, `%s`,
         * `%F`, `%T`, `%R`, `%r`, `%D`, `%x`, `%X`, `%c`, `%n`, `%t`, and `%%`.
         *
         * **Difference to Ruby:** Sub-second directives `%N` / `%9N` derive from JavaScript millisecond resolution (`ms * 1_000_000`).
         *
         * **Ruby alias:** `rb_strftime()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45.078Z').utc().strftime('%Y-%m-%d %H:%M:%S.%L %Z')
         *      // => '2024-02-29 14:30:45.078 UTC'
         *
         * @param {string} format
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-strftime
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-strftime
         */
        strftime(format) {
        }

        /**
         * Returns the ISO 8601 / XML Schema / RFC 3339 formatted string representation.
         *
         * **Difference to Ruby:** Uses Ruby `Time#iso8601` timestamp format (`YYYY-MM-DDTHH:MM:SSZ` or offset) rather than `Date#iso8601` (`YYYY-MM-DD`), with millisecond precision.
         *
         * **Ruby aliases:** `rb_iso8601()`, `rb_xmlschema()`, `rb_rfc3339()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45.123Z').utc().iso8601()
         *      // => '2024-02-29T14:30:45Z'
         *
         *      new Date('2024-02-29T14:30:45.123Z').utc().iso8601(3)
         *      // => '2024-02-29T14:30:45.123Z'
         *
         * @param {number} [fraction_digits=0]
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-iso8601
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-xmlschema
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-iso8601
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-xmlschema
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-rfc3339
         */
        iso8601(fraction_digits = 0) {
        }

        /**
         * Returns the RFC 2822 / RFC 822 formatted date-time string.
         *
         * **Ruby aliases:** `rb_rfc2822()`, `rb_rfc822()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').utc().rfc2822()
         *      // => 'Thu, 29 Feb 2024 12:30:45 -0000'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-rfc2822
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-rfc822
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-rfc2822
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-rfc822
         */
        rfc2822() {
        }

        /**
         * Returns the HTTP-date (RFC 7231 / RFC 2616) formatted string, always in `GMT`.
         *
         * **Ruby alias:** `rb_httpdate()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').httpdate()
         *      // => 'Thu, 29 Feb 2024 12:30:45 GMT'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-httpdate
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-httpdate
         */
        httpdate() {
        }

        /**
         * Returns a canonical 24-character string representation (`Ddd Mmm DD HH:MM:SS YYYY`).
         *
         * **Ruby aliases:** `rb_asctime()`, `rb_ctime()`
         *
         * @example
         *      new Date('2024-01-05T04:05:06Z').utc().asctime()
         *      // => 'Fri Jan  5 04:05:06 2024'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-asctime
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-ctime
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-asctime
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-ctime
         */
        asctime() {
        }

        /**
         * Returns a Ruby-style string representation (`YYYY-MM-DD HH:MM:SS UTC` or `YYYY-MM-DD HH:MM:SS ±HHMM`).
         *
         * **Difference to Ruby:** Follows Ruby `Time#to_s` format rather than `Date#to_s` (`YYYY-MM-DD`), because JavaScript `Date` models a timestamp.
         *
         * **Ruby alias:** `rb_to_s()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').utc().toS()
         *      // => '2024-02-29 12:30:45 UTC'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_s
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-to_s
         */
        toS() {
        }

        /**
         * Returns a string formatted according to JIS X 0301 (Japanese imperial era date format).
         *
         * **Ruby alias:** `rb_jisx0301()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().jisx0301()
         *      // => 'R06.02.29'
         *
         * @returns {string}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-jisx0301
         */
        jisx0301() {
        }

        /**
         * Returns the Unix epoch time as an integer number of seconds (floored).
         *
         * **Ruby aliases:** `rb_to_i()`, `rb_tv_sec()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45.678Z').toI()
         *      // => 1709209845
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_i
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-tv_sec
         */
        toI() {
        }

        /**
         * Returns the Unix epoch time as a floating-point number of seconds.
         *
         * **Ruby alias:** `rb_to_f()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45.500Z').toF()
         *      // => 1709209845.5
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_f
         */
        toF() {
        }

        /**
         * Returns a 10-element array `[sec, min, hour, day, month, year, wday, yday, isdst, zone]`.
         *
         * **Ruby alias:** `rb_to_a()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').utc().toA()
         *      // => [45, 30, 12, 29, 2, 2024, 4, 60, false, 'UTC']
         *
         * @returns {Array<number|boolean|string|null>}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_a
         */
        toA() {
        }

        /**
         * Returns a new `Date` copy with the same timestamp and timezone mode.
         *
         * **Difference to Ruby:** JavaScript has a single `Date` class for both date and time, so this returns a cloned `Date` instance.
         *
         * **Ruby aliases:** `rb_to_date()`, `rb_to_time()`
         *
         * @example
         *      const copy = new Date('2024-02-29T12:30:45Z').utc().toDate();
         *
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_date
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-to_time
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-to_date
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-to_time
         */
        toDate() {
        }

        /**
         * Returns the 1-based month of the year (`1..12`).
         *
         * Native `Date.prototype.getMonth()` (`0..11`) remains untouched.
         *
         * **Ruby aliases:** `rb_mon()`, `rb_month()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').utc().getMon()
         *      // => 2
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-mon
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-month
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-mon
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-month
         */
        getMon() {
        }

        /**
         * Returns the day of the month (`1..31`).
         *
         * **Ruby aliases:** `rb_day()`, `rb_mday()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').utc().getMday()
         *      // => 29
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-day
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-mday
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-day
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-mday
         */
        getMday() {
        }

        /**
         * Returns the full year respecting the instance's UTC or local timezone mode.
         *
         * Registered only as `rb_year()` because native `Date.prototype.getFullYear()` / `getYear()` already exist.
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').utc().rb_year()
         *      // => 2024
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-year
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-year
         */
        rb_year() {
        }

        /**
         * Returns the hour of the day (`0..23`).
         *
         * Native `Date.prototype.getHours()` remains untouched.
         *
         * **Ruby alias:** `rb_hour()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45Z').utc().getHour()
         *      // => 14
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-hour
         */
        getHour() {
        }

        /**
         * Returns the minute of the hour (`0..59`).
         *
         * Native `Date.prototype.getMinutes()` remains untouched.
         *
         * **Ruby alias:** `rb_min()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45Z').utc().getMin()
         *      // => 30
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-min
         */
        getMin() {
        }

        /**
         * Returns the second of the minute (`0..59`).
         *
         * Native `Date.prototype.getSeconds()` remains untouched.
         *
         * **Ruby alias:** `rb_sec()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45Z').utc().getSec()
         *      // => 45
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-sec
         */
        getSec() {
        }

        /**
         * Returns the day of the week (`0..6`, where Sunday is `0`).
         *
         * Native `Date.prototype.getDay()` remains untouched.
         *
         * **Ruby alias:** `rb_wday()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45Z').utc().getWday()
         *      // => 4
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-wday
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-wday
         */
        getWday() {
        }

        /**
         * Returns the 1-based day of the year (`1..366`).
         *
         * **Ruby alias:** `rb_yday()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45Z').utc().getYday()
         *      // => 60
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-yday
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-yday
         */
        getYday() {
        }

        /**
         * Returns the number of microseconds (`0..999000`).
         *
         * **Difference to Ruby:** Derived from JavaScript `Date` millisecond resolution (`milliseconds * 1000`).
         *
         * **Ruby aliases:** `rb_usec()`, `rb_tv_usec()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45.123Z').getUsec()
         *      // => 123000
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-usec
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-tv_usec
         */
        getUsec() {
        }

        /**
         * Returns the number of nanoseconds (`0..999000000`).
         *
         * **Difference to Ruby:** Derived from JavaScript `Date` millisecond resolution (`milliseconds * 1000000`).
         *
         * **Ruby aliases:** `rb_nsec()`, `rb_tv_nsec()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45.123Z').getNsec()
         *      // => 123000000
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-nsec
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-tv_nsec
         */
        getNsec() {
        }

        /**
         * Returns the fractional seconds as a floating-point number (`0..0.999`).
         *
         * **Difference to Ruby:** Returns a JavaScript `number` (`milliseconds / 1000`) instead of a Ruby `Rational`.
         *
         * **Ruby alias:** `rb_subsec()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45.123Z').getSubsec()
         *      // => 0.123
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-subsec
         */
        getSubsec() {
        }

        /**
         * Returns the offset in seconds between this `Date`'s timezone mode and UTC.
         *
         * **Ruby aliases:** `rb_utc_offset()`, `rb_gmt_offset()`, `rb_gmtoff()`
         *
         * @example
         *      new Date().utc().getUtcOffset()
         *      // => 0
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-utc_offset
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-gmt_offset
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-gmtoff
         */
        getUtcOffset() {
        }

        /**
         * Returns the timezone name string (e.g. `'UTC'`, `'EST'`, `'EDT'`), or `null` for a fixed numeric offset.
         *
         * **Ruby alias:** `rb_zone()`
         *
         * @example
         *      new Date().utc().getZone()
         *      // => 'UTC'
         *
         * @returns {string|null}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-zone
         */
        getZone() {
        }

        /**
         * Returns the ISO 8601 day of the week (`1..7`, Monday = `1`, Sunday = `7`).
         *
         * **Ruby alias:** `rb_cwday()`
         *
         * @example
         *      new Date('2023-01-01T00:00:00Z').utc().getCwday()
         *      // => 7
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-cwday
         */
        getCwday() {
        }

        /**
         * Returns the ISO 8601 calendar week number (`1..53`).
         *
         * **Ruby alias:** `rb_cweek()`
         *
         * @example
         *      new Date('2023-01-01T00:00:00Z').utc().getCweek()
         *      // => 52
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-cweek
         */
        getCweek() {
        }

        /**
         * Returns the ISO 8601 week-based year.
         *
         * **Ruby alias:** `rb_cwyear()`
         *
         * @example
         *      new Date('2023-01-01T00:00:00Z').utc().getCwyear()
         *      // => 2022
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-cwyear
         */
        getCwyear() {
        }

        /**
         * Returns the Julian Day number.
         *
         * **Ruby alias:** `rb_jd()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().getJd()
         *      // => 2460370
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-jd
         */
        getJd() {
        }

        /**
         * Returns the Modified Julian Day number.
         *
         * **Ruby alias:** `rb_mjd()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().getMjd()
         *      // => 60369
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-mjd
         */
        getMjd() {
        }

        /**
         * Returns the Lilian Day number.
         *
         * **Ruby alias:** `rb_ld()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().getLd()
         *      // => 161210
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-ld
         */
        getLd() {
        }

        /**
         * Returns the Astronomical Julian Day number.
         *
         * **Difference to Ruby:** Returns a JavaScript `number` instead of a Ruby `Rational`.
         *
         * **Ruby alias:** `rb_ajd()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().getAjd()
         *      // => 2460369.5
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-ajd
         */
        getAjd() {
        }

        /**
         * Returns the Astronomical Modified Julian Day number.
         *
         * **Difference to Ruby:** Returns a JavaScript `number` instead of a Ruby `Rational`.
         *
         * **Ruby alias:** `rb_amjd()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().getAmjd()
         *      // => 60369
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-amjd
         */
        getAmjd() {
        }

        /**
         * Returns the fraction of the day (`0..1)` elapsed since midnight in the current timezone mode.
         *
         * **Difference to Ruby:** Returns a JavaScript `number` instead of a Ruby `Rational`.
         *
         * **Ruby alias:** `rb_day_fraction()`
         *
         * @example
         *      new Date('2024-02-29T12:00:00Z').utc().getDayFraction()
         *      // => 0.5
         *
         * @returns {number}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-day_fraction
         */
        getDayFraction() {
        }

        /**
         * Returns a new `Date` rounded to `ndigits` decimal digits in sub-second precision (default `0`).
         *
         * Throws `ArgumentError` if `ndigits < 0`. Preserves UTC / timezone mode.
         *
         * **Difference to Ruby:** Limited to JavaScript `Date` millisecond precision (`ndigits >= 3` returns an exact timestamp copy).
         *
         * **Ruby alias:** `rb_round()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45.678Z').utc().round().iso8601()
         *      // => '2024-02-29T14:30:46Z'
         *
         * @param {number} [ndigits=0]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-round
         */
        round(ndigits = 0) {
        }

        /**
         * Returns a new `Date` floored to `ndigits` decimal digits in sub-second precision (default `0`).
         *
         * Throws `ArgumentError` if `ndigits < 0`. Preserves UTC / timezone mode.
         *
         * **Difference to Ruby:** Limited to JavaScript `Date` millisecond precision (`ndigits >= 3` returns an exact timestamp copy).
         *
         * **Ruby alias:** `rb_floor()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45.678Z').utc().floor(2).iso8601(3)
         *      // => '2024-02-29T14:30:45.670Z'
         *
         * @param {number} [ndigits=0]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-floor
         */
        floor(ndigits = 0) {
        }

        /**
         * Returns a new `Date` ceiled to `ndigits` decimal digits in sub-second precision (default `0`).
         *
         * Throws `ArgumentError` if `ndigits < 0`. Preserves UTC / timezone mode.
         *
         * **Difference to Ruby:** Limited to JavaScript `Date` millisecond precision (`ndigits >= 3` returns an exact timestamp copy).
         *
         * **Ruby alias:** `rb_ceil()`
         *
         * @example
         *      new Date('2024-02-29T14:30:45.671Z').utc().ceil(2).iso8601(3)
         *      // => '2024-02-29T14:30:45.680Z'
         *
         * @param {number} [ndigits=0]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-ceil
         */
        ceil(ndigits = 0) {
        }

        /**
         * Switches this `Date` to UTC mode in place and returns `this`.
         *
         * **Difference to Ruby:** UTC mode is tracked in-memory via an internal `WeakSet` without mutating the underlying epoch timestamp.
         *
         * **Ruby aliases:** `rb_utc()`, `rb_gmtime()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').utc().isUtc()
         *      // => true
         *
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-utc
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-gmtime
         */
        utc() {
        }

        /**
         * Returns a new `Date` copy with the same timestamp in UTC mode.
         *
         * **Ruby aliases:** `rb_getutc()`, `rb_getgm()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').getutc().isUtc()
         *      // => true
         *
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-getutc
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-getgm
         */
        getutc() {
        }

        /**
         * Switches this `Date` to local timezone mode (or the given fixed `utc_offset`) in place and returns `this`.
         *
         * **Ruby alias:** `rb_localtime()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').utc().localtime().isUtc()
         *      // => false
         *
         * @param {string|number} [utc_offset]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-localtime
         */
        localtime(utc_offset) {
        }

        /**
         * Returns a new `Date` copy in local timezone mode (or with the given fixed `utc_offset`).
         *
         * **Ruby alias:** `rb_getlocal()`
         *
         * @example
         *      new Date('2024-02-29T12:30:45Z').utc().getlocal().isUtc()
         *      // => false
         *
         * @param {string|number} [utc_offset]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Time.html#method-i-getlocal
         */
        getlocal(utc_offset) {
        }

        /**
         * Returns a new `Date` `n` days after `this` (default `1`).
         *
         * **Ruby alias:** `rb_next_day()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().nextDay().strftime('%F')
         *      // => '2024-03-01'
         *
         * @param {number} [n=1]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-next_day
         */
        nextDay(n = 1) {
        }

        /**
         * Returns a new `Date` `n` days before `this` (default `1`).
         *
         * **Ruby alias:** `rb_prev_day()`
         *
         * @example
         *      new Date('2024-03-01T00:00:00Z').utc().prevDay().strftime('%F')
         *      // => '2024-02-29'
         *
         * @param {number} [n=1]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-prev_day
         */
        prevDay(n = 1) {
        }

        /**
         * Returns a new `Date` `n` months after `this` (default `1`), clamping the day to the last day of the target month.
         *
         * **Ruby alias:** `rb_next_month()`
         *
         * @example
         *      new Date('2024-01-31T00:00:00Z').utc().nextMonth().strftime('%F')
         *      // => '2024-02-29'
         *
         * @param {number} [n=1]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-next_month
         */
        nextMonth(n = 1) {
        }

        /**
         * Returns a new `Date` `n` months before `this` (default `1`), clamping the day to the last day of the target month.
         *
         * **Ruby alias:** `rb_prev_month()`
         *
         * @example
         *      new Date('2024-03-31T00:00:00Z').utc().prevMonth().strftime('%F')
         *      // => '2024-02-29'
         *
         * @param {number} [n=1]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-prev_month
         */
        prevMonth(n = 1) {
        }

        /**
         * Returns a new `Date` `n` years after `this` (default `1`), clamping Feb 29 to Feb 28 in non-leap years.
         *
         * **Ruby alias:** `rb_next_year()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().nextYear().strftime('%F')
         *      // => '2025-02-28'
         *
         * @param {number} [n=1]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-next_year
         */
        nextYear(n = 1) {
        }

        /**
         * Returns a new `Date` `n` years before `this` (default `1`), clamping Feb 29 to Feb 28 in non-leap years.
         *
         * **Ruby alias:** `rb_prev_year()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().prevYear().strftime('%F')
         *      // => '2023-02-28'
         *
         * @param {number} [n=1]
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-prev_year
         */
        prevYear(n = 1) {
        }

        /**
         * Returns a new `Date` for the next calendar day (`nextDay(1)`).
         *
         * **Ruby aliases:** `rb_succ()`, `rb_next()`
         *
         * @example
         *      new Date('2024-02-29T00:00:00Z').utc().succ().strftime('%F')
         *      // => '2024-03-01'
         *
         * @returns {Date}
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-succ
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-next
         */
        succ() {
        }

        /**
         * Iterates day by day from `this` up to `limit` (inclusive), calling `loop_function` with each `Date`.
         *
         * Breaks if `loop_function` returns `false`.
         *
         * **Difference to Ruby:** Requires `loop_function` (no Enumerator return).
         *
         * **Ruby alias:** `rb_upto()`
         *
         * @example
         *      const start = new Date('2024-01-01T00:00:00Z').utc();
         *      const end = new Date('2024-01-03T00:00:00Z').utc();
         *      start.upto(end, (d) => console.log(d.strftime('%F')));
         *
         * @param {Date} limit
         * @param {dateLoopCallback} loop_function
         * @returns {Date} returns `this`
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-upto
         */
        upto(limit, loop_function) {
        }

        /**
         * Iterates day by day from `this` down to `limit` (inclusive), calling `loop_function` with each `Date`.
         *
         * Breaks if `loop_function` returns `false`.
         *
         * **Difference to Ruby:** Requires `loop_function` (no Enumerator return).
         *
         * **Ruby alias:** `rb_downto()`
         *
         * @example
         *      const start = new Date('2024-01-03T00:00:00Z').utc();
         *      const end = new Date('2024-01-01T00:00:00Z').utc();
         *      start.downto(end, (d) => console.log(d.strftime('%F')));
         *
         * @param {Date} limit
         * @param {dateLoopCallback} loop_function
         * @returns {Date} returns `this`
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-downto
         */
        downto(limit, loop_function) {
        }

        /**
         * Iterates from `this` to `limit` (inclusive) in steps of `step` days (default `1`).
         *
         * Supports both `step(limit, loop_function)` and `step(limit, step_days, loop_function)`.
         * Breaks if `loop_function` returns `false`. Throws `ArgumentError` if `step === 0`.
         *
         * **Difference to Ruby:** Requires `loop_function` (no Enumerator return) and throws `ArgumentError` when `step === 0` instead of looping infinitely.
         *
         * **Ruby alias:** `rb_step()`
         *
         * @example
         *      const start = new Date('2024-01-01T00:00:00Z').utc();
         *      const end = new Date('2024-01-05T00:00:00Z').utc();
         *      start.step(end, 2, (d) => console.log(d.strftime('%F')));
         *
         * @param {Date} limit
         * @param {number|dateLoopCallback} [step_or_fn=1]
         * @param {dateLoopCallback} [loop_function]
         * @returns {Date} returns `this`
         * @see https://docs.ruby-lang.org/en/4.0/Date.html#method-i-step
         */
        step(limit, step_or_fn = 1, loop_function) {
        }
    }
});
/* v8 ignore stop */
//<!-- /DOC -->//

/**
 * @callback dateLoopCallback
 * @param {Date} date
 */

(function () {
    const utc_dates = new WeakSet();
    const fixed_offsets = new WeakMap();

    const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const DAYS_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const MONTHS_FULL = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
    ];

    function _pad2(n) {
        return n < 10 ? '0' + n : String(n);
    }

    function _pad3(n) {
        if (n < 10) {
            return '00' + n;
        }
        if (n < 100) {
            return '0' + n;
        }
        return String(n);
    }

    function _padYear(year) {
        if (year < 0) {
            return '-' + String(-year).padStart(4, '0');
        }
        return String(year).padStart(4, '0');
    }

    function _isLeapYear(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    }

    function _daysInMonth(year, month_1based) {
        if (month_1based === 2) {
            return _isLeapYear(year) ? 29 : 28;
        }
        if (month_1based === 4 || month_1based === 6 || month_1based === 9 || month_1based === 11) {
            return 30;
        }
        return 31;
    }

    function _assertValidDate(date, method_name) {
        if (!Typifier.is('Date', date)) {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(date)} into Date${method_name ? ` in ${method_name}` : ''})`);
        }
        if (Number.isNaN(date.getTime())) {
            throw new Error('ArgumentError (invalid date)');
        }
    }

    function _copyMode(source, target) {
        if (utc_dates.has(source)) {
            utc_dates.add(target);
        } else if (fixed_offsets.has(source)) {
            fixed_offsets.set(target, fixed_offsets.get(source));
        }
        return target;
    }

    function _computeYday(year, month_1based, day) {
        const cum_days = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
        let yday = cum_days[month_1based - 1] + day;
        if (month_1based > 2 && _isLeapYear(year)) {
            yday += 1;
        }
        return yday;
    }

    function _getLocalZoneName(date) {
        const part = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' })
            .formatToParts(date)
            .find((p) => p.type === 'timeZoneName');
        return part ? part.value : null;
    }

    function _getComponents(date, include_zone) {
        _assertValidDate(date);
        let year;
        let month;
        let day;
        let hour;
        let min;
        let sec;
        let ms;
        let wday;
        let offset_sec;
        let is_utc = false;
        let is_fixed = false;
        let is_dst = false;
        let zone = null;

        if (utc_dates.has(date)) {
            year = date.getUTCFullYear();
            month = date.getUTCMonth() + 1;
            day = date.getUTCDate();
            hour = date.getUTCHours();
            min = date.getUTCMinutes();
            sec = date.getUTCSeconds();
            ms = date.getUTCMilliseconds();
            wday = date.getUTCDay();
            offset_sec = 0;
            is_utc = true;
            zone = 'UTC';
        } else if (fixed_offsets.has(date)) {
            offset_sec = fixed_offsets.get(date);
            const shifted = new Date(date.getTime() + offset_sec * 1000);
            year = shifted.getUTCFullYear();
            month = shifted.getUTCMonth() + 1;
            day = shifted.getUTCDate();
            hour = shifted.getUTCHours();
            min = shifted.getUTCMinutes();
            sec = shifted.getUTCSeconds();
            ms = shifted.getUTCMilliseconds();
            wday = shifted.getUTCDay();
            is_fixed = true;
            zone = null;
        } else {
            year = date.getFullYear();
            month = date.getMonth() + 1;
            day = date.getDate();
            hour = date.getHours();
            min = date.getMinutes();
            sec = date.getSeconds();
            ms = date.getMilliseconds();
            wday = date.getDay();
            const raw_off = -date.getTimezoneOffset() * 60;
            offset_sec = raw_off === 0 ? 0 : raw_off;
            const jan = new Date(0);
            jan.setFullYear(year, 0, 1);
            const jul = new Date(0);
            jul.setFullYear(year, 6, 1);
            const jan_off = jan.getTimezoneOffset();
            const jul_off = jul.getTimezoneOffset();
            if (jan_off !== jul_off) {
                is_dst = date.getTimezoneOffset() < Math.max(jan_off, jul_off);
            }
            if (include_zone) {
                zone = _getLocalZoneName(date);
            }
        }

        const yday = _computeYday(year, month, day);
        return {
            year,
            month,
            day,
            hour,
            min,
            sec,
            ms,
            wday,
            yday,
            offset_sec,
            is_utc,
            is_fixed,
            is_dst,
            zone,
        };
    }

    function _formatOffset(offset_sec, separator, include_seconds) {
        const sign = offset_sec < 0 ? '-' : '+';
        const abs_sec = Math.abs(offset_sec);
        const h = Math.floor(abs_sec / 3600);
        const m = Math.floor((abs_sec % 3600) / 60);
        const s = abs_sec % 60;
        let out = sign + _pad2(h) + separator + _pad2(m);
        if (include_seconds) {
            out += separator + _pad2(s);
        }
        return out;
    }

    function _epochDay(year, month_1based, day) {
        const d = new Date(0);
        d.setUTCFullYear(year, month_1based - 1, day);
        d.setUTCHours(0, 0, 0, 0);
        return Math.floor(d.getTime() / 86400000);
    }

    function _computeIsoWeek(year, month, day, wday) {
        const yday = _computeYday(year, month, day);
        const cwday = wday === 0 ? 7 : wday;
        // Thursday of the current ISO week determines the ISO week-year
        const thursday_yday = yday + (4 - cwday);
        let cwyear = year;
        let eff_yday = thursday_yday;
        if (thursday_yday < 1) {
            cwyear = year - 1;
            eff_yday = thursday_yday + (_isLeapYear(cwyear) ? 366 : 365);
        } else {
            const year_days = _isLeapYear(year) ? 366 : 365;
            if (thursday_yday > year_days) {
                cwyear = year + 1;
                eff_yday = thursday_yday - year_days;
            }
        }
        const cweek = Math.floor((eff_yday - 1) / 7) + 1;
        return { cwyear, cweek, cwday };
    }

    function _parseUtcOffset(utc_offset) {
        if (typeof utc_offset === 'number') {
            if (!Number.isFinite(utc_offset)) {
                throw new Error('ArgumentError (utc_offset out of range)');
            }
            const sec = Math.trunc(utc_offset);
            if (sec <= -86400 || sec >= 86400) {
                throw new Error('ArgumentError (utc_offset out of range)');
            }
            return sec === 0 ? 0 : sec;
        }
        if (typeof utc_offset === 'string') {
            if (utc_offset === 'UTC' || utc_offset === 'Z') {
                return 0;
            }
            const match = /^([+-])(\d{2}):?(\d{2})(?::?(\d{2}))?$/.exec(utc_offset);
            if (!match) {
                throw new Error(`ArgumentError ("+HH:MM", "-HH:MM", "UTC" or "Z" expected for utc_offset: ${utc_offset})`);
            }
            const sign = match[1] === '-' ? -1 : 1;
            const hh = parseInt(match[2], 10);
            const mm = parseInt(match[3], 10);
            const ss = match[4] ? parseInt(match[4], 10) : 0;
            if (hh > 23 || mm > 59 || ss > 59) {
                throw new Error('ArgumentError (utc_offset out of range)');
            }
            const sec = sign * (hh * 3600 + mm * 60 + ss);
            return sec === 0 ? 0 : sec;
        }
        throw new Error(`TypeError (no implicit conversion of ${typeof utc_offset} into Integer)`);
    }

    function _buildDateWithComponents(source, year, month_1based, day, comp) {
        const result = new Date(0);
        if (comp.is_utc) {
            result.setUTCFullYear(year, month_1based - 1, day);
            result.setUTCHours(comp.hour, comp.min, comp.sec, comp.ms);
        } else if (comp.is_fixed) {
            result.setUTCFullYear(year, month_1based - 1, day);
            result.setUTCHours(comp.hour, comp.min, comp.sec, comp.ms);
            result.setTime(result.getTime() - comp.offset_sec * 1000);
        } else {
            result.setFullYear(year, month_1based - 1, day);
            result.setHours(comp.hour, comp.min, comp.sec, comp.ms);
        }
        return _copyMode(source, result);
    }

    function _parseIntArg(value, default_val) {
        if (typeof value === 'undefined') {
            return default_val;
        }
        if (typeof value !== 'number') {
            throw new Error(`TypeError (no implicit conversion of ${typeof value} into Integer)`);
        }
        if (!Number.isFinite(value)) {
            const label = Number.isNaN(value) ? 'NaN' : (value > 0 ? 'Inf' : '-Inf');
            throw new Error(`RangeError (float ${label} out of range of integer)`);
        }
        return Math.trunc(value);
    }

    function _applyStrftimeToken(comp, date, flag, width_str, colons, spec) {
        const y = comp.year;
        const m = comp.month;
        const d = comp.day;
        const H = comp.hour;
        const M = comp.min;
        const S = comp.sec;
        const ms = comp.ms;
        const wday = comp.wday;
        const yday = comp.yday;

        function padNum(val, def_width, def_pad) {
            const s = String(Math.abs(val));
            const sign = val < 0 ? '-' : '';
            if (flag === '-') {
                return sign + s;
            }
            const pad_char = flag === '_' ? ' ' : (flag === '0' ? '0' : def_pad);
            const target_width = width_str ? parseInt(width_str, 10) : def_width;
            return sign + s.padStart(target_width, pad_char);
        }

        if (colons && spec !== 'z') {
            return null;
        }

        switch (spec) {
            case 'Y':
                return y < 0 ? '-' + String(-y).padStart(4, '0') : padNum(y, 4, '0');
            case 'y': {
                const yy = ((y % 100) + 100) % 100;
                return padNum(yy, 2, '0');
            }
            case 'C': {
                const century = Math.floor(y / 100);
                if (century < 0) {
                    return String(century);
                }
                return padNum(century, 2, '0');
            }
            case 'm':
                return padNum(m, 2, '0');
            case 'B':
                return flag === '^' ? MONTHS_FULL[m - 1].toUpperCase() : MONTHS_FULL[m - 1];
            case 'b':
            case 'h':
                return flag === '^' ? MONTHS_SHORT[m - 1].toUpperCase() : MONTHS_SHORT[m - 1];
            case 'd':
                return padNum(d, 2, '0');
            case 'e':
                return padNum(d, 2, ' ');
            case 'j':
                return padNum(yday, 3, '0');
            case 'H':
                return padNum(H, 2, '0');
            case 'k':
                return padNum(H, 2, ' ');
            case 'I': {
                const h12 = H % 12 === 0 ? 12 : H % 12;
                return padNum(h12, 2, '0');
            }
            case 'l': {
                const h12 = H % 12 === 0 ? 12 : H % 12;
                return padNum(h12, 2, ' ');
            }
            case 'P':
                return H < 12 ? 'am' : 'pm';
            case 'p':
                return H < 12 ? 'AM' : 'PM';
            case 'M':
                return padNum(M, 2, '0');
            case 'S':
                return padNum(S, 2, '0');
            case 'L':
                return _pad3(ms);
            case 'N': {
                const nano_str = _pad3(ms) + '000000';
                const digits = width_str ? parseInt(width_str, 10) : 9;
                if (digits <= 9) {
                    return nano_str.slice(0, digits);
                }
                return nano_str.padEnd(digits, '0');
            }
            case 'Z':
                return comp.zone === null ? '' : comp.zone;
            case 'z': {
                if (colons === ':') {
                    return _formatOffset(comp.offset_sec, ':', false);
                }
                if (colons === '::') {
                    return _formatOffset(comp.offset_sec, ':', true);
                }
                return _formatOffset(comp.offset_sec, '', false);
            }
            case 'A':
                return flag === '^' ? DAYS_FULL[wday].toUpperCase() : DAYS_FULL[wday];
            case 'a':
                return flag === '^' ? DAYS_SHORT[wday].toUpperCase() : DAYS_SHORT[wday];
            case 'u':
                return String(wday === 0 ? 7 : wday);
            case 'w':
                return String(wday);
            case 'G': {
                const iso = _computeIsoWeek(y, m, d, wday);
                return _padYear(iso.cwyear);
            }
            case 'g': {
                const iso = _computeIsoWeek(y, m, d, wday);
                return _pad2(((iso.cwyear % 100) + 100) % 100);
            }
            case 'V': {
                const iso = _computeIsoWeek(y, m, d, wday);
                return _pad2(iso.cweek);
            }
            case 'U': {
                const u = Math.floor((yday - 1 + 7 - wday) / 7);
                return padNum(u, 2, '0');
            }
            case 'W': {
                const mon_wday = (wday + 6) % 7;
                const w = Math.floor((yday - 1 + 7 - mon_wday) / 7);
                return padNum(w, 2, '0');
            }
            case 's': {
                const sec_epoch = Math.floor(date.getTime() / 1000);
                return String(sec_epoch === 0 ? 0 : sec_epoch);
            }
            case 'F':
                return `${_padYear(y)}-${_pad2(m)}-${_pad2(d)}`;
            case 'T':
            case 'X':
                return `${_pad2(H)}:${_pad2(M)}:${_pad2(S)}`;
            case 'R':
                return `${_pad2(H)}:${_pad2(M)}`;
            case 'r': {
                const h12 = H % 12 === 0 ? 12 : H % 12;
                const ampm = H < 12 ? 'AM' : 'PM';
                return `${_pad2(h12)}:${_pad2(M)}:${_pad2(S)} ${ampm}`;
            }
            case 'D':
            case 'x': {
                const yy = ((y % 100) + 100) % 100;
                return `${_pad2(m)}/${_pad2(d)}/${_pad2(yy)}`;
            }
            case 'c': {
                const day_sp = String(d).padStart(2, ' ');
                return `${DAYS_SHORT[wday]} ${MONTHS_SHORT[m - 1]} ${day_sp} ${_pad2(H)}:${_pad2(M)}:${_pad2(S)} ${_padYear(y)}`;
            }
            case 'n':
                return '\n';
            case 't':
                return '\t';
            case '%':
                return '%';
            default:
                return null;
        }
    }

    // Weekday predicates
    const weekday_names = [
        ['isSunday', 'sunday?', 0],
        ['isMonday', 'monday?', 1],
        ['isTuesday', 'tuesday?', 2],
        ['isWednesday', 'wednesday?', 3],
        ['isThursday', 'thursday?', 4],
        ['isFriday', 'friday?', 5],
        ['isSaturday', 'saturday?', 6],
    ];
    for (let i = 0; i < weekday_names.length; ++i) {
        const [js_name, rb_name, target_wday] = weekday_names[i];
        RubyNice.definePatchMethod(Date.prototype, js_name, rb_name, function () {
            const comp = _getComponents(this, false);
            return comp.wday === target_wday;
        });
    }

    RubyNice.definePatchMethod(Date.prototype, 'isUtc', ['utc?', 'gmt?'], function isUtc() {
        _assertValidDate(this, 'isUtc');
        return utc_dates.has(this);
    });

    RubyNice.definePatchMethod(Date.prototype, 'isDst', ['dst?', 'isdst'], function isDst() {
        const comp = _getComponents(this, false);
        return comp.is_dst;
    });

    RubyNice.definePatchMethod(Date.prototype, 'isLeap', 'leap?', function isLeap() {
        const comp = _getComponents(this, false);
        return _isLeapYear(comp.year);
    });

    RubyNice.definePatchMethod(Date.prototype, 'isGregorian', 'gregorian?', function isGregorian() {
        _assertValidDate(this, 'isGregorian');
        return true;
    });

    RubyNice.definePatchMethod(Date.prototype, 'isJulian', 'julian?', function isJulian() {
        _assertValidDate(this, 'isJulian');
        return false;
    });

    // Formatting
    RubyNice.definePatchMethod(Date.prototype, 'strftime', 'strftime', function strftime(format) {
        const comp = _getComponents(this, true);
        if (typeof format !== 'string') {
            throw new Error(`TypeError (no implicit conversion of ${Typifier.getType(format)} into String)`);
        }
        return format.replace(/%([-_0^]?)([0-9]*)(:{0,2})([A-Za-z%])/g, (full, flag, width_str, colons, spec) => {
            const replaced = _applyStrftimeToken(comp, this, flag, width_str, colons, spec);
            return replaced === null ? full : replaced;
        });
    });

    RubyNice.definePatchMethod(Date.prototype, 'iso8601', ['iso8601', 'xmlschema', 'rfc3339'], function iso8601(fraction_digits = 0) {
        const comp = _getComponents(this, false);
        const digits = _parseIntArg(fraction_digits, 0);
        let frac = '';
        if (digits > 0) {
            const ms_str = _pad3(comp.ms);
            frac = '.' + (digits <= 3 ? ms_str.slice(0, digits) : ms_str.padEnd(digits, '0'));
        }
        const tz = comp.is_utc ? 'Z' : _formatOffset(comp.offset_sec, ':', false);
        return `${_padYear(comp.year)}-${_pad2(comp.month)}-${_pad2(comp.day)}T${_pad2(comp.hour)}:${_pad2(comp.min)}:${_pad2(comp.sec)}${frac}${tz}`;
    });

    RubyNice.definePatchMethod(Date.prototype, 'rfc2822', ['rfc2822', 'rfc822'], function rfc2822() {
        const comp = _getComponents(this, false);
        const tz = comp.is_utc ? '-0000' : _formatOffset(comp.offset_sec, '', false);
        return `${DAYS_SHORT[comp.wday]}, ${_pad2(comp.day)} ${MONTHS_SHORT[comp.month - 1]} ${_padYear(comp.year)} ${_pad2(comp.hour)}:${_pad2(comp.min)}:${_pad2(comp.sec)} ${tz}`;
    });

    RubyNice.definePatchMethod(Date.prototype, 'httpdate', 'httpdate', function httpdate() {
        _assertValidDate(this, 'httpdate');
        const year = this.getUTCFullYear();
        const mon = this.getUTCMonth();
        const day = this.getUTCDate();
        const wday = this.getUTCDay();
        const hour = this.getUTCHours();
        const min = this.getUTCMinutes();
        const sec = this.getUTCSeconds();
        return `${DAYS_SHORT[wday]}, ${_pad2(day)} ${MONTHS_SHORT[mon]} ${_padYear(year)} ${_pad2(hour)}:${_pad2(min)}:${_pad2(sec)} GMT`;
    });

    RubyNice.definePatchMethod(Date.prototype, 'asctime', ['asctime', 'ctime'], function asctime() {
        const comp = _getComponents(this, false);
        const day_sp = String(comp.day).padStart(2, ' ');
        return `${DAYS_SHORT[comp.wday]} ${MONTHS_SHORT[comp.month - 1]} ${day_sp} ${_pad2(comp.hour)}:${_pad2(comp.min)}:${_pad2(comp.sec)} ${_padYear(comp.year)}`;
    });

    RubyNice.definePatchMethod(Date.prototype, 'toS', 'to_s', function toS() {
        const comp = _getComponents(this, false);
        const tz = comp.is_utc ? 'UTC' : _formatOffset(comp.offset_sec, '', false);
        return `${_padYear(comp.year)}-${_pad2(comp.month)}-${_pad2(comp.day)} ${_pad2(comp.hour)}:${_pad2(comp.min)}:${_pad2(comp.sec)} ${tz}`;
    });

    RubyNice.definePatchMethod(Date.prototype, 'jisx0301', 'jisx0301', function jisx0301() {
        const comp = _getComponents(this, false);
        const y = comp.year;
        const m = comp.month;
        const d = comp.day;
        const ymd = y * 10000 + m * 100 + d;
        const mmdd = `${_pad2(m)}.${_pad2(d)}`;
        if (ymd >= 20190501) {
            return `R${_pad2(y - 2018)}.${mmdd}`;
        }
        if (ymd >= 19890108) {
            return `H${_pad2(y - 1988)}.${mmdd}`;
        }
        if (ymd >= 19261225) {
            return `S${_pad2(y - 1925)}.${mmdd}`;
        }
        if (ymd >= 19120730) {
            return `T${_pad2(y - 1911)}.${mmdd}`;
        }
        if (ymd >= 18730101) {
            return `M${_pad2(y - 1867)}.${mmdd}`;
        }
        return `${_padYear(y)}-${_pad2(m)}-${_pad2(d)}`;
    });

    // Numeric & component accessors
    RubyNice.definePatchMethod(Date.prototype, 'toI', ['to_i', 'tv_sec'], function toI() {
        _assertValidDate(this, 'toI');
        const val = Math.floor(this.getTime() / 1000);
        return val === 0 ? 0 : val;
    });

    RubyNice.definePatchMethod(Date.prototype, 'toF', 'to_f', function toF() {
        _assertValidDate(this, 'toF');
        const val = this.getTime() / 1000;
        return val === 0 ? 0 : val;
    });

    RubyNice.definePatchMethod(Date.prototype, 'toA', 'to_a', function toA() {
        const comp = _getComponents(this, true);
        return [
            comp.sec,
            comp.min,
            comp.hour,
            comp.day,
            comp.month,
            comp.year,
            comp.wday,
            comp.yday,
            comp.is_dst,
            comp.zone,
        ];
    });

    RubyNice.definePatchMethod(Date.prototype, 'toDate', ['to_date', 'to_time'], function toDate() {
        _assertValidDate(this, 'toDate');
        return _copyMode(this, new Date(this.getTime()));
    });

    RubyNice.definePatchMethod(Date.prototype, 'getMon', ['mon', 'month'], function getMon() {
        return _getComponents(this, false).month;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getMday', ['day', 'mday'], function getMday() {
        return _getComponents(this, false).day;
    });

    RubyNice.definePatchMethod(Date.prototype, null, 'year', function rb_year() {
        return _getComponents(this, false).year;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getHour', 'hour', function getHour() {
        return _getComponents(this, false).hour;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getMin', 'min', function getMin() {
        return _getComponents(this, false).min;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getSec', 'sec', function getSec() {
        return _getComponents(this, false).sec;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getWday', 'wday', function getWday() {
        return _getComponents(this, false).wday;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getYday', 'yday', function getYday() {
        return _getComponents(this, false).yday;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getUsec', ['usec', 'tv_usec'], function getUsec() {
        _assertValidDate(this, 'getUsec');
        return this.getUTCMilliseconds() * 1000;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getNsec', ['nsec', 'tv_nsec'], function getNsec() {
        _assertValidDate(this, 'getNsec');
        return this.getUTCMilliseconds() * 1000000;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getSubsec', 'subsec', function getSubsec() {
        _assertValidDate(this, 'getSubsec');
        return this.getUTCMilliseconds() / 1000;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getUtcOffset', ['utc_offset', 'gmt_offset', 'gmtoff'], function getUtcOffset() {
        return _getComponents(this, false).offset_sec;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getZone', 'zone', function getZone() {
        return _getComponents(this, true).zone;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getCwday', 'cwday', function getCwday() {
        const comp = _getComponents(this, false);
        return comp.wday === 0 ? 7 : comp.wday;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getCweek', 'cweek', function getCweek() {
        const comp = _getComponents(this, false);
        return _computeIsoWeek(comp.year, comp.month, comp.day, comp.wday).cweek;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getCwyear', 'cwyear', function getCwyear() {
        const comp = _getComponents(this, false);
        return _computeIsoWeek(comp.year, comp.month, comp.day, comp.wday).cwyear;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getJd', 'jd', function getJd() {
        const comp = _getComponents(this, false);
        return _epochDay(comp.year, comp.month, comp.day) + 2440588;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getMjd', 'mjd', function getMjd() {
        const comp = _getComponents(this, false);
        return _epochDay(comp.year, comp.month, comp.day) + 40587;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getLd', 'ld', function getLd() {
        const comp = _getComponents(this, false);
        return _epochDay(comp.year, comp.month, comp.day) + 141428;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getDayFraction', 'day_fraction', function getDayFraction() {
        const comp = _getComponents(this, false);
        return ((comp.hour * 3600 + comp.min * 60 + comp.sec) * 1000 + comp.ms) / 86400000;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getAjd', 'ajd', function getAjd() {
        const comp = _getComponents(this, false);
        const jd = _epochDay(comp.year, comp.month, comp.day) + 2440588;
        const frac = ((comp.hour * 3600 + comp.min * 60 + comp.sec) * 1000 + comp.ms) / 86400000;
        return jd - 0.5 + frac;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getAmjd', 'amjd', function getAmjd() {
        const comp = _getComponents(this, false);
        const mjd = _epochDay(comp.year, comp.month, comp.day) + 40587;
        const frac = ((comp.hour * 3600 + comp.min * 60 + comp.sec) * 1000 + comp.ms) / 86400000;
        return mjd + frac;
    });

    // Rounding
    function _roundWith(date, ndigits, fn) {
        _assertValidDate(date);
        const nd = _parseIntArg(ndigits, 0);
        if (nd < 0) {
            throw new Error('ArgumentError (negative ndigits given)');
        }
        const ms = date.getTime();
        if (nd >= 3) {
            return _copyMode(date, new Date(ms));
        }
        const factor = Math.pow(10, 3 - nd);
        let rounded = fn(ms / factor) * factor;
        if (rounded === 0) {
            rounded = 0;
        }
        return _copyMode(date, new Date(rounded));
    }

    RubyNice.definePatchMethod(Date.prototype, 'round', 'round', function round(ndigits = 0) {
        return _roundWith(this, ndigits, Math.round);
    });

    RubyNice.definePatchMethod(Date.prototype, 'floor', 'floor', function floor(ndigits = 0) {
        return _roundWith(this, ndigits, Math.floor);
    });

    RubyNice.definePatchMethod(Date.prototype, 'ceil', 'ceil', function ceil(ndigits = 0) {
        return _roundWith(this, ndigits, Math.ceil);
    });

    // Timezone mode
    RubyNice.definePatchMethod(Date.prototype, 'utc', ['utc', 'gmtime'], function utc() {
        _assertValidDate(this, 'utc');
        fixed_offsets.delete(this);
        utc_dates.add(this);
        return this;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getutc', ['getutc', 'getgm'], function getutc() {
        _assertValidDate(this, 'getutc');
        const copy = new Date(this.getTime());
        utc_dates.add(copy);
        return copy;
    });

    RubyNice.definePatchMethod(Date.prototype, 'localtime', 'localtime', function localtime(utc_offset) {
        _assertValidDate(this, 'localtime');
        utc_dates.delete(this);
        if (typeof utc_offset === 'undefined' || utc_offset === null) {
            fixed_offsets.delete(this);
        } else {
            fixed_offsets.set(this, _parseUtcOffset(utc_offset));
        }
        return this;
    });

    RubyNice.definePatchMethod(Date.prototype, 'getlocal', 'getlocal', function getlocal(utc_offset) {
        _assertValidDate(this, 'getlocal');
        const copy = new Date(this.getTime());
        if (typeof utc_offset !== 'undefined' && utc_offset !== null) {
            fixed_offsets.set(copy, _parseUtcOffset(utc_offset));
        }
        return copy;
    });

    // Calendar navigation
    function _shiftDays(date, n) {
        const comp = _getComponents(date, false);
        const days = _parseIntArg(n, 1);
        return _buildDateWithComponents(date, comp.year, comp.month, comp.day + days, comp);
    }

    function _shiftMonths(date, n) {
        const comp = _getComponents(date, false);
        const months = _parseIntArg(n, 1);
        const total = comp.year * 12 + (comp.month - 1) + months;
        const target_year = Math.floor(total / 12);
        const target_month = ((total % 12) + 12) % 12 + 1;
        const max_day = _daysInMonth(target_year, target_month);
        const target_day = Math.min(comp.day, max_day);
        return _buildDateWithComponents(date, target_year, target_month, target_day, comp);
    }

    RubyNice.definePatchMethod(Date.prototype, 'nextDay', 'next_day', function nextDay(n = 1) {
        return _shiftDays(this, n);
    });

    RubyNice.definePatchMethod(Date.prototype, 'prevDay', 'prev_day', function prevDay(n = 1) {
        return _shiftDays(this, -_parseIntArg(n, 1));
    });

    RubyNice.definePatchMethod(Date.prototype, 'nextMonth', 'next_month', function nextMonth(n = 1) {
        return _shiftMonths(this, n);
    });

    RubyNice.definePatchMethod(Date.prototype, 'prevMonth', 'prev_month', function prevMonth(n = 1) {
        return _shiftMonths(this, -_parseIntArg(n, 1));
    });

    RubyNice.definePatchMethod(Date.prototype, 'nextYear', 'next_year', function nextYear(n = 1) {
        return _shiftMonths(this, _parseIntArg(n, 1) * 12);
    });

    RubyNice.definePatchMethod(Date.prototype, 'prevYear', 'prev_year', function prevYear(n = 1) {
        return _shiftMonths(this, -_parseIntArg(n, 1) * 12);
    });

    RubyNice.definePatchMethod(Date.prototype, 'succ', ['succ', 'next'], function succ() {
        return _shiftDays(this, 1);
    });

    // Iteration
    function _iterateDays(start_date, limit, step_days, loop_function) {
        const start_comp = _getComponents(start_date, false);
        _assertValidDate(limit, 'step');
        const limit_comp = _getComponents(limit, false);
        if (typeof loop_function !== 'function') {
            throw new Error(`TypeError (expected a function, got ${typeof loop_function})`);
        }
        const start_epoch_day = _epochDay(start_comp.year, start_comp.month, start_comp.day);
        const limit_epoch_day = _epochDay(limit_comp.year, limit_comp.month, limit_comp.day);

        let offset_days = 0;
        if (step_days > 0) {
            while (start_epoch_day + offset_days <= limit_epoch_day) {
                const cur = _buildDateWithComponents(
                    start_date,
                    start_comp.year,
                    start_comp.month,
                    start_comp.day + offset_days,
                    start_comp
                );
                if (loop_function(cur) === false) {
                    break;
                }
                offset_days += step_days;
            }
        } else {
            while (start_epoch_day + offset_days >= limit_epoch_day) {
                const cur = _buildDateWithComponents(
                    start_date,
                    start_comp.year,
                    start_comp.month,
                    start_comp.day + offset_days,
                    start_comp
                );
                if (loop_function(cur) === false) {
                    break;
                }
                offset_days += step_days;
            }
        }
        return start_date;
    }

    RubyNice.definePatchMethod(Date.prototype, 'upto', 'upto', function upto(limit, loop_function) {
        if (typeof limit === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 2))');
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2))');
        }
        return _iterateDays(this, limit, 1, loop_function);
    });

    RubyNice.definePatchMethod(Date.prototype, 'downto', 'downto', function downto(limit, loop_function) {
        if (typeof limit === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 2))');
        }
        if (typeof loop_function === 'undefined') {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2))');
        }
        return _iterateDays(this, limit, -1, loop_function);
    });

    RubyNice.definePatchMethod(Date.prototype, 'step', 'step', function step(limit, step_or_fn = 1, loop_function) {
        if (arguments.length === 0) {
            throw new Error('ArgumentError (wrong number of arguments (given 0, expected 2..3))');
        }
        if (arguments.length === 1) {
            throw new Error('ArgumentError (wrong number of arguments (given 1, expected 2..3))');
        }
        let step_days;
        let fn;
        if (arguments.length === 2 && typeof step_or_fn === 'function') {
            step_days = 1;
            fn = step_or_fn;
        } else if (arguments.length === 2) {
            throw new Error('ArgumentError (wrong number of arguments (given 2, expected 3))');
        } else {
            step_days = _parseIntArg(step_or_fn, 1);
            fn = loop_function;
        }
        if (step_days === 0) {
            throw new Error("ArgumentError (step can't be 0)");
        }
        return _iterateDays(this, limit, step_days, fn);
    });
}());

//<!-- MODULE -->//
if (typeof module !== 'undefined' && module.exports) {
    module.exports = 'Date';
}
//<!-- /MODULE -->//
