const Fs = require('fs');
const Logger = require('../src/ruby-nice/logger.js');
const StringIO = require('../src/ruby-nice/stringio.js');
const RubyNice = require('../src/ruby-nice/ruby-nice-class.js');
const { useTmpDir } = require('./helpers/tmp-dir.js');

describe('Logger', function () {
    const tmp = useTmpDir();

    it('exposes zero rb_ aliases and Ruby 4.0 constants', function () {
        expect(Object.getOwnPropertyNames(Logger).filter((k) => k.startsWith('rb_'))).toEqual([]);
        expect(Object.getOwnPropertyNames(Logger.prototype).filter((k) => k.startsWith('rb_'))).toEqual([]);
        expect([Logger.DEBUG, Logger.INFO, Logger.WARN, Logger.ERROR, Logger.FATAL, Logger.UNKNOWN]).toEqual([0, 1, 2, 3, 4, 5]);
        expect(Logger.SEV_LABEL).toEqual(['DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL', 'ANY']);
    });

    it('logs to StringIO stream with severity filtering, lazy callbacks, and custom formatter', function () {
        const sio = StringIO.new();
        const log = Logger.new(sio, { level: 'INFO', progname: 'web', datetime_format: '%Y-%m-%d %H:%M:%S' });
        expect(log.getLevel()).toBe(Logger.INFO);
        expect(log.getSevThreshold()).toBe(Logger.INFO);
        expect(log.getProgname()).toBe('web');
        expect(log.getDatetimeFormat()).toBe('%Y-%m-%d %H:%M:%S');
        expect(log.isDebug()).toBe(false);
        expect(log.isInfo()).toBe(true);
        expect(log.isWarn()).toBe(true);
        expect(log.isError()).toBe(true);
        expect(log.isFatal()).toBe(true);

        log.debug('hidden');
        log.info('visible');
        log.warn('worker', () => 'lazy warn');
        log.error(() => 'lazy err');
        log.fatal(new Error('boom'));
        log.unknown('any');
        log.log(Logger.INFO, 'via log');
        expect(sio.getString()).not.toContain('hidden');
        expect(sio.getString()).toContain('INFO -- web: visible');
        expect(sio.getString()).toContain('WARN -- worker: lazy warn');
        expect(sio.getString()).toContain('ERROR -- web: lazy err');
        expect(sio.getString()).toContain('Error: boom');
        expect(sio.getString()).toContain('ANY -- web: any');
        expect(sio.getString()).toContain('via log');

        log.withLevel('ERROR', () => {
            expect(log.getLevel()).toBe(Logger.ERROR);
            log.info('suppressed');
        });
        expect(log.getLevel()).toBe(Logger.INFO);
        expect(sio.getString()).not.toContain('suppressed');

        log.debugBang();
        expect(log.getLevel()).toBe(Logger.DEBUG);
        log.infoBang();
        log.warnBang();
        log.errorBang();
        log.fatalBang();
        expect(log.getLevel()).toBe(Logger.FATAL);
        log.setSevThreshold('DEBUG');
        log.setProgname('api');
        log.setDatetimeFormat(null);
        log.setFormatter((sev, _ts, prog, msg) => `[${sev}:${prog}] ${msg}\n`);
        expect(typeof log.getFormatter()).toBe('function');
        const sio2 = StringIO.new();
        log.reopen(sio2);
        log.info('custom');
        expect(sio2.getString()).toBe('[INFO:api] custom\n');
        log.close();
        log.fatal('ignored');
        expect(sio2.getString()).toBe('[INFO:api] custom\n');
    });

    it('supports null, stdout, stderr, and Node-only file path log devices', function () {
        const silent = Logger.new(null, { formatter: (s, _t, _p, m) => `${s}:${m}` });
        expect(silent.append('nope')).toBe(null);
        expect(silent.add(Logger.INFO, undefined, 'fallback-msg')).toBe(true);

        const out_spy = vi.spyOn(console, 'log').mockImplementation(() => {});
        const err_spy = vi.spyOn(console, 'error').mockImplementation(() => {});
        try {
            Logger.new('stdout').info('hi');
            Logger.new('stderr').error('err');
            expect(out_spy).toHaveBeenCalled();
            expect(err_spy).toHaveBeenCalled();
        } finally {
            out_spy.mockRestore();
            err_spy.mockRestore();
        }

        const log_path = `${tmp.path}/app.log`;
        const file_log = Logger.new(log_path);
        file_log.info('persisted');
        expect(Fs.readFileSync(log_path, 'utf8')).toContain('persisted');

        const node_spy = vi.spyOn(RubyNice, 'ensureRunningInNodeJs').mockImplementation(() => {
            throw new Error('NotNode');
        });
        try {
            expect(() => Logger.new(log_path)).toThrow('NotNode');
        } finally {
            node_spy.mockRestore();
        }

        expect(() => Logger.new(123)).toThrow(/^TypeError/);
        expect(() => Logger.new(null, { level: 'NOPE' })).toThrow(/^ArgumentError/);
        expect(() => Logger.new(null, { level: {} })).toThrow(/^ArgumentError/);
        expect(() => Logger.new(null).withLevel('DEBUG', 'not-fn')).toThrow(/^TypeError/);
    });
});
