const native_date_methods = {
    getMonth: Date.prototype.getMonth,
    getDay: Date.prototype.getDay,
    getYear: Date.prototype.getYear,
    getHours: Date.prototype.getHours,
    getMinutes: Date.prototype.getMinutes,
    getSeconds: Date.prototype.getSeconds,
    getFullYear: Date.prototype.getFullYear,
    getDate: Date.prototype.getDate,
    getTime: Date.prototype.getTime,
    toISOString: Date.prototype.toISOString,
    toUTCString: Date.prototype.toUTCString,
    toString: Date.prototype.toString,
    valueOf: Date.prototype.valueOf,
    toJSON: Date.prototype.toJSON,
};

describe('Date (Ruby Time / Date patches)', function () {
    beforeEach(function () {
        require('../src/ruby-nice/date.js');
    });

    describe('module export and coexistence with Object / Array patches', function () {
        it('exports "Date" and coexists cleanly with object.js and array.js', function () {
            const exported = require('../src/ruby-nice/date.js');
            expect(exported).toBe('Date');

            require('../src/ruby-nice/object.js');
            require('../src/ruby-nice/array.js');

            const d = new Date('2024-02-29T12:30:45Z').utc();
            expect(d.toS()).toBe('2024-02-29 12:30:45 UTC');
            expect(d.rb_to_s()).toBe('2024-02-29 12:30:45 UTC');
            expect(d.getMon()).toBe(2);
            expect(({ a: 1 }).toSObject()).toBe('{"a" => 1}');
            expect(({ a: 1 }).rb_to_s()).toBe('{"a" => 1}');
            expect([1, null, 2].compact()).toEqual([1, 2]);
        });
    });

    describe('weekday predicates', function () {
        it('matches Ruby sunday? .. saturday? for UTC dates', function () {
            // 2024-03-03 is Sunday
            const sun = new Date('2024-03-03T12:00:00Z').utc();
            const mon = new Date('2024-03-04T12:00:00Z').utc();
            const tue = new Date('2024-03-05T12:00:00Z').utc();
            const wed = new Date('2024-03-06T12:00:00Z').utc();
            const thu = new Date('2024-02-29T12:00:00Z').utc();
            const fri = new Date('2024-03-01T12:00:00Z').utc();
            const sat = new Date('2024-03-02T12:00:00Z').utc();

            expect(sun.isSunday()).toBe(true);
            expect(sun.isMonday()).toBe(false);
            expect(mon.isMonday()).toBe(true);
            expect(tue.isTuesday()).toBe(true);
            expect(wed.isWednesday()).toBe(true);
            expect(thu.isThursday()).toBe(true);
            expect(fri.isFriday()).toBe(true);
            expect(sat.isSaturday()).toBe(true);
            expect(sat.isSunday()).toBe(false);
        });
    });

    describe('isUtc(), isDst(), isLeap(), isGregorian(), isJulian()', function () {
        it('tracks UTC mode via WeakSet without mutating timestamp', function () {
            const d = new Date('2024-02-29T12:30:45Z');
            expect(d.isUtc()).toBe(false);
            expect(d.utc()).toBe(d);
            expect(d.isUtc()).toBe(true);
            expect(d.isDst()).toBe(false);
            expect(d.localtime()).toBe(d);
            expect(d.isUtc()).toBe(false);
        });

        it('checks isDst() in local mode', function () {
            const jan = new Date(2024, 0, 15, 12, 0, 0);
            const jul = new Date(2024, 6, 15, 12, 0, 0);
            const jan_off = jan.getTimezoneOffset();
            const jul_off = jul.getTimezoneOffset();
            if (jan_off !== jul_off) {
                const max_off = Math.max(jan_off, jul_off);
                expect(jan.isDst()).toBe(jan_off < max_off);
                expect(jul.isDst()).toBe(jul_off < max_off);
            } else {
                expect(jan.isDst()).toBe(false);
                expect(jul.isDst()).toBe(false);
            }
            expect(new Date('2024-07-15T12:00:00Z').getlocal('+02:00').isDst()).toBe(false);
        });

        it('matches Ruby Date#leap? for Gregorian leap-year rules', function () {
            expect(new Date('2024-02-29T00:00:00Z').utc().isLeap()).toBe(true);
            expect(new Date('2000-01-01T00:00:00Z').utc().isLeap()).toBe(true);
            expect(new Date('2100-01-01T00:00:00Z').utc().isLeap()).toBe(false);
            expect(new Date('2023-01-01T00:00:00Z').utc().isLeap()).toBe(false);
        });

        it('reports proleptic Gregorian for isGregorian() and isJulian()', function () {
            const d = new Date('2024-02-29T00:00:00Z').utc();
            expect(d.isGregorian()).toBe(true);
            expect(d.isJulian()).toBe(false);
        });
    });

    describe('formatting methods', function () {
        it('formats strftime directives matching Ruby 4.0', function () {
            const t = new Date('2024-01-05T00:05:06.078Z').utc();
            expect(t.strftime('%Y')).toBe('2024');
            expect(t.strftime('%y')).toBe('24');
            expect(t.strftime('%C')).toBe('20');
            expect(t.strftime('%m')).toBe('01');
            expect(t.strftime('%_m')).toBe(' 1');
            expect(t.strftime('%-m')).toBe('1');
            expect(t.strftime('%0m')).toBe('01');
            expect(t.strftime('%B')).toBe('January');
            expect(t.strftime('%^B')).toBe('JANUARY');
            expect(t.strftime('%b')).toBe('Jan');
            expect(t.strftime('%^b')).toBe('JAN');
            expect(t.strftime('%h')).toBe('Jan');
            expect(t.strftime('%d')).toBe('05');
            expect(t.strftime('%-d')).toBe('5');
            expect(t.strftime('%e')).toBe(' 5');
            expect(t.strftime('%j')).toBe('005');
            expect(t.strftime('%H')).toBe('00');
            expect(t.strftime('%k')).toBe(' 0');
            expect(t.strftime('%I')).toBe('12');
            expect(t.strftime('%l')).toBe('12');
            expect(t.strftime('%P')).toBe('am');
            expect(t.strftime('%p')).toBe('AM');
            expect(t.strftime('%M')).toBe('05');
            expect(t.strftime('%S')).toBe('06');
            expect(t.strftime('%L')).toBe('078');
            expect(t.strftime('%N')).toBe('078000000');
            expect(t.strftime('%3N')).toBe('078');
            expect(t.strftime('%6N')).toBe('078000');
            expect(t.strftime('%12N')).toBe('078000000000');
            expect(t.strftime('%Z')).toBe('UTC');
            expect(t.strftime('%z')).toBe('+0000');
            expect(t.strftime('%:z')).toBe('+00:00');
            expect(t.strftime('%::z')).toBe('+00:00:00');
            expect(t.strftime('%A')).toBe('Friday');
            expect(t.strftime('%^A')).toBe('FRIDAY');
            expect(t.strftime('%a')).toBe('Fri');
            expect(t.strftime('%^a')).toBe('FRI');
            expect(t.strftime('%u')).toBe('5');
            expect(t.strftime('%w')).toBe('5');
            expect(t.strftime('%G')).toBe('2024');
            expect(t.strftime('%g')).toBe('24');
            expect(t.strftime('%V')).toBe('01');
            expect(t.strftime('%U')).toBe('00');
            expect(t.strftime('%W')).toBe('01');
            expect(t.strftime('%s')).toBe('1704413106');
            expect(t.strftime('%F')).toBe('2024-01-05');
            expect(t.strftime('%T')).toBe('00:05:06');
            expect(t.strftime('%R')).toBe('00:05');
            expect(t.strftime('%r')).toBe('12:05:06 AM');
            expect(t.strftime('%D')).toBe('01/05/24');
            expect(t.strftime('%x')).toBe('01/05/24');
            expect(t.strftime('%X')).toBe('00:05:06');
            expect(t.strftime('%c')).toBe('Fri Jan  5 00:05:06 2024');
            expect(t.strftime('%n%t%%')).toBe('\n\t%');
            expect(t.strftime('%Q')).toBe('%Q');
            expect(t.strftime('%:Y')).toBe('%:Y');
        });

        it('formats strftime %I/%l/%p/%P for noon and afternoon and %U/%W/%V/%G across year boundaries', function () {
            const noon = new Date('2024-01-05T12:05:06Z').utc();
            expect(noon.strftime('%I %l %p %P %r')).toBe('12 12 PM pm 12:05:06 PM');

            const pm = new Date('2024-01-05T15:05:06Z').utc();
            expect(pm.strftime('%I %l %p %P')).toBe('03  3 PM pm');

            const jan1_2023 = new Date('2023-01-01T00:00:00Z').utc();
            expect(jan1_2023.strftime('%U %W %V %G')).toBe('01 00 52 2022');

            const dec31_2024 = new Date('2024-12-31T00:00:00Z').utc();
            expect(dec31_2024.strftime('%U %W %V %G')).toBe('52 53 01 2025');

            const t_off = new Date('2024-01-05T04:05:06Z').getlocal('+05:30');
            expect(t_off.strftime('%Z %z %:z %::z')).toBe(' +0530 +05:30 +05:30:00');

            const t_neg = new Date('2024-01-05T04:05:06Z').getlocal('-05:30');
            expect(t_neg.strftime('%z %:z')).toBe('-0530 -05:30');

            const epoch0 = new Date(0).utc();
            expect(epoch0.strftime('%s')).toBe('0');

            const neg_year = new Date(0).utc();
            neg_year.setUTCFullYear(-5, 0, 1);
            expect(neg_year.strftime('%Y')).toBe('-0005');
            expect(neg_year.strftime('%C')).toBe('-1');
            expect(neg_year.toS()).toBe('-0005-01-01 00:00:00 UTC');

            const pad_ms = new Date('2024-01-05T00:05:06.007Z').utc();
            expect(pad_ms.strftime('%L')).toBe('007');
            const zero_ms = new Date('2024-01-05T00:05:06.000Z').utc();
            expect(zero_ms.strftime('%L')).toBe('000');
        });

        it('throws TypeError when strftime format is not a string', function () {
            const d = new Date('2024-01-05T00:00:00Z').utc();
            expect(() => d.strftime(123)).toThrow(new Error('TypeError (no implicit conversion of number into String)'));
        });

        it('formats iso8601(), rfc2822(), httpdate(), asctime(), toS(), jisx0301()', function () {
            const t = new Date('2024-02-29T12:30:45.123Z').utc();
            expect(t.iso8601()).toBe('2024-02-29T12:30:45Z');
            expect(t.iso8601(-1)).toBe('2024-02-29T12:30:45Z');
            expect(t.iso8601(2)).toBe('2024-02-29T12:30:45.12Z');
            expect(t.iso8601(3)).toBe('2024-02-29T12:30:45.123Z');
            expect(t.iso8601(6)).toBe('2024-02-29T12:30:45.123000Z');

            const t_off = new Date('2024-02-29T12:30:45.123Z').getlocal('+02:00');
            expect(t_off.iso8601(3)).toBe('2024-02-29T14:30:45.123+02:00');
            expect(t_off.toS()).toBe('2024-02-29 14:30:45 +0200');
            expect(t_off.rfc2822()).toBe('Thu, 29 Feb 2024 14:30:45 +0200');

            expect(t.toS()).toBe('2024-02-29 12:30:45 UTC');
            expect(t.rfc2822()).toBe('Thu, 29 Feb 2024 12:30:45 -0000');
            expect(t.httpdate()).toBe('Thu, 29 Feb 2024 12:30:45 GMT');
            expect(new Date('2024-01-05T04:05:06Z').utc().asctime()).toBe('Fri Jan  5 04:05:06 2024');
            expect(new Date('2024-01-05T04:05:06Z').utc().httpdate()).toBe('Fri, 05 Jan 2024 04:05:06 GMT');

            // Local mode formatting (timezone-independent checks)
            const t_loc = new Date(2024, 1, 29, 12, 30, 45);
            expect(t_loc.toS()).toMatch(/^2024-02-29 12:30:45 [+-]\d{4}$/);
            expect(t_loc.iso8601()).toMatch(/^2024-02-29T12:30:45[+-]\d{2}:\d{2}$/);
            expect(t_loc.rfc2822()).toMatch(/^Thu, 29 Feb 2024 12:30:45 [+-]\d{4}$/);

            // JIS X 0301 across all eras
            expect(new Date('2024-02-29T00:00:00Z').utc().jisx0301()).toBe('R06.02.29');
            expect(new Date('2019-05-01T00:00:00Z').utc().jisx0301()).toBe('R01.05.01');
            expect(new Date('2019-04-30T00:00:00Z').utc().jisx0301()).toBe('H31.04.30');
            expect(new Date('1989-01-08T00:00:00Z').utc().jisx0301()).toBe('H01.01.08');
            expect(new Date('1989-01-07T00:00:00Z').utc().jisx0301()).toBe('S64.01.07');
            expect(new Date('1926-12-25T00:00:00Z').utc().jisx0301()).toBe('S01.12.25');
            expect(new Date('1926-12-24T00:00:00Z').utc().jisx0301()).toBe('T15.12.24');
            expect(new Date('1912-07-30T00:00:00Z').utc().jisx0301()).toBe('T01.07.30');
            expect(new Date('1912-07-29T00:00:00Z').utc().jisx0301()).toBe('M45.07.29');
            expect(new Date('1873-01-01T00:00:00Z').utc().jisx0301()).toBe('M06.01.01');
            expect(new Date('1872-12-31T00:00:00Z').utc().jisx0301()).toBe('1872-12-31');
        });
    });

    describe('numeric, component, ISO week, and Julian accessors', function () {
        it('returns Ruby-compatible components and epoch conversions', function () {
            const t = new Date('2024-02-29T14:30:45.123Z').utc();
            expect(t.toI()).toBe(1709217045);
            expect(t.toF()).toBe(1709217045.123);
            expect(t.toA()).toEqual([45, 30, 14, 29, 2, 2024, 4, 60, false, 'UTC']);
            expect(t.getMon()).toBe(2);
            expect(t.getMday()).toBe(29);
            expect(t.rb_year()).toBe(2024);
            expect(t.getHour()).toBe(14);
            expect(t.getMin()).toBe(30);
            expect(t.getSec()).toBe(45);
            expect(t.getWday()).toBe(4);
            expect(t.getYday()).toBe(60);
            expect(t.getUsec()).toBe(123000);
            expect(t.getNsec()).toBe(123000000);
            expect(t.getSubsec()).toBe(0.123);
            expect(t.getUtcOffset()).toBe(0);
            expect(t.getZone()).toBe('UTC');

            const epoch0 = new Date(0).utc();
            expect(epoch0.toI()).toBe(0);
            expect(epoch0.toF()).toBe(0);

            const copy = t.toDate();
            expect(copy).not.toBe(t);
            expect(copy.getTime()).toBe(t.getTime());
            expect(copy.isUtc()).toBe(true);

            const t_fixed = new Date('2024-02-29T12:30:45Z').getlocal('+02:00');
            expect(t_fixed.getUtcOffset()).toBe(7200);
            expect(t_fixed.getZone()).toBeNull();
            expect(t_fixed.toA()).toEqual([45, 30, 14, 29, 2, 2024, 4, 60, false, null]);

            const t_local = new Date(2024, 1, 29, 14, 30, 45, 123);
            expect(t_local.getUtcOffset()).toBe(-t_local.getTimezoneOffset() * 60 === 0 ? 0 : -t_local.getTimezoneOffset() * 60);
            expect(typeof t_local.getZone()).toBe('string');
        });

        it('computes ISO 8601 week dates (cwday, cweek, cwyear)', function () {
            const d1 = new Date('2024-02-29T00:00:00Z').utc();
            expect([d1.getCwyear(), d1.getCweek(), d1.getCwday()]).toEqual([2024, 9, 4]);

            const d2 = new Date('2023-01-01T00:00:00Z').utc();
            expect([d2.getCwyear(), d2.getCweek(), d2.getCwday()]).toEqual([2022, 52, 7]);

            const d3 = new Date('2024-12-30T00:00:00Z').utc();
            expect([d3.getCwyear(), d3.getCweek(), d3.getCwday()]).toEqual([2025, 1, 1]);
        });

        it('computes Julian Day / MJD / LD / AJD / AMJD / day_fraction matching Ruby 4.0', function () {
            const d = new Date('2024-02-29T00:00:00Z').utc();
            expect(d.getJd()).toBe(2460370);
            expect(d.getMjd()).toBe(60369);
            expect(d.getLd()).toBe(161210);
            expect(d.getAjd()).toBe(2460369.5);
            expect(d.getAmjd()).toBe(60369);
            expect(d.getDayFraction()).toBe(0);

            const noon = new Date('2024-02-29T12:00:00Z').utc();
            expect(noon.getDayFraction()).toBe(0.5);
            expect(noon.getAjd()).toBe(2460370);
            expect(noon.getAmjd()).toBe(60369.5);

            const greg = new Date('1582-10-15T00:00:00Z').utc();
            expect(greg.getJd()).toBe(2299161);
        });
    });

    describe('round(), floor(), ceil()', function () {
        it('rounds, floors, and ceils sub-seconds matching Ruby 4.0', function () {
            const t = new Date('2024-02-29T14:30:45.678Z').utc();
            expect(t.round().iso8601(3)).toBe('2024-02-29T14:30:46.000Z');
            expect(t.round(2).iso8601(3)).toBe('2024-02-29T14:30:45.680Z');
            expect(t.round(5).iso8601(3)).toBe('2024-02-29T14:30:45.678Z');
            expect(t.round(0).isUtc()).toBe(true);

            expect(t.floor().iso8601(3)).toBe('2024-02-29T14:30:45.000Z');
            expect(t.floor(2).iso8601(3)).toBe('2024-02-29T14:30:45.670Z');
            expect(t.ceil().iso8601(3)).toBe('2024-02-29T14:30:46.000Z');
            expect(t.ceil(2).iso8601(3)).toBe('2024-02-29T14:30:45.680Z');

            // Negative epoch timestamps
            expect(new Date(-500).utc().round(0).getTime()).toBe(0);
            expect(new Date(-1500).utc().round(0).getTime()).toBe(-1000);
            expect(new Date(-500).utc().floor(0).getTime()).toBe(-1000);
            expect(new Date(-500).utc().ceil(0).getTime()).toBe(0);
        });

        it('throws ArgumentError for negative ndigits and TypeError/RangeError for invalid ndigits', function () {
            const t = new Date('2024-02-29T14:30:45.678Z').utc();
            expect(() => t.round(-1)).toThrow(new Error('ArgumentError (negative ndigits given)'));
            expect(() => t.floor(-1)).toThrow(new Error('ArgumentError (negative ndigits given)'));
            expect(() => t.ceil(-1)).toThrow(new Error('ArgumentError (negative ndigits given)'));
            expect(() => t.round('1')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(() => t.iso8601('x')).toThrow(new Error('TypeError (no implicit conversion of string into Integer)'));
            expect(t.round(undefined).iso8601(3)).toBe('2024-02-29T14:30:46.000Z');
            expect(() => t.round(NaN)).toThrow(new Error('RangeError (float NaN out of range of integer)'));
            expect(() => t.round(Infinity)).toThrow(new Error('RangeError (float Inf out of range of integer)'));
            expect(() => t.round(-Infinity)).toThrow(new Error('RangeError (float -Inf out of range of integer)'));
        });
    });

    describe('timezone mode: utc(), getutc(), localtime(), getlocal()', function () {
        it('switches between UTC, local, and fixed offsets', function () {
            const t = new Date('2024-02-29T12:30:45Z');
            const u = t.getutc();
            expect(t.isUtc()).toBe(false);
            expect(u.isUtc()).toBe(true);
            expect(u.getTime()).toBe(t.getTime());

            const l = u.getlocal();
            expect(l.isUtc()).toBe(false);
            expect(u.isUtc()).toBe(true);

            const l_off = u.getlocal('+02:00');
            expect(l_off.getHour()).toBe(14);
            expect(l_off.getUtcOffset()).toBe(7200);
            expect(l_off.isUtc()).toBe(false);

            const l_num = u.getlocal(3600);
            expect(l_num.getHour()).toBe(13);
            expect(l_num.getUtcOffset()).toBe(3600);

            const l_z = u.getlocal('UTC');
            expect(l_z.getUtcOffset()).toBe(0);
            expect(l_z.isUtc()).toBe(false);

            expect(l_off.localtime(0).getUtcOffset()).toBe(0);
            expect(l_off.localtime('-00:00').getUtcOffset()).toBe(0);
            expect(l_off.localtime('-00:00:00').getUtcOffset()).toBe(0);
            expect(l_off.localtime().getZone()).not.toBeNull();
        });

        it('validates invalid utc_offset values', function () {
            const t = new Date('2024-02-29T12:30:45Z');
            expect(() => t.getlocal('bad')).toThrow(/ArgumentError/);
            expect(() => t.getlocal('+25:00')).toThrow(new Error('ArgumentError (utc_offset out of range)'));
            expect(() => t.getlocal('+02:99')).toThrow(new Error('ArgumentError (utc_offset out of range)'));
            expect(() => t.getlocal('+02:00:99')).toThrow(new Error('ArgumentError (utc_offset out of range)'));
            expect(() => t.getlocal(86400)).toThrow(new Error('ArgumentError (utc_offset out of range)'));
            expect(() => t.getlocal(Infinity)).toThrow(new Error('ArgumentError (utc_offset out of range)'));
            expect(() => t.getlocal({})).toThrow(new Error('TypeError (no implicit conversion of object into Integer)'));
        });
    });

    describe('calendar navigation: nextDay, prevDay, nextMonth, prevMonth, nextYear, prevYear, succ', function () {
        it('shifts days, months, and years with end-of-month clamping matching Ruby 4.0', function () {
            const d = new Date('2024-02-29T10:20:30Z').utc();
            expect(d.succ().strftime('%F %T')).toBe('2024-03-01 10:20:30');
            expect(d.nextDay(2).strftime('%F')).toBe('2024-03-02');
            expect(d.prevDay(2).strftime('%F')).toBe('2024-02-27');
            expect(d.nextDay(-1).strftime('%F')).toBe('2024-02-28');

            expect(d.nextMonth().strftime('%F')).toBe('2024-03-29');
            expect(d.prevMonth().strftime('%F')).toBe('2024-01-29');
            expect(d.nextYear().strftime('%F')).toBe('2025-02-28');
            expect(d.prevYear().strftime('%F')).toBe('2023-02-28');
            expect(d.nextYear(4).strftime('%F')).toBe('2028-02-29');

            const jan31 = new Date('2024-01-31T00:00:00Z').utc();
            expect(jan31.nextMonth().strftime('%F')).toBe('2024-02-29');
            expect(new Date('2023-01-31T00:00:00Z').utc().nextMonth().strftime('%F')).toBe('2023-02-28');
            expect(new Date('2024-03-31T00:00:00Z').utc().prevMonth().strftime('%F')).toBe('2024-02-29');
            expect(new Date('2024-03-31T00:00:00Z').utc().nextMonth(0).strftime('%F')).toBe('2024-03-31');
            expect(new Date('2024-03-31T00:00:00Z').utc().nextMonth(-1).strftime('%F')).toBe('2024-02-29');
            expect(new Date('2024-03-31T00:00:00Z').utc().prevMonth(-1).strftime('%F')).toBe('2024-04-30');

            // Local & fixed offset modes preserve mode
            const d_loc = new Date(2024, 0, 31, 9, 0, 0);
            expect(d_loc.nextMonth().getMon()).toBe(2);
            expect(d_loc.nextMonth().getMday()).toBe(29);
            expect(d_loc.nextMonth().isUtc()).toBe(false);

            const d_fix = new Date('2024-01-31T09:00:00Z').getlocal('+02:00');
            expect(d_fix.nextMonth().getUtcOffset()).toBe(7200);
            expect(d_fix.nextMonth().getMday()).toBe(29);
        });
    });

    describe('upto(), downto(), step()', function () {
        it('iterates day ranges and supports breaking via return false', function () {
            const d1 = new Date('2024-01-01T00:00:00Z').utc();
            const d2 = new Date('2024-01-04T00:00:00Z').utc();

            const up = [];
            expect(d1.upto(d2, (d) => up.push(d.strftime('%F')))).toBe(d1);
            expect(up).toEqual(['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04']);

            const up_break = [];
            d1.upto(d2, (d) => {
                up_break.push(d.strftime('%F'));
                if (d.getMday() === 2) return false;
            });
            expect(up_break).toEqual(['2024-01-01', '2024-01-02']);

            const down = [];
            expect(d2.downto(d1, (d) => down.push(d.strftime('%F')))).toBe(d2);
            expect(down).toEqual(['2024-01-04', '2024-01-03', '2024-01-02', '2024-01-01']);

            const down_break = [];
            d2.downto(d1, (d) => {
                down_break.push(d.strftime('%F'));
                if (d.getMday() === 3) return false;
            });
            expect(down_break).toEqual(['2024-01-04', '2024-01-03']);

            const step1 = [];
            d1.step(d2, (d) => step1.push(d.strftime('%F')));
            expect(step1).toEqual(['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04']);

            const step2 = [];
            d1.step(d2, 2, (d) => step2.push(d.strftime('%F')));
            expect(step2).toEqual(['2024-01-01', '2024-01-03']);

            const step_neg = [];
            d2.step(d1, -2, (d) => step_neg.push(d.strftime('%F')));
            expect(step_neg).toEqual(['2024-01-04', '2024-01-02']);

            const empty_mismatch = [];
            d1.step(d2, -1, (d) => empty_mismatch.push(d.strftime('%F')));
            expect(empty_mismatch).toEqual([]);
        });

        it('throws proper errors for invalid arguments in upto, downto, step', function () {
            const d1 = new Date('2024-01-01T00:00:00Z').utc();
            const d2 = new Date('2024-01-04T00:00:00Z').utc();
            expect(() => d1.upto()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 2))'));
            expect(() => d1.upto(d2)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => d1.upto(d2, 'nope')).toThrow(new Error('TypeError (expected a function, got string)'));
            expect(() => d1.downto()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 2))'));
            expect(() => d1.downto(d2)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2))'));
            expect(() => d1.step()).toThrow(new Error('ArgumentError (wrong number of arguments (given 0, expected 2..3))'));
            expect(() => d1.step(d2)).toThrow(new Error('ArgumentError (wrong number of arguments (given 1, expected 2..3))'));
            expect(() => d1.step(d2, 2)).toThrow(new Error('ArgumentError (wrong number of arguments (given 2, expected 3))'));
            expect(() => d1.step(d2, 0, () => {})).toThrow(new Error("ArgumentError (step can't be 0)"));
            expect(() => d1.upto('2024-01-04', () => {})).toThrow(/TypeError/);
        });
    });

    describe('invalid date and wrong receiver checks', function () {
        it('throws ArgumentError on Invalid Date and TypeError on non-Date receiver', function () {
            const bad = new Date(NaN);
            expect(() => bad.isSunday()).toThrow(new Error('ArgumentError (invalid date)'));
            expect(() => bad.toS()).toThrow(new Error('ArgumentError (invalid date)'));
            expect(() => bad.round()).toThrow(new Error('ArgumentError (invalid date)'));
            expect(() => bad.isUtc()).toThrow(new Error('ArgumentError (invalid date)'));
            expect(() => Date.prototype.isSunday.call('2024-01-01')).toThrow(/TypeError/);
        });
    });

    describe('rb_* mirrors, descriptors, and No-Override guard', function () {
        const direct_and_mirror_pairs = [
            ['isSunday', ['rb_sunday__q']],
            ['isMonday', ['rb_monday__q']],
            ['isTuesday', ['rb_tuesday__q']],
            ['isWednesday', ['rb_wednesday__q']],
            ['isThursday', ['rb_thursday__q']],
            ['isFriday', ['rb_friday__q']],
            ['isSaturday', ['rb_saturday__q']],
            ['isUtc', ['rb_utc__q', 'rb_gmt__q']],
            ['isDst', ['rb_dst__q', 'rb_isdst']],
            ['isLeap', ['rb_leap__q']],
            ['isGregorian', ['rb_gregorian__q']],
            ['isJulian', ['rb_julian__q']],
            ['strftime', ['rb_strftime']],
            ['iso8601', ['rb_iso8601', 'rb_xmlschema', 'rb_rfc3339']],
            ['rfc2822', ['rb_rfc2822', 'rb_rfc822']],
            ['httpdate', ['rb_httpdate']],
            ['asctime', ['rb_asctime', 'rb_ctime']],
            ['toS', ['rb_to_s']],
            ['jisx0301', ['rb_jisx0301']],
            ['toI', ['rb_to_i', 'rb_tv_sec']],
            ['toF', ['rb_to_f']],
            ['toA', ['rb_to_a']],
            ['toDate', ['rb_to_date', 'rb_to_time']],
            ['getMon', ['rb_mon', 'rb_month']],
            ['getMday', ['rb_day', 'rb_mday']],
            ['getHour', ['rb_hour']],
            ['getMin', ['rb_min']],
            ['getSec', ['rb_sec']],
            ['getWday', ['rb_wday']],
            ['getYday', ['rb_yday']],
            ['getUsec', ['rb_usec', 'rb_tv_usec']],
            ['getNsec', ['rb_nsec', 'rb_tv_nsec']],
            ['getSubsec', ['rb_subsec']],
            ['getUtcOffset', ['rb_utc_offset', 'rb_gmt_offset', 'rb_gmtoff']],
            ['getZone', ['rb_zone']],
            ['getCwday', ['rb_cwday']],
            ['getCweek', ['rb_cweek']],
            ['getCwyear', ['rb_cwyear']],
            ['getJd', ['rb_jd']],
            ['getMjd', ['rb_mjd']],
            ['getLd', ['rb_ld']],
            ['getDayFraction', ['rb_day_fraction']],
            ['getAjd', ['rb_ajd']],
            ['getAmjd', ['rb_amjd']],
            ['round', ['rb_round']],
            ['floor', ['rb_floor']],
            ['ceil', ['rb_ceil']],
            ['utc', ['rb_utc', 'rb_gmtime']],
            ['getutc', ['rb_getutc', 'rb_getgm']],
            ['localtime', ['rb_localtime']],
            ['getlocal', ['rb_getlocal']],
            ['nextDay', ['rb_next_day']],
            ['prevDay', ['rb_prev_day']],
            ['nextMonth', ['rb_next_month']],
            ['prevMonth', ['rb_prev_month']],
            ['nextYear', ['rb_next_year']],
            ['prevYear', ['rb_prev_year']],
            ['succ', ['rb_succ', 'rb_next']],
            ['upto', ['rb_upto']],
            ['downto', ['rb_downto']],
            ['step', ['rb_step']],
        ];

        it('registers every Date.prototype rb_* mirror with exact function identity and non-enumerable descriptor', function () {
            for (const [js_name, rb_names] of direct_and_mirror_pairs) {
                for (const rb_name of rb_names) {
                    expect(Date.prototype[rb_name]).toBe(Date.prototype[js_name]);
                }
                for (const prop of [js_name, ...rb_names]) {
                    const desc = Object.getOwnPropertyDescriptor(Date.prototype, prop);
                    expect(desc).toBeDefined();
                    expect(desc.writable).toBe(true);
                    expect(desc.configurable).toBe(true);
                    expect(desc.enumerable).toBe(false);
                }
            }
            const year_desc = Object.getOwnPropertyDescriptor(Date.prototype, 'rb_year');
            expect(year_desc).toBeDefined();
            expect(year_desc.writable).toBe(true);
            expect(year_desc.configurable).toBe(true);
            expect(year_desc.enumerable).toBe(false);
            expect(Object.prototype.hasOwnProperty.call(Date.prototype, 'getRubyYear')).toBe(false);
        });

        it('behaves identically through rb_* mirrors', function () {
            const d = new Date('2024-02-29T14:30:45.678Z').rb_utc();
            expect(d.rb_thursday__q()).toBe(true);
            expect(d.rb_utc__q()).toBe(true);
            expect(d.rb_gmt__q()).toBe(true);
            expect(d.rb_leap__q()).toBe(true);
            expect(d.rb_year()).toBe(2024);
            expect(d.rb_mon()).toBe(2);
            expect(d.rb_month()).toBe(2);
            expect(d.rb_day()).toBe(29);
            expect(d.rb_mday()).toBe(29);
            expect(d.rb_hour()).toBe(14);
            expect(d.rb_min()).toBe(30);
            expect(d.rb_sec()).toBe(45);
            expect(d.rb_usec()).toBe(678000);
            expect(d.rb_nsec()).toBe(678000000);
            expect(d.rb_subsec()).toBe(0.678);
            expect(d.rb_to_s()).toBe('2024-02-29 14:30:45 UTC');
            expect(d.rb_iso8601()).toBe('2024-02-29T14:30:45Z');
            expect(d.rb_xmlschema(1)).toBe('2024-02-29T14:30:45.6Z');
            expect(d.rb_rfc3339()).toBe('2024-02-29T14:30:45Z');
            expect(d.rb_rfc822()).toBe('Thu, 29 Feb 2024 14:30:45 -0000');
            expect(d.rb_ctime()).toBe('Thu Feb 29 14:30:45 2024');
            expect(d.rb_httpdate()).toBe('Thu, 29 Feb 2024 14:30:45 GMT');
            expect(d.rb_round().rb_sec()).toBe(46);
            expect(d.rb_next().rb_mday()).toBe(1);
            expect(d.rb_prev_month().rb_mon()).toBe(1);
            expect(d.rb_next_year().rb_mday()).toBe(28);
            expect(d.rb_getgm().rb_utc__q()).toBe(true);
            expect(d.rb_getlocal().rb_utc__q()).toBe(false);
        });

        it('leaves native Date.prototype methods 100% untouched and guards pre-existing direct properties', function () {
            for (const [name, original] of Object.entries(native_date_methods)) {
                expect(Date.prototype[name]).toBe(original);
            }
            const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
            const pre_existing = function () { return 'custom-round'; };
            const mock_proto = { round: pre_existing };
            RubyNice.definePatchMethod(mock_proto, 'round', 'round', Date.prototype.round);
            expect(mock_proto.round).toBe(pre_existing);
            expect(mock_proto.rb_round).toBe(Date.prototype.round);
        });

        it('formats negative-year century %C matching Ruby 4.0 Time#strftime', function () {
            // Ruby 4.0: Time.utc(-1, 1, 1).strftime("%C") => "-1", Time.utc(-105, 1, 1).strftime("%C") => "-2"
            const neg1 = new Date(0);
            neg1.setUTCFullYear(-1, 0, 1);
            neg1.setUTCHours(0, 0, 0, 0);
            neg1.utc();
            expect(neg1.strftime('%C')).toBe('-1');

            const neg105 = new Date(0);
            neg105.setUTCFullYear(-105, 0, 1);
            neg105.setUTCHours(0, 0, 0, 0);
            neg105.utc();
            expect(neg105.strftime('%C')).toBe('-2');
        });
    });
});
